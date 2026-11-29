// [fin] The length round for Nights Six to Nine: three or four more missions a night, built from
// the step types the nights already use, so that each night models at an hour or more
// (scripts/night-length.mjs). Checks: the new missions are where their story needs them, every
// step id a save may hold is still there in order, the new steps resolve and can finish, the new
// predator rooms are lit and keep their patrols inside, and each night's modelled length.
import { describe, it, expect } from 'vitest';
import { nightById, stepsOf, STEP_TYPES, canFinish } from '../../src/story/campaign.js';
import '../../src/story/nights/index.js';
import { createRunner } from '../../src/story/runner.js';
import { pacingReport } from '../../src/story/pacing.js';
import { validateDeduction } from '../../src/story/missions/logic.js';
import { validateCaseStep } from '../../src/story/missions/n2/caseStep.js';
import { SITES } from '../../src/world/mapData.js';
import { REGION_SITES } from '../../src/world/regions/data.js';
import { nightLength } from '../../scripts/night-length.mjs';

// Each added mission and the mission its story follows.
const FIN = {
  n6: { m6Missing: 'm6Sleepwalkers', m6Retainer: 'm6Marina', m6Cuttings: 'm6Ivy' },
  n7: { m7Monday: 'm7Dock', m7Engine: 'm7Bridges', m7Depot: 'm7Firefly' },
  n8: { m8Lantern: 'm8Market', m8Garage: 'm8Routes', m8OstrowCopy: 'm8Copies' },
  n9: { m9Ace: 'm9Van', m9Signal: 'm9Ace', m9Bus: 'm9Signal', m9Bill: 'm9Breach' },
};
// The step ids each night had before this round, in order: saves park on these.
const BEFORE = {
  n6: 'n6Recap n6Party n6Garden n6Toast n6GreenhouseFight n6ToPark n6FountainFight n6Roots n6ToMirror n6Commuters n6ToTower n6TowerScan n6PumpRoom n6Valves n6Sample n6Heat n6ToPier n6PierRescue n6PierThralls n6Blower n6WheelTop n6FromWheel n6Canopy n6ShellRoom n6ToBoathouse n6Ostrow n6Scene n6HygieneFight n6Foreman n6KeyLedger n6Board n6Chase n6Twist n6DriveBoard n6Sowers n6ToMarina n6MarinaRoom n6BargeManifest n6MarinaBoard n6ToRoof n6Count n6Boss n6Home n6IfLeft n6ManorVines n6ManorQuiet n6Orchids n6End',
  n7: 'n7Recap n7Party n7Signal n7ToLower n7IfLate n7LowerBig n7LowerFight n7Tankers n7DockRoom n7Filing n7Twist n7ToStaging n7WestRoom n7List n7ToHall n7Clerk n7HallRescue n7HallFight n7HallScan n7HallHeat n7ToEl n7ElRun n7Signals n7Bridges n7TailBoard n7Tail n7ToLounge n7LoungeUp n7Penguin n7FuelBook n7LoungeBoard n7Board n7Convoy n7Chase n7ToDrive n7Boss n7Hydrant n7End',
  n8: 'n8Recap n8Choice n8Vote n8GateLate n8GateFight n8Market n8Ledger n8ToQuay n8Barges n8Deduce n8Decoy n8LockAlert n8Lock n8Sluice n8BargeCrew n8Case n8StoneName n8StoneVote n8Tip n8Cranes n8Nest n8RouteMap n8Ostrow n8ToTower n8Dark n8File n8NoGadgets n8NoGrapple n8Up n8ToBlackgate n8NorthWalk n8GateShift n8Keys n8Cells n8Cobblepot n8Riot n8Boss n8CopiesBoard n8Trucks n8Escort n8Delivered n8Breakout n8Statement n8End',
  n9: 'n9Recap n9ToPier n9PierFight n9WheelRun n9Skylight n9DateChoice n9Ballroom n9RoomHard n9Room n9DateAfter n9Static n9Hub n9Carousel n9Tape n9Jokes n9Gone n9Board n9Chase n9Floats n9ToDock n9Lawn n9ToGate n9IfFell n9GateFallen n9GateFight n9ToBreach n9BreachScan n9WardTest n9BreachAlone n9BreachFight n9Roofs n9Intensive n9Greenhouse n9Chapel n9Clock n9Look n9Boss n9Walk n9End',
};
const finish = (s) => {
  switch (s.type ?? 'reach') {
    case 'cutscene': return { type: 'cutsceneDone', scene: s.scene };
    case 'fight': return { type: 'fightDone', id: s.fight };
    case 'collect': return { type: 'collected', item: s.item };
    case 'boss': return { type: 'bossDone' };
    case 'chase': case 'battle': return { type: `${s.type}Done` };
    case 'board': return { type: 'boardDone', id: s.id };
    case 'reach': return { type: 'reached', step: s.id };
    default: return { type: 'stepDone', id: s.id };
  }
};
function walk(night, from, pick = {}) {
  const steps = stepsOf(night);
  const r = createRunner(steps, steps.findIndex((s) => s.id === from));
  const seen = [];
  for (let guard = 0; guard < 400 && !r.done; guard++) {
    const s = r.step;
    seen.push(s.id);
    if (s.type === 'nightEnd') break;
    expect(r.handle({ ...finish(s), branch: pick[s.id] ?? (s.branches ? Object.keys(s.branches)[0] : null) }), s.id).toBe(true);
  }
  return seen;
}

describe.each(Object.keys(FIN))('%s: the length round', (id) => {
  const night = nightById(id);
  const steps = stepsOf(night);
  const ids = steps.map((s) => s.id);
  const siteOf = (x) => (typeof x === 'object' ? x : night.sites?.[x] ?? SITES[x] ?? REGION_SITES[x]);
  const added = steps.filter((s) => s.mission in FIN[id]);

  it('each new mission comes right after the mission its story follows, and the night models at an hour or more', () => {
    const order = night.missions.map((m) => m.id);
    for (const [m, after] of Object.entries(FIN[id])) expect(order.indexOf(m), m).toBe(order.indexOf(after) + 1);
    expect(nightLength(night).total / 60, `${id} modelled minutes`).toBeGreaterThanOrEqual(60);
  });

  it('old saves resume: every earlier step id is still there, in the same order, and still reaches the end', () => {
    const before = BEFORE[id].split(' ');
    expect(ids.filter((x) => before.includes(x))).toEqual(before);
    expect(new Set(ids).size).toBe(ids.length);
    for (const old of before) {
      expect(createRunner(steps, ids.indexOf(old)).step.id).toBe(old);
      expect(walk(night, old).at(-1), old).toBe(before.at(-1));
    }
  });

  it('a night played from the start passes through every new mission', () => {
    const path = walk(night, ids[0]);
    for (const m of Object.keys(FIN[id])) expect(path.some((x) => steps.find((s) => s.id === x).mission === m), m).toBe(true);
    // Whichever way a choice goes, the new missions after it are still played.
    for (const b of steps.filter((s) => s.branches)) {
      const later = Object.keys(FIN[id]).filter((m) => steps.findIndex((s) => s.mission === m) > steps.indexOf(b));
      for (const k of Object.keys(b.branches)) {
        const seen = new Set(walk(night, b.id, { [b.id]: k }).map((x) => steps.find((s) => s.id === x).mission));
        for (const m of later) expect(seen.has(m), `${b.id}=${k} skips ${m}`).toBe(true);
      }
    }
  });

  it('every new step is a known type, can finish, is quiet, and names real places', () => {
    for (const s of added) {
      expect(STEP_TYPES, s.id).toContain(s.type ?? 'reach');
      expect(canFinish(s), s.id).toBe(true);
      expect(s.quiet, `${s.id} is quiet`).toBe(true);
      for (const k of ['site', 'checkpoint', 'from', 'at', 'hide']) if (typeof s[k] === 'string') expect(Number.isFinite(siteOf(s[k])?.x), `${s.id}.${k}`).toBe(true);
      for (const p of [...(s.points ?? []), ...(s.terminals ?? []), ...(s.evidence ?? []), ...(s.captives ?? [])]) expect(Number.isFinite(siteOf(p.site)?.x), `${s.id} ${p.site}`).toBe(true);
      if ((s.type ?? 'reach') === 'reach') expect(s.lines?.length || s.banter?.length, `${s.id} is silent`).toBeTruthy();
      if (s.type === 'caseboard') expect(validateDeduction(s), s.id).toEqual([]);
      if (s.type === 'case') expect(validateCaseStep(s, siteOf), s.id).toEqual([]);
      if (s.type === 'rescue') expect(night.fights[s.guard], `${s.id} guard`).toBeTruthy();
      if (s.type === 'freeing' || s.type === 'rescue') expect(s.timer, s.id).toBeGreaterThan(0);
      if (s.type === 'tail') expect(steps[steps.indexOf(s) - 1].type, `${s.id}: a board step first`).toBe('board');
      if (s.type === 'fight') expect(night.fights[s.fight], s.id).toBeTruthy();
    }
  });

  it('real play, not filler: each new mission mixes three kinds of play, and at most one plain brawl a night', () => {
    for (const m of Object.keys(FIN[id])) {
      const ms = added.filter((s) => s.mission === m);
      expect(ms.length, m).toBeGreaterThanOrEqual(3);
      expect(new Set(ms.map((s) => (s.type === 'fight' && night.fights[s.fight].stealth ? 'stealth' : s.type ?? 'reach'))).size, m).toBeGreaterThanOrEqual(3);
      expect(ms.filter((s) => s.type === 'wait').length, `${m} waits`).toBe(0);
    }
    const plain = added.filter((s) => s.type === 'fight' && !night.fights[s.fight].stealth && !s.thralls && !s.locks?.length);
    expect(plain.length).toBeLessThanOrEqual(1);
    expect(added.flatMap((s) => s.interrupts ?? [])).toEqual([]);
    expect(pacingReport(steps).hardStops).toBeLessThanOrEqual(4);
  });

  it('the new predator rooms are lit, have five or more on patrol and keep them inside the room', () => {
    const rooms = added.filter((s) => s.type === 'fight' && night.fights[s.fight].stealth).map((s) => night.rooms[night.fights[s.fight].stealth]);
    expect(rooms.length).toBeGreaterThanOrEqual(1);
    for (const room of rooms) {
      const at = siteOf(room.site);
      expect(siteOf(room.entry), `${room.id} entry`).toBeTruthy();
      expect(room.fill?.length, `${room.id}: no fill light (too dark)`).toBeGreaterThan(0);
      expect(room.squad.length).toBeGreaterThanOrEqual(5);
      for (const g of room.squad) for (const p of g.route.points) expect(Math.hypot(p.x - at.x, p.z - at.z), `${room.id} ${g.type}`).toBeLessThanOrEqual(room.radius + 4);
      for (const f of room.fill) expect(Math.hypot(f.x - at.x, f.z - at.z)).toBeLessThan(room.radius);
    }
  });
});
