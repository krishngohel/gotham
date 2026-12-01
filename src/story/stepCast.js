// [fin-c] People a story step puts in the world: `cast: [{ id, look, at: { x, y, z }, yaw, clips }]`
// on any step. A person is built (src/actors/civilians/looks.js) when the first step naming their
// id begins, stays while the next steps keep naming it, and is removed at the first step that does
// not. No combat, no collision, no lights: a figure on the shared rig with an idle loop, so a
// person the radio talks about (Night One's engineer in the ticket booth) is standing there.
// Driven by flow.js's 'step' event, so an online guest builds its own copy as it follows the host.
import { createLook, LOOKS } from '../actors/civilians/looks.js';

const IDLES = ['Story_Talk_One', 'Idle_Talking_Loop', 'Civ_Idle_M', 'Idle_Loop'];

// The cast a step wants, by id (pure; tests read it).
export function castOf(step) {
  const out = new Map();
  for (const c of step?.cast ?? []) if (c?.id && LOOKS[c.look] && c.at) out.set(c.id, c);
  return out;
}

export function createStepCast({ scene, assets, events }) {
  const here = new Map(); // id -> { ch, spec }
  const clip = (ch, list) => list.find((c) => ch.animator?.has?.(c) ?? assets?.clips?.has?.(c)) ?? 'Idle_Loop';
  function remove(id) {
    const p = here.get(id);
    if (!p) return;
    p.ch.root.parent?.remove(p.ch.root);
    here.delete(id);
  }
  function place(p, spec) {
    p.ch.root.position.set(spec.at.x, spec.at.y ?? 0, spec.at.z);
    if (p.ch.face) p.ch.face(spec.yaw ?? 0); else p.ch.root.rotation.y = spec.yaw ?? 0;
    p.ch.animator?.play?.(clip(p.ch, spec.clips ?? IDLES), { fade: 0.3 });
    p.spec = spec;
  }
  function setStep(step) {
    const want = castOf(step);
    for (const id of [...here.keys()]) if (!want.has(id)) remove(id);
    for (const [id, spec] of want) {
      let p = here.get(id);
      if (!p) {
        let ch;
        try { ch = createLook(assets, spec.look); } catch (e) { console.warn('stepCast', spec.look, e); continue; }
        scene.add(ch.root);
        p = { ch, spec: null };
        here.set(id, p);
      }
      // Same id, a new mark (he walks out of the booth between steps): move them.
      if (p.spec !== spec) place(p, spec);
    }
  }
  events?.on?.('step', ({ step }) => setStep(step));
  return {
    setStep,
    update(dt) { for (const p of here.values()) p.ch.animator?.update?.(dt); },
    clear() { for (const id of [...here.keys()]) remove(id); },
    get ids() { return [...here.keys()]; },
    byId: (id) => here.get(id)?.ch ?? null,
  };
}
