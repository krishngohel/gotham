import { describe, it, expect, beforeAll } from 'vitest';
import * as THREE from 'three';
import { loadGlb } from '../../tools/rigNode.mjs';
import { sanitizeClip } from '../../src/actors/animator.js';
import { buildFallClips, FALL_CLIPS, FALL_DUR } from '../../src/actors/fallAnims.js';

describe('buildFallClips', () => {
  let model, clips, built;
  beforeAll(async () => {
    const [m, a1, a2] = await Promise.all([
      loadGlb('public/assets/hero_m.glb'),
      loadGlb('public/assets/anims1.glb', { stripTextures: false }),
      loadGlb('public/assets/anims2.glb', { stripTextures: false }),
    ]);
    model = m.scene;
    clips = new Map();
    for (const c of [...a1.animations, ...a2.animations]) clips.set(c.name, sanitizeClip(c));
    built = new Map(buildFallClips(model, clips).map((c) => [c.name, c]));
  });

  // Model-space position of a bone at time t of a clip (+Z is forward, +X is the character's left).
  function at(clip, t, bone) {
    const mixer = new THREE.AnimationMixer(model);
    const action = mixer.clipAction(clip);
    action.play();
    mixer.setTime(t);
    model.updateMatrixWorld(true);
    const p = model.worldToLocal(model.getObjectByName(bone).getWorldPosition(new THREE.Vector3()));
    action.stop();
    mixer.uncacheClip(clip);
    return p;
  }

  it('builds both clips at their lengths', () => {
    expect([...built.keys()]).toEqual(FALL_CLIPS);
    for (const n of FALL_CLIPS) expect(built.get(n).duration).toBeCloseTo(FALL_DUR[n], 6);
  });

  it('keys every bone, so nothing drops to the bind pose while it plays', () => {
    const bones = [];
    model.traverse((o) => { if (o.isBone) bones.push(o.name); });
    for (const c of built.values()) {
      const keyed = new Set(c.tracks.filter((t) => t.name.endsWith('.quaternion')).map((t) => t.name.slice(0, -'.quaternion'.length)));
      for (const b of bones) expect(keyed.has(b), `${c.name} ${b}`).toBe(true);
    }
  });

  it('has no NaN, only unit quaternions, and loops seamlessly', () => {
    for (const c of built.values()) for (const t of c.tracks) {
      expect(Array.from(t.values).some(Number.isNaN), `${c.name} ${t.name}`).toBe(false);
      const w = t.getValueSize(), n = t.times.length;
      for (let k = 0; k < w; k++) expect(t.values[k]).toBeCloseTo(t.values[(n - 1) * w + k], 4);
      if (t instanceof THREE.QuaternionKeyframeTrack) {
        for (let i = 0; i < t.values.length; i += 4) expect(Math.abs(Math.hypot(t.values[i], t.values[i + 1], t.values[i + 2], t.values[i + 3]) - 1)).toBeLessThan(1e-3);
      }
    }
  });

  it('holds the arms out to the sides below the head, hands clear of the body', () => {
    for (const c of built.values()) for (const t of [0, c.duration / 4, c.duration / 2]) {
      const head = at(c, t, 'Head'), chest = at(c, t, 'spine_03');
      for (const s of ['l', 'r']) {
        const hand = at(c, t, `hand_${s}`);
        expect(hand.y, `${c.name} hand_${s} no higher than the head`).toBeLessThan(head.y + 0.12); // Head is the skull base
        expect(Math.abs(hand.x - chest.x), `${c.name} hand_${s} out from the chest`).toBeGreaterThan(0.35);
      }
    }
  });

  it('draws a knee up in the drop and spreads the legs in the fast fall', () => {
    const drop = built.get('Fall_Loop'), fast = built.get('Fall_Fast');
    const kneeR = at(drop, 0, 'calf_r'), hipR = at(drop, 0, 'thigh_r');
    expect(kneeR.z - hipR.z).toBeGreaterThan(0.2); // knee forward of the hip
    const footGap = (c) => Math.abs(at(c, 0, 'foot_l').x - at(c, 0, 'foot_r').x);
    expect(footGap(fast)).toBeGreaterThan(footGap(drop));
  });
});
