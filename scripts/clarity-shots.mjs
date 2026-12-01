// [pol-clarity] Screenshots of mission step types as they start and while they run, for judging
// whether a first-time player can tell what to do, how it is going and why it failed.
//   BASE=http://localhost:5222/ OUT=shots node scripts/clarity-shots.mjs n2:n2Chase n7:n7Tail ...
// Each argument is night:stepId[:holdKey]. The run jumps to the step (?at=), skips the radio, saves
// <step>-a.jpg a moment in, then holds the key (default w: drive or run forward) and saves
// <step>-b.jpg. SPLIT=1 adds a scripted second player (split screen).
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const base = process.env.BASE ?? 'http://localhost:5222/';
const out = process.env.OUT ?? 'clarity-shots';
const wait = Number(process.env.WAIT ?? 3500);
const hold = Number(process.env.HOLD ?? 7000);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--mute-audio', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
// Every run is a first-time player: the save (and so the one-time tips it remembers) starts empty.
await page.addInitScript(() => { try { localStorage.removeItem('gotham-progress-v1'); } catch { /* no storage */ } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
const skip = () => page.evaluate(() => { const G = window.__game; if (G?.cinematic?.active) G.cinematic.skip(); if (G?.radio?.playing) G.radio.skip(); if (G?.comic?.playing) G.comic.skip(); });
async function idle(ms) { const end = Date.now() + ms; while (Date.now() < end) { await skip(); await page.waitForTimeout(400); } }

for (const arg of process.argv.slice(2)) {
  const [night, id, key = 'w'] = arg.split(':');
  const split = process.env.SPLIT ? '&p2=bot' : '';
  await page.goto(`${base}?new=1&night=${night}&at=${id}&god=1&q=potato${split}${process.env.EXTRA ?? ''}`);
  await page.waitForFunction(() => window.__game?.state?.ready && window.__game.state.frame > 20, null, { timeout: 120000 });
  await page.waitForFunction(() => window.__game?.flow?.objectives?.step, null, { timeout: 60000 });
  await page.mouse.click(640, 360);
  await idle(wait);
  await page.screenshot({ path: `${out}/${id}-a.jpg`, type: 'jpeg', quality: 70 });
  if (key !== '-') await page.keyboard.down(key === 'w' ? 'KeyW' : key);
  await idle(hold);
  await page.screenshot({ path: `${out}/${id}-b.jpg`, type: 'jpeg', quality: 70 });
  if (key !== '-') await page.keyboard.up(key === 'w' ? 'KeyW' : key);
  if (process.env.LONG) { await idle(Number(process.env.LONG)); await page.screenshot({ path: `${out}/${id}-c.jpg`, type: 'jpeg', quality: 70 }); }
  const st = await page.evaluate(() => { const G = window.__game; return { step: G.flow.objectives.step?.id, mode: G.flow.mode, vehicle: G.vehicles?.active?.kind ?? null }; });
  console.log(arg, JSON.stringify(st));
}
if (errors.length) console.log('ERRORS', errors.slice(0, 10));
await browser.close();
