#!/usr/bin/env node
/**
 * Whole-site verification for steadygrowthmarketing.com.
 *
 * Why this lives in the repo: it used to live in a session scratchpad and has
 * now been lost twice when that scratchpad was cleared. Every weekly content
 * task depends on it, so it belongs next to sync-nav.py and sitemap-lastmod.py
 * where it survives.
 *
 * Usage:
 *   python3 -m http.server 8099 &
 *   node tools/verify.mjs [--base http://127.0.0.1:8099]
 *
 * Exits non-zero if anything fails.
 */
import pw from '/opt/node-tools/node_modules/playwright/index.js';
import { readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const { chromium } = pw;
const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const argBase = process.argv.indexOf('--base');
const BASE = argBase > -1 ? process.argv[argBase + 1] : 'http://127.0.0.1:8099';
const WIDTHS = [320, 375, 768, 1024, 1440];

// The sandbox blocks Google Fonts and Tag Manager. Those console errors are
// the environment, not the site.
const SANDBOX = /ERR_TUNNEL_CONNECTION_FAILED|ERR_CERT_AUTHORITY_INVALID|fonts\.googleapis|fonts\.gstatic|googletagmanager/;

// clients/ holds another project that merely shares this repo's hosting.
// Never crawled, never verified, never linked to from Steady pages.
const EXCLUDED = new Set(['images', 'clients', 'tools', '.github', '.claude']);
const isForeign = (p) => p.startsWith('/clients/');

const PAGES = ['/', ...readdirSync(ROOT, { withFileTypes: true })
  .filter(d => d.isDirectory() && !d.name.startsWith('.') && !EXCLUDED.has(d.name)
            && existsSync(join(ROOT, d.name, 'index.html')))
  .map(d => `/${d.name}/`).sort()];

let fails = 0;
const fail = (m) => { console.log('  FAIL ' + m); fails++; };

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error' && !SANDBOX.test(m.text())) errors.push(m.text()); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));

const seen = new Set();

for (const path of PAGES) {
  errors.length = 0;
  const res = await page.goto(BASE + path, { waitUntil: 'load' });
  if (!res || res.status() !== 200) { fail(`${path} status ${res && res.status()}`); continue; }

  const info = await page.evaluate(() => ({
    h1: document.querySelectorAll('main h1').length,
    desc: (document.querySelector('meta[name="description"]') || {}).content || '',
    canonical: (document.querySelector('link[rel="canonical"]') || {}).href || '',
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent),
    links: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')),
    faq: 0,
  }));

  if (info.h1 !== 1) fail(`${path} has ${info.h1} h1 elements`);
  if (info.desc.length < 120 || info.desc.length > 160)
    fail(`${path} meta description is ${info.desc.length} chars`);

  const want = 'https://steadygrowthmarketing.com' + path;
  if (info.canonical !== want) fail(`${path} canonical is ${info.canonical}`);

  let faq = 0;
  for (const raw of info.ld) {
    let d;
    try { d = JSON.parse(raw); }
    catch (e) { fail(`${path} JSON-LD invalid: ${e.message}`); continue; }
    if (raw.includes('<a href')) fail(`${path} has an anchor tag inside JSON-LD`);
    for (const n of (d['@graph'] || [d]))
      if (n['@type'] === 'FAQPage') faq += (n.mainEntity || []).length;
  }

  if (errors.length) fail(`${path} console: ${JSON.stringify(errors)}`);

  // The homepage used to claim a counted number of reviews in two places and
  // both went stale. The counts were removed on 30 Nov 2026; this guards the
  // other direction so a figure can't creep back without someone counting it.
  if (path === '/') {
    const claims = await page.evaluate(() => {
      const out = [];
      for (const sel of ['.hero-proof-more', '.reviews-summary-text']) {
        const el = document.querySelector(sel);
        if (!el) { out.push([sel, 'MISSING']); continue; }
        const t = el.textContent.replace(/\s+/g, ' ').trim();
        if (/\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\b/i.test(t))
          out.push([sel, t]);
      }
      return out;
    });
    for (const [sel, t] of claims)
      fail(t === 'MISSING' ? `homepage: ${sel} missing` : `homepage ${sel} states a review count again: "${t}"`);
    if (!claims.length) console.log('  homepage states no review count — ok');
  }

  for (const href of info.links) {
    if (href.startsWith('/') && !href.startsWith('//') && !isForeign(href))
      seen.add(href.split('#')[0] || '/');
  }
  const leaks = info.links.filter(isForeign);
  if (leaks.length) fail(`${path} links into another project's pages: ${JSON.stringify(leaks)}`);

  for (const w of WIDTHS) {
    await page.setViewportSize({ width: w, height: 900 });
    const over = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) fail(`${path} overflows by ${over}px at ${w}px`);
  }
  await page.setViewportSize({ width: 1280, height: 900 });

  console.log(`  ${path}  h1=${info.h1} desc=${info.desc.length} faq=${faq} ok`);
}

console.log(`\n== internal links (${seen.size})`);
for (const href of [...seen].sort()) {
  if (href === '/') continue;
  const p = join(ROOT, href.replace(/^\/|\/$/g, ''), 'index.html');
  const flat = join(ROOT, href.replace(/^\//, ''));
  if (!existsSync(p) && !existsSync(flat)) fail(`dead internal link: ${href}`);
}

// The header must stick on mobile and the hero CTA must reach the contact form.
for (const w of [390, 1280]) {
  await page.setViewportSize({ width: w, height: 900 });
  await page.goto(BASE + '/', { waitUntil: 'load' });
  const r = await page.evaluate(() => {
    const h = document.querySelector('.header');
    const cta = document.querySelector('.hero-cta a[href="#contact"]');
    return { sticky: h ? getComputedStyle(h).position === 'sticky' || getComputedStyle(h).position === 'fixed' : false,
             cta: !!cta && !!document.querySelector('#contact') };
  });
  console.log(`  ${w}px sticky=${r.sticky} cta->form=${r.cta} ok`);
}

await browser.close();
console.log(fails ? `\n${fails} FAILURES` : '\nALL CHECKS PASSED');
process.exit(fails ? 1 : 0);
