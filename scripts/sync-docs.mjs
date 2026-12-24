#!/usr/bin/env node
/**
 * Writes the top of each app's README and its PRESENTATION.md from the same words as the deck,
 * so versions and claims cannot drift. Run after `build-decks.mjs`.
 *   node scripts/sync-docs.mjs [slug…]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DECKS } from './minisite/deck-copy.mjs';
import { DESC, DISCLAIMER, PRIVACY } from './minisite/facts.mjs';

const APPS = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const START = '<!-- capricorn:top (written by capricorn-lab/scripts/sync-docs.mjs) -->';
const END = '<!-- /capricorn:top -->';
const only = process.argv.slice(2);

for (const [slug, d] of Object.entries(DECKS)) {
  if (only.length && !only.includes(slug)) continue;
  const repo = join(APPS, d.repo);
  const root = d.root ? `${d.root}/` : '';
  const version = JSON.parse(readFileSync(join(repo, 'VERSION.json'), 'utf8')).version;
  const priv = slug === 'ledgercap';
  const live = `https://shamikhahmed.github.io/${d.repo}/`;
  // build-decks numbers the pictures in the order the slides use them.
  const pics = readdirSync(join(repo, root, 'assets/pitch')).filter((f) => /^\d+\.webp$/.test(f));
  const titles = d.features.flatMap((f) => f.shots.map(() => f.title));
  const shots = pics.slice(0, Math.min(4, titles.length)).map((f, i) => [titles[i], f]);
  const desc = DESC[slug] || d.lead || '';
  const extra = desc && desc.split(' ').slice(-3).join() !== d.line.split(' ').slice(-3).join() ? ` ${desc}` : '';
  const links = priv ? 'Private beta. Not published on the web.' : `[Open ${d.repo}](${live}) · [Presentation](${live}pitch.html) · [Example days](https://shamikhahmed.github.io/apps/${slug}/)`;
  const legal = DISCLAIMER[slug];

  const top = [START, `# ${d.repo}`, '', `**${d.line}**${extra}`, '', `![${d.object}](${root}assets/pitch/object.webp)`, '',
    `**Version:** ${version} · ${links}`, '',
    shots.length ? `<p>${shots.map(([t, p]) => `<img src="${root}assets/pitch/${p}" alt="${t.replace(/"/g, '&quot;')}" width="200">`).join(' ')}</p>\n` : '',
    'Pictures show made-up sample data.', ...(legal ? ['', legal] : []), '', END].join('\n');

  const file = join(repo, 'README.md');
  const old = readFileSync(file, 'utf8');
  const cut = old.includes(END) ? old.slice(old.indexOf(END) + END.length) : `\n\n${old.slice(Math.max(0, old.search(/^## /m)))}`;
  writeFileSync(file, top + cut);

  const p = PRIVACY[slug];
  const pres = [`# ${d.repo} presentation`, '', `**${d.line}**${extra}`, '',
    `The slides are in [pitch.html](${existsSync(join(repo, 'docs/PRESENTATION.md')) ? '../' : ''}${root}pitch.html). They are made by \`capricorn-lab/scripts/build-decks.mjs\`. Change the words there, not here.`, '',
    '## Why', '', d.problem, '', '## What it does', '', ...d.features.flatMap((f) => [`**${f.title}** ${f.text}`, '']),
    ...(p ? ['## What happens to your data', '', `Stays on your device: ${p.stays}`, '', 'May leave it:', '', ...p.network.map(([n, t]) => `- ${n}. ${t}`), ''] : []),
    ...(legal ? [legal, ''] : [])].join('\n');
  const target = existsSync(join(repo, 'docs/PRESENTATION.md')) ? 'docs/PRESENTATION.md' : 'PRESENTATION.md';
  writeFileSync(join(repo, target), pres);
  console.log(`✓ ${d.repo} ${version} (${shots.length} pictures, ${target})`);
}
