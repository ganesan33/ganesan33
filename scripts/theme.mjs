// Colours and drawing helpers shared by every picture in this repository.
// GitHub shows these SVGs through <img>, where web fonts and scripts do not load,
// so every letter is drawn as an outline from glyphs.json (Archivo, OFL).
import { readFileSync } from 'node:fs';

const load = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
const glyphs = JSON.parse(load('./glyphs.json'));

export const c = { bg: '#0b0d10', line: '#23272e', ink: '#f1f0ec', soft: '#9aa0a9', hot: '#ff4a12' };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const n = (v) => +v.toFixed(1);

const FACE = { sans: 's', sansb: 'b' };
export function width(str, size, font = 'sans') {
  return [...str].reduce((a, ch) => a + (glyphs[font][ch] ?? glyphs[font]['?'])[0], 0) * size / 1000;
}
export function wrap(str, max, size, font = 'sans') {
  const out = [];
  let line = '';
  for (const word of str.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && width(next, size, font) > max) { out.push(line); line = word; } else line = next;
  }
  return [...out, line];
}

let used = new Map();
export function text(x, y, str, { size = 22, font = 'sans', fill = c.ink, anchor = 'start', cls = '' } = {}) {
  const w = width(str, size, font);
  const left = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x;
  let at = 0, body = '';
  for (const ch of str) {
    const [adv, d] = glyphs[font][ch] ?? glyphs[font]['?'];
    if (d) {
      const id = FACE[font] + ch.codePointAt(0).toString(36);
      used.set(id, d);
      body += `<use href="#${id}"${at ? ` x="${at}"` : ''}/>`;
    }
    at += adv;
  }
  return `<g${cls && ` class="${cls}"`} fill="${fill}" transform="translate(${n(left)} ${n(y)}) scale(${size / 1000})">${body}</g>`;
}
export const lines = (x, y, arr, { lead = 1.45, ...o } = {}) =>
  arr.map((l, i) => text(x, y + i * (o.size ?? 22) * lead, l, o)).join('');

const icons = Object.fromEntries([...load('./icons.svg').matchAll(/<symbol id="([^"]+)"[^>]*>([\s\S]*?)<\/symbol>/g)].map((m) => [m[1], m[2]]));
export const icon = (name, x, y, size, fill = c.ink) => `<g fill="${fill}" transform="translate(${x} ${y}) scale(${size / 24})">${icons[name]}</g>`;

export function doc(w, h, title, body) {
  const defs = [...used].map(([id, d]) => `<path id="${id}" d="${d}"/>`).join('');
  used = new Map();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${esc(title)}</title><defs>${defs}</defs>${body}</svg>\n`;
}
export const card = (w, h) => `<rect width="${w}" height="${h}" rx="20" fill="${c.bg}"/>`;
