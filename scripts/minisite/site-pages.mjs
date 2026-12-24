/**
 * The company's plain pages (about, support, privacy, terms), old addresses that moved,
 * and the small catalogue older pages read. Written into the Hub by build-minisites.
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DESC, PRIVACY } from './facts.mjs';

export function writeSitePages({ HUB, APPS, versions, head, topbar, palette, esc, BASE }) {
  const pal = palette(APPS.find((a) => a.slug === 'vaultcap'));
  const year = new Date().getFullYear();
  const issue = (name) => `https://github.com/shamikhahmed/shamikhahmed.github.io/issues/new?title=${encodeURIComponent(`${name}: `)}`;
  const page = (file, title, desc, body) => writeFileSync(join(HUB, file), `${head({ title: `${title} | Capricorn Systems`, desc, canonical: `${BASE}/${file}`, og: `${BASE}/assets/og.png`, pal })}
<body>
${topbar(null, false)}
<main id="main" class="plain">
${body}
</main>
<footer class="foot"><nav class="foot__links" aria-label="Footer"><a href="/">Home</a><a href="/apps/">All apps</a><a href="/about.html">About</a><a href="/support.html">Support</a><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a><a href="/pitch.html">Presentation</a></nav><p class="foot__fine">© ${year} Capricorn Systems, Karachi.</p></footer>
<script src="/apps/assets/minisite.js" defer></script>
</body>
</html>
`);
  const part = (id, title, html) => `<section id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${title}</h2><div>${html}</div></section>`;
  const live = APPS.filter((a) => !a.wip || a.privateBeta);

  page('about.html', 'About', 'Capricorn Systems makes small apps in Karachi that keep your data on your own device.', `<h1>Software that stays with you.</h1>
<p class="plain__lead">Capricorn Systems makes small apps in Karachi. Each one does a single job well and keeps what you write on your own device.</p>
${part('rule', 'One rule', '<p>What you write belongs to you. It is saved on your phone or computer, not on a server of ours. There is no account to make, no advert, and nothing that follows you around.</p>')}
${part('data', 'When something does leave', '<p>A few features need the internet: weather, exchange rates, maps, share prices. The app asks for that one thing and does not send your notes, money or journal with it. Each app’s page lists exactly what it asks for and from whom.</p><p>DeeFoodie, a private beta, does sync between the people who were invited.</p>')}
${part('look', 'Why they all look different', '<p>A safe should not look like a gym. Every app is built around one real object, from a brass dial to a copper pot, and takes its colours and its manner from it.</p>')}
${part('truth', 'What they are not', '<p>The apps are not a bank, a doctor or an adviser. Estimates are called estimates. Suggestions come from written rules that you can read.</p>')}`);

  page('support.html', 'Support', 'Install an app, keep a copy of your data, fix a problem.', `<h1>How can we help?</h1>
<p class="plain__lead">Most things are fixed by closing the app fully and opening it again while you are online.</p>
${part('how-to-install', 'Put an app on your Home Screen', '<h3>iPhone and iPad</h3><p>Open the app in Safari, tap Share, then Add to Home Screen.</p><h3>Mac</h3><p>In Safari, choose File, then Add to Dock. In Chrome or Edge, click the install icon in the address bar.</p><h3>Android</h3><p>In Chrome, open the menu and tap Install app.</p>')}
${part('keep-a-copy', 'Keep a copy of your data', '<p>Your data is only on your device. If you lose the phone, or clear the browser’s site data, it is gone and we cannot bring it back.</p><p>Save a copy now and then from the app’s Settings, where it is offered, and keep it somewhere safe.</p>')}
${part('looks-old', 'The app looks old or stuck', '<ol><li>Close it fully and open it again while online.</li><li>Still stuck? Open the app’s address in your browser and reload the page.</li></ol><p><b>Do not clear site data to fix a problem.</b> That deletes everything you saved in the app.</p>')}
${part('pin', 'I forgot my VaultCap PIN', '<p>The vault cannot be opened without the PIN or a recovery option you set up earlier. We have no way in. If you saved a backup, you can restore it with the password you used for it.</p>')}
${part('erase', 'Erase everything', '<p>Open the app’s Settings and choose to erase or delete your data. This cannot be undone, so save a copy first if you might want it.</p>')}
${part('problem', 'Report a problem', `<p>Problems are reported on GitHub, where anyone can read them. Do not write anything private there. You need a free GitHub account.</p><ul>${live.map((a) => `<li${a.slug === 'deefoodie' ? ' id="deefoodie"' : ''}><a href="${issue(a.name)}">${esc(a.name)}</a>${a.privateBeta ? ' (private beta, invited people only)' : ''}</li>`).join('')}</ul>`)}`);

  page('privacy.html', 'Privacy', 'What stays on your device, what leaves it, and why.', `<h1>Privacy</h1>
<p class="plain__lead">Published by Capricorn Systems, Karachi, Pakistan. In force from 24 December 2026.</p>
${part('short', 'In short', '<p>We have no accounts, analytics, adverts or trackers in the apps or on this site. We do not sell data, and we do not hold a copy of what you write.</p>')}
${part('stays', 'What each app keeps, and what it asks the internet for', live.filter((a) => PRIVACY[a.slug]).map((a) => `<h3>${esc(a.name)}</h3><p>Stays on your device: ${esc(PRIVACY[a.slug].stays)}</p><ul>${PRIVACY[a.slug].network.map(([k, v]) => `<li>${esc(k)}. ${esc(v)}</li>`).join('')}</ul>`).join(''))}
${part('site', 'This website', '<p>The site and the apps are served by GitHub Pages. Like any web host, GitHub receives normal request details such as your IP address when a page loads.</p><p>The colour setting you choose here is remembered in your own browser.</p>')}
${part('samples', 'Sample data', '<p>Sample versions fill the app with made-up data in your own browser. The VaultCap sample opens with 123456. Do not put real secrets in a sample.</p>')}
${part('children', 'Children', '<p>This site is meant for people aged 13 and over. SoulCap is for adults, 18 and over.</p>')}
${part('changes', 'Changes and questions', '<p>If this page changes, the date at the top changes too. Questions go to <a href="/support.html">Support</a>.</p>')}`);

  page('terms.html', 'Terms', 'The terms for using this site and the apps.', `<h1>Terms of use</h1>
<p class="plain__lead">Last updated 24 December 2026.</p>
${part('risk', 'Using the apps', '<p>You use the apps and this site at your own risk. They are personal tools. They are not medical devices, banks or licensed advisers.</p>')}
${part('licence', 'Licence', '<p>Each app has its own licence in its GitHub repository.</p>')}
${part('advice', 'No professional advice', '<p>Nothing here is financial, medical, immigration or legal advice, and none of the apps is an emergency service. SoulCap offers calming exercises and a journal. It is not therapy and not a medical device.</p>')}
${part('backup', 'Your data, your backup', '<p>Keeping a copy of your data is your responsibility. We do not hold one.</p>')}
${part('samples', 'Sample data', '<p>Sample versions use made-up data. Do not store real secrets in them.</p>')}
${part('who', 'Who we are', '<p>Capricorn Systems, Karachi, Pakistan. Founded by Shamikh Ahmed. For problems, see <a href="/support.html">Support</a>.</p>')}`);

  const moved = (file, to, name) => writeFileSync(join(HUB, file), `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${to}"><title>${name} | Capricorn Systems</title><link rel="canonical" href="${BASE}${to}"></head>
<body><p><a href="${to}">Continue to ${name}</a></p></body></html>
`);
  moved('sovereignty.html', '/about.html', 'About');
  moved('solutions.html', '/apps/', 'All apps');
  moved('enterprise.html', '/pitch.html', 'the presentation');

  // app.html?a=<slug> and product.html?p=<slug> are old links that still exist in the wild.
  const slugs = APPS.map((a) => a.slug);
  for (const file of ['app.html', 'product.html']) {
    writeFileSync(join(HUB, file), `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>All apps | Capricorn Systems</title><link rel="canonical" href="${BASE}/apps/">
<script>var q=new URLSearchParams(location.search),s=(q.get('a')||q.get('p')||'').toLowerCase();location.replace(${JSON.stringify(slugs)}.indexOf(s)<0?'/apps/':'/apps/'+s+'/')</script></head>
<body><p><a href="/apps/">See every app</a></p></body></html>
`);
  }
  const rows = APPS.map((a) => `  ${a.slug}: { name: ${JSON.stringify(a.name)}, ver: '${versions[a.slug] || a.ver}', tagline: ${JSON.stringify(DESC[a.slug] || a.tagline)}${a.privateBeta ? ', privateBeta: true' : ''} },`);
  writeFileSync(join(HUB, 'js/products-data.js'), `/* Written by capricorn-lab/scripts/build-minisites.mjs. Do not edit here. */\nconst PRODUCTS = {\n${rows.join('\n')}\n};\n`);
}
