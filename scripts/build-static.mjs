// Draws the buttons and the skills strip, and writes README.md. No dependencies: node scripts/build-static.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { c, card, doc, esc, icon, n, text, width } from './theme.mjs';
import { person, projects, skills, work } from './content.mjs';

const root = new URL('../', import.meta.url);
const save = (f, s) => writeFileSync(new URL(f, root), s);
mkdirSync(new URL('assets/', root), { recursive: true });

for (const phone of [false, true]) {
  const per = phone ? 4 : 8, W = phone ? 600 : 1200, pad = phone ? 14 : 30, cw = (W - pad * 2) / per, rowH = phone ? 118 : 112, size = phone ? 36 : 34;
  const H = 16 + rowH * Math.ceil(skills.length / per);
  let out = card(W, H);
  skills.forEach(([name, id], i) => {
    const x = pad + (i % per + 0.5) * cw, y = 28 + Math.floor(i / per) * rowH;
    out += icon(id, n(x - size / 2), y, size) + text(x, y + size + 30, name, { size: phone ? 20 : 18, fill: c.soft, anchor: 'middle' });
  });
  save(`assets/skills${phone ? '-m' : ''}.svg`, doc(W, H, 'Skills', out));
}

const buttons = [['portfolio', 'See the full portfolio', person.site], ['blog', 'Tech blog', person.blog], ['linkedin', 'LinkedIn', person.linkedin], ['email', 'Email', `mailto:${person.email}`]];
buttons.forEach(([id, label], i) => {
  const w = Math.round(width(label, 17, 'sansb') + 40);
  save(`assets/button-${id}.svg`, doc(w, 46, label, `<rect width="${w}" height="46" rx="10" fill="${i ? '#30353c' : '#b8330b'}"/><rect width="${w}" height="42" rx="10" fill="${i ? '#1b1f25' : c.hot}"/>` + text(w / 2, 27, label, { size: 17, font: 'sansb', fill: i ? c.ink : '#120400', anchor: 'middle' })));
});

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
${buttons.map(([id, label, url]) => `<a href="${url}"><img src="assets/button-${id}.svg" height="42" alt="${label}"></a>`).join('&nbsp;\n')}
</p>

<p align="center">
${projects.map((p) => `<a href="${p.link}"><img src="assets/${p.id}.webp" width="276" alt="${esc(p.alt)}"></a>`).join('\n')}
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
${work.map((p) => `<a href="${p.link}"><img src="assets/${p.id}.webp" width="416" alt="${esc(p.alt)}"></a>`).join('\n')}
</p>

<a href="mailto:${person.email}">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/talk-still.webp">
  <source media="(max-width: 600px)" srcset="assets/talk-m.webp">
  <img src="assets/talk.webp" width="100%" alt="${esc(`Get in touch, for projects and collaboration: ${person.email}`)}">
</picture>
</a>
`);
