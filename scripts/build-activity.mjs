// Contribution rhythm: draws assets/activity/rhythm.svg (and -m for phones)
// from GitHub's own public data, and keeps the README's alt text in step.
//
// Data sources (no third-party services):
//   • calendar  GitHub GraphQL `contributionCalendar` when GITHUB_TOKEN is set
//               (CI), otherwise the public github.com/users/<u>/contributions
//               page (local runs, no token needed)
//
// If any request fails the script exits non-zero before writing anything,
// so a broken run can never replace good artwork with an empty one.
//
// Usage:  node scripts/build-activity.mjs   (GITHUB_USER defaults to ganesan33)
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { c, card, doc, esc, n, text } from './theme.mjs';

const USER = process.env.GITHUB_USER || 'ganesan33';
const TOKEN = process.env.GITHUB_TOKEN || '';
const headers = {
  'User-Agent': 'profile-activity-builder',
  Accept: 'application/vnd.github+json',
  ...(TOKEN && { Authorization: `Bearer ${TOKEN}` }),
};

async function getJSON(url, init = {}) {
  const res = await fetch(url, { headers, ...init });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${url}`);
  return res.json();
}

// ── Calendar ────────────────────────────────────────────────────────────────
const LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

async function calendarFromGraphQL() {
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{
    weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;
  const json = await getJSON('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { login: USER } }),
  });
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data.user.contributionsCollection.contributionCalendar.weeks
    .flatMap((w) => w.contributionDays)
    .map((d) => ({ date: d.date, count: d.contributionCount, level: LEVELS[d.contributionLevel] ?? 0 }));
}

async function calendarFromPage() {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'User-Agent': headers['User-Agent'] } });
  if (!res.ok) throw new Error(`${res.status} fetching contributions page`);
  const html = await res.text();
  const cells = new Map();
  for (const m of html.matchAll(/<td[^>]*?data-date="([\d-]+)"[^>]*?id="([^"]+)"[^>]*?data-level="(\d)"/g))
    cells.set(m[2], { date: m[1], level: +m[3], count: 0 });
  for (const m of html.matchAll(/<tool-tip[^>]*?for="([^"]+)"[^>]*>([^<]*)</g)) {
    const c = cells.get(m[1]);
    const n = m[2].match(/^(\d[\d,]*) contribution/);
    if (c && n) c.count = +n[1].replace(/,/g, '');
  }
  if (cells.size < 300) throw new Error(`contributions page parse failed (${cells.size} days)`);
  return [...cells.values()].sort((a, b) => a.date.localeCompare(b.date));
}

// ── Stats ───────────────────────────────────────────────────────────────────
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthOf = (date) => MONTHS[+date.slice(5, 7) - 1];

function stats(days) {
  const total = days.reduce((s, d) => s + d.count, 0);
  const active = days.filter((d) => d.count > 0).length;
  let longest = 0, run = 0;
  for (const d of days) { run = d.count > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
  const byMonth = new Map();
  for (const d of days) {
    const k = d.date.slice(0, 7);
    byMonth.set(k, (byMonth.get(k) || 0) + d.count);
  }
  const [bestKey, bestCount] = [...byMonth].sort((a, b) => b[1] - a[1])[0];
  return { total, active, longest, busiest: { label: `${monthOf(bestKey + '-01')} ${bestKey.slice(0, 4)}`, count: bestCount } };
}

// ── Drawing ─────────────────────────────────────────────────────────────────
// The year as a block of pins, one for every day, seen from the front and slightly above.
// Taller means more contributions, and the busiest day is orange. Phones get the last half year.
function render(days, s, phone) {
  const W = phone ? 600 : 1200, pad = phone ? 30 : 48;
  const lead = new Date(days[0].date + 'T00:00:00Z').getUTCDay();
  const grid = [...Array(lead).fill(null), ...days];
  let weeks = [];
  for (let i = 0; i < grid.length; i += 7) weeks.push(grid.slice(i, i + 7));
  if (phone) weeks = weeks.slice(-26);
  const sx = 7, sy = 9; // how far each weekday steps back
  const step = (W - pad * 2 - sx * 6) / weeks.length, w = step * 0.8, dx = sx * 0.8, dy = sy * 0.8;
  const shown = weeks.flat().filter(Boolean), max = Math.max(1, ...shown.map((d) => d.count));
  const best = shown.find((d) => d.count === max), high = phone ? 120 : 130;

  const figures = [[s.total.toLocaleString('en-US'), phone ? 'contributions' : 'contributions in the last year'], [String(s.active), 'active days'], [`${s.longest} days`, 'longest streak']];
  let b = '';
  figures.forEach(([v, k], i) => {
    const x = phone ? pad + [0, 325, 325][i] : pad + i * 290, y = pad + 32 + (phone && i === 2 ? 92 : 0);
    b += text(x, y, v, { size: phone && !i ? 60 : 42, font: 'sansb' }) + text(x, y + (phone && !i ? 36 : 30), k, { size: phone ? 26 : 19, fill: c.soft });
  });

  const base = pad + (phone ? 185 : 70) + high + sy * 6;
  const tops = ['#1b1f25', '#59616c', '#8f969f', '#c4c7ca', '#f1f0ec'];
  for (let r = 6; r >= 0; r--) weeks.forEach((week, i) => {
    const d = week[r];
    if (!d) return;
    const h = d.count ? 7 + Math.sqrt(d.count / max) * high : 3, x = pad + i * step + r * sx, y = base - r * sy;
    const hot = d === best, top = hot ? c.hot : tops[d.level], front = hot ? '#b8330b' : d.count ? '#30353c' : '#13161a', side = hot ? '#7d2307' : d.count ? '#1d2126' : '#0f1114';
    b += `<path fill="${front}" d="M${n(x)} ${n(y)}v${n(-h)}h${n(w)}v${n(h)}z"/><path fill="${side}" d="M${n(x + w)} ${n(y)}v${n(-h)}l${n(dx)} ${n(-dy)}v${n(h)}z"/><path fill="${top}" d="M${n(x)} ${n(y - h)}h${n(w)}l${n(dx)} ${n(-dy)}h${n(-w)}z"/>`;
  });
  let last = '', lastX = -99;
  weeks.forEach((week, i) => {
    const m = monthOf(week.find(Boolean).date), x = pad + i * step;
    if (m !== last && x - lastX > (phone ? 70 : 55) && x < W - pad - 50) { b += text(x, base + 30, m, { size: phone ? 25 : 17, fill: c.soft }); lastX = x; }
    last = m;
  });
  const H = Math.round(base + 30 + pad - 12);
  return doc(W, H, 'Contributions, day by day', card(W, H) + b);
}

function altText(s, range) {
  return `Contribution rhythm, ${range}: ${s.total} public contributions over ${s.active} active days; longest streak ${s.longest} days; busiest month ${s.busiest.label} with ${s.busiest.count}.`;
}

// ── Main ────────────────────────────────────────────────────────────────────
const days = TOKEN ? await calendarFromGraphQL() : await calendarFromPage();
const today = new Date().toISOString().slice(0, 10);
const span = days.filter((d) => d.date <= today);
const s = stats(span);

await mkdir(new URL('../assets/activity/', import.meta.url), { recursive: true });
for (const phone of [false, true])
  await writeFile(new URL(`../assets/activity/rhythm${phone ? '-m' : ''}.svg`, import.meta.url), render(span, s, phone));

// Keep the README's alt text in step with the numbers in the image.
const readmeURL = new URL('../README.md', import.meta.url);
const readme = await readFile(readmeURL, 'utf8');
const range = `${monthOf(span[0].date)} ${span[0].date.slice(0, 4)} — ${monthOf(span.at(-1).date)} ${span.at(-1).date.slice(0, 4)}`;
const next = readme
  .replace(/(src="assets\/activity\/rhythm\.svg"[^>]*alt=")[^"]*/, `$1${esc(altText(s, range))}`);
if (next !== readme) await writeFile(readmeURL, next);

console.log(JSON.stringify({ source: TOKEN ? 'graphql' : 'page', days: span.length, ...s }, null, 1));
