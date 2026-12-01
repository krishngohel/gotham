// Films the hero in the air (falls, jumps, drops off a roof edge, after a grapple boost, after a
// glide, landings) from a side camera that tracks him, one contact sheet per move:
// <outDir>/<kit>-<move>.png, plus the clip and state on every frame in <outDir>/<kit>-log.txt.
// usage: node scripts/fall-film.mjs <url> <outDir> <kit> [move ...]   (muted; kit: m, f, robin, ...)
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const [url, out, kit = 'm', ...only] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--mute-audio', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(url + (url.includes('?') ? '&' : '?') + `fight=test&god=1&suit=${kit}`);
await p.waitForFunction(() => window.__game?.state?.ready && window.__game.state.frame > 30 && window.__game.hero, null, { timeout: 120000 });
for (let i = 0; i < 25; i++) { await p.evaluate(() => { const G = window.__game; G.cinematic?.active && G.cinematic.skip(); G.comic?.playing && G.comic.skip(); G.radio?.playing && G.radio.skip(); }); await p.waitForTimeout(150); }
await p.mouse.click(640, 360); await p.waitForTimeout(200);
await p.evaluate(() => {
  const G = window.__game;
  const st = document.createElement('style'); st.textContent = 'body > *:not(canvas) { visibility: hidden !important; }'; document.head.appendChild(st);
  const cam = G.camera, render = G.renderer.render.bind(G.renderer);
  window.__cam = null;
  G.renderer.render = (s, c) => {
    const k = window.__cam;
    if (c === cam && k) {
      const h = G.hero.pos, yaw = k.yaw ?? G.hero.bat.yaw, fx = Math.sin(yaw), fz = Math.cos(yaw), rx = -fz, rz = fx;
      cam.position.set(h.x + rx * k.side - fx * k.back, h.y + k.up, h.z + rz * k.side - fz * k.back);
      cam.lookAt(h.x, h.y + (k.look ?? 1), h.z); cam.fov = 45; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    return render(s, c);
  };
});
const clear = () => p.evaluate(() => { const G = window.__game; for (const e of [...G.combat.enemies]) G.despawn(e); G.combat.setEnemies([]); });
const place = (x, y, z, yaw) => p.evaluate(([x, y, z, yaw]) => { const G = window.__game; G.vehicles?.active && G.vehicles.exit(); G.hero.control = null; G.hero.teleport({ x, y, z }, yaw); G.hero.bat.face(yaw); G.follow.snapBehind(yaw); }, [x, y, z, yaw]);
const cam = (c) => p.evaluate((c) => { window.__cam = c; }, c);
const log = [];
async function film(move, n, ms, act) {
  const files = [];
  if (act) act();
  for (let i = 0; i < n; i++) {
    await p.waitForTimeout(ms);
    const f = `${out}/${kit}-${move}-${String(i).padStart(2, '0')}.png`;
    const info = await p.evaluate(() => { const h = window.__game.hero; return `${h.state} ${h.control?.name ?? '-'} ${h.bat.animator.currentName} vy=${h.vel.y.toFixed(1)} y=${h.pos.y.toFixed(1)} tilt=${h.bat.tilt.rotation.x.toFixed(2)}`; });
    await p.screenshot({ path: f, clip: { x: 280, y: 0, width: 720, height: 720 } });
    log.push(`${move} ${i} ${info}`);
    files.push(f);
  }
  try {
    execFileSync('python', ['-c', `
import sys
from PIL import Image, ImageDraw
fs=sys.argv[2:]; ims=[Image.open(f).resize((300,300)) for f in fs]
cols=min(6,len(ims)); rows=(len(ims)+cols-1)//cols
m=Image.new('RGB',(300*cols,300*rows),'white'); d=ImageDraw.Draw(m)
for i,im in enumerate(ims): m.paste(im,((i%cols)*300,(i//cols)*300)); d.text(((i%cols)*300+4,(i//cols)*300+4),str(i),fill='yellow')
m.save(sys.argv[1])`, `${out}/${kit}-${move}.png`, ...files]);
  } catch { /* the frames stay */ }
  console.log(kit, move, 'filmed');
}
const ROOF = [6, 42.2, 10];
// The roof edge straight ahead of ROOF facing -z: the first spot where the ground drops away.
const edge = () => p.evaluate(([x, y, z]) => { const c = window.__game.world.collision; for (let d = 0; d < 60; d += 0.25) { const g = c.groundBelow(x, y + 1, z - d, 0.2); if (g < y - 3) return d; } return null; }, ROOF);

const MOVES = {
  fall: async () => { await clear(); await place(ROOF[0], 90, ROOF[2], Math.PI); await cam({ side: 4.5, up: 0.6, back: 0, look: 0.9 }); await film('fall', 12, 150); },
  fallBack: async () => { await clear(); await place(ROOF[0], 90, ROOF[2], Math.PI); await cam({ side: 2.2, up: 0.8, back: 3.8, look: 0.9 }); await film('fallBack', 6, 220); },
  fallMove: async () => { await clear(); await place(ROOF[0], 90, ROOF[2], Math.PI); await cam({ side: 4.5, up: 0.6, back: 0, look: 0.9 }); await film('fallMove', 12, 150, async () => { await p.keyboard.down('KeyW'); await p.waitForTimeout(2200); await p.keyboard.up('KeyW'); }); },
  walkOff: async () => {
    await clear(); const d = await edge();
    await place(ROOF[0], ROOF[1], ROOF[2] - Math.max(0, (d ?? 3) - 2.5), Math.PI); await p.waitForTimeout(300);
    await cam({ side: 4.5, up: 0.8, back: 0, look: 0.6 });
    await film('walkOff', 14, 110, async () => { await p.keyboard.down('KeyW'); await p.waitForTimeout(900); await p.keyboard.up('KeyW'); });
  },
  jump: async () => { await clear(); await place(...ROOF, Math.PI); await p.waitForTimeout(400); await cam({ side: 4.5, up: 0.8, back: 0, look: 1.2 }); await film('jump', 12, 90, async () => { await p.keyboard.press('Space'); }); },
  runJump: async () => { await clear(); await place(...ROOF, Math.PI); await p.waitForTimeout(400); await cam({ side: 4.5, up: 0.8, back: 0, look: 1.2 }); await film('runJump', 12, 90, async () => { await p.keyboard.down('KeyW'); await p.waitForTimeout(450); await p.keyboard.press('Space'); await p.waitForTimeout(900); await p.keyboard.up('KeyW'); }); },
  // The grapple boost's exit, as hero.js plays it: up and out over the ledge.
  boost: async () => {
    await clear(); await place(ROOF[0], 60, ROOF[2], Math.PI); await cam({ side: 4.5, up: 0.6, back: 0, look: 0.9 });
    await film('boost', 14, 110, () => p.evaluate(() => { const h = window.__game.hero; h.state = 'air'; h.stateT = 0; h.grounded = false; h.airT = 0.3; h.vel.set(0, 15, -9); const a = h.bat.animator; const swing = h.trav.style === 'acrobat'; a.play(swing && a.has('Acro_FlipRun') ? 'Acro_FlipRun' : 'NinjaJump_Start', { once: true, fade: 0.05 }); }));
  },
  glideOff: async () => {
    await clear(); await place(ROOF[0], 75, ROOF[2], Math.PI); await p.evaluate(() => { window.__game.hero.vel.set(0, 0, -12); }); await cam({ side: 4.5, up: 0.6, back: 0, look: 0.9 });
    await film('glideOff', 14, 130, async () => { await p.waitForTimeout(250); await p.keyboard.down('Space'); await p.waitForTimeout(1100); await p.keyboard.up('Space'); });
  },
  land: async () => { await clear(); await place(ROOF[0], 58, ROOF[2], Math.PI); await cam({ side: 4.5, up: 0.9, back: 0, look: 0.6 }); await film('land', 14, 80); },
  hop: async () => { await clear(); await place(ROOF[0], 46, ROOF[2], Math.PI); await cam({ side: 4.5, up: 0.9, back: 0, look: 0.6 }); await film('hop', 12, 70); },
};
// clip:<Name> plays one clip in place, slowed down (the hero held in the air for air clips).
for (const name of only.filter((n) => n.startsWith('clip:'))) {
  const clip = name.slice(5);
  MOVES[name] = async () => {
    await clear(); await place(ROOF[0], /Fall|Jump_Loop|Idle_Loop/.test(clip) ? 50 : ROOF[1], ROOF[2], Math.PI); await cam({ side: 3.4, up: 1.0, back: 0.6, look: 1.0 });
    await film(clip, 4, 300, () => p.evaluate((c) => { const G = window.__game, h = G.hero; const y = h.pos.y; let t = 0; h.control = { name: 'film', update(dt) { t += dt; h.pos.y = y; h.vel.set(0, 0, 0); return t > 9; } }; h.bat.animator.play(c, { once: !/Loop/.test(c), timeScale: 0.3, fade: 0.05 }); }, clip));
    await cam({ side: 1.2, up: 1.0, back: -3.4, look: 1.0 });
    await film(clip + '-front', 4, 300);
  };
}
for (const [name, fn] of Object.entries(MOVES)) { if (only.length && !only.includes(name)) continue; try { await fn(); } catch (e) { console.log(name, 'failed:', e.message.split('\n')[0]); } }
writeFileSync(`${out}/${kit}-log.txt`, log.join('\n') + '\n');
await b.close();
