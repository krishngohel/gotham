// [fin] The missions added to Nights Two to Five so each night models past an hour
// (scripts/night-length.mjs): the saves still resume (every old step id, in order), each new mission
// is real play (two kinds of set piece or more, XP only), its places resolve, its predator rooms are
// sound and lit, and the night's modelled length stays at an hour or more.
import { describe, it, expect } from 'vitest';
import { nightById, stepsOf, STEP_TYPES } from '../../src/story/campaign.js';
import '../../src/story/nights/index.js';
import { createRunner } from '../../src/story/runner.js';
import { SITES } from '../../src/world/mapData.js';
import { REGION_SITES } from '../../src/world/regions/data.js';
import { STEALTH_ENCOUNTERS as ENCOUNTERS } from '../../src/openworld/stealth/encounters.js';
import { validateCaseStep } from '../../src/story/missions/n2/caseStep.js';
import { nightLength } from '../../scripts/night-length.mjs';

const FIN = {
  n2: ['m2Garden', 'm2CarService', 'm2Glasshouse'],
  n3: ['m3Studio', 'm3Lightning', 'm3Leak'],
  n4: ['m4Orphanage', 'm4Lab', 'm4Sexton'],
  n5: ['m5Brownout', 'm5Rime', 'm5Main', 'm5Sionis'],
};
// Every step each night had before this round, in order (saves name them).
const BEFORE = {
  n2: ['n2Recap', 'n2Start', 'heistFight', 'heistScan', 'n2Board', 'n2Chase', 'droneRun', 'n2CarEast', 'n2Tail', 'toShell', 'shellRoom', 'shellPhone', 'n2CarBack', 'n2DriveSouth', 'n2DroneNest', 'n2NestScan', 'toAquarium', 'aquariumCase', 'quayRescue', 'marinaCase', 'lookoutRun', 'lookoutRadio', 'n2Fork', 'diveFight', 'diveClue', 'toRiverWalk', 'riverFight', 'undercroft', 'ledger', 'n2Twist', 'n2GuestIn', 'toPinnacle', 'pinnacleClimb', 'pinnacleFight', 'crowneTalk', 'roofChase', 'skyRoom', 'forgedPage', 'toIceHouse', 'iceHouse', 'coolant', 'proxies', 'n2TruckBoard', 'n2TruckChase', 'n2TruckWrap', 'toLounge', 'loungeDoor', 'toLoungeRoof', 'penguinBoss', 'n2Wrap', 'n2End'],
  n3: ['n3Recap', 'n3Start', 'bankFight', 'bankScan', 'elRun', 'wheelRun', 'wheelRescue', 'pierRun', 'ballroomDeck', 'brakeKey', 'backToLoop', 'n3Dilemma', 'n3Gala', 'n3BombFight', 'n3Defuse', 'toCityHall', 'cityHallPuzzle', 'toAlley', 'deliveryAlley', 'cipher', 'n3VanBoard', 'n3VanChase', 'n3VanFight', 'n3VanScan', 'toArch', 'riverArch', 'archMap', 'toWayneTower', 'plazaTrap', 'lobbyScan', 'n3Twist', 'n3Framed', 'toVaultProof', 'vaultProof', 'toDarkroom', 'darkroom', 'negative', 'toGordon', 'gordonProof', 'toNest', 'nestFight', 'nestCase', 'toRelayRoof', 'clearingRoof', 'relayCore', 'toExchange', 'n3IfBomb', 'exchangeBig', 'exchangeFight', 'toGazette', 'riddlerBoss', 'n3Wrap', 'n3End'],
  n4: ['n4Recap', 'n4Start', 'n4Scan', 'n4MarketFight', 'n4Highway', 'n4RookeryRoom', 'n4Canister', 'n4ToChinatown', 'n4CaseScan', 'n4Deduce', 'n4WrongFireworks', 'n4WrongTemple', 'n4BackToKettle', 'n4KettleYard', 'n4Runner', 'n4Satchel', 'n4KettleDoor', 'n4Kettle', 'n4ToQuay', 'n4QuayRoom', 'n4Stabiliser', 'n4Cranes', 'n4CranesDone', 'n4DockRoom', 'n4Book', 'n4Board', 'n4Chase', 'n4ToCordon', 'n4Hunted', 'n4Strays', 'n4ElRescue', 'n4HuntedAgain', 'n4Doses', 'n4Dilemma', 'n4ClinicVisit', 'n4GymFight', 'n4Ostrow', 'n4Twist', 'n4ToAlley', 'n4Fear', 'n4AlleyFight', 'n4ToWingRoof', 'n4BalloonsUp', 'n4LaunchFight', 'n4Manifest', 'n4BalloonsEast', 'n4HeliumBoard', 'n4HeliumChase', 'n4ToStack', 'n4IfHurt', 'n4StackGuard', 'n4Climb', 'n4Boss', 'n4Sample', 'n4End'],
  n5: ['n5Recap', 'n5Start', 'n5Scan', 'n5ToFurnace', 'n5FurnaceFight', 'n5ToCabin', 'n5Valves', 'n5Gantry', 'n5CapShut', 'n5Hatch', 'n5Silos', 'n5Vista', 'n5Board', 'n5Chase', 'n5Dilemma', 'n5Ribbon', 'n5CrusherFight', 'n5ToOdessa', 'n5TruckScan', 'n5Bearings', 'n5ToClub', 'n5Club', 'n5ToBathRoof', 'n5BathRoom', 'n5Codes', 'n5ViaductRun', 'n5PensRoom', 'n5Reefer', 'n5PensHold', 'n5ToRoundhouse', 'n5RoundhouseRoom', 'n5Ledger', 'n5Twist', 'n5Choice', 'n5WorkersFight', 'n5CoresFight', 'n5Board2', 'n5IceBattle', 'n5ControlChase', 'n5ToPlant', 'n5IfCold', 'n5PlantGuard', 'n5Roof', 'n5Boss', 'n5Core', 'n5End'],
};
// The roles each act has introduced (src/enemies/compose.js unlocks; Night Three adds the baton).
const ROLES = {
  n2: ['grunt', 'knife', 'rifle', 'shield', 'brute'],
  n3: ['grunt', 'knife', 'rifle', 'shield', 'brute', 'baton'],
  n4: ['grunt', 'knife', 'rifle', 'shield', 'brute', 'baton', 'pistol', 'medic'],
  n5: ['grunt', 'knife', 'rifle', 'shield', 'brute', 'baton', 'pistol', 'medic'],
};
const siteOf = (n) => (id) => (typeof id === 'object' ? id : n.sites?.[id] ?? SITES[id] ?? REGION_SITES[id] ?? null);
const finite = (p) => !!p && [p.x, p.y, p.z].every(Number.isFinite);
const DASH = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`);
const finished = (s) => {
  const ev = { cutscene: { type: 'cutsceneDone', scene: s.scene }, fight: { type: 'fightDone', id: s.fight }, collect: { type: 'collected', item: s.item }, boss: { type: 'bossDone' }, chase: { type: 'chaseDone' }, battle: { type: 'battleDone' }, board: { type: 'boardDone', id: s.id } }[s.type]
    ?? ([undefined, 'reach'].includes(s.type) ? { type: 'reached', step: s.id } : { type: 'stepDone', id: s.id });
  if (s.type === 'fork') ev.branch = s.options[0].id;
  if (s.type === 'dilemma') ev.branch = 'batman';
  if (s.type === 'life') ev.branch = Object.keys(s.branches)[0];
  return ev;
};

for (const [id, list] of Object.entries(FIN)) {
  describe(`[fin] ${id}`, () => {
    const night = nightById(id);
    const steps = stepsOf(night);
    const site = siteOf(night);
    const added = night.missions.filter((m) => list.includes(m.id));

    it('models an hour or more (scripts/night-length.mjs)', () => {
      expect(nightLength(night).total / 60).toBeGreaterThanOrEqual(60);
    });
    it('keeps every old step id, in order, and adds only new ids', () => {
      expect(steps.map((s) => s.id).filter((x) => BEFORE[id].includes(x))).toEqual(BEFORE[id]);
      expect(added).toHaveLength(list.length);
      for (const m of added) for (const s of m.steps) expect(BEFORE[id], s.id).not.toContain(s.id);
      expect(new Set(steps.map((s) => s.id)).size).toBe(steps.length);
      // removing the new missions gives back exactly the night that was
      expect(night.missions.filter((m) => !list.includes(m.id)).flatMap((m) => m.steps.map((s) => s.id))).toEqual(BEFORE[id]);
    });
    it('every new step is on the main path and the runner walks it to the night\'s end', () => {
      const r = createRunner(steps, 0);
      const seen = new Set();
      for (let guard = 0; guard < steps.length * 3 && r.step?.type !== 'nightEnd'; guard++) {
        seen.add(r.step.id);
        expect(r.handle(finished(r.step)), r.step.id).toBe(true);
      }
      expect(r.step?.type).toBe('nightEnd');
      for (const m of added) for (const s of m.steps) expect(seen.has(s.id), s.id).toBe(true);
    });
    it('each new mission is real play: XP only, four steps or more, two kinds of set piece or more', () => {
      const SET = new Set(['fight', 'case', 'caseboard', 'rescue', 'freeing', 'hack', 'escape', 'carTail', 'tail', 'battle', 'chase', 'traverse', 'scan', 'fear']);
      for (const m of added) {
        expect(m.checkpoint, m.id).toBeTruthy();
        for (const r of m.rewards ?? []) expect(r, m.id).toMatch(/^xp:\d+$/);
        expect(m.steps.length, m.id).toBeGreaterThanOrEqual(4);
        const kinds = new Set(m.steps.filter((s) => SET.has(s.type)).map((s) => (s.type === 'fight' && night.fights[s.fight].stealth ? 'predator' : s.type)));
        expect(kinds.size, `${m.id}: ${[...kinds]}`).toBeGreaterThanOrEqual(3);
        for (const s of m.steps) { expect(STEP_TYPES, s.id).toContain(s.type ?? 'reach'); expect(s.reward, s.id).toBeUndefined(); }
        // open fights among the additions are small: one wave or two
        for (const s of m.steps) if (s.type === 'fight' && !night.fights[s.fight].stealth) expect(night.fights[s.fight].waves.length, s.id).toBeLessThanOrEqual(2);
      }
    });
    it('every place a new step names resolves, and mission step types take no site of their own', () => {
      for (const m of added) for (const s of m.steps) {
        for (const k of ['site', 'checkpoint', 'from', 'at', 'hide']) if (s[k]) expect(finite(site(s[k])), `${s.id} ${k}`).toBe(true);
        for (const p of [...(s.points ?? []), ...(s.terminals ?? []), ...(s.evidence ?? [])]) expect(finite(site(p.site)), `${s.id} ${p.site}`).toBe(true);
        if (['freeing', 'hack', 'escape', 'caseboard', 'case', 'carTail'].includes(s.type)) expect(s.site, `${s.id} site`).toBeUndefined();
        if (['freeing', 'hack'].includes(s.type)) { expect(s.retry, s.id).toBe(true); expect(s.timer, s.id).toBeGreaterThanOrEqual(60); }
        if (s.type === 'caseboard') {
          const cards = s.cards.map((c) => c.id);
          expect([...s.order].sort(), s.id).toEqual([...cards].sort());
          for (const t of [s.caseTitle, s.blurb, s.prompt, ...s.evidence.flatMap((e) => [e.label, e.text]), ...s.cards.map((c) => c.text)]) expect(t, s.id).not.toMatch(DASH);
        }
        if (s.type === 'case') expect(validateCaseStep(s, site), s.id).toEqual([]);
        if (s.type === 'escape') { expect(s.level).toBeLessThanOrEqual(2); expect(s.mercy).toBeLessThanOrEqual(150); }
        if (s.type === 'chase') { const prev = steps[steps.findIndex((x) => x.id === s.id) - 1]; expect(['board', 'battle'], s.id).toContain(prev.type); expect(s.path.length).toBeGreaterThanOrEqual(4); }
        if (s.type === 'carTail' || s.type === 'battle') expect(steps[steps.findIndex((x) => x.id === s.id) - 1].type, s.id).toBe('board');
      }
    });
    it('no new travel or pick-up step ends in an open-world stealth encounter\'s doorway', () => {
      for (const m of added) for (const s of m.steps) {
        if (![undefined, 'reach', 'collect'].includes(s.type)) continue;
        const p = site(s.site);
        for (const e of ENCOUNTERS) expect(Math.hypot(p.x - e.entry.x, p.z - e.entry.z) > 20 || Math.abs(p.y - e.entry.y) > 12, `${s.id} vs ${e.id}`).toBe(true);
      }
    });
    it('a timed run never starts far from where the step before it ends', () => {
      steps.forEach((s, i) => {
        if (s.type !== 'traverse' || i === 0) return;
        const prev = steps[i - 1];
        if (!added.some((m) => m.steps.includes(prev))) return;
        const a = site(prev.site), b = site(s.gates[0]);
        expect(a, `${prev.id} has a place`).toBeTruthy();
        expect(Math.hypot(a.x - b.x, a.z - b.z), `${prev.id} -> ${s.id}`).toBeLessThan(40);
      });
    });
    it('the new predator rooms: routes and cover inside their bounds and radius, sized, lit, entered from outside the lamps', () => {
      const ids = new Set(added.flatMap((m) => m.steps).filter((s) => s.type === 'fight' && night.fights[s.fight].stealth).map((s) => night.fights[s.fight].stealth));
      expect(ids.size).toBeGreaterThan(0);
      for (const rid of ids) {
        const r = night.rooms[rid], b = r.bounds, c = site(r.site), e = site(r.entry);
        expect(finite(c) && finite(e), rid).toBe(true);
        const inside = (p) => p.x >= b.minX && p.x <= b.maxX && p.z >= b.minZ && p.z <= b.maxZ && p.y >= b.minY && p.y <= b.maxY;
        expect(r.squad.length, rid).toBeGreaterThanOrEqual(4);
        expect(r.squad.length, rid).toBeLessThanOrEqual(6);
        for (const g of r.squad) {
          expect(ROLES[id], `${rid} ${g.type}`).toContain(g.type);
          for (const p of g.route.points) {
            expect(inside(p), `${rid} route ${p.x},${p.z}`).toBe(true);
            expect(Math.hypot(p.x - c.x, p.z - c.z), `${rid} ${p.x},${p.z} in radius`).toBeLessThan(r.radius);
            for (const k of r.cover) expect(Math.abs(p.x - k.x) > (k.w ?? 1.6) / 2 + 0.4 || Math.abs(p.z - k.z) > (k.d ?? 1.6) / 2 + 0.4, `${rid} ${p.x},${p.z} in cover`).toBe(true);
          }
        }
        for (const k of r.cover) expect(inside(k), `${rid} cover`).toBe(true);
        expect(r.cover.length, rid).toBeGreaterThanOrEqual(3);
        // no scene too dark: three lamps on posts that join the light pool, and a fill over the room
        expect(r.lights.filter((l) => l.post && l.fill).length, rid).toBeGreaterThanOrEqual(3);
        expect(r.fill?.length, `${rid} fill`).toBeGreaterThan(0);
        for (const l of r.lights) expect(Math.hypot(e.x - l.x, e.z - l.z), `${rid} entry in a lamp`).toBeGreaterThan(l.r);
        // the way in is not on top of a patrol
        for (const g of r.squad) for (const p of g.route.points) expect(Math.hypot(e.x - p.x, e.z - p.z) + Math.abs(e.y - p.y), `${rid} entry by ${g.type}`).toBeGreaterThan(9);
      }
    });
  });
}
