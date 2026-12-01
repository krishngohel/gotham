// [pol-clarity] What the mission tracker (src/ui/missionTracker.js) says for each kind of step, and
// the one-time tip the first step of each kind shows. Pure: no DOM, no three.js. A step type
// gathers its own facts (rams landed, metres to the quarry, the police state) and hands them to
// one of the views below; the tracker draws the result in every player's view.
//
// The rule for the words: the caption says what to do (the step's own text), the tracker says how
// it is going and what would go wrong next, in plain words a first-time player can act on.
import { registerProgressField } from '../core/save.js';

export const clock = (sec) => {
  if (sec == null || !Number.isFinite(sec)) return '';
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const metres = (d) => `${Math.max(0, Math.round(d))} m`;

// ---------------------------------------------------------------- vehicles
// A chase: ram the quarry `need` times. dist: metres to it; left: seconds before it gets away.
export const CHASE_FAR = 70;
export function chaseView({ label = 'GETAWAY', hits = 0, need = 3, dist = null, left = null }) {
  const more = Math.max(0, need - hits);
  const far = dist != null && dist > CHASE_FAR;
  const text = dist == null ? `Ram it ${more} more time${more === 1 ? '' : 's'}.`
    : far ? `${metres(dist)} ahead and pulling away. Boost to catch it.`
      : `${metres(dist)} ahead. Ram it ${more} more time${more === 1 ? '' : 's'}.`;
  return {
    title: `STOP THE ${label}`.toUpperCase(), timer: clock(left), timerLow: left != null && left <= 15,
    pips: [Math.min(hits, need), need], text, tone: far ? 'warn' : '',
    meters: dist == null ? [] : [{ value: 1 - Math.min(1, dist / 160), label: far ? 'GETTING AWAY' : 'CLOSE', tone: far ? 'warn' : 'ok' }],
  };
}

// A convoy: stop every truck.
export function convoyView({ left = 0, of = 3, secs = null }) {
  return { title: 'STOP THE CONVOY', timer: clock(secs), pips: [of - left, of], text: `${left} truck${left === 1 ? '' : 's'} still rolling. Ram each one, or lock on with battle mode.` };
}

// The drone battle: drones left and the car's armour.
export function battleView({ left = 0, of = 0, armour = 1 }) {
  const low = armour < 0.3;
  return {
    title: 'DESTROY THE DRONES', pips: [Math.max(0, of - left), of], tone: low ? 'warn' : '',
    text: low ? 'Armour low! Keep moving and dodge their shells.' : `${left} left. Battle mode, then fire at the marked drones.`,
    meters: [{ value: armour, label: 'BATMOBILE ARMOUR', tone: low ? 'bad' : 'ok' }],
  };
}

// A tail (src/vehicles/chaseAI.js TAIL): stay inside the band, never seen too close for long.
// k: { tooClose, lost, lostT }; farT: seconds already spent too far back.
export const TAIL_SCALE = 180;
export function tailView({ dist = 0, suspicion = 0, farT = 0, k = { tooClose: 24, lost: 150, lostT: 6 }, label = 'TAIL' }) {
  const close = dist < k.tooClose, far = dist > k.lost;
  let text = `${metres(dist)} back. Good: stay in the green.`, tone = '';
  if (suspicion > 0.55) { text = 'He is noticing you! Drop back now.'; tone = 'bad'; }
  else if (close) { text = `${metres(dist)}: too close. Ease off before he looks in his mirror.`; tone = 'warn'; }
  else if (far) { text = `${metres(dist)}: losing him in ${Math.max(0, Math.ceil(k.lostT - farT))} s. Close up.`; tone = 'bad'; }
  else if (dist > k.lost * 0.8) { text = `${metres(dist)} back. Do not fall further behind.`; tone = 'warn'; }
  const meters = [{ value: 0, label: 'DISTANCE', window: [k.tooClose / TAIL_SCALE, k.lost / TAIL_SCALE], cursor: Math.min(1, dist / TAIL_SCALE), tone: '' }];
  if (suspicion > 0.02) meters.push({ value: suspicion, label: 'NOTICED', tone: suspicion > 0.55 ? 'bad' : 'warn' });
  return { title: label.toUpperCase(), text, tone, meters };
}

// ---------------------------------------------------------------- police
// The wanted system's state (src/wanted/wanted.js stateName) in words. search01: how much of the
// search is left (1 when it starts, 0 when they give up). ground: there is a place to go to ground.
export function policeView({ level = 0, state = 'clear', search01 = 0, ground = false, title = 'LOSE THE POLICE', start = 0 }) {
  if (start > 0) return { title, timer: clock(start), text: 'They are on their way. Get moving: up high and out of sight.', tone: 'warn' };
  if (state === 'caught') return { title, text: 'Surrounded! Mash Punch to struggle free, or drop a smoke pellet.', tone: 'bad' };
  if (state === 'custody') return { title, text: 'In custody. Break out and get clear.', tone: 'bad' };
  if (level <= 0) return { title, text: 'They have lost you. Stay out of sight.', tone: '' };
  // ground: 'ends' (going to ground there ends it: evade) or true (a good place to hide).
  const where = ground === 'ends' ? ' Or go to ground at the blue marker.' : ground ? ' The blue marker is a good place to hide.' : '';
  if (state === 'search' || state === 'cooldown') {
    return { title, text: `They lost sight of you. Stay hidden until the search runs out.${where}`, meters: [{ value: search01, label: 'SEARCH', tone: 'warn' }] };
  }
  return { title, text: `They can see you. Break line of sight: roofs, alleys, behind buildings.${where}`, tone: 'warn', meters: [{ value: 1, label: 'PURSUIT', tone: 'bad' }] };
}

// The facts policeView needs, from the wanted system's story API (window.__game.wanted).
export function policeFacts(W, { hide = false, title } = {}) {
  const S = W?.state ?? {};
  const state = W?.caughtHero ? 'caught' : W?.custody ? 'custody' : W?.stateName ?? 'clear';
  return { level: W?.level ?? 0, state, search01: S.searchMax > 0 ? S.search / S.searchMax : 0, ground: hide, ...(title ? { title } : {}) };
}

// ---------------------------------------------------------------- on foot
// Points to hold (freeing, hack, rescue): done of `of`, an optional clock and the point being
// worked. how: what to stand at.
export function holdView({ title, done = 0, of = 1, secs = null, working = null, fraction = 0, how = '', blocked = false }) {
  const text = blocked ? 'A guard is still standing by it. Put him down first.' : working ? `${working}: hold still.` : how;
  return {
    title, timer: clock(secs), timerLow: secs != null && secs <= 15, pips: [done, of], text, tone: blocked ? 'warn' : '',
    meters: working || blocked ? [{ value: fraction, label: blocked ? 'BLOCKED' : 'WORKING', tone: blocked ? 'bad' : 'ok' }] : [],
  };
}

// Plates in a riddle's order.
export function puzzleView({ lit = 0, of = 1, secs = null, wrongs = 0, title = 'RIDDLE PLATES' }) {
  return {
    title, timer: clock(secs), timerLow: secs != null && secs <= 15, pips: [lit, of],
    text: wrongs ? 'Wrong plate: the order starts again. Read the riddle again.' : 'Step on the plates in the order the riddle gives.',
    tone: wrongs ? 'warn' : '',
  };
}

// Gates in order.
export function gatesView({ passed = 0, of = 1, secs = null }) {
  return { title: 'THROUGH THE RINGS', timer: clock(secs), timerLow: secs != null && secs <= 10, pips: of <= 12 ? [passed, of] : null, text: of > 12 ? `${passed} of ${of}. Follow the yellow ring.` : 'Go through the yellow ring. The marker points at the next one.' };
}

// Clues held in detective vision.
export function scanView({ found = 0, of = 1, holding = 0, detective = false, near = false }) {
  const text = near && !detective ? 'Turn detective vision on to read it.' : near ? 'Hold still: reading it.' : 'Stand in the blue column with detective vision on.';
  return { title: 'CLUES', pips: [found, of], text, meters: near && detective ? [{ value: holding, label: 'SCANNING', tone: 'ok' }] : [] };
}

// The fear toxin.
export function fearView({ value = 0, dist = null }) {
  const high = value > 0.7;
  return {
    title: 'FEAR TOXIN', tone: high ? 'bad' : value > 0.4 ? 'warn' : '',
    text: high ? 'Almost overwhelmed! Get to the marker.' : `Reach the marker${dist != null ? ` (${metres(dist)})` : ''}. Phantoms are not real: do not hit them. Crouch past the watchers.`,
    meters: [{ value, label: 'FEAR', tone: high ? 'bad' : 'warn' }],
  };
}

// ---------------------------------------------------------------- why a mission failed
// The card's text when a step fails (ctx.fail's reason; a step's own failText wins).
export const FAIL_WHY = {
  puzzle: 'The clock ran out before the plates were done.',
  freeing: 'Time ran out before everyone was free.',
  hack: 'Time ran out before every terminal was cracked.',
  rescue: 'The clock ran out before the job was done.',
  fear: 'The fear toxin overwhelmed you.',
  hunted: 'The police caught you.',
  escape: 'The police caught you.',
};
export function failText(step, reason = null) {
  return step?.failText ?? reason ?? FAIL_WHY[step?.type] ?? 'The mission went wrong.';
}

// ---------------------------------------------------------------- one-time tips
// The tip card (src/ui/prompts.js) the first step of each kind shows, once per save. Vehicle tips
// show while driving; the rest wait until she is on foot.
export const TYPE_TIPS = {
  chase: 'stepChase', battle: 'stepBattle', carTail: 'stepTail', tail: 'stepTail',
  evade: 'stepPolice', escape: 'stepPolice', hunted: 'stepPolice',
  freeing: 'stepHold', rescue: 'stepRescue', hack: 'stepHack',
  scan: 'stepScan', case: 'stepCase', caseboard: 'stepCase',
  puzzle: 'stepPuzzle', traverse: 'stepTraverse', fear: 'stepFear', fork: 'stepFork',
};
export const DRIVING_TIPS = new Set(['stepChase', 'stepBattle', 'stepTail']);
export const typeTipFor = (step) => (step?.type ? TYPE_TIPS[step.type] ?? null : null);

// The tips this save has had (kept across a new game: a lesson learned stays learned).
const TIP_IDS = [...new Set(Object.values(TYPE_TIPS))];
registerProgressField('typeTips', { sanitize: (v) => (Array.isArray(v) ? [...new Set(v.filter((x) => TIP_IDS.includes(x)))] : []) });

// The tip to show as `step` begins, or null; marks it had.
export function takeTypeTip(progress, step) {
  const id = typeTipFor(step);
  if (!id || !progress) return null;
  progress.typeTips ??= [];
  if (progress.typeTips.includes(id)) return null;
  progress.typeTips.push(id);
  return id;
}
