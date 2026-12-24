/**
 * Presentations. One page per app that is a scrolling page on a phone, a slide show on a computer
 * and a PDF when printed. Real screens only, taken from each app's gallery.
 *
 *   node scripts/build-decks.mjs [slug…]          pages into each app + PDFs into ../../decks
 *   node scripts/build-decks.mjs --family         the company presentation as well
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { DESC, DISCLAIMER, PRIVACY } from './minisite/facts.mjs';
import { DECKS, FAMILY } from './minisite/deck-copy.mjs';

const LAB = join(dirname(fileURLToPath(import.meta.url)), '..');
const FLEET = join(LAB, '..');
const HUB = join(FLEET, 'shamikhahmed.github.io');
const PDF = join(FLEET, '..', 'decks');
const OBJ = join(FLEET, '..', 'cap-objects', 'out');
const CSS = readFileSync(join(LAB, 'scripts/minisite/deck.css'), 'utf8');
const JS = readFileSync(join(LAB, 'scripts/minisite/deck.js'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith('--'));

function webp(src, out, width, q = 86) {
  mkdirSync(dirname(out), { recursive: true });
  const r = spawnSync('cwebp', ['-quiet', '-q', String(q), '-resize', String(width), '0', src, '-o', out]);
  if (r.status !== 0) throw new Error(`cwebp ${src}: ${r.stderr}`);
}

/** Find a gallery picture by device, theme and screen name. */
export function shotOf(repo, device, theme, match) {
  const dir = join(FLEET, repo, 'docs/screenshots/gallery');
  const man = JSON.parse(readFileSync(join(dir, 'gallery-manifest.json'), 'utf8'));
  const dev = { iphone: 'mobile', mac: 'desktop' };
  const list = (man.shots || man.v3?.shots || []).filter((s) => (s.device === device || s.viewport === dev[device]) && s.theme === theme && !s.scroll && existsSync(join(dir, s.file)));
  const re = new RegExp(match, 'i');
  const hit = list.find((s) => re.test(s.file)) || list.find((s) => re.test(`${s.screen || s.label || ''}`));
  if (!hit) throw new Error(`${repo}: no ${device} ${theme} picture for ${match}. Have: ${list.map((s) => s.file).join(', ')}`);
  return join(dir, hit.file);
}

const page = ({ title, desc, colors, body, dark }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="${colors.ground}">
<style>:root{--ground:${colors.ground};--ink:${colors.ink};--dim:${colors.dim};--accent:${colors.accent};--on:${colors.on};--second:${colors.second}}
${CSS}</style>
</head>
<body class="${dark ? 'dark' : 'light'}">
${body}
<script>${JS}</script>
</body>
</html>
`;

const phone = (src, alt, cls = '') => `<figure class="phone ${cls}"><img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async"></figure>`;

function deck(slug, d) {
  const root = join(FLEET, d.repo, d.root || '');
  const pics = join(root, 'assets/pitch');
  mkdirSync(pics, { recursive: true });
  webp(join(OBJ, `${slug}_wide2000.png`), join(pics, 'object.webp'), 2000);
  const rel = (f) => `assets/pitch/${f}`;
  let n = 0;
  const pic = (device, m) => { n += 1; const f = `${n}.webp`; webp(shotOf(d.repo, device, d.theme, m), join(pics, f), device === 'iphone' ? 780 : 1600); return rel(f); };
  const priv = PRIVACY[slug];
  const live = d.private ? '' : `https://shamikhahmed.github.io/${d.repo}/`;
  const parts = [`<section class="s cover"><img class="cover__obj" src="${rel('object.webp')}" alt="${esc(d.object)}"><div class="cover__txt"><p class="name">${esc(d.repo)}</p><h1>${esc(d.line)}</h1><p class="lead">${esc(d.lead || DESC[slug])}</p></div></section>`,
    `<section class="s say"><p>${esc(d.problem)}</p></section>`];
  for (const f of d.features) {
    const imgs = f.shots.map((m, i) => phone(pic('iphone', m), `${d.repo}: ${f.title}`, i ? 'phone--back' : '')).join('');
    parts.push(`<section class="s feat${f.flip ? ' feat--flip' : ''}"><div class="feat__txt"><h2>${esc(f.title)}</h2><p>${esc(f.text)}</p></div><div class="feat__pic">${imgs}</div></section>`);
  }
  if (d.mac) parts.push(`<section class="s wide"><h2>${esc(d.mac.title)}</h2><figure class="mac"><img src="${pic('mac', d.mac.shot)}" alt="${esc(`${d.repo} on a computer`)}" loading="lazy"></figure></section>`);
  parts.push(`<section class="s keep"><h2>Yours, and only yours.</h2><div class="keep__cols"><div><h3>Stays on your device</h3><p>${esc(priv.stays)}</p></div><div><h3>May leave it</h3>${priv.network.map(([k, v]) => `<p><b>${esc(k)}.</b> ${esc(v)}</p>`).join('')}</div><div><h3>Never</h3><p>No adverts, no trackers, no account.</p></div></div></section>`);
  parts.push(`<section class="s end"><img class="cover__obj" src="${rel('object.webp')}" alt="" loading="lazy"><div><h2>${d.private ? 'In private beta.' : 'Open it now.'}</h2>${live ? `<p class="lead">Free, no account. Add it to your Home Screen and it works offline.</p><p><a class="go" href="./">Open ${esc(d.repo)}</a></p><p class="addr">${live.replace('https://', '').replace(/\/$/, '')}</p>` : '<p class="lead">LedgerCap is not open to the public yet.</p>'}</div>${DISCLAIMER[slug] ? `<p class="fine">${esc(DISCLAIMER[slug])}</p>` : ''}<p class="fine">Pictures show made-up sample data. © 2026 Capricorn Systems, Karachi.</p></section>`);
  const html = page({ title: `${d.repo}: ${d.line}`, desc: DESC[slug], colors: d.colors, dark: d.theme === 'dark', body: `<main>${parts.join('\n')}</main>` });
  for (const f of d.files || ['pitch.html', 'presentation.html']) writeFileSync(join(root, f), html);
  return join(root, (d.files || ['pitch.html'])[0]);
}

const jobs = [];
for (const [slug, d] of Object.entries(DECKS)) {
  if (only.length && !only.includes(slug)) continue;
  jobs.push([d.repo, deck(slug, d)]);
}
if (args.includes('--family')) {
  const pics = join(HUB, 'assets/pitch');
  mkdirSync(pics, { recursive: true });
  const live = Object.entries(DECKS).filter(([, d]) => !d.private);
  for (const [slug, d] of live) webp(join(OBJ, `${slug}_wide2000.png`), join(pics, `${slug}.webp`), 1600);
  const body = [`<section class="s cover cover--grid"><div class="mosaic" aria-hidden="true">${live.map(([s]) => `<img src="/assets/pitch/${s}.webp" alt="">`).join('')}</div><div class="cover__txt"><p class="name">Capricorn Systems</p><h1>${esc(FAMILY.line)}</h1><p class="lead">${esc(FAMILY.lead)}</p></div></section>`,
    ...FAMILY.say.map((t) => `<section class="s say"><p>${esc(t)}</p></section>`),
    ...live.map(([slug, d]) => `<section class="s app" style="--ground:${d.colors.ground};--ink:${d.colors.ink};--dim:${d.colors.dim};--accent:${d.colors.accent};--on:${d.colors.on}"><img class="cover__obj" src="/assets/pitch/${slug}.webp" alt="${esc(d.object)}" loading="lazy"><div class="cover__txt"><p class="name">${esc(d.repo)}</p><h2>${esc(d.line)}</h2><p class="lead">${esc(DESC[slug])}</p><p><a class="go" href="https://shamikhahmed.github.io/${d.repo}/">Open ${esc(d.repo)}</a></p></div></section>`),
    `<section class="s keep"><h2>${esc(FAMILY.rulesTitle)}</h2><div class="keep__cols">${FAMILY.rules.map(([h, t]) => `<div><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div></section>`,
    `<section class="s end"><div><h2>${esc(FAMILY.end)}</h2><p class="lead">${esc(FAMILY.endLead)}</p><p><a class="go" href="/apps/">See every app</a></p><p class="addr">shamikhahmed.github.io</p></div><p class="fine">© 2026 Capricorn Systems, Karachi.</p></section>`].join('\n');
  const html = page({ title: 'Capricorn Systems: ' + FAMILY.line, desc: FAMILY.lead, colors: FAMILY.colors, dark: true, body: `<main>${body}</main>` });
  for (const f of ['pitch.html', 'investor.html']) writeFileSync(join(HUB, f), html);
  jobs.push(['Capricorn-Systems', join(HUB, 'pitch.html')]);
}

if (!args.includes('--no-pdf')) {
  const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
  const http = await import('node:http');
  const types = { html: 'text/html', webp: 'image/webp', css: 'text/css' };
  const b = await chromium.launch();
  for (const [name, file] of jobs) {
    const root = dirname(file);
    const srv = http.createServer((q, r) => { const f = join(root, decodeURIComponent(q.url.split('?')[0])); if (!existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[f.split('.').pop()] || 'application/octet-stream' }); r.end(readFileSync(f)); }).listen(0);
    const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
    await p.goto(`http://127.0.0.1:${srv.address().port}/${file.split('/').pop()}`);
    await p.evaluate(() => Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); })));
    mkdirSync(PDF, { recursive: true });
    await p.pdf({ path: join(PDF, `${name}.pdf`), width: '1600px', height: '900px', printBackground: true });
    // Chrome makes the page a hair taller than the slide, which shows as a white line at the bottom. Trim one point; the new text has the same length, so the file's index stays right.
    const pdf = join(PDF, `${name}.pdf`), raw = readFileSync(pdf, 'latin1');
    writeFileSync(pdf, raw.replace(/\/MediaBox \[0 0 /g, '/MediaBox [0 1 '), 'latin1');
    await p.close(); srv.close();
    console.log('✓', name);
  }
  await b.close();
}
