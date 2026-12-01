// [pol-clarity] The mission tracker's words and the one-time tips (src/story/clarity.js).
import { describe, it, expect } from 'vitest';
import { clock, chaseView, tailView, policeView, policeFacts, holdView, puzzleView, gatesView, scanView, fearView, battleView, failText, TYPE_TIPS, DRIVING_TIPS, typeTipFor, takeTypeTip } from '../../src/story/clarity.js';
import { PROMPT_IDS, promptText } from '../../src/ui/prompts.js';
import { STEP_TYPES } from '../../src/story/campaign.js';
import { sanitizeProgress } from '../../src/core/save.js';
import { TAIL } from '../../src/vehicles/chaseAI.js';

describe('mission tracker views', () => {
  it('formats a clock', () => {
    expect(clock(65.2)).toBe('1:06');
    expect(clock(null)).toBe('');
    expect(clock(-3)).toBe('0:00');
  });
  it('a chase counts the rams and warns when the quarry pulls away', () => {
    const v = chaseView({ label: 'Sedan', hits: 1, need: 3, dist: 40, left: 50 });
    expect(v.title).toBe('STOP THE SEDAN');
    expect(v.pips).toEqual([1, 3]);
    expect(v.text).toMatch(/2 more times/);
    expect(v.timer).toBe('0:50');
    const far = chaseView({ label: 'Sedan', hits: 0, need: 3, dist: 120, left: 10 });
    expect(far.tone).toBe('warn');
    expect(far.timerLow).toBe(true);
    expect(far.text).toMatch(/pulling away/);
  });
  it('a tail shows the green band and says what is wrong', () => {
    const ok = tailView({ dist: 60, suspicion: 0, k: TAIL });
    expect(ok.tone).toBe('');
    const [band] = ok.meters;
    expect(band.window[0]).toBeLessThan(band.cursor);
    expect(band.window[1]).toBeGreaterThan(band.cursor);
    expect(tailView({ dist: 10, suspicion: 0.2, k: TAIL }).text).toMatch(/too close/);
    expect(tailView({ dist: 10, suspicion: 0.8, k: TAIL }).tone).toBe('bad');
    expect(tailView({ dist: 170, suspicion: 0, farT: 2, k: TAIL }).text).toMatch(/losing him in 4 s/);
  });
  it('the police state in words, with the search draining', () => {
    expect(policeView({ level: 2, state: 'pursuit' }).text).toMatch(/line of sight/);
    const search = policeView({ level: 2, state: 'search', search01: 0.4, ground: 'ends' });
    expect(search.meters[0].value).toBe(0.4);
    expect(search.text).toMatch(/go to ground/);
    expect(policeView({ level: 2, state: 'caught' }).tone).toBe('bad');
    expect(policeView({ start: 5 }).timer).toBe('0:05');
    const f = policeFacts({ level: 2, stateName: 'search', state: { search: 3, searchMax: 12 } }, { hide: true });
    expect(f).toMatchObject({ level: 2, state: 'search', search01: 0.25, ground: true });
  });
  it('hold, puzzle, gates, scan, fear and battle views', () => {
    expect(holdView({ title: 'X', done: 1, of: 3, secs: 12, how: 'Stand there.' })).toMatchObject({ pips: [1, 3], timer: '0:12', timerLow: true, text: 'Stand there.' });
    expect(holdView({ title: 'X', blocked: true }).meters[0].label).toBe('BLOCKED');
    expect(puzzleView({ lit: 1, of: 3, wrongs: 1 }).tone).toBe('warn');
    expect(gatesView({ passed: 2, of: 5, secs: 30 }).pips).toEqual([2, 5]);
    expect(scanView({ near: true, detective: false }).text).toMatch(/detective vision/);
    expect(fearView({ value: 0.9 }).tone).toBe('bad');
    expect(battleView({ left: 2, of: 6, armour: 0.2 }).pips).toEqual([4, 6]);
  });
  it('a failure says why (the step can override it)', () => {
    expect(failText({ type: 'puzzle' })).toMatch(/clock ran out/);
    expect(failText({ type: 'puzzle', failText: 'Nope.' })).toBe('Nope.');
    expect(failText({ type: 'escape' }, 'They had you surrounded.')).toBe('They had you surrounded.');
  });
});

describe('one-time tips per step type', () => {
  it('every tip is a real prompt with words, for a real step type', () => {
    for (const [type, id] of Object.entries(TYPE_TIPS)) {
      expect(STEP_TYPES.includes(type) || ['freeing', 'hack', 'escape', 'caseboard', 'tail'].includes(type)).toBe(true);
      expect(PROMPT_IDS).toContain(id);
      expect(promptText(id, {}).length).toBeGreaterThan(20);
    }
    for (const id of DRIVING_TIPS) expect(Object.values(TYPE_TIPS)).toContain(id);
  });
  it('shows once per save, and the save keeps it', () => {
    const progress = {};
    expect(typeTipFor({ type: 'chase' })).toBe('stepChase');
    expect(takeTypeTip(progress, { type: 'chase' })).toBe('stepChase');
    expect(takeTypeTip(progress, { type: 'chase' })).toBe(null);
    expect(takeTypeTip(progress, { type: 'carTail' })).toBe('stepTail');
    expect(takeTypeTip(progress, { type: 'tail' })).toBe(null);
    expect(takeTypeTip(progress, { type: 'reach' })).toBe(null);
    expect(sanitizeProgress({ typeTips: ['stepChase', 'bogus', 'stepChase'] }).typeTips).toEqual(['stepChase']);
  });
});
