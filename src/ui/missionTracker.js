// [pol-clarity] The mission tracker: one small card per player view, in the column under the
// objective caption (src/ui/hudLayout.js: "the current job card"), that says how the step in play
// is going while it runs: a chase's rams and the distance to the quarry, a tail's distance band,
// the police search, people freed against a clock. The caption above it says WHAT to do; this card
// says HOW IT IS GOING. Same look as the open world's job card (src/openworld/ui/owHud.js): paper,
// ink border, a Bangers title, the clock on the right, word labels on every meter (text, not
// colour, carries the meaning; a bad meter is also striped).
//
//   const t = createMissionTracker(hudEl)
//   t.set(state | null)
//   state: { title, timer ('1:05'), text, tone ('ok'|'warn'|'bad'), pips: [done, of],
//            meters: [{ value 0..1, label, tone, window: [lo, hi], cursor 0..1 }] (at most two) }
// Cheap: every write is diffed, so a step can call set() every frame.
// [verify] a11y: font sizes here scale with --a11y-text (settings.access.textSize).
const CSS = `
.mtrack{display:none;width:min(300px,44vw);background:#efe6cf;border:3px solid #0b0b12;box-shadow:4px 4px 0 #0b0b12;padding:6px 10px 8px;transform:rotate(-0.6deg);font-family:'Patrick Hand SC','Comic Sans MS',sans-serif;color:#1a1a22;pointer-events:none}
.mtrack.show{display:block}
.mtrack.warn{background:#f6d58a}
.mtrack.bad{background:#f2b3a8;animation:mtrack-shake .5s ease-in-out 2}
.mtrack .mt-head{display:flex;align-items:baseline;gap:8px}
.mtrack .mt-title{flex:1;font-family:'Bangers',Impact,sans-serif;font-size:calc(20px * var(--a11y-text, 1));letter-spacing:1px;color:#0b0b12;line-height:1.05}
.mtrack .mt-timer{font-family:'Bangers',Impact,sans-serif;font-size:calc(22px * var(--a11y-text, 1));letter-spacing:1px;color:#0b0b12}
.mtrack .mt-timer.low{color:#c8323c}
.mtrack .mt-pips{display:flex;gap:5px;margin-top:4px}
.mtrack .mt-pip{width:18px;height:18px;border:2.5px solid #0b0b12;background:#fffdf5;transform:rotate(45deg) scale(.8)}
.mtrack .mt-pip.on{background:#c8323c}
.mtrack .mt-text{font-size:calc(17px * var(--a11y-text, 1));line-height:1.15;margin-top:3px}
.mtrack .mt-meter{position:relative;height:14px;border:2px solid #0b0b12;background:#fffdf5;margin-top:6px}
.mtrack .mt-fill{position:absolute;left:0;top:0;bottom:0;background:#f2c94c}
.mtrack .mt-meter.warn .mt-fill{background:#f08a24}
.mtrack .mt-meter.bad .mt-fill{background:repeating-linear-gradient(45deg,#c8323c 0 6px,#8a1a22 6px 12px)}
.mtrack .mt-meter.ok .mt-fill{background:#7dbf5a}
.mtrack .mt-win{position:absolute;top:-2px;bottom:-2px;border:2px solid #0b0b12;background:rgba(125,200,90,.55)}
.mtrack .mt-cur{position:absolute;top:-6px;bottom:-6px;width:4px;margin-left:-2px;background:#0b0b12}
.mtrack .mt-label{position:absolute;left:4px;top:0;font-family:'Bangers',Impact,sans-serif;font-size:calc(11px * var(--a11y-text, 1));letter-spacing:1px;color:#0b0b12;line-height:12px}
@keyframes mtrack-shake{25%{transform:rotate(-0.6deg) translateX(-3px)}75%{transform:rotate(-0.6deg) translateX(3px)}}
.a11y-reduced-motion .mtrack.bad{animation:none}
.hud.split .mtrack{width:min(260px,44cqw)}
.hud.split .mtrack .mt-text{font-size:calc(15px * var(--a11y-text, 1))}
`;
let styled = false;
const clamp01 = (v) => Math.max(0, Math.min(1, Number(v) || 0));

export function createMissionTracker(hudEl) {
  if (!styled && typeof document !== 'undefined') { styled = true; const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); }
  const el = document.createElement('div');
  el.className = 'mtrack';
  el.innerHTML = '<div class="mt-head"><span class="mt-title"></span><span class="mt-timer"></span></div><div class="mt-pips"></div><div class="mt-text"></div>'
    + '<div class="mt-meter"><div class="mt-fill"></div><div class="mt-win"></div><div class="mt-cur"></div><div class="mt-label"></div></div>'
    + '<div class="mt-meter"><div class="mt-fill"></div><div class="mt-win"></div><div class="mt-cur"></div><div class="mt-label"></div></div>';
  // Under the caption, after the chips and the goal ahead (the job card's place in the column).
  (hudEl.querySelector?.(':scope > .hud-under') ?? hudEl).appendChild(el);
  const q = (s) => el.querySelector(s);
  const title = q('.mt-title'), timer = q('.mt-timer'), pips = q('.mt-pips'), text = q('.mt-text');
  const meters = [...el.querySelectorAll('.mt-meter')].map((m) => ({ m, fill: m.querySelector('.mt-fill'), win: m.querySelector('.mt-win'), cur: m.querySelector('.mt-cur'), label: m.querySelector('.mt-label'), key: '' }));
  const txt = (n, v) => { v = v ?? ''; if (n.textContent !== v) n.textContent = v; };
  const disp = (n, on) => { const v = on ? '' : 'none'; if (n.style.display !== v) n.style.display = v; };
  let shown = false, tone = '', pipKey = '';
  return {
    el,
    set(s) {
      if (!s) { if (shown) { shown = false; el.classList.remove('show'); } return; }
      if (!shown) { shown = true; el.classList.add('show'); }
      const t = s.tone === 'warn' || s.tone === 'bad' ? s.tone : '';
      if (t !== tone) { if (tone) el.classList.remove(tone); if (t) el.classList.add(t); tone = t; }
      txt(title, s.title);
      txt(timer, s.timer);
      timer.classList.toggle('low', !!s.timerLow);
      txt(text, s.text);
      disp(text, !!s.text);
      const pk = s.pips ? `${s.pips[0]}/${s.pips[1]}` : '';
      if (pk !== pipKey) {
        pipKey = pk;
        if (!s.pips) pips.innerHTML = '';
        else { const [n, of] = s.pips; pips.innerHTML = Array.from({ length: Math.min(12, of) }, (_, i) => `<span class="mt-pip${i < n ? ' on' : ''}"></span>`).join(''); }
      }
      disp(pips, !!s.pips);
      for (let i = 0; i < meters.length; i++) {
        const spec = s.meters?.[i] ?? null, mm = meters[i];
        disp(mm.m, !!spec);
        if (!spec) continue;
        const key = `${spec.tone ?? ''}|${Math.round(clamp01(spec.value) * 100)}|${spec.window ? spec.window.map((v) => Math.round(clamp01(v) * 100)).join(',') : ''}|${spec.cursor == null ? '' : Math.round(clamp01(spec.cursor) * 100)}|${spec.label ?? ''}`;
        if (key === mm.key) continue;
        mm.key = key;
        mm.m.className = `mt-meter ${spec.tone ?? ''}`;
        mm.fill.style.width = `${Math.round(clamp01(spec.value) * 100)}%`;
        disp(mm.win, !!spec.window);
        if (spec.window) { const lo = clamp01(spec.window[0]), hi = clamp01(spec.window[1]); mm.win.style.left = `${lo * 100}%`; mm.win.style.width = `${Math.max(0, hi - lo) * 100}%`; }
        disp(mm.cur, spec.cursor != null);
        if (spec.cursor != null) mm.cur.style.left = `${clamp01(spec.cursor) * 100}%`;
        txt(mm.label, spec.label);
      }
    },
    get showing() { return shown; },
    remove() { el.remove(); },
  };
}
