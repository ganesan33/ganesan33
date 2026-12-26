// Draws the buttons and the skills strip, and writes README.md. No dependencies: node scripts/build-static.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { c, card, doc, esc, icon, n, text, width } from './theme.mjs';
import { person, projects, skills, work } from './content.mjs';

const root = new URL('../', import.meta.url);
const save = (f, s) => writeFileSync(new URL(f, root), s);
mkdirSync(new URL('assets/', root), { recursive: true });

for (const phone of [false, true]) {
  const per = phone ? 4 : 8, W = phone ? 600 : 1200, pad = phone ? 14 : 30, cw = (W - pad * 2) / per, rowH = phone ? 128 : 112, size = phone ? 42 : 34;
  const H = 16 + rowH * Math.ceil(skills.length / per);
  let out = card(W, H);
  skills.forEach(([name, id], i) => {
    const x = pad + (i % per + 0.5) * cw, y = 28 + Math.floor(i / per) * rowH;
    out += icon(id, n(x - size / 2), y, size) + text(x, y + size + 30, phone ? name.replace('Azure DevOps', 'DevOps') : name, { size: phone ? 25 : 18, fill: c.soft, anchor: 'middle' });
  });
  save(`assets/skills${phone ? '-m' : ''}.svg`, doc(W, H, 'Skills', out));
}

const buttons = [['portfolio', 'See the full portfolio', person.site], ['blog', 'Tech blog', person.blog], ['linkedin', 'LinkedIn', person.linkedin], ['email', 'Email', `mailto:${person.email}`]];
// Phones get one wide button and three equal ones under it, so the block has straight edges.
const button = (label, w, first, size = 17) => `<rect width="${w}" height="46" rx="10" fill="${first ? '#b8330b' : '#30353c'}"/><rect width="${w}" height="42" rx="10" fill="${first ? c.hot : '#1b1f25'}"/>` + text(w / 2, 27, label, { size, font: 'sansb', fill: first ? '#120400' : c.ink, anchor: 'middle' });
buttons.forEach(([id, label], i) => {
  const w = Math.round(width(label, 17, 'sansb') + 40), pw = i ? 82 : 266;
  save(`assets/button-${id}.svg`, doc(w, 46, label, button(label, w, !i)));
  save(`assets/button-${id}-m.svg`, doc(pw, 54, label, `<g transform="translate(0 8)">${button(label.replace('Tech blog', 'Blog'), pw, !i, i ? 15.5 : 18)}</g>`));
});

// A picture with its own phone version. `scale` is how many image pixels make one page pixel on a computer.
const both = (file, scale, alt, ext = 'webp') => `<picture><source media="(max-width: 600px)" srcset="assets/${file}-m.${ext}"><source srcset="assets/${file}.${ext} ${scale}x"><img src="assets/${file}.${ext}" alt="${esc(alt)}"></picture>`;

const old = readFileSync(new URL('README.md', root), 'utf8');
const alt = old.match(/alt="(Contribution rhythm[^"]*)"/)?.[1] ?? 'Contribution rhythm';

save('README.md', `<!-- Written by scripts/build-static.mjs from scripts/content.mjs. Edit those, not this file. -->

<a href="${person.site}">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/hero-still.webp">
  <source media="(max-width: 600px)" srcset="assets/hero-m.webp">
  <img src="assets/hero.webp" width="100%" alt="${esc(`${person.name}. ${person.line} ${person.now}`)}">
</picture>
</a>

<p align="center">
${buttons.map(([id, label, url]) => `<a href="${url}">${both(`button-${id}`, 1.1, label, 'svg')}</a>`).join('&nbsp;\n')}
</p>

<p align="center">
${projects.map((p) => `<a href="${p.link}">${both(p.id, (675 / 276).toFixed(3), p.alt)}</a>`).join('\n')}
</p>

<p>
<picture>
  <source media="(max-width: 600px)" srcset="assets/skills-m.svg">
  <img src="assets/skills.svg" width="100%" alt="${esc(`Skills: ${skills.map(([s]) => s).join(', ')}.`)}">
</picture>
</p>

<p>
<picture>
  <source media="(max-width: 600px)" srcset="assets/activity/rhythm-m.svg">
  <img src="assets/activity/rhythm.svg" width="100%" alt="${alt}">
</picture>
</p>

<p align="center">
${work.map((p) => `<a href="${p.link}">${both(p.id, (920 / 416).toFixed(3), p.alt)}</a>`).join('\n')}
</p>

<a href="mailto:${person.email}">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/talk-still.webp">
  <source media="(max-width: 600px)" srcset="assets/talk-m.webp">
  <img src="assets/talk.webp" width="100%" alt="${esc(`Get in touch, for projects and collaboration: ${person.email}`)}">
</picture>
</a>
`);
