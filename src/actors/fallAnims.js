// The hero's falling poses, authored in code on the shared skeleton with the pose toolkit
// (poseAuthor.js: f = forward swing, s = sideways, tw = twist; +X is the character's left).
//
// Fall_Loop  any drop: off a roof, a ledge, a glide let go, the end of a grapple boost. Arms out
//            to the sides with soft elbows, the chest a touch forward and the head looking down
//            at where he will land, one knee drawn up and the other leg trailing, both slowly
//            trading places so the body never freezes.
// Fall_Fast  a long drop at speed: the arms spread wider and swept back, the back arched, the
//            legs apart and half bent, a quicker, smaller flutter (the air pushing on him).
//
// Both key every bone (compileClip holds the rest at the idle pose), so nothing falls back to
// the bind pose's T. The old Fall_Loop (climbAnims.js) keyed nine bones only: the rest of the
// body (clavicles, upper spine, neck, head, feet) dropped to the bind pose while it played, and
// its arms stood straight up beside the head like a hold-up.
import { sampleRest, discoverFrames, compileClip } from './poseAuthor.js';

export const FALL_CLIPS = ['Fall_Loop', 'Fall_Fast'];

// One pose per key; the loop's last key repeats its first so it wraps seamlessly.
const DROP_A = {
  spine_01: { f: 0.06 }, spine_02: { f: 0.08, s: 0.03 }, spine_03: { f: -0.03 },
  neck_01: { f: -0.04 }, Head: { f: 0.2, tw: 0.06 },
  clavicle_l: { s: 0.12 }, clavicle_r: { s: 0.1 },
  upperarm_l: { s: 1.05, f: 0.2 }, lowerarm_l: { f: 0.75 },
  upperarm_r: { s: 1.2, f: 0.05 }, lowerarm_r: { f: 0.55 },
  thigh_r: { f: 0.78, s: 0.1 }, calf_r: { f: 1.15 }, foot_r: { f: 0.25 },
  thigh_l: { f: 0.2, s: 0.14 }, calf_l: { f: 0.7 }, foot_l: { f: 0.35 },
};
const DROP_B = {
  spine_01: { f: 0.05 }, spine_02: { f: 0.1, s: -0.03 }, spine_03: { f: -0.03 },
  neck_01: { f: -0.04 }, Head: { f: 0.22, tw: -0.06 },
  clavicle_l: { s: 0.1 }, clavicle_r: { s: 0.13 },
  upperarm_l: { s: 1.25, f: 0.08 }, lowerarm_l: { f: 0.5 },
  upperarm_r: { s: 1.02, f: 0.22 }, lowerarm_r: { f: 0.8 },
  thigh_r: { f: 0.58, s: 0.12 }, calf_r: { f: 1.0 }, foot_r: { f: 0.3 },
  thigh_l: { f: 0.36, s: 0.12 }, calf_l: { f: 0.88 }, foot_l: { f: 0.3 },
};
const FAST_A = {
  spine_01: { f: -0.04 }, spine_02: { f: -0.1, s: 0.02 }, spine_03: { f: -0.08 },
  neck_01: { f: -0.08 }, Head: { f: 0.32 },
  clavicle_l: { s: 0.2 }, clavicle_r: { s: 0.2 },
  upperarm_l: { s: 1.45, f: -0.2 }, lowerarm_l: { f: 0.62 },
  upperarm_r: { s: 1.5, f: -0.28 }, lowerarm_r: { f: 0.5 },
  thigh_r: { f: 0.4, s: 0.26 }, calf_r: { f: 0.95 }, foot_r: { f: 0.4 },
  thigh_l: { f: 0.18, s: 0.3 }, calf_l: { f: 0.8 }, foot_l: { f: 0.45 },
};
const FAST_B = {
  spine_01: { f: -0.04 }, spine_02: { f: -0.12, s: -0.02 }, spine_03: { f: -0.08 },
  neck_01: { f: -0.08 }, Head: { f: 0.3 },
  clavicle_l: { s: 0.24 }, clavicle_r: { s: 0.17 },
  upperarm_l: { s: 1.55, f: -0.3 }, lowerarm_l: { f: 0.5 },
  upperarm_r: { s: 1.4, f: -0.18 }, lowerarm_r: { f: 0.62 },
  thigh_r: { f: 0.3, s: 0.28 }, calf_r: { f: 0.85 }, foot_r: { f: 0.45 },
  thigh_l: { f: 0.28, s: 0.27 }, calf_l: { f: 0.9 }, foot_l: { f: 0.4 },
};
export const FALL_DUR = { Fall_Loop: 1.8, Fall_Fast: 1.1 };

export function buildFallClips(model, clips, fwd = 1) {
  const rest = sampleRest(model, clips.get('Idle_Loop'), 0);
  const frames = discoverFrames(model, fwd);
  const loop = (name, a, b) => {
    const d = FALL_DUR[name];
    return compileClip(name, d, [{ t: 0, ...a }, { t: d / 2, ...b }, { t: d, ...a }], { model, frames, rest });
  };
  return [loop('Fall_Loop', DROP_A, DROP_B), loop('Fall_Fast', FAST_A, FAST_B)];
}
