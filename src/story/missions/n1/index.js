// Night One's four added missions (content round, 2026-11-24). Pure data: no three.js, no DOM.
// Each sits between two of the original missions and gives the tools the night has just taught a
// real use before the next lesson, in the districts next door to the original five:
//
//   m1Short   "One Crate Short"      after the freighter   the South Branch quay and the Yards
//             grapple chain, dive bomb onto a crew, call the Batmobile, a pursuit
//   m1Booth   "The Man in the Booth" after the Monarch     Museum Campus
//             detective trail, a predator promenade, a rescue, detective vision again
//   m1Encore  "The Encore"           after the unmasking   Lakeshore Drive and Robinson Park
//             a pursuit, eject into a glide, a riddle on a timer
//   m1Clocks  "Stopping the Clocks"  after the funhouse    the west quay and the Loop
//             a predator strip, detective vision, the Batwing, a timed descent
//
// Nothing here unlocks anything: abilities and gadgets still arrive on the original steps
// (src/abilities/abilityDefs.js, src/gadgets/gadgetDefs.js). Enemy roles stay in teaching order too
// (grunts only before the Gazette roof teaches knives, rifles only after the Monarch balcony).
// src/game/story.js splices the steps into STEPS after each `after` id; src/story/nights/n1.js
// carries the sites, fights and rooms. Every site was checked against the live collision
// (scripts/site-probe.mjs) on 2026-11-25.

const g = (speaker, text) => ({ speaker, portrait: speaker, text });
const v = (speaker, text) => ({ speaker, portrait: 'radio', text }); // the Joker on an open channel, civilians
const W = (x, y, z, wait = 0, face = null) => ({ x, y, z, wait, face });
const route = (mode, ...points) => ({ mode, points });
const SOUTH = 0, EAST = Math.PI / 2, NORTH = Math.PI, WEST = -Math.PI / 2;

export const N1_SITES = {
  // m1Short: the quay crane, the grain silos and the scrap furnace across the South Branch.
  n1CraneSouth: { x: -262, y: 18.65, z: 122 },
  n1Silo: { x: -340, y: 42.15, z: 30 },
  n1Furnace: { x: -418, y: 0.15, z: 50 },
  n1YardCar: { x: -460, y: 0, z: 60 },
  // m1Booth: the Monarch roof's second cable, then the planetarium on Museum Campus.
  n1FeedA: { x: 172, y: 22, z: -64 },
  n1FeedB: { x: 180, y: 22, z: -52 },
  n1FeedC: { x: 190, y: 22, z: -64 },
  n1Dome: { x: 336, y: 17.4, z: 258 },
  n1DomeRoom: { x: 336, y: 0, z: 281 },
  n1BoothDoor: { x: 336, y: 0, z: 283.2 },
  n1RelayA: { x: 318, y: 0, z: 246 },
  n1RelayB: { x: 354, y: 0, z: 270 },
  // m1Encore: Lakeshore Drive and Founders' Fountain in Robinson Park.
  n1Drive: { x: 345, y: 0, z: -120 },
  n1DriveCar: { x: 345, y: 0, z: -140, yaw: NORTH },
  n1Fountain: { x: 300, y: 0.15, z: -441 },
  n1ValveE: { x: 312, y: 0.15, z: -455 },
  n1ValveS: { x: 300, y: 0.15, z: -443 },
  n1ValveW: { x: 288, y: 0.15, z: -455 },
  // m1Clocks: the west quay, then the Exchange and down through the Loop.
  n1CraneNorth: { x: -262, y: 18.65, z: -118 },
  n1QuayRoom: { x: -260, y: 0, z: -78 },
  n1ClockA: { x: -260, y: 0, z: -30 },
  n1ClockB: { x: -260, y: 0, z: -132 },
  n1Exchange: { x: -140, y: 92, z: -566 },
  n1Lookout: { x: -60, y: 40, z: -495 },
  n1KaneDeck: { x: -85, y: 8.55, z: -449 },
  n1LoopCabinet: { x: -30, y: 0, z: -330 },
  // [fin-c] m1Watch: the south quay (the strip x -267..-257 below the warehouse backs, and the yard
  // between two of them at z 24..36), then the Yards' street loop.
  n1CraneMid: { x: -262, y: 18.65, z: 2 },
  n1SouthQuay: { x: -260, y: 0, z: 30 },
  n1QuayStrip: { x: -262, y: 0, z: 60 },
  n1WatchA: { x: -262, y: 0, z: 46 },
  n1WatchB: { x: -262, y: 0, z: 61 },
  n1WatchC: { x: -262, y: 0, z: 75 },
  n1YardLoop: { x: -310, y: 0, z: 110, yaw: SOUTH },
  // [fin-c] m1Tape: the Lakeshore bandshell lawn, then Lakeshore Drive.
  n1ShellEntry: { x: 300, y: 0, z: 30 },
  n1ShellRoom: { x: 300, y: 0, z: -5 },
  n1ShellTrail1: { x: 318, y: 0, z: -6 },
  n1ShellTrail2: { x: 330, y: 0, z: -9 },
  n1ShellTrail3: { x: 340, y: 0, z: -14 },
  n1ShellCar: { x: 345, y: 0, z: -24, yaw: NORTH },
  // [fin-c] m1River: the river walk under the double deck, then the Loop.
  n1RiverStreet: { x: -90, y: 0, z: -280 },
  n1RiverRoom: { x: -90, y: -4.5, z: -271 },
  n1RiverMedicA: { x: -124, y: -4.5, z: -273 },
  n1RiverMedicB: { x: -88, y: -4.5, z: -268.5 },
  n1RiverMedicC: { x: -52, y: -4.5, z: -273 },
  n1LoopCar: { x: -30, y: 0, z: -345, yaw: SOUTH },
  // [fin-c] m1Market: the Chinatown gate roof and the night market street behind it.
  n1MarketRoof: { x: -332, y: 11.6, z: -150 },
  n1MarketStreet: { x: -415, y: 0, z: -120 },
  n1CameraA: { x: -444, y: 0, z: -121 },
  n1CameraB: { x: -415, y: 0, z: -119 },
  n1CameraC: { x: -386, y: 0, z: -121 },
  n1MarketTrail1: { x: -440, y: 0, z: -119 },
  n1MarketTrail2: { x: -447, y: 0, z: -120 },
  n1MarketTrail3: { x: -450, y: 0, z: -125 },
};

const gr = (dx, dz) => ({ type: 'grunt', dx, dz });
const kn = (dx, dz) => ({ type: 'knife', dx, dz });
const br = (dx, dz) => ({ type: 'brute', dx, dz });
const rf = (dx, dz) => ({ type: 'rifle', dx, dz });

export const N1_FIGHTS = {
  // [fin-c] The three missions added in the length pass. Rooms first, then the two crews that are
  // fought in the open: the boat crew on the river walk (they land along the strip, so every
  // offset keeps to its 8 m width) and the camera crew in the market lane (5 m between the stalls).
  // Night One's second plain brawl, still grunts only (the Docks chapter): the yard between two
  // warehouse backs on the south quay, opened from the crane with a dive bomb like the furnace.
  quayCrew: { site: 'n1SouthQuay', radius: 12, waves: [[gr(-4, -3), gr(4, -3), gr(0, 4), gr(6, 3), gr(-3, 5)], [gr(-5, 4), gr(5, -4), gr(7, 2), gr(-2, -5)], [gr(0, 0), gr(-5, 2), gr(7, -2), gr(3, 5), gr(-2, -4)]] },
  quayGang: { site: 'n1QuayStrip', radius: 22, waves: [[gr(0, -10), gr(1, 4), gr(-1, 12), gr(0, -4)]] },
  // Optional fights on the way to the three later missions (a travel step's interrupts).
  tapeLookout: { site: { x: 345, y: 0, z: 110 }, radius: 12, interrupt: true, waves: [[kn(-2, -2), gr(2, 1), kn(0, 3), gr(-3, 2)]] },
  riverMugging: { site: { x: 161, y: 0.15, z: -430 }, radius: 12, interrupt: true, waves: [[kn(-3, -2), gr(3, -1), br(0, 3), gr(-2, 3)]] },
  marketLookout: { site: { x: -150, y: 0, z: -258 }, radius: 12, interrupt: true, waves: [[rf(-3, -2), kn(3, -1), gr(0, 3), kn(-2, 3)]] },
  shellWatch: { stealth: 'n1Shell' },
  riverWatch: { stealth: 'n1River' },
  riverBoat: { site: 'n1RiverRoom', radius: 40, waves: [[kn(-30, 1), kn(28, -1), gr(-18, 2), br(16, 0)]] },
  marketWatch: { stealth: 'n1Market' },
  marketCrew: { site: 'n1MarketStreet', radius: 18, waves: [[kn(-8, 0.5), kn(8, -0.5), gr(-14, 1), gr(14, -1), gr(0, 1.5)], [br(0, 0), rf(-20, 0), rf(20, 0), kn(-4, -1.5), kn(5, 1.5)]] },
  // The night's one plain brawl among the additions: grunts only (knives are taught later), opened
  // from above with the dive bomb.
  furnace: { site: 'n1Furnace', radius: 14, waves: [[gr(-6, 0), gr(6, 0), gr(0, 6), gr(-4, -8)], [gr(-9, 5), gr(9, -5), gr(4, 8)]] },
  domeWatch: { stealth: 'n1Dome' },
  quayWatch: { stealth: 'n1Quay' },
};

export const N1_ROOMS = {
  // The planetarium's promenade: the paved ring round the stepped dome (x 324..348, z 244..272),
  // which hides each side from the others. She comes in on top of the dome and looks down on all
  // four. (The museum's own roof belongs to an open-world encounter; this one stays clear of it.)
  n1Dome: {
    id: 'n1Dome', site: 'n1DomeRoom', entry: 'n1Dome', radius: 48,
    bounds: { minX: 302, maxX: 366, minY: -1, maxY: 6, minZ: 224, maxZ: 290 },
    lights: [
      { x: 308, y: 4.2, z: 232, r: 5, post: true, base: 0 },
      { x: 363, y: 4.2, z: 284, r: 5, post: true, base: 0 },
      { x: 339.6, y: 4.2, z: 286, r: 4.5, post: true, base: 0 },
    ],
    cover: [
      { x: 310, y: 0, z: 258, w: 1.4, d: 1.4, h: 1.3 },
      { x: 362, y: 0, z: 258, w: 1.4, d: 1.4, h: 1.3 },
      { x: 336, y: 0, z: 229.6, w: 1.4, d: 1.4, h: 1.3 },
      // The ticket booth the engineer is locked in, on the south promenade by the seawall.
      { x: 336, y: 0, z: 285.8, w: 2.6, d: 2.4, h: 2.5 },
    ],
    huddle: { x: 314, y: 0, z: 282 },
    squad: [
      { type: 'rifle', route: route('pingpong', W(314, 0, 240, 2, SOUTH), W(314, 0, 276, 2, NORTH)) },
      { type: 'rifle', route: route('pingpong', W(358, 0, 276, 2, NORTH), W(358, 0, 240, 2, SOUTH)) },
      { type: 'knife', route: route('pingpong', W(320, 0, 234, 3, EAST), W(352, 0, 234, 3, WEST)) },
      { type: 'grunt', route: route('pingpong', W(326, 0, 281, 4, EAST), W(346, 0, 281, 4, WEST)) },
    ],
  },
  // The west quay: a 6 m strip between the river wall and the warehouse backs, 130 m long. The
  // warehouse roofs (10 to 16 m) and the crane she arrives on overlook all of it.
  n1Quay: {
    id: 'n1Quay', site: 'n1QuayRoom', entry: 'n1CraneNorth', radius: 70,
    bounds: { minX: -267, maxX: -254, minY: -1, maxY: 20, minZ: -145, maxZ: -15 },
    lights: [
      { x: -264.4, y: 4.2, z: -112, r: 5, post: true, base: 0 },
      { x: -264.4, y: 4.2, z: -72, r: 5, post: true, base: 0 },
      { x: -264.4, y: 4.2, z: -32, r: 5, post: true, base: 0 },
    ],
    cover: [
      { x: -258.4, y: 0, z: -126, w: 1.4, d: 1.4, h: 1.3 },
      { x: -263.2, y: 0, z: -92, w: 1.4, d: 1.4, h: 1.3 },
      { x: -258.4, y: 0, z: -88, w: 1.4, d: 1.4, h: 1.3 },
      { x: -263.2, y: 0, z: -52, w: 1.4, d: 1.4, h: 1.3 },
      { x: -258.4, y: 0, z: -34, w: 1.4, d: 1.4, h: 1.3 },
    ],
    huddle: { x: -260.5, y: 0, z: -72 },
    squad: [
      { type: 'rifle', route: route('pingpong', W(-260.8, 0, -138, 2, SOUTH), W(-260.8, 0, -104, 2, NORTH)) },
      { type: 'grunt', route: route('pingpong', W(-260.8, 0, -98, 3, SOUTH), W(-260.8, 0, -64, 3, NORTH)) },
      { type: 'knife', route: route('pingpong', W(-260.8, 0, -58, 3, SOUTH), W(-260.8, 0, -40, 3, NORTH)) },
      { type: 'rifle', route: route('pingpong', W(-260.8, 0, -22, 4, NORTH), W(-260.8, 0, -28, 4, NORTH)) },
      { type: 'rifle', route: route('pingpong', W(-263, 0, -76, 5, WEST), W(-263, 0, -84, 5, WEST)) },
    ],
  },
};

// [fin-c] The length pass's three predator rooms. Each has its own `fill` (src/story/rooms.js): spots
// for the light pool on the tiers that have one and soft pools painted on the ground on every tier,
// Potato included, so the squad and the cover read against a lit floor.
Object.assign(N1_ROOMS, {
  // The Lakeshore bandshell lawn: open grass round the stage (x 290..310, z -26..-16), two trees,
  // speaker stacks for cover. She comes in off the drive to the south.
  n1Shell: {
    id: 'n1Shell', site: 'n1ShellRoom', entry: 'n1ShellEntry', radius: 46,
    bounds: { minX: 270, maxX: 330, minY: -1, maxY: 6, minZ: -40, maxZ: 20 },
    lights: [
      { x: 274, y: 4.2, z: -38, r: 5, post: true, base: 0 },
      { x: 326, y: 4.2, z: -38, r: 5, post: true, base: 0 },
      { x: 272, y: 4.2, z: 6, r: 5, post: true, base: 0 },
      { x: 329, y: 4.2, z: -2, r: 5, post: true, base: 0 },
    ],
    fill: [
      { x: 300, y: 8, z: -6, color: 0xffd9a8, intensity: 60, distance: 44, reach: 34, pool: 15 },
      { x: 282, y: 7, z: -26, color: 0xffd9a8, intensity: 50, distance: 36, reach: 30, pool: 9 },
      { x: 318, y: 7, z: 12, color: 0xcfe4ff, intensity: 50, distance: 36, reach: 30, pool: 9 },
    ],
    cover: [
      { x: 290, y: 0, z: -11, w: 1.6, d: 1.2, h: 1.8 },
      { x: 310, y: 0, z: -11, w: 1.6, d: 1.2, h: 1.8 },
      { x: 283, y: 0, z: 4, w: 1.4, d: 1.4, h: 1.3 },
      { x: 317, y: 0, z: 4, w: 1.4, d: 1.4, h: 1.3 },
      { x: 300, y: 0, z: 11, w: 1.6, d: 1.2, h: 1.8 },
      { x: 300, y: 0, z: -31, w: 1.4, d: 1.2, h: 1.3 },
    ],
    huddle: { x: 300, y: 0, z: -6 },
    squad: [
      { type: 'rifle', route: route('pingpong', W(276, 0, -34, 2, SOUTH), W(276, 0, 14, 2, NORTH)) },
      { type: 'rifle', route: route('pingpong', W(327, 0, 14, 2, NORTH), W(327, 0, -34, 2, SOUTH)) },
      { type: 'knife', route: route('pingpong', W(285, 0, -4, 3, EAST), W(315, 0, -4, 3, WEST)) },
      { type: 'grunt', route: route('pingpong', W(290, 0, 17, 4, EAST), W(310, 0, 17, 4, WEST)) },
      { type: 'grunt', route: route('pingpong', W(288, 0, -34, 3, EAST), W(312, 0, -34, 3, WEST)) },
    ],
  },
  // The river walk: a 9 m strip at -4.5 between the river rail and the double deck, 90 m long. The
  // upper deck's edge (y 0) overlooks all of it.
  n1River: {
    id: 'n1River', site: 'n1RiverRoom', entry: 'n1RiverStreet', radius: 60,
    bounds: { minX: -136, maxX: -44, minY: -6, maxY: 1, minZ: -276, maxZ: -266 },
    lights: [
      { x: -128, y: -0.3, z: -267.6, r: 5, post: true, base: -4.5 },
      { x: -104, y: -0.3, z: -267.6, r: 5, post: true, base: -4.5 },
      { x: -74, y: -0.3, z: -267.6, r: 5, post: true, base: -4.5 },
      { x: -47, y: -0.3, z: -267.6, r: 5, post: true, base: -4.5 },
    ],
    fill: [
      { x: -112, y: 0.5, z: -271, color: 0xffd9a8, intensity: 56, distance: 36, reach: 28, pool: 11, ground: -4.5 },
      { x: -68, y: 0.5, z: -271, color: 0xffd9a8, intensity: 56, distance: 36, reach: 28, pool: 11, ground: -4.5 },
    ],
    cover: [
      { x: -116, y: -4.5, z: -268.8, w: 1.4, d: 1.2, h: 1.3 },
      { x: -100, y: -4.5, z: -273.6, w: 1.4, d: 1.2, h: 1.3 },
      { x: -82, y: -4.5, z: -268.8, w: 1.4, d: 1.2, h: 1.3 },
      { x: -66, y: -4.5, z: -273.6, w: 1.4, d: 1.2, h: 1.3 },
      { x: -48, y: -4.5, z: -269.2, w: 1.4, d: 1.2, h: 1.3 },
    ],
    huddle: { x: -90, y: -4.5, z: -271 },
    squad: [
      { type: 'rifle', route: route('pingpong', W(-132, -4.5, -271, 2, EAST), W(-108, -4.5, -271, 2, WEST)) },
      { type: 'grunt', route: route('pingpong', W(-104, -4.5, -271, 3, EAST), W(-86, -4.5, -271, 3, WEST)) },
      { type: 'knife', route: route('pingpong', W(-80, -4.5, -271, 3, EAST), W(-62, -4.5, -271, 3, WEST)) },
      { type: 'rifle', route: route('pingpong', W(-58, -4.5, -271, 2, EAST), W(-52, -4.5, -271, 2, WEST)) },
      { type: 'rifle', route: route('pingpong', W(-94, -4.5, -274.5, 5, NORTH), W(-90, -4.5, -274.5, 5, NORTH)) },
    ],
  },
  // The Chinatown night market: a 5 m lane between two rows of stalls, 74 m long, shopfronts and
  // their roofs on both sides. She comes over the gate roof to the east.
  n1Market: {
    id: 'n1Market', site: 'n1MarketStreet', entry: 'n1MarketRoof', radius: 48,
    bounds: { minX: -452, maxX: -378, minY: -1, maxY: 6, minZ: -126, maxZ: -114 },
    lights: [
      { x: -446, y: 4.2, z: -125.5, r: 5, post: true, base: 0 },
      { x: -406, y: 4.2, z: -114.6, r: 5, post: true, base: 0 },
      { x: -384, y: 4.2, z: -125.5, r: 5, post: true, base: 0 },
    ],
    fill: [
      { x: -432, y: 6, z: -120, color: 0xffc890, intensity: 56, distance: 34, reach: 26, pool: 10 },
      { x: -398, y: 6, z: -120, color: 0xffc890, intensity: 56, distance: 34, reach: 26, pool: 10 },
    ],
    cover: [
      { x: -436, y: 0, z: -121.9, w: 1.2, d: 1.0, h: 1.3 },
      { x: -424, y: 0, z: -118.1, w: 1.2, d: 1.0, h: 1.3 },
      { x: -406, y: 0, z: -121.9, w: 1.2, d: 1.0, h: 1.3 },
      { x: -394, y: 0, z: -118.1, w: 1.2, d: 1.0, h: 1.3 },
    ],
    huddle: { x: -415, y: 0, z: -120 },
    squad: [
      { type: 'rifle', route: route('pingpong', W(-450, 0, -120, 2, EAST), W(-430, 0, -120, 2, WEST)) },
      { type: 'knife', route: route('pingpong', W(-428, 0, -120, 3, EAST), W(-412, 0, -120, 3, WEST)) },
      { type: 'grunt', route: route('pingpong', W(-410, 0, -120, 3, EAST), W(-399, 0, -120, 3, WEST)) },
      { type: 'rifle', route: route('pingpong', W(-391, 0, -120, 2, EAST), W(-380, 0, -120, 2, WEST)) },
      { type: 'rifle', route: route('pingpong', W(-430, 0, -125, 5, SOUTH), W(-420, 0, -125, 5, SOUTH)) },
    ],
  },
});

// Fill lights for the new set pieces (owner note, 2026-11-25: no scene too dark). They are spots in
// the shared light pool (world.lightPool.addSpots): the pool's fixed point lights pick them up
// when a player is near, so the light count never changes.
export const N1_FILLS = [
  { x: 314, y: 7, z: 258, color: 0xffd9a8, intensity: 54, distance: 40, decay: 1.4 },
  { x: 358, y: 7, z: 258, color: 0xffd9a8, intensity: 54, distance: 40, decay: 1.4 },
  { x: 336, y: 7, z: 232, color: 0xffd9a8, intensity: 54, distance: 40, decay: 1.4 },
  { x: 336, y: 6, z: 283, color: 0xcfe4ff, intensity: 54, distance: 36, decay: 1.4 },
  { x: -260, y: 7, z: -112, color: 0xffd9a8, intensity: 54, distance: 40, decay: 1.4 },
  { x: -260, y: 7, z: -72, color: 0xffd9a8, intensity: 54, distance: 40, decay: 1.4 },
  { x: -260, y: 7, z: -32, color: 0xffd9a8, intensity: 54, distance: 40, decay: 1.4 },
  { x: -418, y: 7, z: 50, color: 0xffb070, intensity: 60, distance: 40, decay: 1.4 },
  { x: 300, y: 6, z: -449, color: 0xcfe4ff, intensity: 54, distance: 34, decay: 1.4 },
  // [fin-c] the south quay's yard and strip (m1Watch)
  { x: -260, y: 7, z: 30, color: 0xffd9a8, intensity: 56, distance: 40, decay: 1.4 },
  { x: -262, y: 7, z: 61, color: 0xffd9a8, intensity: 54, distance: 40, decay: 1.4 },
];

// ---------------------------------------------------------------- m1Short: One Crate Short
const SHORT = [
  {
    id: 'shortCount', text: 'One crate is missing. Grapple up the quay crane west along the seawall.', site: 'n1CraneSouth', radius: 7, checkpoint: 'crates', tutorial: ['grapple'],
    nudge: g('alfred', 'The crane, sir. West along the seawall, where the docks give up and the river starts.'),
    lines: [
      g('alfred', 'A small matter of arithmetic, sir. The manifest lists twelve crates. I count eleven on that deck.'),
      g('gordon', 'Harbor patrol saw a pickup leave the pier ten minutes ago, heading west for the South Branch. Something heavy in the bed.'),
      g('alfred', 'The quay crane has the best view of the river. Grapple up and have a look.'),
    ],
    banter: [
      g('gordon', 'For the record, eleven out of twelve is the best recovery rate this department has had all year.'),
      g('alfred', 'I would settle for twelve, Commissioner. The twelfth is the one with the prototype in it. Naturally.'),
    ],
  },
  {
    id: 'toSilo', text: 'Cross the river to the Yards. Grapple up the grain silos for a better look.', site: 'n1Silo', radius: 9, checkpoint: 'n1CraneSouth', tutorial: ['glide'],
    nudge: g('alfred', 'The silos, sir. The tall grey row across the water. Glide over, then grapple up in stages.'),
    lines: [
      g('alfred', 'Tail lights, across the river, going into the Yards. Rail sidings, scrap heaps and very few witnesses.'),
      g('alfred', 'Glide across and take the high ground. The grain silos will do: grapple the lower ledge, then the top.'),
    ],
  },
  {
    // The same lesson the warehouse roof gave (16 m over the yard crew), from 42 m.
    id: 'toFurnace', text: 'The crate is at the scrap furnace below. Glide off the silo and dive bomb the crew.', site: 'n1Furnace', radius: 14, checkpoint: 'n1Silo', tutorial: ['divebomb'],
    nudge: g('gordon', 'The furnace, Batman. West of the silos. It is the thing that is on fire on purpose.'),
    lines: [
      g('alfred', 'There. The scrap furnace, west of you. A pickup, a Wayne Tech crate, and a crew arguing about its weight in copper.'),
      g('gordon', 'They are going to melt a prototype for scrap. Somebody down there has no idea what he stole.'),
      g('alfred', 'You have the height, sir. I believe you know what to do with it.'),
    ],
  },
  { id: 'furnaceFight', type: 'fight', fight: 'furnace', text: 'Stop the furnace crew before the crate goes in.' },
  {
    id: 'callCar', type: 'board', text: 'The foreman drove off with the crate. Call the Batmobile and get in.', site: 'n1YardCar', checkpoint: 'n1Furnace', tutorial: ['callCar'], talk: 'over',
    nudge: g('alfred', 'The car is on the yard road, west of the furnace. It came when called, which is more than I can say for some.'),
    lines: [
      g('alfred', 'The foreman has just left by the yard road, in the pickup, with crate twelve bouncing about in the back.'),
      g('alfred', 'You can call the car from anywhere now, sir. It is rather good at finding you.'),
    ],
  },
  {
    // The yard road (z 90), the line Night Five's own chase runs on.
    id: 'pickupChase', type: 'chase', text: 'Ram the pickup 3 times before it leaves the Yards.', site: 'n1YardCar', checkpoint: 'n1Furnace',
    path: [{ x: -480, z: 90 }, { x: -400, z: 90 }, { x: -330, z: 90 }, { x: -400, z: 90 }],
    van: { type: 'pickup', color: 0x7a4a2e, toast: 'Stop the pickup. Ram it three times!', label: 'PICKUP' },
    lines: [g('gordon', 'Go easy on the ramming, Batman. That crate is worth more than my whole motor pool.')],
  },
];

// ---------------------------------------------------------------- m1Booth: The Man in the Booth
// [fin-c] The engineer himself (src/story/stepCast.js): out of the booth once she has broken the lock,
// by its door, facing the dome, until she leaves the planetarium. He only ever talked on the radio
// before, so the booth he spoke from was empty.
const ENGINEER = { id: 'engineer', look: 'broadcastEngineer', at: { x: 338.4, y: 0, z: 282.9 }, yaw: Math.PI + 0.2 };
const BOOTH = [
  {
    id: 'feedTrace', type: 'scan', text: 'The picture is still up. Detective vision: trace the second cable off the transmitter.', hold: 1.2, checkpoint: 'rig', tutorial: ['detective'],
    lines: [
      g('oracle', 'Bad news. You have his transmitter in your hands and his face is still on every screen. There is a second feed.'),
      g('oracle', 'Use the filter I just sent you. Something on that roof is still carrying a signal.'),
    ],
    points: [
      { site: 'n1FeedA', lines: [g('oracle', 'A splice. He ran a second cable off the rig before you got here. Belt and braces, for a clown.')] },
      { site: 'n1FeedB', lines: [g('oracle', 'Fresh solder, and neat. That is not goon work. Somebody who knows broadcasting did that with a gun in his back.')] },
      { site: 'n1FeedC', lines: [g('oracle', 'A microwave dish, aimed south east at the tallest mast on the lake shore. The planetarium. And the Gazette engineer went missing on his way to work this evening.')] },
    ],
  },
  {
    id: 'toPlanetarium', text: 'Cross to Museum Campus and land on top of the planetarium dome.', site: 'n1Dome', radius: 8, checkpoint: 'rig',
    nudge: g('oracle', 'Museum Campus is south east of Neon Row, on the lake. The planetarium is the stepped dome at the far end, past the museum.'),
    lines: [
      g('gordon', 'The relay is on the planetarium, so that is where the engineer is. His wife has called my desk four times.'),
      g('oracle', 'Rifles on the promenade round it. Do not land on the ground. Take the top of the dome and look before you leap.'),
    ],
    banter: [
      g('alfred', 'The planetarium, sir. You are a patron. I mention it only because the dome you are about to scuff is technically yours.'),
      g('oracle', 'Their late show is called "A Quiet Night Under the Stars". Somebody should tell the clowns.'),
    ],
  },
  {
    id: 'domeWatch', type: 'fight', fight: 'domeWatch', text: 'Four of them round the planetarium. Drop into the dark between the lamps and take them silently.', checkpoint: 'n1Dome', tutorial: ['silent'],
    lines: [
      g('oracle', 'Four on the promenade, one to a side. The dome hides each of them from the other three. Use that.'),
      g('alfred', 'The same rules as the balcony, sir. Crouch, pick the one nobody is watching, and be somewhere else afterwards.'),
    ],
  },
  {
    id: 'freeEngineer', text: 'Break the lock on the ticket booth and let the engineer out.', site: 'n1BoothDoor', radius: 3, checkpoint: 'n1Dome',
    nudge: g('oracle', 'The ticket booth on the south side, by the seawall lamp. He is inside it, and he is knocking.'),
    lines: [
      g('oracle', 'Promenade is quiet. The ticket booth on the south side is locked from the outside, and somebody in it is being very polite about that.'),
    ],
  },
  {
    id: 'relayKill', type: 'scan', text: 'Detective vision: find the two relay boxes he was made to wire, at the foot of the dome.', hold: 1.2, checkpoint: 'n1Dome',
    cast: [ENGINEER],
    lines: [
      v('engineer', 'Thank you. Sincerely. They made me build it twice. One box feeds the picture, one feeds the sound. Either side of the dome, at the foot of it.'),
      v('engineer', 'Pull both or he just becomes a radio show. Nobody wants that either.'),
    ],
    points: [
      { site: 'n1RelayA', lines: [g('oracle', 'Picture is down. Half the city is now staring at a blank screen and feeling better about it.')] },
      { site: 'n1RelayB', lines: [g('oracle', 'And sound. He is off the air, all of him. GCPD is on the stairs for the engineer.')] },
    ],
  },
];

// ---------------------------------------------------------------- m1Encore: The Encore
const ENCORE = [
  {
    id: 'toDrive', text: 'One van is unaccounted for. Head east through the statue garden to Lakeshore Drive.', site: 'n1Drive', radius: 16, checkpoint: 'antidote',
    nudge: g('nightwing', 'Lakeshore Drive, B. East until you run out of city and hit lake.'),
    lines: [
      g('nightwing', 'One thing before the plaza. I loaded four vans for him tonight. You have stopped two and you are standing on the third.'),
      g('nightwing', 'The fourth left early with the spare charges, north up Lakeshore Drive. He called it the encore. For when the tower disappoints.'),
      g('gordon', 'I can close the Drive at the park, but my cars will not catch it. Yours will.'),
    ],
    banter: [
      g('nightwing', 'In my defence, I put a flat on the fourth one. He had a spare. Who carries a spare?'),
      g('alfred', 'Robinson Park is up that road, sir. Your mother planted half of it. Do try to keep the van off the lawns.'),
    ],
  },
  {
    id: 'encoreBoard', type: 'board', text: 'Get in the Batmobile on Lakeshore Drive.', site: 'n1DriveCar', checkpoint: 'n1Drive', talk: 'over',
    nudge: g('alfred', 'The car is on the Drive, pointing north, engine running. It would like to go.'),
    lines: [g('alfred', 'The car is on the Drive, sir. The van has a head start and a great deal of purple paint.')],
  },
  {
    // Lakeshore Drive (x 345), the line Night Six's chase runs on.
    id: 'encoreChase', type: 'chase', text: 'Ram the party van 3 times before it reaches the park.', site: 'n1DriveCar', checkpoint: 'n1Drive',
    path: [{ x: 345, z: -200 }, { x: 345, z: -420 }, { x: 345, z: -600 }, { x: 345, z: -420 }],
    van: { type: 'van_delivery', color: 0x6c3fa3, toast: 'Stop the party van. Ram it three times!', label: 'PARTY VAN' },
    lines: [g('nightwing', 'Purple van, balloons painted on the side, driving like it stole itself. That is the one.')],
  },
  {
    id: 'toFountain', text: 'The crew dumped the charges at the fountain in the park. Eject from the car and glide in.', site: 'n1Fountain', radius: 12, checkpoint: 'n1Drive', tutorial: ['eject'],
    nudge: g('gordon', "Founders' Fountain, Batman. In the park, just west of the Drive. The thing with the water."),
    lines: [
      g('gordon', "Van is stopped. But it is empty. My officers say the crew carried a rack of canisters into the park, to Founders' Fountain."),
      g('alfred', 'The car has an ejector seat, sir. I mention it because the park does not have a road.'),
    ],
  },
  {
    id: 'valves', type: 'puzzle', site: 'n1Fountain', text: 'Close the three valve plates round the fountain in the order of the riddle, before the rack vents.', checkpoint: 'n1Drive',
    riddleTitle: 'THE ENCORE',
    riddle: 'A good joke has three parts, Bats. The setup comes in where the sun does. The pause faces dead south, where the smart birds go. The punchline goes down with the sun. Tell it in order.',
    plates: [
      { id: 'E', site: 'n1ValveE', label: 'East, the lake side' },
      { id: 'S', site: 'n1ValveS', label: 'South' },
      { id: 'W', site: 'n1ValveW', label: 'West, the city side' },
    ],
    order: ['E', 'S', 'W'], timer: 80, wrongCost: 8, plateRadius: 1.6,
    lines: [
      v('joker', 'Oh, you found my encore! It was going to be a surprise. Three valves, one right order, and a little rhyme to help you fail.'),
      g('alfred', 'Three plates round the fountain, sir. East is the lake. I would start by thinking about where the sun comes up.'),
    ],
    wrongLines: [
      v('joker', 'Wrong! You stepped on the punchline. Nobody ever lets me finish.'),
      v('joker', 'Timing, Bats. Timing. Sunrise, then the birds, then sunset. I am practically telling it for you.'),
    ],
    failLines: [v('joker', 'And the room goes quiet. From the top, then. I do love a second show.')],
  },
];

// ---------------------------------------------------------------- m1Clocks: Stopping the Clocks
const CLOCKS = [
  {
    id: 'toQuay', text: 'The gas listens for the midnight time signal. Reach the crane on the west quay.', site: 'n1CraneNorth', radius: 7, checkpoint: 'plaza',
    nudge: g('oracle', 'West of the plaza, on the river. The quay crane, north end. You cannot miss a crane.'),
    lines: [
      g('oracle', 'Batman, I am inside the funhouse wiring. The tower release is not on a timer. It listens for the city time signal at midnight.'),
      g('oracle', 'Two relay clocks pass that signal along: the harbor master clock on the west quay, and the Exchange in the Loop. Stop both and he has to set it off by hand.'),
      g('nightwing', 'Go. I will walk these people out and find the rest. Somebody up there is still filming.'),
    ],
    banter: [
      g('gordon', 'So the plan is to stop every clock in Gotham. My pension paperwork will be thrilled.'),
      g('oracle', 'Two clocks, Commissioner. Everyone else can keep being late on their own.'),
    ],
  },
  {
    id: 'quayWatch', type: 'fight', fight: 'quayWatch', text: 'Rifles along the quay below. Drop on them from the roofs, one at a time.', checkpoint: 'n1CraneNorth',
    lines: [
      g('oracle', 'Five of them strung out along the quay, guarding a clock. A long thin room with no ceiling. You like those.'),
      g('alfred', 'The warehouse roofs run the whole length of it, sir. I would stay up there between introductions.'),
    ],
  },
  {
    id: 'quayClock', type: 'scan', text: 'Detective vision: find the relay clock on the quay and the cable that feeds it.', hold: 1.2, checkpoint: 'n1CraneNorth',
    lines: [g('oracle', 'Quay is clear. The clock is in a cabinet at the south end. Its feed comes in at the north end. I need eyes on both.')],
    points: [
      { site: 'n1ClockA', lines: [g('oracle', 'Got it. The harbor master clock has not been wrong since 1931. It is about to be wrong for a very good reason.')] },
      { site: 'n1ClockB', lines: [g('oracle', 'Feed is cut. One relay left: the top of the Exchange, north over the river. It is a long way up.')] },
    ],
  },
  {
    id: 'toExchange', text: 'Call the Batwing. Fly north over the river and drop onto the roof of the Exchange.', site: 'n1Exchange', radius: 10, checkpoint: 'n1CraneNorth', tutorial: ['callBatwing', 'fly'],
    nudge: g('alfred', 'The Exchange, sir. The tallest dark tower in the Loop, north west of you. The Batwing will put you above it.'),
    lines: [
      g('alfred', 'The Exchange roof is ninety metres up, sir. I would not climb it. I would arrive.'),
      g('nightwing', 'This is the bit the Batwing is for. Call it, fly north, and step out over the roof.'),
    ],
    banter: [
      g('oracle', 'That is the Loop under you. Banks, the El, City Hall, and more closed-circuit cameras than people. Wave if you like.'),
      g('alfred', 'Wayne Tower is the tall one in the middle, sir. Lucius left a light on. He usually does.'),
    ],
  },
  {
    // A descent against the clock: 92 m down to the street in three glides.
    id: 'pulseRun', type: 'traverse', text: 'The relay is rerouting down the block. Dive to each junction box before the test pulse.', checkpoint: 'n1Exchange', tutorial: ['dive'],
    gates: ['n1Lookout', 'n1KaneDeck', 'n1LoopCabinet'], timer: 85, bonus: 12, radius: 5.5,
    failTitle: 'THE PULSE WENT OUT', failText: 'Back to the first junction box and go again.',
    failLines: [g('oracle', 'Test pulse went through. It is only a test, so we get another go. Back to the first box.')],
    lines: [
      g('oracle', 'Relay is dead, but it is clever: it is rerouting through three junction boxes down the block, and it tests the line every minute and a half.'),
      g('oracle', 'A rooftop to the south east, the El platform below that, then a cabinet on the street by the river. Dive. Do not take the stairs.'),
    ],
  },
];

// ---------------------------------------------------------------- [fin-c] m1Watch: The Night Watch
// After the crate. The harbor watchmen who should have logged the freighter are missing: the crew
// locked them in containers on the south quay. The crane, a dive bomb into the crew, the
// watchmen freed against the clock, then the paymaster's car, and his list of every job tonight
// (which is how Oracle knows where to look for the rest of the night).
const WATCH = [
  {
    id: 'toWatch', text: 'The harbor watchmen are missing. Grapple up the middle crane on the south quay, east of the Yards.', site: 'n1CraneMid', radius: 7, checkpoint: 'n1YardCar',
    nudge: g('gordon', 'The middle crane on the quay, Batman. Back east across the river from the Yards, between the two you have already climbed.'),
    lines: [
      g('gordon', 'Crate twelve is in my evidence van. The foreman is in the back of a squad car, and he is talking. Mostly about his lawyer.'),
      g('gordon', 'He did say one useful thing. The three harbor watchmen who should have seen that freighter come in are locked in containers on the south quay.'),
      g('alfred', 'The middle crane overlooks the whole quay, sir. Their crew is still down there, loading a barge.'),
    ],
    banter: [
      g('alfred', 'The watchmen are paid to watch, sir. I suspect tonight they will ask for a raise.'),
      g('gordon', 'Harbor patrol wants to know who keeps grappling their cranes. I told them it is a seagull.'),
    ],
  },
  {
    id: 'quayCrew', type: 'fight', fight: 'quayCrew', text: 'The crew is loading the barge in the yard below. Glide off the crane and dive bomb them.', checkpoint: 'n1CraneMid', tutorial: ['divebomb'],
    lines: [
      g('alfred', 'A dozen of them in the yard between the warehouses, sir, carrying boxes and complaining. You have the height again.'),
      g('gordon', 'Leave me a couple who can still talk. Somebody has the key to those containers.'),
    ],
  },
  {
    id: 'quayRescue', type: 'rescue', text: 'Three watchmen are locked in containers along the quay. Break the locks before the barge casts off', checkpoint: 'n1CraneMid', retry: true,
    timer: 150, hold: 2.4, guard: 'quayGang', prop: 'crate', workLabel: 'BREAKING THE LOCK',
    captives: [
      { id: 'night', site: 'n1WatchA', label: 'The night watchman', lines: [v('watchman', 'They said it was a surprise party. It was not a good surprise party.')] },
      { id: 'radio', site: 'n1WatchB', label: 'The radio operator', lines: [v('radio operator', 'I logged the freighter! Then they took the log. And the pen. And me.')] },
      { id: 'cook', site: 'n1WatchC', label: 'The canteen cook', lines: [v('cook', 'I am not even a watchman. I make the soup. Please let the soup be all right.')] },
    ],
    lines: [
      g('alfred', 'The containers on the quay strip, sir, and a few more of them guarding the doors. They mean to put the containers on the barge.'),
      v('goon', 'Get the boxes on the barge! The boss says no witnesses, so the witnesses go on the barge!'),
    ],
    mopUpLines: [g('gordon', 'Harbor patrol has the watchmen. Whoever is still standing on that quay is yours.')],
    failLines: [g('alfred', 'The barge cast off with a container aboard and the harbor patrol turned it round. From the crane again, sir.')],
    doneLines: [
      v('radio operator', 'Their paymaster was here. Little man, big envelope, a list of every job tonight. He just drove off toward the Yards.'),
      g('gordon', 'A list of every job tonight. Batman, I would very much like that envelope.'),
    ],
  },
  {
    id: 'watchBoard', type: 'board', text: 'The paymaster is driving off with the list. Get in the Batmobile on the Yards road.', site: 'n1YardLoop', checkpoint: 'n1CraneMid', tutorial: ['callCar'], talk: 'over',
    nudge: g('alfred', 'The car is on the Yards road, sir, west of the quay. Or call it to you. It does not mind.'),
    lines: [g('alfred', 'The car is waiting on the Yards road, sir. He is in a green pickup with a very large envelope.')],
  },
  {
    // The Yards' street loop (x -370 and -310, z 90 to 197), the circuit Night Five's chase runs.
    id: 'watchChase', type: 'chase', text: 'Ram the paymaster 3 times before he leaves the Yards.', site: 'n1YardLoop', checkpoint: 'n1CraneMid',
    path: [{ x: -310, z: 90 }, { x: -310, z: 197 }, { x: -370, z: 197 }, { x: -370, z: 90 }],
    van: { type: 'pickup', color: 0x3c6a46, toast: 'Stop the paymaster. Ram him three times!', label: 'PAYMASTER' },
    lines: [
      g('gordon', 'Green pickup, one very nervous driver. Go easy. I want the envelope readable.'),
      g('oracle', 'Oracle here. When you have that list, send it to me. Every job on it is somewhere you will be going tonight.'),
    ],
  },
];

// ---------------------------------------------------------------- [fin-c] m1Tape: The Midnight Tape
// After the booth. The engineer's last piece of news: the Joker had him record the midnight message
// too, and the tape went to the bandshell on the lake. Uses what the Monarch taught: silent
// takedowns, detective vision (now as a case with a board), then the car.
const TAPE = [
  {
    id: 'toShell', text: 'The Joker recorded his midnight message. Get to the bandshell on the lake shore, north of the campus.', site: 'n1ShellEntry', radius: 9, checkpoint: 'n1Dome',
    cast: [ENGINEER],
    nudge: g('oracle', 'The bandshell, Batman. The big white shell on the lawn by Lakeshore Drive, north of the museum. Follow the speakers.'),
    lines: [
      v('engineer', 'One more thing, before the police take me home. He made me record him. Twice, because he did not like his first laugh.'),
      v('engineer', 'A tape, for midnight, in case the transmitter went. Two of them took it to the bandshell on the lake, with a speaker stack the size of a bus.'),
      g('oracle', 'If that tape plays at midnight the whole lake shore hears it, and every radio that picks up the park feed. Go and take it off them.'),
    ],
    banter: [
      g('alfred', 'The Lakeshore bandshell, sir. The symphony plays there on summer nights. I do not believe this counts as a summer night.'),
      g('oracle', 'Park feed is live. It is playing elevator music. For now.'),
    ],
    interrupts: [{ id: 'tapeLookout', at: { x: 345, z: 110 }, radius: 24, fight: 'tapeLookout', lines: [g('oracle', 'Four of his on Lakeshore Drive, waving the traffic round the bandshell. Optional, but they will radio ahead.')] }],
  },
  {
    id: 'shellWatch', type: 'fight', fight: 'shellWatch', text: 'Five of them on the lawn round the bandshell. Use the trees and the speaker stacks. Take them silently.', checkpoint: 'n1ShellEntry', tutorial: ['silent'],
    lines: [
      g('oracle', 'Five on the lawn. Two rifles walking the edges, three inside. Open grass, so the speaker stacks and the trees are your walls.'),
      g('alfred', 'They are watching the road, sir. Nobody ever watches the lawn.'),
    ],
  },
  {
    id: 'tapeCase', type: 'case', text: 'The deck is empty. Work out where the tape went, at the bandshell.', checkpoint: 'n1ShellEntry',
    lines: [g('oracle', 'Lawn is clear, and the tape deck on the stage is empty. Somebody left in a hurry. Detective vision: tag everything.')],
    case: {
      title: 'The Midnight Tape', scene: 'n1ShellRoom',
      blurb: 'A speaker stack, a tape deck with no tape in it, and a crew that left before the show.',
      evidence: [
        { id: 'deck', at: { site: 'n1ShellRoom', dx: -4, dz: -9 }, glyph: 'object', label: 'A tape deck, lid open, empty', text: 'Warm. It ran a test a few minutes ago and then somebody took the reel out.', lines: [g('oracle', 'The deck is still warm. They tested it, then pulled the reel. They heard you coming.')] },
        { id: 'cable', at: { site: 'n1ShellRoom', dx: 7, dz: -8 }, glyph: 'mark', label: 'Speaker cable, cut', text: 'Cut, not unplugged. They were not planning to come back for the stack.', lines: [g('alfred', 'Cut clean through, sir. One does not cut a cable one intends to use again.')] },
        { id: 'boots', at: { site: 'n1ShellRoom', dx: 3, dz: 6 }, glyph: 'print', label: 'Boot prints in the wet grass', text: 'One man, running, heavier on the left. He was carrying something in his right hand.', lines: [g('oracle', 'One set of prints, running east. Heavy on one side. He has the reel under his arm.')] },
        { id: 'cup', at: { site: 'n1ShellRoom', dx: -9, dz: 4 }, glyph: 'drop', label: 'A spilled coffee, still steaming', text: 'Dropped where he stood when the lookout shouted. He did not stop to pick it up.', lines: [g('alfred', 'Coffee, still hot, and abandoned. I can think of no clearer sign of panic.')] },
      ],
      reconstruct: {
        prompt: 'What happened to the tape?',
        lines: [g('oracle', 'Four things. Put them in order and we know where the reel went.')],
        cards: [
          { id: 'run', text: 'He ran east across the lawn with the reel.' },
          { id: 'test', text: 'They played a test of the tape on the stage deck.' },
          { id: 'shout', text: 'The lookout saw Batman and shouted.' },
          { id: 'cut', text: 'Somebody cut the speaker cable behind him.' },
        ],
        order: ['test', 'shout', 'run', 'cut'],
      },
      trail: { kind: 'tyre', text: 'A van was parked on the grass. Follow its tyre marks to the drive', points: ['n1ShellTrail1', 'n1ShellTrail2', 'n1ShellTrail3'] },
      trailLines: [g('oracle', 'He ran to a van parked on the grass. Tyre marks, deep ones. They go east, toward the drive.')],
      solvedLines: [g('oracle', 'The marks turn onto Lakeshore Drive. A white van, and it is already moving. Get the car.')],
    },
  },
  {
    id: 'tapeBoard', type: 'board', text: 'The van with the tape is on Lakeshore Drive. Get in the Batmobile.', site: 'n1ShellCar', checkpoint: 'n1ShellRoom', talk: 'over',
    nudge: g('alfred', 'The car is on the drive, sir, just east of the lawn. Pointing the right way, for once.'),
    lines: [g('alfred', 'I have sent the car to the drive, sir. It is parked on the lake side, engine running.')],
  },
  {
    // Lakeshore Drive (x 345), south of where the Encore runs.
    id: 'tapeChase', type: 'chase', text: 'Ram the tape van 3 times before it gets off the lake shore.', site: 'n1ShellCar', checkpoint: 'n1ShellRoom',
    path: [{ x: 345, z: -70 }, { x: 345, z: 40 }, { x: 345, z: -180 }, { x: 345, z: 30 }],
    van: { type: 'van_delivery', color: 0xe8e4da, toast: 'Stop the tape van. Ram it three times!', label: 'TAPE VAN' },
    lines: [
      g('oracle', 'White van, no plates, a speaker painted on the side. He thinks that is subtle.'),
      v('joker', 'Bats! You are going to love the tape. I do a voice. Several voices, actually.'),
    ],
  },
];

// ---------------------------------------------------------------- [fin-c] m1River: The First Doses
// After the Encore. The antidote is going to the hospitals, and Harley's last crew has taken the
// medics carrying the first doses down to the river walk to trade them for her. A room under the
// double deck, a rescue on a clock with the boat crew landing, then the car on the Loop.
const RIVER = [
  {
    id: 'toRiver', text: 'The medics with the first doses have been taken. Get to the river walk under the double deck, south west of the park.', site: 'n1RiverStreet', radius: 9, checkpoint: 'n1Drive',
    nudge: g('gordon', 'The river walk, Batman. Under the double deck where Lower Gotham meets the river. Come in from the upper road.'),
    lines: [
      g('gordon', 'Bad news with the good. The antidote van for Gotham General was stopped on the double deck. Two medics and a driver are missing, with the first cases of doses.'),
      g('oracle', 'Their phones are under the deck, on the river walk. Harley left a crew behind and they want to trade the medics for her.'),
      g('nightwing', 'I know those guys. Rifles, and they never look up. Take the upper road and look down.'),
    ],
    banter: [
      g('gordon', 'The hospitals have stopped calling me every five minutes. Now it is every two.'),
      g('alfred', 'The double deck, sir. Two roads, one on top of the other. Your father called it the only honest bridge in the city: it never pretended to be just one thing.'),
    ],
    interrupts: [{ id: 'riverMugging', at: { x: 161, z: -430 }, radius: 24, fight: 'riverMugging', lines: [g('gordon', 'A unit outside City Hall says four of her crew are robbing the night bus. On your way, if you want them.')] }],
  },
  {
    id: 'riverWatch', type: 'fight', fight: 'riverWatch', text: 'Five of them on the river walk below. Drop on them from the upper road, one at a time.', checkpoint: 'n1RiverStreet',
    lines: [
      g('oracle', 'Five on the walk, strung out along the rail, and one watching the upper road. A long thin room. Use the deck edge.'),
      g('alfred', 'The lamps are along the river side, sir. The deck side is the dark one.'),
    ],
  },
  {
    id: 'riverRescue', type: 'rescue', text: 'The medics are locked in cargo crates on the walk and the boat is landing. Break the locks before it ties up', checkpoint: 'n1RiverStreet', retry: true,
    timer: 150, hold: 2.4, guard: 'riverBoat', prop: 'crate', workLabel: 'BREAKING THE LOCK',
    captives: [
      { id: 'driver', site: 'n1RiverMedicA', label: 'The ambulance driver', lines: [v('driver', 'Twenty years driving an ambulance. First time anybody has put me in the back of a crate.')] },
      { id: 'medic', site: 'n1RiverMedicB', label: 'The paramedic', lines: [v('paramedic', 'The doses are in the cool box by the rail. Nobody shook it, did they? Tell me nobody shook it.')] },
      { id: 'nurse', site: 'n1RiverMedicC', label: 'The nurse', lines: [v('nurse', 'I was off at eleven. I would like that noted somewhere.')] },
    ],
    lines: [
      g('oracle', 'Three crates on the walk with people in them, and a boat coming in from the river with more of them. A guard standing over a crate will stop you opening it.'),
      v('goon', 'Boat is here! Load the crates, the clown girl wants her medics!'),
    ],
    mopUpLines: [g('gordon', 'My officers are on the stairs for the medics. The boat crew is still on the walk. Your turn.')],
    failLines: [g('oracle', 'They got a crate on the boat. It turned back when the harbor patrol lit it up. Again, from the stairs.')],
    doneLines: [
      v('paramedic', 'One case is missing. The driver of their car took it up the stairs to the Loop. He thinks it is worth money.'),
      g('alfred', 'The first doses are on their way to the hospital, sir. Very nearly all of them.'),
    ],
  },
  {
    id: 'riverBoard', type: 'board', text: 'A car is running for the Loop with a case of the antidote. Get in the Batmobile on the street south of the deck.', site: 'n1LoopCar', checkpoint: 'n1RiverStreet', talk: 'over',
    nudge: g('alfred', 'The car is in the Loop, sir, just south of the double deck. Up the stairs and across.'),
    lines: [g('alfred', 'The car is waiting in the Loop, sir. I would hurry: a case of antidote is not a thing to sell.')],
  },
  {
    // The Loop streets (z -359 and -291, x -150 to 150), the circuit Night Three's pursuit runs.
    id: 'riverChase', type: 'chase', text: 'Ram the getaway car 3 times before it leaves the Loop.', site: 'n1LoopCar', checkpoint: 'n1RiverStreet',
    path: [{ x: 30, z: -359 }, { x: 150, z: -359 }, { x: 150, z: -291 }, { x: -30, z: -291 }, { x: -150, z: -291 }, { x: -150, z: -359 }],
    van: { type: 'van_delivery', color: 0x8a2a3a, toast: 'Stop the getaway car. Ram it three times!', label: 'ANTIDOTE THIEF' },
    lines: [g('gordon', 'Maroon van, one driver, a case of medicine on the passenger seat. Bring the case back in one piece. The van I do not care about.')],
  },
];

// ---------------------------------------------------------------- [fin-c] m1Market: Live at Midnight
// After the clocks. Nightwing heard somebody "still filming": the Joker's own camera crew, set up to
// broadcast the tower live. A room in the Chinatown night market, the cameras found in detective
// vision, then the crew itself in the lane.
const MARKET = [
  {
    id: 'toMarket', text: 'His camera crew is in Chinatown, ready to film the tower. Land on the Chinatown gate roof.', site: 'n1MarketRoof', radius: 6, checkpoint: 'n1LoopCabinet',
    nudge: g('oracle', 'The Chinatown gate, Batman. West of the plaza, past the river. The roof of the big red gate.'),
    lines: [
      g('oracle', 'Nightwing was right, somebody is still filming. A crew in Chinatown has three cameras and a dish aimed at the clock tower.'),
      g('oracle', 'Whatever happens at midnight, he wants it live. Cut the cameras and he has no audience.'),
      g('nightwing', 'The night market. They use the stalls as cover. So do you.'),
    ],
    banter: [
      g('alfred', 'The night market, sir. Your mother bought me a very ugly teapot there once. I still use it.'),
      g('oracle', 'Their dish is pointed at the tower. They are getting a lovely shot of the rain.'),
    ],
    interrupts: [{ id: 'marketLookout', at: { x: -150, z: -258 }, radius: 24, fight: 'marketLookout', lines: [g('nightwing', 'Lookouts on the west end of the bridge, B. Four of them. They will tell the crew you are coming. Your call.')] }],
  },
  {
    id: 'marketWatch', type: 'fight', fight: 'marketWatch', text: 'Five of them in the market lane. Stay on the roofs and the stalls, and take them silently.', checkpoint: 'n1MarketRoof',
    lines: [
      g('oracle', 'Five in the lane between the stalls. Four walking it end to end, one by the lamp watching the roofs. Narrow, like the quay.'),
      g('nightwing', 'Tip: the stall awnings take your weight. I know because I fell through one in training. Once.'),
    ],
  },
  {
    id: 'marketCams', type: 'case', text: 'Find the cameras in the market lane and work out where the crew went.', checkpoint: 'n1MarketRoof',
    lines: [g('oracle', 'Lane is quiet, and the feed is still up. Three cameras, all wired to the dish. Tag them in detective vision and I will cut each one.')],
    case: {
      title: 'Live at Midnight', scene: 'n1MarketStreet',
      blurb: 'Three cameras, one dish, and a film crew that is not in the lane any more.',
      evidence: [
        { id: 'lens', at: 'n1CameraA', glyph: 'object', label: 'A long lens on a tripod, aimed at the tower', text: 'Framed on the clock face. Somebody spent a long time getting it level.', lines: [g('oracle', 'One. A long lens on the clock face. Feed cut.')] },
        { id: 'react', at: 'n1CameraB', glyph: 'object', label: 'A handheld camera on a stall, aimed at the lane', text: 'Pointed where you would land. He wanted a reaction shot.', lines: [g('oracle', 'Two. This one was pointed at the lane, at you. He wanted a reaction shot. Cut.')] },
        { id: 'wide', at: 'n1CameraC', glyph: 'object', label: 'A wide camera on the east stall', text: 'The establishing shot: the gate, the lanterns, the rain. Very pretty. Very cut.', lines: [g('oracle', 'Three, and the dish is talking to nobody.')] },
        { id: 'bowls', at: { site: 'n1MarketStreet', dx: -30, dz: -4 }, glyph: 'drop', label: 'Noodle bowls, still warm, on the stall counter', text: 'Five bowls, half eaten. The crew went for dinner between takes and left when you landed.', lines: [g('alfred', 'Five bowls of noodles, sir, abandoned mid meal. Whatever else they are, they are not professionals.')] },
      ],
      reconstruct: {
        prompt: 'How did the crew set up for midnight?',
        lines: [g('oracle', 'Put it in order and we will know where they are hiding.')],
        cards: [
          { id: 'tower', text: 'They framed the long lens on the clock tower.' },
          { id: 'dish', text: 'They aimed the dish at the tower relay.' },
          { id: 'dinner', text: 'They went for noodles between takes.' },
          { id: 'hide', text: 'They saw Batman land and hid at the west end.' },
        ],
        order: ['dish', 'tower', 'dinner', 'hide'],
      },
      trail: { kind: 'footprints', text: 'Wet footprints from the noodle stall. Follow them west', points: ['n1MarketTrail1', 'n1MarketTrail2', 'n1MarketTrail3'] },
      trailLines: [g('oracle', 'Five sets of wet shoes, going west from the noodle stall. They did not go far.')],
      solvedLines: [g('nightwing', 'Found them. Behind the last stall. And they found you.')],
    },
  },
  {
    id: 'marketCrew', type: 'fight', fight: 'marketCrew', text: 'The camera crew wants its cameras back. Beat them in the lane.', checkpoint: 'n1MarketRoof',
    lines: [
      v('goon', 'Who unplugged the cameras? Boss said this was the money shot!'),
      g('nightwing', 'Big one is the director. Cape him first, then the beatdown. Directors never like being told no.'),
    ],
  },
  {
    id: 'marketDish', text: 'The relay dish is on the gate roof, still aimed at the tower. Climb back up and turn it to the sky.', site: 'n1MarketRoof', radius: 4, checkpoint: 'n1MarketStreet',
    nudge: g('oracle', 'The dish, Batman. On top of the big red gate at the east end of the lane, where you came in.'),
    lines: [
      g('oracle', 'Crew is down. One last thing: their dish on the gate roof is still locked on the tower relay. You walked right past it.'),
      g('alfred', 'Point it at the sky, sir. Let the Joker broadcast to the pigeons.'),
    ],
  },
];

// The missions in story order. `after`: the original step each one follows (two missions after
// the same step run in this order).
export const N1_MISSIONS = [
  { id: 'm1Short', title: 'One Crate Short', after: 'rewardCrates', steps: SHORT },
  { id: 'm1Watch', title: 'The Night Watch', after: 'rewardCrates', steps: WATCH },
  { id: 'm1Booth', title: 'The Man in the Booth', after: 'rewardRig', steps: BOOTH },
  { id: 'm1Tape', title: 'The Midnight Tape', after: 'rewardRig', steps: TAPE },
  { id: 'm1Encore', title: 'The Encore', after: 'courierReveal', steps: ENCORE },
  { id: 'm1River', title: 'The First Doses', after: 'courierReveal', steps: RIVER },
  { id: 'm1Clocks', title: 'Stopping the Clocks', after: 'funhouseFight', steps: CLOCKS },
  { id: 'm1Market', title: 'Live at Midnight', after: 'funhouseFight', steps: MARKET },
];

// The original step list with each mission's steps spliced in after its `after` step. Each added
// step carries its mission id (nights/n1.js groups the rest by where each mission starts).
export function withMissions(base, missions = N1_MISSIONS) {
  const out = [];
  for (const s of base) {
    out.push(s);
    for (const m of missions) if (m.after === s.id) for (const step of m.steps) { step.mission = m.id; out.push(step); }
  }
  return out;
}
