// Night Nine, "The Last Laugh" (Act V, Arkham): the finale. The Joker walked out of Arkham on the
// door Black Mask paid for, took Amusement Mile and then the island back. A rematch that remixes
// Night One (the clowns, the funhouse, the van, the buzzer floor) with every trick learned since:
// a wing of fear gas, a greenhouse of dazed inmates, a riddle left in a cell, a frozen clock tower,
// and a dual boss in the yard built for two players (solo, the ally takes Harley). The ending's
// tone comes from the double life: who is still standing with Bruce (src/story/lifeSteps.js
// endingFor: family, partners, exposed, alone). After it: credits, free roam, replay, NG+.
// New role this night: the heavy (tutorial on the pier). Format: docs/design/story-format.md.
import { g, v, B, face, recap } from './common.js';
import { W, route } from '../rooms.js';
// [missions] Four more missions before the endgame (docs/design/briefs/missions-round.md), each
// collecting on something the earlier nights left owing:
//   m9Date     "bring a date": Mara Quell is restoring the ballroom ceiling when the clowns take the
//              pier. Walk in the front door as Bruce Wayne, or come through the roof as Batman: a
//              predator room either way, easier if the fuses went first, and she remembers which
//              of you turned up
//   m9Air      the laugh on the pier loudspeakers carries Black Mask's jammer (the copy of the file
//              that reached cell 0801): a fight with the belt and the visor dark, the transmitter on
//              the Wheel, the generator crew at the carousel
//   m9Parade   the riot drones he ordered for Blackgate, repainted as a parade, on Lakeshore Drive;
//              and the Penguin's boat crew on the Arkham lawn, come to collect a boss who is in
//              another prison
//   m9Breach   the door Black Mask paid for: what blew it, who was bought, and the staff it left
//              on the wrong side. How hard it is depends on whether the ward is still speaking to you
// [fin9] Four more on the way to the yard (tests/unit/missionsFinN6N9.test.js, scripts/night-length.mjs):
//   m9Ace      the van was a decoy: tail Harley to Ace Chemicals, where Night One began (a predator
//              room in the catwalk hall) and the chemists hanging over the vats
//   m9Signal   ten drums went to the GCPD roof: his grin on the clouds, the roof crew (a predator
//              room) and the lamp before it vents his gas
//   m9Bus      the staff's families on an Arkham bus going the wrong way over the causeway (a chase)
//              and its doors forced open against its crew
//   m9Bill     the Headliners in the east yard (a predator room), the orderlies on the lighting rig,
//              his printed programme as a case board, and the Headliners themselves

const SITES = {
  n9Pier: { x: 392, y: 3, z: -450 },
  n9Wheel: { x: 446, y: 3, z: -450 },
  n9WheelTop: { x: 446, y: 34.9, z: -450 },
  n9Coaster: { x: 520, y: 14.5, z: -466 },
  n9BallroomRoof: { x: 611, y: 18.4, z: -450 },
  n9Funhouse: { x: 570, y: 3, z: -455 },
  n9PlateA: { x: 562, y: 3, z: -449 },
  n9PlateB: { x: 578, y: 3, z: -449 },
  n9PlateC: { x: 562, y: 3, z: -461 },
  n9PlateD: { x: 578, y: 3, z: -461 },
  n9Car: { x: 345, y: 0, z: -420, yaw: Math.PI },
  n9Causeway: { x: 450, y: 0.5, z: -80 },
  n9Gate: { x: 596, y: 5, z: -80 },
  n9Intensive: { x: 668, y: 5, z: -113 },
  n9Phantom1: { x: 620, y: 5, z: -95 },
  n9Phantom2: { x: 640, y: 5, z: -104 },
  n9Phantom3: { x: 655, y: 5, z: -110 },
  n9Watch1: { x: 632, y: 5, z: -92 },
  n9Watch2: { x: 650, y: 5, z: -100 },
  n9Greenhouse: { x: 700, y: 6, z: -30 },
  n9Chapel: { x: 612, y: 5, z: -138 },
  n9ChPlateA: { x: 606, y: 5, z: -130 },
  n9ChPlateB: { x: 618, y: 5, z: -130 },
  n9ChPlateC: { x: 606, y: 5, z: -146 },
  n9Hall: { x: 617, y: 5, z: -80 },
  n9Tower: { x: 622, y: 41.5, z: -80 },
  n9YardArena: { x: 702, y: 5, z: -80 },
  n9JokerStart: { x: 706, y: 5, z: -84 },
  n9HarleyStart: { x: 696, y: 5, z: -74 },
  // [missions] every point below was checked against the live collision (scripts/site-probe.mjs)
  n9BallDoor: { x: 594, y: 3, z: -450 },
  n9BallSky: { x: 621, y: 12, z: -450 },
  n9Terrace: { x: 590, y: 3, z: -450 },
  n9MaraAt: { x: 590, y: 3, z: -458 },
  n9FuseAt: { x: 590, y: 3, z: -434 },
  n9CarouselAt: { x: 500, y: 3, z: -450 },
  n9TapeAt: { x: 490, y: 3, z: -441 },
  n9ParadeAt: { x: 345, y: 0, z: -130 },
  n9LawnAt: { x: 646, y: 5, z: -20 },
  n9LawnPerch: { x: 654, y: 17, z: -38 },
  n9BreachYard: { x: 672, y: 5, z: -140 },
  n9Invoice: { x: 660, y: 5, z: -144 },
  n9Rota: { x: 702, y: 5, z: -138 },
  n9IntRoof: { x: 654, y: 17, z: -122 },
  // [fin9] Second Batch (Lakeshore Drive, then Ace Chemicals in the old town)
  n9HarleyCar: { x: 345, y: 0, z: -200, yaw: 0 },
  n9HarleyFrom: { x: 345, y: 0, z: -170 },
  n9AceGate: { x: 95, y: 0.15, z: -90 },
  n9ChemA: { x: 106, y: 0.15, z: -118 },
  n9ChemB: { x: 134, y: 0.15, z: -126 },
  n9ChemC: { x: 150, y: 0.15, z: -112 },
  // [fin9] Lights Out (the GCPD roof, the signal, the street below)
  n9SignalRoof: { x: -2, y: 42, z: 0 },
  n9RoofEdge: { x: 0, y: 42, z: 14 },
  n9Lamp: { x: -12, y: 42, z: -12 },
  n9Shutter: { x: 6, y: 42, z: 10 },
  n9SignalCar: { x: -90, y: 0, z: 40, yaw: Math.PI },
  // [fin9] Bus Thirteen (the causeway)
  n9BusCar: { x: 345, y: 0, z: -150, yaw: Math.PI },
  n9BusStop: { x: 440, y: 0.5, z: -80 },
  n9BusDoor: { x: 434, y: 0.5, z: -80 },
  n9BusBack: { x: 446, y: 0.5, z: -80 },
  n9BusRoof: { x: 440, y: 0.5, z: -76 },
  n9BusCar2: { x: 345, y: 0, z: -120, yaw: Math.PI },
  // [fin9] Top of the Bill (the yard east of the chapel)
  n9EastEdge: { x: 630, y: 5, z: -160 },
  n9EastYard: { x: 630, y: 5, z: -140 },
  n9OrderlyA: { x: 620, y: 5, z: -150 },
  n9OrderlyB: { x: 636, y: 5, z: -128 },
  n9OrderlyC: { x: 624, y: 5, z: -130 },
  n9Program: { x: 626, y: 5, z: -146 },
  n9Seating: { x: 636, y: 5, z: -150 },
  n9FileCopy: { x: 620, y: 5, z: -138 },
  n9Lipstick: { x: 632, y: 5, z: -134 },
};

const ROOMS = {
  // [missions] The ballroom terrace and the galleries either side of the hall. All cover stays east
  // of x 583: the funhouse plates of the mission after this one are on the same deck. `fill` is a
  // broad soft light from the shared pool so the room reads in the storm (src/story/rooms.js).
  ballRoom: {
    id: 'ballRoom', site: 'n9Terrace', entry: 'n9BallroomRoof', radius: 34, gang: 'joker',
    lights: [{ x: 612, y: 6.5, z: -433, r: 4, post: true, base: 3 }],
    fill: [{ x: 592, y: 12, z: -450, color: 0xffd9a0 }],
    cover: [{ x: 586, y: 3, z: -454, w: 1.4, d: 3, h: 1.6 }, { x: 592, y: 3, z: -444, w: 3, d: 1.4, h: 1.6 }, { x: 584, y: 3, z: -436, w: 2, d: 2, h: 1.5 }, { x: 606, y: 3, z: -468, w: 2.4, d: 1.2, h: 1.5 }, { x: 610, y: 3, z: -432.5, w: 2.4, d: 1.2, h: 1.5 }],
    huddle: { x: 590, y: 3, z: -450 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(594, 3, -460, 2, -Math.PI / 2), W(594, 3, -440, 2, -Math.PI / 2)) },
      { type: 'lieutenant', route: route('pingpong', W(587, 3, -448, 3, Math.PI / 2), W(587, 3, -462, 3, Math.PI / 2)) },
      { type: 'knife', route: route('loop', W(586, 3, -434), W(620, 3, -434, 1.5, 0), W(620, 3, -431), W(586, 3, -431, 1.5, Math.PI)) },
      { type: 'rifle', route: route('pingpong', W(602, 3, -468, 2.5, 0), W(622, 3, -468, 2.5, 0)) },
      { type: 'baton', route: route('pingpong', W(583, 3, -440, 2, Math.PI), W(583, 3, -456, 2, 0)) },
    ],
  },
  ballRoomHard: {
    id: 'ballRoomHard', site: 'n9Terrace', entry: 'n9BallroomRoof', radius: 34, gang: 'joker',
    lights: [{ x: 588, y: 6.5, z: -458, r: 5, post: true, base: 3 }, { x: 588, y: 6.5, z: -442, r: 5, post: true, base: 3 }, { x: 612, y: 6.5, z: -433, r: 4 }],
    fill: [], cover: [],
    huddle: { x: 590, y: 3, z: -450 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(594, 3, -460, 1.5, -Math.PI / 2), W(594, 3, -440, 1.5, -Math.PI / 2)) },
      { type: 'lieutenant', route: route('pingpong', W(587, 3, -448, 2, Math.PI / 2), W(587, 3, -462, 2, Math.PI / 2)) },
      { type: 'knife', route: route('loop', W(586, 3, -434), W(620, 3, -434, 1, 0), W(620, 3, -431), W(586, 3, -431, 1, Math.PI)) },
      { type: 'rifle', route: route('pingpong', W(602, 3, -468, 2, 0), W(622, 3, -468, 2, 0)) },
      { type: 'baton', route: route('pingpong', W(583, 3, -440, 1.5, Math.PI), W(583, 3, -456, 1.5, 0)) },
      { type: 'sniper', route: route('pingpong', W(596, 3, -466, 3, -Math.PI / 2), W(596, 3, -434, 3, -Math.PI / 2)) },
      { type: 'ninja', route: route('loop', W(584, 3, -464), W(596, 3, -464, 1, 0), W(596, 3, -438), W(584, 3, -438, 1, Math.PI)) },
    ],
  },
  // The carousel on the midway: the generator that feeds the transmitter, and its crew.
  carousel: {
    id: 'carousel', site: 'n9CarouselAt', entry: 'n9Coaster', radius: 28, gang: 'joker',
    lights: [{ x: 490, y: 6.5, z: -452, r: 5, post: true, base: 3 }, { x: 512, y: 6.5, z: -448, r: 5, post: true, base: 3 }, { x: 486, y: 6.5, z: -438, r: 4, post: true, base: 3 }],
    fill: [{ x: 500, y: 12, z: -450, color: 0xffd9a0 }],
    cover: [{ x: 486, y: 3, z: -460, w: 3, d: 1.4, h: 1.6 }, { x: 514, y: 3, z: -461, w: 1.4, d: 3, h: 1.6 }, { x: 484, y: 3, z: -442, w: 2, d: 2, h: 1.5 }, { x: 516, y: 3, z: -441, w: 2.4, d: 1.2, h: 1.5 }, { x: 500, y: 3, z: -462, w: 2, d: 1.4, h: 1.5 }],
    huddle: { x: 500, y: 3, z: -440 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(480, 3, -459, 2, Math.PI / 2), W(518, 3, -459, 2, -Math.PI / 2)) },
      { type: 'lieutenant', route: route('pingpong', W(490, 3, -439, 3, 0), W(512, 3, -439, 3, 0)) },
      { type: 'knife', route: route('loop', W(490, 3, -458), W(510, 3, -458, 1.5, 0), W(510, 3, -442), W(490, 3, -442, 1.5, Math.PI)) },
      { type: 'sniper', route: route('pingpong', W(520, 3, -446, 3, -Math.PI / 2), W(520, 3, -456, 3, -Math.PI / 2)) },
      { type: 'rifle', route: route('pingpong', W(480, 3, -446, 2.5, Math.PI / 2), W(480, 3, -454, 2.5, Math.PI / 2)) },
      { type: 'ninja', route: route('pingpong', W(496, 3, -463.5, 2, 0), W(516, 3, -463.5, 2, 0)) },
    ],
  },
  // The south lawn inside the Arkham wall: a boat crew cutting its way to the wrong prison.
  lawnRoom: {
    id: 'lawnRoom', site: 'n9LawnAt', entry: 'n9LawnPerch', radius: 46, gang: 'penguin',
    lights: [{ x: 622, y: 8.5, z: -14, r: 5, post: true, base: 5 }, { x: 646, y: 8.5, z: -26, r: 5, post: true, base: 5 }, { x: 672, y: 8.5, z: -14, r: 4, post: true, base: 5 }],
    fill: [{ x: 628, y: 15, z: -20, color: 0xdfe8ff }, { x: 668, y: 15, z: -20, color: 0xdfe8ff }],
    cover: [{ x: 616, y: 5, z: -20, w: 3, d: 1.4, h: 1.6 }, { x: 634, y: 5, z: -16, w: 1.4, d: 3, h: 1.6 }, { x: 652, y: 5, z: -22, w: 2, d: 2, h: 1.5 }, { x: 670, y: 5, z: -16, w: 2.4, d: 1.2, h: 1.5 }, { x: 606, y: 5, z: -24, w: 2, d: 1.4, h: 1.5 }],
    huddle: { x: 646, y: 5, z: -20 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(604, 5, -14, 2, Math.PI / 2), W(686, 5, -14, 2, -Math.PI / 2)) },
      { type: 'lieutenant', route: route('pingpong', W(626, 5, -25, 3, 0), W(656, 5, -25, 3, 0)) },
      { type: 'knife', route: route('loop', W(610, 5, -26), W(610, 5, -14, 1.5, 0), W(626, 5, -14), W(626, 5, -26, 1.5, Math.PI)) },
      { type: 'sniper', route: route('pingpong', W(690, 5, -18, 3, -Math.PI / 2), W(690, 5, -26, 3, -Math.PI / 2)) },
      { type: 'rifle', route: route('pingpong', W(640, 5, -18, 2.5, Math.PI), W(652, 5, -18, 2.5, Math.PI)) },
      { type: 'baton', route: route('pingpong', W(666, 5, -21, 2, Math.PI / 2), W(682, 5, -21, 2, -Math.PI / 2)) },
    ],
  },
  // [fin9] Ace Chemicals, where Night One began: the catwalk hall (the city's own catwalks and
  // columns, src/stealth/stealthRooms.js), clowns on the catwalks and on the floor among the vats.
  aceRoom: {
    id: 'aceRoom', site: 'aceCatwalks', entry: 'aceCatwalksEntry', radius: 34, gang: 'joker',
    lights: [{ x: 112, y: 6.6, z: -112, r: 7 }, { x: 128, y: 6.6, z: -126, r: 7 }, { x: 146, y: 6, z: -104, r: 5, post: true, base: 0.15 }, { x: 146, y: 6, z: -132, r: 5, post: true, base: 0.15 }],
    fill: [{ x: 124, y: 12, z: -118, ground: 0.15, color: 0xd8ffd0 }, { x: 150, y: 10, z: -118, ground: 0.15, color: 0xffd9a0, pool: 6 }],
    cover: [], // the hall's own crates (src/world/stealthSets.js) are already on the floor
    huddle: { x: 145, y: 0.15, z: -121 },
    squad: [
      { type: 'rifle', route: route('pingpong', W(102.5, 7, -104.2, 2, Math.PI), W(135.5, 7, -104.2, 2, Math.PI)) },
      { type: 'sniper', route: route('pingpong', W(120, 7, -106.5, 2, Math.PI), W(120, 7, -131, 2, 0)) },
      { type: 'pistol', route: route('pingpong', W(104, 0.15, -108, 2, Math.PI / 2), W(104, 0.15, -130, 2, Math.PI / 2)) },
      { type: 'knife', route: route('loop', W(140, 0.15, -107.5), W(158, 0.15, -107.5, 1.5, -Math.PI / 2), W(158, 0.15, -130), W(140, 0.15, -130, 1.5, -Math.PI / 2)) },
      { type: 'heavy', route: route('pingpong', W(128, 0.15, -110, 3, Math.PI / 2), W(128, 0.15, -128, 3, Math.PI / 2)) },
      { type: 'lieutenant', route: route('pingpong', W(112, 0.15, -116, 3, Math.PI / 2), W(112, 0.15, -126, 3, Math.PI / 2)) },
      { type: 'rifle', route: route('pingpong', W(103, 7, -133.8, 2, 0), W(135, 7, -133.8, 2, 0)) },
    ],
  },
  // [fin9] The yard east of the chapel: the Headliners' dressing room, under the wing wall. Open and
  // flat (scripts/site-probe.mjs); the outbuilding at x 644 to 652 north of z -134 is outside the routes.
  eastRoom: {
    id: 'eastRoom', site: 'n9EastYard', entry: 'n9EastEdge', radius: 22, gang: 'joker',
    lights: [{ x: 620, y: 8.5, z: -152, r: 5, post: true, base: 5 }, { x: 638, y: 8.5, z: -138, r: 5, post: true, base: 5 }, { x: 624, y: 8.5, z: -128, r: 4, post: true, base: 5 }],
    fill: [{ x: 630, y: 13, z: -140, ground: 5, color: 0xdfe8ff }],
    cover: [{ x: 624, y: 5, z: -144, w: 3, d: 1.4, h: 1.6 }, { x: 634, y: 5, z: -142, w: 1.4, d: 3, h: 1.6 }, { x: 628, y: 5, z: -132, w: 2, d: 2, h: 1.5 }, { x: 638, y: 5, z: -152, w: 2.4, d: 1.2, h: 1.5 }, { x: 618, y: 5, z: -136, w: 1.6, d: 1.6, h: 1.4 }],
    huddle: { x: 630, y: 5, z: -140 },
    squad: [
      { type: 'sniper', route: route('pingpong', W(640, 5, -156, 3.5, -Math.PI / 2), W(640, 5, -138, 3.5, -Math.PI / 2)) },
      { type: 'lieutenant', route: route('pingpong', W(622, 5, -148, 3, 0), W(636, 5, -148, 3, 0)) },
      { type: 'knife', route: route('loop', W(620, 5, -130), W(634, 5, -130, 1.5, 0), W(634, 5, -146), W(620, 5, -146, 1.5, Math.PI)) },
      { type: 'heavy', route: route('pingpong', W(628, 5, -156, 3, Math.PI), W(628, 5, -138, 3, 0)) },
      { type: 'pistol', route: route('pingpong', W(616, 5, -126, 2, Math.PI / 2), W(616, 5, -154, 2, Math.PI / 2)) },
      { type: 'baton', route: route('pingpong', W(626, 5, -124, 2, Math.PI), W(638, 5, -124, 2, Math.PI)) },
      { type: 'medic', route: route('pingpong', W(632, 5, -136, 3, Math.PI / 2), W(632, 5, -144, 3, Math.PI / 2)) },
    ],
  },
  // [fin9] The GCPD roof (42 m; flat from x -14 to 10 and z -18 to 14, scripts/site-probe.mjs):
  // the signal in the north west corner, his drums round it, seven of his people on watch.
  roofRoom: {
    id: 'roofRoom', site: 'n9SignalRoof', entry: 'n9RoofEdge', radius: 18, gang: 'joker',
    lights: [{ x: -10, y: 45, z: 8, r: 4.5, post: true, base: 42 }, { x: 6, y: 45, z: -12, r: 4.5, post: true, base: 42 }],
    fill: [{ x: -2, y: 50, z: 0, ground: 42, color: 0xffd9a0, pool: 9 }],
    cover: [{ x: -6, y: 42, z: -6, w: 2.4, d: 1.4, h: 1.5 }, { x: 4, y: 42, z: 2, w: 1.4, d: 2.4, h: 1.5 }, { x: -8, y: 42, z: 6, w: 1.6, d: 1.6, h: 1.4 }, { x: 2, y: 42, z: -10, w: 2, d: 1.4, h: 1.5 }],
    huddle: { x: -2, y: 42, z: 0 },
    squad: [
      { type: 'sniper', route: route('pingpong', W(8, 42, -14, 3, Math.PI), W(8, 42, 6, 3, Math.PI)) },
      { type: 'heavy', route: route('pingpong', W(-10, 42, -4, 3, Math.PI / 2), W(-10, 42, 10, 3, Math.PI / 2)) },
      { type: 'lieutenant', route: route('pingpong', W(-4, 42, -14, 2.5, 0), W(4, 42, -14, 2.5, 0)) },
      { type: 'knife', route: route('loop', W(-6, 42, -2), W(2, 42, -2, 1.5, 0), W(2, 42, 8), W(-6, 42, 8, 1.5, Math.PI)) },
      { type: 'pistol', route: route('pingpong', W(-12, 42, 12, 2, Math.PI / 2), W(6, 42, 12, 2, -Math.PI / 2)) },
      { type: 'rifle', route: route('pingpong', W(-2, 42, 4, 2.5, Math.PI / 2), W(-2, 42, -8, 2.5, -Math.PI / 2)) },
      { type: 'grunt', route: route('pingpong', W(4, 42, -4, 2, -Math.PI / 2), W(8, 42, -4, 2, -Math.PI / 2)) },
    ],
  },
};

// [missions] Fill light for the new open-air fights (src/story/rooms.js `night.lit`).
const LIT = [
  { id: 'n9LitHub', fill: [{ x: 446, y: 12, z: -444, ground: 3, color: 0xffd9a0, pool: 9, reach: 20 }] },
  { id: 'n9LitBreach', fill: [{ x: 672, y: 13, z: -140, ground: 5, color: 0xdfe8ff, pool: 7.5 }] },
  // [fin9] the causeway bus
  { id: 'n9LitBus', fill: [{ x: 440, y: 8, z: -80, ground: 0.5, color: 0xdfe8ff, pool: 8, reach: 18 }] },
];

const FIGHTS = {
  // [balance] optional interrupts on travel steps (docs/design/balance.md 5)
  n9Escapees: { site: 'n9Causeway', radius: 12, gang: 'joker', act: 5, district: 'arkham', waves: [{ budget: 8, ring: 4.5 }] },
  pier: { site: 'n9Wheel', radius: 15, gang: 'joker', act: 5, district: 'pier', waves: [{ budget: 7, ring: 8, lead: 'heavy' }, { budget: 10, ring: 8, lead: 'knife' }] },
  gate: { site: 'n9Gate', radius: 14, gang: 'joker', act: 5, district: 'arkham', waves: [{ budget: 9, ring: 8, lead: 'lieutenant' }, { budget: 11, ring: 9, lead: 'ninja' }] },
  gateFallen: { site: 'n9Gate', radius: 14, gang: 'joker', act: 5, district: 'arkham', waves: [{ budget: 10, ring: 8, lead: 'lieutenant' }, { budget: 12, ring: 9, lead: 'ninja' }, { budget: 12, ring: 9, lead: 'heavy' }] },
  greenhouse: { site: 'n9Greenhouse', radius: 12, gang: 'ivy', act: 2, district: 'arkham', waves: [[{ type: 'grunt', dx: -4, dz: 2 }, { type: 'grunt', dx: 3, dz: 3 }, { type: 'grunt', dx: 0, dz: -4 }, { type: 'grunt', dx: 5, dz: -2 }, { type: 'grunt', dx: -5, dz: -3 }]] },
  // [missions]
  ball: { stealth: 'ballRoom' },
  ballHard: { stealth: 'ballRoomHard' },
  hub: { site: 'n9Wheel', radius: 15, gang: 'joker', act: 5, district: 'pier', waves: [{ budget: 9, ring: 8, lead: 'sniper' }, { budget: 11, ring: 8, lead: 'heavy' }] },
  carousel: { stealth: 'carousel' },
  lawn: { stealth: 'lawnRoom' },
  breach: { site: 'n9BreachYard', radius: 13, gang: 'joker', act: 5, district: 'arkham', waves: [{ budget: 9, ring: 7, lead: 'lieutenant' }, { budget: 11, ring: 7, lead: 'heavy' }] },
  breachAlone: { site: 'n9BreachYard', radius: 13, gang: 'joker', act: 5, district: 'arkham', waves: [{ budget: 9, ring: 7, lead: 'lieutenant' }, { budget: 11, ring: 7, lead: 'heavy' }, { budget: 11, ring: 7, lead: 'ninja' }] },
  chapelPenalty: { site: 'n9Chapel', radius: 12, gang: 'riddler', act: 5, district: 'arkham', waves: [{ budget: 4, ring: 6 }] },
  // [fin9]
  ace: { stealth: 'aceRoom' },
  east: { stealth: 'eastRoom' },
  // The clowns who come back to the vats while the chemists are being cut down.
  aceGuard: { site: 'aceCatwalks', radius: 20, gang: 'joker', act: 5, district: 'core', waves: [{ budget: 10, spots: [[-14, 8], [16, 6], [-10, -10], [20, -8], [4, 12], [-18, 0]], lead: 'heavy' }, { budget: 10, ring: 9, lead: 'knife' }] },
  // The roof crew round the signal, as a predator room (the gas line opens if they panic).
  roof: { stealth: 'roofRoom' },
  // The Headliners themselves, taking the stage: the one straight fight among this round's additions.
  headliners: { site: 'n9EastYard', radius: 14, gang: 'joker', act: 5, district: 'arkham', waves: [{ budget: 9, ring: 7, lead: 'knife', add: [{ type: 'lieutenant', dx: 0, dz: 6 }] }, { budget: 10, ring: 7, lead: 'heavy', add: [{ type: 'heavy', dx: 0, dz: -6 }] }, { budget: 10, ring: 8, lead: 'ninja' }] },
  // The bus crew, on the causeway, between the bus and the staff inside it.
  busCrew: { site: 'n9BusStop', radius: 12, gang: 'joker', act: 5, district: 'arkham', waves: [{ budget: 9, spots: [[-10, 2], [10, -2], [-6, -3], [6, 3], [0, 3], [-14, 0]], lead: 'shield' }, { budget: 10, spots: [[-12, 0], [12, 0], [-8, 2], [8, -2], [0, -3]], lead: 'heavy' }] },
};

const SCENES = {
  n9Recap: (stage) => recap(stage, {
    title: 'The man with the file',
    panels: [
      'Black Mask paid for a month of villains to study Batman, then tried to beat him with the results. He did not.',
      { shot: { cam: [-320, 64, -262], look: [-334, 58.5, -272] }, caption: 'Wolf Point is dark. The file is in an evidence bag. Some of it.' },
      { shot: { cam: [420, 20, -420], look: [446, 20, -450] }, caption: 'And the door he paid for let the Joker out. The pier is lit. The wheel is turning.' },
    ],
  }),
  doubleIntro: (stage) => [{
    layout: 'duo',
    panels: [
      { img: stage.shot({ cam: [690, 10, -66], look: [702, 6, -82], hero: { at: [694, 5, -72], yaw: 2.4, anim: 'Idle_Loop' } }), caption: 'The Arkham yard. Floodlights, a stage built out of gurneys, and two seats in the front row.' },
      { img: face('joker', 'THE JOKER AND HARLEY'), balloons: [B('A double act, Bats! You and the bird boy versus me and my girl. Somebody has to lose, and I have rigged it.', 50, 6, { w: 84 })] },
    ],
  }],
  doubleOutro: (stage) => [{
    layout: 'duo',
    panels: [
      { img: face('joker', 'CURTAIN'), balloons: [B('Ha. Haha. You know what the funny part is? You need a partner now. You never used to need anybody.', 50, 6, { w: 84 })] },
      { img: stage.shot({ cam: [712, 8, -70], look: [702, 5.5, -82] }), caption: 'The guards come back into the yard. This time they double-lock the door, and nobody paid for it.', captionPos: 'bottom' },
    ],
  }],
  endFamily: (stage) => [{
    layout: 'trio',
    panels: [
      { img: stage.shot({ cam: [-380, 26, -700], look: [-399, 20, -725] }), caption: 'Wayne Manor, a week later. Sunday lunch.' },
      { img: face('alfred', 'THE TABLE IS FULL'), caption: 'Alfred at the head of it, pretending not to be. Dick, late, with a bandage he will not explain. Mara, who has decided to stop asking.', captionPos: 'bottom' },
      { img: face('alfred', 'ALFRED'), balloons: [B('More soup, sir? You look almost rested. I had begun to think the condition was permanent.', 50, 6, { w: 82 })] },
    ],
  }],
  endPartners: (stage) => [{
    layout: 'trio',
    panels: [
      { img: stage.shot({ cam: [8, 52, 18], look: [0, 44, 0] }), caption: 'The GCPD roof. The signal, switched on for no reason at all.' },
      { img: face('gordon', 'GORDON'), balloons: [B('Nothing on fire. Nothing frozen. Nobody in a mask on my radio. I thought you might want to see what that looks like.', 50, 6, { w: 84 })] },
      { img: face('gordon', 'PARTNERS'), caption: 'Lucius has a new grapple waiting. Alfred has left the porch light on. It is not a family dinner. It is close enough.', captionPos: 'bottom' },
    ],
  }],
  endExposed: (stage) => [{
    layout: 'trio',
    panels: [
      { img: stage.shot({ cam: [-370, 26, -730], look: [-383, 19, -745] }), caption: 'Wayne Manor. A knock at the door. Detective Ostrow, with two cups of tea she brought herself.' },
      { img: face('gordon', 'DET. OSTROW'), balloons: [B('I know, Mr. Wayne. I have known since the night they shot at my car. I am not here to arrest you. I am here to tell you how sloppy you have been.', 50, 6, { w: 86 })] },
      { img: face('alfred', 'ALFRED'), balloons: [B('Biscuit, Detective? I find it helps with the lecturing.', 50, 6, { w: 76 })] },
    ],
  }],
  endAlone: (stage) => [{
    layout: 'trio',
    panels: [
      { img: stage.shot({ cam: [-395, 8, -700], look: [-395, 1, -690] }), caption: 'The cave. The city is safe. The Manor is very quiet.' },
      { img: face('alfred', 'A NOTE ON THE BATCOMPUTER'), caption: 'In Alfred\'s hand: "Gone to my sister\'s for a while. The soup is in the freezer. Please eat it. Please sleep."', captionPos: 'bottom' },
      { img: face('recap', 'THE SIGNAL IS ON'), caption: 'He goes anyway. He always will. That was the problem, and the point.', captionPos: 'bottom' },
    ],
  }],
};

const NIGHT = {
  id: 'n9', act: 'act5', number: 9, actNumber: 5,
  finale: true,
  endings: { family: 'endFamily', partners: 'endPartners', exposed: 'endExposed', alone: 'endAlone' },
  title: 'Night Nine: The Last Laugh',
  blurb: 'The Joker is out, the pier is his and Arkham is a stage. A rematch with everything you have learned, and a partner at your side.',
  villain: 'joker', gang: 'joker',
  districts: ['pier', 'arkham'],
  timeOfDay: 23.5, weather: 'storm',
  start: 'n9Pier',
  day: {
    hook: 'day.n9',
    context: { day: 9, appointments: [], lead: 'Arkham is in lockdown. The pier is not.' },
    fallback: [
      g('alfred', 'No appointments today, sir. I cancelled them all. I told the world you have a cold. The world sent soup.'),
      g('alfred', 'And Master Dick is on his way. He said, and I quote, "he is not doing this one alone." I did not argue.'),
    ],
  },
  sites: SITES,
  rooms: ROOMS,
  lit: LIT,
  fights: FIGHTS,
  scenes: SCENES,
  overheard: [
    [['goonA', 'Why are we back on the pier?'], ['goonB', 'Boss likes a callback.'], ['goonA', 'What is a callback?'], ['goonB', 'It is when you do the same thing again and it is funnier.'], ['goonA', 'Is it funnier?'], ['goonB', 'Not for us.']],
    [['goonA', 'I got my old mask back.'], ['goonB', 'Did you wash it?'], ['goonA', 'It is a callback, Steve.']],
    [['goonA', 'Mr. J says this is the last time.'], ['goonB', 'He said that last time.'], ['goonA', 'That is the joke.']],
  ],
  missions: [
    {
      id: 'm9Pier', title: 'Amusement Mile', checkpoint: 'n9Pier', rewards: ['xp:200'],
      steps: [
        { id: 'n9Recap', type: 'cutscene', scene: 'n9Recap' },
        {
          id: 'n9ToPier', text: 'The pier. The Wheel is lit and turning.', site: 'n9Pier', radius: 16,
          title: { text: 'THE LAST LAUGH', sub: 'Night Nine' },
          nudge: g('oracle', 'East, past the park, out on the lake. You cannot miss it. He made sure you cannot miss it.'),
          lines: [
            g('oracle', 'Amusement Mile, every bulb on. He hijacked the pier sound system. It is playing the same laugh on a loop.'),
            g('nightwing', 'I am here, I am here. Did I miss the speech? Tell me I missed the speech.'),
          ],
          banter: [
            v('dispatch', 'All units: Amusement Mile is closed. The rides are running anyway. Do not, repeat, do not get on the rides.'),
            g('alfred', 'For the record, sir, I have made soup. It will keep. So, I trust, will you.'),
          ],
        },
        {
          id: 'n9PierFight', type: 'fight', fight: 'pier', text: 'Clowns at the Wheel, and a heavy in armour with them.',
          tip: { title: 'NEW: THE HEAVY', text: 'Armour shrugs off plain hits. Dodge his charge and his grab, cape stun him, then beat him down.' },
          lines: [v('clown', 'He is back! Mr. J said you would be back!'), v('clown', 'We had a bet. I lost the bet.')],
        },
      ],
    },
    {
      id: 'm9Wheel', title: 'The Wheel', checkpoint: 'n9Wheel', rewards: ['xp:250'],
      steps: [
        {
          id: 'n9WheelRun', type: 'traverse', text: 'He is in the funhouse. The fast way is over the top: the Wheel, the coaster, the ballroom roof.',
          gates: ['n9WheelTop', 'n9Coaster', 'n9BallroomRoof'], timer: 75, bonus: 12,
          failTitle: 'ROUND AGAIN', failText: 'The ride ended. Back to the Wheel.',
          failLines: [v('joker', 'Again! Again! Oh, that is the best part of a ride.')],
          lines: [g('nightwing', 'Race you to the coaster.'), g('batman', 'It is not a race.'), g('nightwing', 'Which is exactly what someone losing a race says.')],
        },
      ],
    },
    // [missions] ------------------------------------------------------------ Bring a Date
    {
      id: 'm9Date', title: 'Bring a Date', checkpoint: 'n9BallroomRoof', rewards: ['xp:300'],
      steps: [
        {
          id: 'n9Skylight', type: 'scan', text: 'The ballroom, from its own roof. Detective vision: who is he holding down there?', points: [{ site: 'n9BallroomRoof' }], hold: 1.2,
          lines: [g('oracle', 'Before the funhouse: the ballroom under you is lit and it should be shut. I count a dozen people sitting very still on the terrace.'), g('oracle', 'Restoration crew. They were doing the ceiling for the Foundation. One of them is Mara Quell.'), g('alfred', 'She said she would be at the pier ballroom today, sir. You said you would be there. I believe this is what the letter meant by a date.')],
        },
        {
          id: 'n9DateChoice', type: 'dilemma', key: 'n9.date', text: 'Walk in the front door as Bruce Wayne (gold), or come through the roof as Batman.',
          timer: 30, heading: 'BRING A DATE',
          card: 'The clowns are waiting for Batman. Nobody is waiting for a billionaire in a dinner jacket: walk in as Bruce (gold), find Mara and pull the fuses. Or go in as Batman from the low roof at the far end: seven of them, lamps on, and she will know which of you came.',
          bruce: { site: 'n9BallDoor', radius: 4, label: 'Bruce at the door', lines: [g('alfred', 'The dinner jacket is in the Wheel\'s ticket booth, sir. I planned for the evening you promised her, not the one you are having.')],
            miss: { effects: { threads: { love: -0.5 } }, lines: [v('mara', 'A man in a cape. Of course. And Bruce Wayne, who promised, is consistently somewhere else.')] } },
          batman: { site: 'n9BallSky', radius: 3, label: 'Batman through the roof', lines: [g('batman', 'No time for the jacket.'), g('alfred', 'There is never time for the jacket, sir. That is rather her point.')],
            miss: { effects: { suspicion: { reporter: 2 } }, lines: [g('oracle', 'Bruce Wayne walking into a hostage scene in a dinner jacket. That will be in the Gazette, and nobody will believe it.')] } },
          both: { effects: { threads: { love: 0.3 } }, lines: [g('nightwing', 'You take the door, I take the roof. For the record, I am the one doing the cool part.')] },
          timeoutBranch: 'batman',
          branches: { bruce: 'n9Ballroom', batman: 'n9RoomHard', both: 'n9Ballroom' },
        },
        {
          id: 'n9Ballroom', type: 'civvy', outfit: 'suit', text: 'The ballroom terrace, as Bruce Wayne. Be exactly what they expect.', next: 'n9Room',
          card: 'Bruce Wayne, in a dinner jacket, an hour late for a date and walking into a room full of clowns. Find Mara. Then find the fuse box.',
          beats: [
            { id: 'door', site: 'n9BallDoor', text: 'A clown on the door, with a clipboard.', lines: [v('clown', 'Name? We are only doing bats tonight. Are you a bat?')],
              choice: { key: 'n9.doorman', prompt: 'A clown with a guest list', default: 'drunk', options: [
                { id: 'drunk', tag: 'act', text: 'Is this the Foundation thing? I was told there would be a bar.', effects: { suspicion: { reporter: -2 }, standing: -1 }, lines: [v('clown', 'It is Bruce Wayne. He thinks it is a party. Sit him with the others, he will pay for himself later.')] },
                { id: 'own', tag: 'sharp', text: 'I own the pier. Strictly speaking, you are all trespassing on me.', effects: { standing: 1, suspicion: { villain: 2 } }, lines: [v('clown', 'He owns the pier! Boss will love that. Sit down, landlord.')] },
              ] } },
            { id: 'mara', site: 'n9MaraAt', text: 'Mara, in the front row, paint on her hands.', lines: [v('mara', 'You came. You are an hour late, there are clowns, and you came. I honestly do not know what to do with that.')],
              choice: { key: 'n9.mara', prompt: 'Mara Quell, very quietly', default: 'honest', options: [
                { id: 'honest', tag: 'honest', text: 'I said tomorrow. It is tomorrow. I am sorry it took a kidnapping.', effects: { threads: { love: 0.8 } }, lines: [v('mara', 'That is the first true thing you have said to me this month. Whatever you are about to do, Bruce, do it. I will keep them looking at me.')] },
                { id: 'charm', tag: 'charm', text: 'I brought coffee. I may have dropped the coffee.', effects: { threads: { love: 0.4 } }, lines: [v('mara', 'Of course you did. Go on, then. You have that look, the one you get before you leave a room.')] },
              ] } },
            { id: 'fuse', site: 'n9FuseAt', text: 'The fuse box, behind the popcorn stand.', lines: [g('bruce', 'Terrace lamps, gallery lamps, the spotlight on the hostages. Three fuses.'), g('alfred', 'I shall never again say that your misspent evenings at that pier taught you nothing, sir.')] },
          ],
          endLines: [g('oracle', 'Lights are out on the terrace and the clowns are shouting at each other about whose job the fuses were. Five of them. Go.')],
        },
        {
          id: 'n9RoomHard', type: 'fight', fight: 'ballHard', text: 'The terrace. Seven clowns, every lamp on, a dozen hostages in the middle. Quietly, or not at all.', next: 'n9DateAfter', tutorial: ['crouch', 'silent'],
          lines: [g('oracle', 'Seven, lamps on, and a sniper walking the front of the hall. If one of them shouts, the hostages are in the middle of it.')],
        },
        {
          id: 'n9Room', type: 'fight', fight: 'ball', text: 'The terrace, in the dark. Five clowns and no fuses. Quietly.', tutorial: ['crouch', 'silent'],
          lines: [v('clown', 'Who turned the lights off?'), v('clown', 'Mr. Wayne went to find the bar.'), v('clown', 'The bar is not IN the fuse box, Gary.')],
        },
        {
          id: 'n9DateAfter', type: 'life', test: 'thread:love>=2',
          yesLines: [v('mara', 'They are all asleep and the bat has gone. Bruce? Wherever you are standing, I know you can hear me. Go and finish it. Then come to dinner. I will bring the candles this time.'), g('alfred', 'I heard that too, sir. I shall lay a third place.')],
          noLines: [v('mara', 'Everyone is safe. Somebody tell Mr. Wayne, if anyone can find him, that the ceiling will be finished on time. He need not come and look at it.'), g('alfred', 'That was civil, sir. I would rather she had shouted.')],
          branches: { yes: 'n9Static', no: 'n9Static' },
        },
      ],
    },
    // [missions] ------------------------------------------------------------ Dead Air
    {
      id: 'm9Air', title: 'Dead Air', checkpoint: 'n9Wheel', rewards: ['xp:300'],
      steps: [
        {
          id: 'n9Static', type: 'fight', fight: 'hub', locks: ['detective', 'gadgets'], lockText: 'The laugh on the loudspeakers is a carrier wave. Your visor and your belt are dark until the transmitter is.',
          text: 'Your visor just went dark. The laugh track is a jammer, and it is coming from the Wheel. Back down the pier: his crew is under it.',
          lines: [g('oracle', 'That laugh on the pier speakers is not a recording, it is a carrier. Black Mask\'s jammer, the one from the tower. The copy of the file that went to cell 0801 had the circuit diagram in it.'), g('gordon', 'Gordon. Every police radio east of the park is playing that laugh. I can not move my people to the causeway until it stops.'), g('batman', 'Transmitter on the Wheel hub. I have done this dark before.')],
          banter: [g('nightwing', 'So no gadgets, no vision, and the rides are still running. This is the worst school trip I have ever been on.')],
        },
        {
          id: 'n9Hub', type: 'scan', text: 'Your tools are back for a moment. Find the transmitter on the Wheel hub and its relay on the coaster.',
          points: [
            { site: 'wheelTopVista', lines: [g('oracle', 'The transmitter. Sionis parts, clown wiring. It is fed by cable from the carousel: a generator, and people guarding it.')] },
            { site: 'n9Coaster', lines: [g('oracle', 'The relay. From up here you can see the carousel crew: six of them, and they have stopped watching the sky because they think you can not see.'), g('batman', 'They are half right.')] },
          ],
        },
        {
          id: 'n9Carousel', type: 'fight', fight: 'carousel', text: 'The carousel. Six of them round the generator, and they think you are blind. Quietly, from the coaster.', tutorial: ['crouch', 'silent'],
          lines: [v('clown', 'Boss says he can not see us and he can not throw things.'), v('clown', 'So what can he do?'), v('clown', 'Boss did not say. Boss started laughing.')],
        },
        {
          id: 'n9Tape', type: 'collect', item: 'n9Tape', site: 'n9TapeAt', radius: 3, text: 'Pull the tape out of the generator deck.',
          lines: [g('oracle', 'Pull the tape and Gordon gets his radios back. It is labelled, by the way. "Laugh track, mine. Do not tape over."'), g('gordon', 'Radios are up. Thank you. I have had that laugh in my ear for an hour and I would like it noted in my pension.')],
        },
      ],
    },
    {
      id: 'm9Funhouse', title: 'Funhouse, Again', checkpoint: 'n9Funhouse', rewards: ['xp:250'],
      steps: [
        {
          id: 'n9Jokes', type: 'puzzle', text: 'A joke on the floor, in four tiles. Tell it in the right order.',
          riddleTitle: 'HE LEFT A JOKE',
          riddle: 'Why did the bat cross the pier? First he SET UP the punchline, then the WAIT, then the BEAT, then he LAUGHED. Step on them in that order. (Set up, wait, beat, laugh.)',
          plates: [{ id: 'setup', site: 'n9PlateA', label: 'SET UP' }, { id: 'wait', site: 'n9PlateB', label: 'WAIT' }, { id: 'beat', site: 'n9PlateC', label: 'BEAT' }, { id: 'laugh', site: 'n9PlateD', label: 'LAUGH' }],
          order: ['setup', 'wait', 'beat', 'laugh'], timer: 80, wrongCost: 10, penalty: { budget: 3, gang: 'joker' },
          wrongLines: [v('joker', 'No no no, you stepped on the punchline! Timing, Bats!'), v('joker', 'You are killing it. Not in the good way.')],
          failLines: [v('joker', 'Boo! Off! Get him off! Bring him back on! Again!')],
          lines: [v('joker', 'You remember the funhouse! I remember the funhouse. Here, I wrote you a joke. You have to tell it right, or it is not funny.')],
        },
        {
          id: 'n9Gone', type: 'wait', seconds: 5, text: 'He is not in the funhouse. He never was.',
          lines: [v('joker', 'Oops! I am on the island. The van is on the drive. Catch me if you want to, or don\'t. I am not your dad.'), g('oracle', 'His van is heading for the causeway. Get to the car.')],
        },
      ],
    },
    {
      id: 'm9Van', title: 'Same Van, New Night', checkpoint: 'n9Car', rewards: ['xp:250'],
      steps: [
        { id: 'n9Board', type: 'board', text: 'The Batmobile on Lakeshore Drive.', site: 'n9Car', talk: 'over', lines: [g('alfred', 'The car is on the drive, sir. It has been washed. Please try not to undo that.')] },
        {
          id: 'n9Chase', type: 'chase', text: 'His old van, on the causeway road. Ram it three times before the gate.', site: 'n9Car',
          van: { type: 'gang_van', toast: 'His van, again. Ram it three times before the island gate!', label: 'THE VAN' },
          path: [{ x: 345, z: -300 }, { x: 345, z: -140 }, { x: 372, z: -80 }, { x: 450, z: -80 }, { x: 372, z: -80 }, { x: 345, z: -200 }],
          lines: [v('joker', 'Same van! I had it restored. Do you like the paint? It is the same paint!')],
        },
      ],
    },
    // [fin9] ------------------------------------------------------------ Second Batch
    {
      id: 'm9Ace', title: 'Second Batch', checkpoint: 'n9HarleyCar', rewards: ['xp:300'],
      steps: [
        {
          id: 'n9HarleyBoard', type: 'board', text: 'The van was empty. A red coupe with a ribbon on the aerial is pulling away from the kerb behind it.', site: 'n9HarleyCar', talk: 'over',
          lines: [
            g('oracle', 'The van was a decoy. It is full of balloons. And while you were ramming it, a red coupe pulled out behind you with a pigtailed driver and a very large drum in the passenger seat.'),
            g('nightwing', 'I know that car. That is Harley\'s car. She stole it from me. Long story. It used to be blue.'),
          ],
        },
        {
          id: 'n9HarleyTail', type: 'tail', text: 'Tail Harley\'s coupe, three lengths back. She is taking that drum somewhere, and you want to know where.', from: 'n9HarleyFrom', model: 'sedan_deco', nodes: 10,
          boardText: 'Back in the Batmobile: Harley is on the drive.',
          lines: [g('oracle', 'Do not stop her. Whatever is in that drum came from somewhere, and he will have made more than one.')],
          spottedLines: [v('harley', 'Oh, hiya, Bats! Is that you back there? Puddin\' said you would follow me! Bye!'), g('oracle', 'She saw you. I have her two blocks on. Further back this time.')],
          lostLines: [g('oracle', 'She cut through an alley that is narrower than the car. I have her again on a camera ahead.')],
          doneLines: [g('oracle', 'She has pulled into the old town. Into Ace Chemicals. Of course she has. Of course it is Ace.'), g('alfred', 'Where it all began, sir. He does love a callback.')],
        },
        {
          id: 'n9ToAce', text: 'Ace Chemicals. The front gate, then the catwalk hall: he is cooking a second batch where the first one was made.', site: 'n9AceGate', radius: 10,
          lines: [
            g('oracle', 'Thermal shows the catwalk hall lit up and the vats running. Seven of his people on the floor and the walkways, and the night shift chemists are hanging over the vats in harnesses.'),
            g('batman', 'Same hall.'),
            g('oracle', 'Same hall. Different night. You are better at this than you were.'),
          ],
          banter: [g('nightwing', 'You never talk about this place. You know that? Every other building in the city has a story and this one you just go quiet about.')],
        },
        {
          id: 'n9AceRoom', type: 'fight', fight: 'ace', text: 'The catwalk hall: seven clowns, two on the walkways, a heavy among the vats. Silently: the chemists are hanging over the tanks.', tutorial: ['crouch', 'silent'],
          lines: [v('clown', 'Mr. J says stir it clockwise.'), v('clown', 'Mr. J says a lot of things.'), v('clown', 'Mr. J says if we stir it the wrong way we get the not funny kind.')],
        },
        {
          id: 'n9Vats', type: 'rescue', text: 'Three chemists in harnesses over the vats, and the harness winches are slipping. Get them down before the clowns come back.', checkpoint: 'n9AceGate', retry: true,
          timer: 140, hold: 2.4, guard: 'aceGuard', prop: 'lever', workLabel: 'WINCHING UP', freedSuffix: 'down',
          captives: [
            { id: 'shift', site: 'n9ChemA', label: 'The shift chemist', lines: [v('chemist', 'He asked me how the first batch was made. I said I was not born. He said nobody is, really.')] },
            { id: 'safety', site: 'n9ChemB', label: 'The safety officer', lines: [v('chemist', 'I have written to the board about these railings eleven times. Eleven.')] },
            { id: 'intern', site: 'n9ChemC', label: 'The intern', lines: [v('chemist', 'I wanted a job with prospects! This is a prospect! It is green and it is bubbling!')] },
          ],
          lines: [g('oracle', 'Three winches, all slipping. A clown standing over a winch stops you working it, and the ones from the loading bay are coming back.'), v('clown', 'Who turned the lights out on the cookers? Who is touching the harnesses?')],
          mopUpLines: [g('gordon', 'Hazmat is at the gate. Whatever is still standing in there, finish it.')],
          failLines: [g('oracle', 'The winch went and the fire crew got there a breath ahead of the vat. Too close. Again.')],
          doneLines: [
            v('chemist', 'He made thirty drums. Twenty went to the island this afternoon. Ten went up on a truck to the GCPD. The roof, he said. He wanted the roof.'),
            g('gordon', 'My roof? What does he want with my roof?'),
            g('batman', 'The signal.'),
          ],
        },
      ],
    },
    // [fin9] ------------------------------------------------------------ Lights Out
    {
      id: 'm9Signal', title: 'Lights Out', checkpoint: 'n9AceGate', rewards: ['xp:300'],
      steps: [
        {
          id: 'n9ToSignal', text: 'The GCPD roof. He is doing something to the signal.', site: 'n9RoofEdge', radius: 8,
          nudge: g('oracle', 'West across the old town. GCPD headquarters, the roof with the searchlight. You have stood on it more often than Gordon has.'),
          lines: [
            g('gordon', 'Gordon. I am at the bottom of my own stairwell and there are clowns on my roof. They have the signal on, and it is not the bat on the clouds.'),
            g('oracle', 'They have swapped the lens. Every cloud over Gotham has his grin on it. And the drums are wired to the lamp housing. When it heats up enough, it vents his gas over every street that can see the sky.'),
          ],
          banter: [g('alfred', 'He has turned your signal into a calling card, sir. I confess I find that more upsetting than the gas.')],
        },
        {
          id: 'n9RoofFight', type: 'fight', fight: 'roof', text: 'Seven clowns round the signal, a heavy and a lieutenant among them. Quietly: if they panic, they open the gas line.', tutorial: ['crouch', 'silent'],
          lines: [v('clown', 'He is here! Point the light at him!'), v('clown', 'It is a searchlight, Gary, not a laser!'), g('nightwing', 'I have the stairwell. Nobody comes up behind you.')],
        },
        {
          id: 'n9Lens', type: 'hack', text: 'Shut the lamp down and dump the gas line: the lamp housing and the shutter control. Hack them, or force each by hand.', checkpoint: 'n9SignalRoof', retry: true,
          terminals: [
            { site: 'n9Lamp', label: 'The lamp housing', lines: [g('oracle', 'Lamp is cooling. The drums are still pressurised.')] },
            { site: 'n9Shutter', label: 'The shutter control' },
          ],
          hold: 4, timer: 45,
          lines: [g('oracle', 'Two controls: the lamp housing and the shutter box by the stairwell. Forty five seconds before the gas line opens.')],
          failLines: [g('oracle', 'The relief valve blew into the sky over the roof. Not enough to hurt anyone, enough to make the pigeons laugh. The drums reset: again.')],
          doneLines: [
            g('gordon', 'It is off. I am coming up. And I am putting the old lens back in myself.'),
            g('gordon', 'There. Now it is a bat again. Go and finish this.'),
          ],
        },
      ],
    },
    // [fin9] ------------------------------------------------------------ Bus Thirteen
    {
      id: 'm9Bus', title: 'Bus Thirteen', checkpoint: 'n9SignalCar', rewards: ['xp:300'],
      steps: [
        {
          id: 'n9BusBoard', type: 'board', text: 'The Batmobile is on the street below the precinct. An Arkham bus is on the causeway, going the wrong way.', site: 'n9SignalCar', talk: 'over',
          lines: [
            g('oracle', 'Arkham prison bus thirteen is on the causeway road, heading for the city. The night staff\'s families were waiting at the island gate for news. Somebody put them on the bus and locked the doors.'),
            v('joker', 'Field trip! Everybody wave to the nice bat! Driver, step on it!'),
          ],
        },
        {
          id: 'n9BusChase', type: 'chase', talk: 'over', text: 'Ram Bus Thirteen three times, gently, before it reaches the city end of the causeway.', site: 'n9BusCar',
          van: { type: 'box_truck', color: 0xd8d4c8, toast: 'Stop Bus Thirteen. Ram it three times!', label: 'BUS 13' },
          path: [{ x: 345, z: -200 }, { x: 345, z: -140 }, { x: 372, z: -80 }, { x: 450, z: -80 }, { x: 372, z: -80 }, { x: 345, z: -140 }],
          lines: [g('oracle', 'Box it in and nudge it. The people inside are the reason you are doing this.')],
        },
        {
          id: 'n9BusRescue', type: 'rescue', text: 'The bus is stopped on the causeway and its clown crew is on the road. Get the doors open and the families off.', checkpoint: 'n9BusStop', retry: true,
          timer: 130, hold: 2.4, guard: 'busCrew', prop: 'lever', workLabel: 'FORCING THE DOOR', freedSuffix: 'off the bus',
          captives: [
            { id: 'front', site: 'n9BusDoor', label: 'The front door', lines: [v('passenger', 'My husband works nights in the infirmary. Is he all right? Somebody tell me he is all right.')] },
            { id: 'back', site: 'n9BusBack', label: 'The back door', lines: [v('passenger', 'They said we were going to see a show. I have seen this show. It is always the same show.')] },
            { id: 'hatch', site: 'n9BusRoof', label: 'The roof hatch', lines: [v('passenger', 'I climbed out of the hatch for some air and now I am on a bus roof. On a bridge. In a storm.')] },
          ],
          lines: [g('oracle', 'Front door, back door, the roof hatch. His crew are on the road with shields and an armoured one at the back. A clown standing by a door stops you opening it.')],
          mopUpLines: [g('gordon', 'My people are walking the families back to the gate. Finish the road.')],
          failLines: [g('oracle', 'They got the bus moving again with a door still shut. Gordon has it blocked at the gate. Again, from the bus.')],
          doneLines: [
            g('gordon', 'Families are off. My people have them, and every one of them is asking after somebody on the night shift. I will find out where he put the staff.'),
            g('oracle', 'The causeway is clear. The drive is not: something is coming up Lakeshore with a brass band.'),
          ],
        },
        {
          id: 'n9BusCarBack', type: 'board', text: 'Back to the Batmobile on the drive. There is a parade coming.', site: 'n9BusCar2', talk: 'over',
          lines: [g('alfred', 'I have brought the car up the drive, sir. It is now facing a marching band made of tanks. I am told that is the correct way round.')],
        },
      ],
    },
    // [missions] ------------------------------------------------------------ The Welcoming Committee
    {
      id: 'm9Parade', title: 'The Welcoming Committee', checkpoint: 'n9Car', rewards: ['xp:300'],
      steps: [
        {
          id: 'n9Floats', type: 'battle', text: 'A parade on Lakeshore Drive: the riot drones Black Mask ordered for Blackgate, repainted. Shock cannon.', site: 'n9ParadeAt', drones: 8,
          lines: [v('joker', 'A parade! For you! I found them in a warehouse with the invoice still on. Somebody bought a great many tanks and then went to prison.'), g('oracle', 'Eight of the Blackgate riot drones between you and the causeway, painted like floats. Same turrets under the paint.')],
        },
        {
          id: 'n9ToDock', text: 'Boats at the Arkham dock, and they are not the Joker\'s. Over the causeway and round the south wall to the lawn.', site: 'n9LawnPerch', radius: 9,
          lines: [g('gordon', 'My people at the gate can hold ten minutes. But there are boats tying up at the island dock, south side, and nobody on them is wearing a party hat.'), g('oracle', 'Top hats, in fact. Stencilled on the hulls. Somebody has come to collect a prisoner.')],
          banter: [g('alfred', 'One does admire loyalty, sir. One prefers it better informed.')],
          nudge: g('oracle', 'Across the causeway, then south round the outside of the wall. The roof of the greenhouse wing looks down on the lawn.'),
        },
        {
          id: 'n9Lawn', type: 'fight', fight: 'lawn', text: 'The south lawn. The Penguin\'s old boat crew, cutting through to the cells to fetch a boss who is in Blackgate. Six. Quietly.', tutorial: ['crouch', 'silent'],
          lines: [v('goon', 'Which cell is the boss in?'), v('goon', 'The one with the umbrella stand.'), v('goon', 'None of them has an umbrella stand.'), v('goon', 'Then we are in the wrong prison, Clive.')],
        },
      ],
    },
    {
      id: 'm9Gate', title: 'The Island Gate', checkpoint: 'n9Causeway', rewards: ['xp:200'],
      steps: [
        {
          id: 'n9ToGate', text: 'Round the wall to the Arkham gate, where Gordon\'s people are holding the causeway end.', site: 'n9Gate', radius: 14,
          interrupts: [{ id: 'n9Escapees', at: 'n9Causeway', radius: 24, fight: 'n9Escapees', xp: 80, label: "Optional: the escapees are back in custody", lines: [{ speaker: 'oracle', portrait: 'oracle', text: "Inmates on the causeway in orderly whites, hitchhiking toward the city. They are waving. Some of them are waving knives." }] }], // [balance]
          lines: [g('gordon', 'Gordon. Half my people are on the causeway. The other half are wondering why the inmates are wearing party hats.')],
        },
        {
          id: 'n9IfFell', type: 'life', test: 'choice:n8.statement=bruce',
          yesLines: [g('gordon', 'The gate fell while you were elsewhere last night. They have had a day to dig in.')],
          noLines: [g('gordon', 'The gate held last night, thanks to you. They are thin on the ground. Go.')],
          branches: { yes: 'n9GateFallen', no: 'n9GateFight' },
        },
        { id: 'n9GateFallen', type: 'fight', fight: 'gateFallen', text: 'The gate fell yesterday. They have dug in. Clear it, lieutenant first.', next: 'n9ToBreach', // [fin9] was n9Intensive, which skipped the breach
          lines: [v('clown', 'Welcome to Arkham! Mind the step! The step is a trap!')] },
        { id: 'n9GateFight', type: 'fight', fight: 'gate', text: 'The Arkham gate. Lieutenant first.', lines: [v('clown', 'Welcome to Arkham! Mind the step! The step is a trap!')] },
      ],
    },
    // [missions] ------------------------------------------------------------ The Door He Paid For
    {
      id: 'm9Breach', title: 'The Door He Paid For', checkpoint: 'n9Gate', rewards: ['xp:300'],
      steps: [
        {
          id: 'n9ToBreach', text: 'The breach in the north wall: the door Black Mask paid for. The night staff never got out past it.', site: 'n9BreachYard', radius: 9,
          lines: [g('gordon', 'The hole they all walked out of is on the north wall. My count of the night staff is eleven short, and the last radio call came from beside it.'), g('nightwing', 'I will take the east end. If you still want me at the east end.')],
          banter: [g('alfred', 'He asks, sir, because of a birthday. I only mention it.')],
        },
        {
          id: 'n9BreachScan', type: 'scan', text: 'Detective vision on the breach: what blew it, who was paid, where the staff went.',
          points: [
            { site: 'arkhamBreach', lines: [g('oracle', 'Shaped charges, set from the inside, against a wall that had been cored out first. That takes a week and a works order.')] },
            { site: 'n9Invoice', lines: [g('oracle', 'And there is the works order. "Damp remediation, north wall." Paid by Sionis Cold Holdings, the same week as the frost in the Yards. He bought this door before he bought anything else.')] },
            { site: 'n9Rota', lines: [g('oracle', 'The staff rota, with tonight circled. The eleven who would not take his money were all put on the same shift. They are on the wing roofs, with the gas valves, and the fans come on at midnight.'), g('batman', 'After his crew.')] },
          ],
        },
        {
          id: 'n9WardTest', type: 'life', test: 'thread:ward>=2',
          yesLines: [g('nightwing', 'East end is mine. Go on, say it. "Good work." It will not kill you.'), g('batman', 'Good work.'), g('nightwing', 'Alfred, did you get that on tape?')],
          noLines: [g('nightwing', 'Harley has me pinned at the yard door. You are on your own at the wall. You are used to that, right? That is how you like it.'), g('alfred', 'He will be there for the yard, sir. He is merely making a point, and it is not an unfair one.')],
          branches: { yes: 'n9BreachFight', no: 'n9BreachAlone' },
        },
        {
          id: 'n9BreachAlone', type: 'fight', fight: 'breachAlone', text: 'The breach, alone. Three waves of them, and nobody on the east end. Lieutenant first.', next: 'n9Roofs',
          lines: [v('clown', 'It is just him! The little one is not coming!'), v('clown', 'Did they have a row?'), v('clown', 'I hope they are all right.')],
        },
        {
          id: 'n9BreachFight', type: 'fight', fight: 'breach', text: 'The breach. Nightwing has the east end: two waves on yours. Lieutenant first.',
          lines: [v('clown', 'There are two of them!'), v('clown', 'There are always two of them now. It is very unfair.')],
        },
        {
          id: 'n9Roofs', type: 'traverse', text: 'The night staff are on the wing roofs with the gas valves. Shut both before the fans start: intensive treatment, then the greenhouse wing.',
          gates: ['n9IntRoof', 'n9LawnPerch'], radius: 6, timer: 55, bonus: 20,
          failTitle: 'FANS ON', failText: 'The fans cycled and the valves locked. They cycle again in a minute: go again.',
          failLines: [g('oracle', 'The fans ran. The staff have masks, for now. Next cycle in a minute.')],
          lines: [g('oracle', 'Two valves, two roofs, either side of the yard. The staff are tied to them. Under a minute.'), v('doctor', 'If that is the Batman: the valve wheel turns LEFT. Everyone turns it right. Everyone.')],
        },
      ],
    },
    // [fin9] ------------------------------------------------------------ Top of the Bill
    {
      id: 'm9Bill', title: 'Top of the Bill', checkpoint: 'n9Gate', rewards: ['xp:300'],
      steps: [
        {
          id: 'n9ToBill', text: 'The doctor says the orderlies were taken to the yard east of the chapel. His "Headliners" are getting ready there.', site: 'n9EastEdge', radius: 10,
          lines: [
            v('doctor', 'The orderlies. Three of them. He took them to the east yard. He said every show needs stagehands, and stagehands do not get a say.'),
            g('oracle', 'Thermal on the east yard: seven of his best, a lieutenant with a clipboard, and three people tied to the lighting rig. He is calling them the Headliners. The top of the bill.'),
          ],
          banter: [g('nightwing', 'Headliners. He printed programmes. Of course he printed programmes.')],
        },
        {
          id: 'n9EastRoom', type: 'fight', fight: 'east', text: 'The Headliners\' dressing room: seven of his best round the lighting rig, a sniper on the wall walk. Silently: the orderlies are tied to the rig.', tutorial: ['crouch', 'silent'],
          lines: [v('clown', 'Five minutes to curtain! Five minutes!'), v('clown', 'Has anybody seen my nose?'), v('clown', 'It is on your face, Clive. It is always on your face.')],
        },
        {
          id: 'n9Orderlies', type: 'freeing', text: 'Three orderlies tied to the lighting rig, and the rig is on a timer. Cut them loose before it drops.', checkpoint: 'n9EastEdge', retry: true,
          timer: 50, bonus: 12, hold: 2.5,
          points: [
            { site: 'n9OrderlyA', label: 'The ward orderly', lines: [v('orderly', 'Twelve years on the ward. He knows my name. He has always known my name. That is the worst part.')] },
            { site: 'n9OrderlyB', label: 'The kitchen porter', lines: [v('orderly', 'I make his breakfast. Every day. I am never making his breakfast again.')] },
            { site: 'n9OrderlyC', label: 'The night nurse', lines: [v('nurse', 'Untie me and give me a sedative. Not for me. For whoever is on next.')] },
          ],
          lines: [g('oracle', 'Three on the rig, and a timer on the winch. Under a minute.')],
          failTitle: 'CURTAIN',
          failLines: [g('oracle', 'The rig dropped. Gordon\'s people had a mattress under it. Nobody laughed. Again.')],
          doneLines: [g('oracle', 'All three down. And they left their paperwork behind. He always leaves paperwork. He wants it read.')],
        },
        {
          id: 'n9Programme', type: 'caseboard', text: 'His show, on paper: four pieces of evidence in the dressing room, then the case board. What is the last act?',
          caseTitle: 'Top of the Bill', blurb: 'He printed programmes for a show with one audience member. The running order is the plan.',
          prompt: 'Put the running order of his show together. The last card is what is waiting in the yard.',
          evidence: [
            { id: 'programme', site: 'n9Program', glyph: 'print', label: 'A printed programme', text: '"THE LAST LAUGH. Act One: the pier. Act Two: the van. Act Three: the parade. Interval. Finale: the yard." Every act is crossed off but the last.', lines: [g('oracle', 'A running order. Pier, van, parade, all crossed off. Then an interval, and the yard.')] },
            { id: 'seating', site: 'n9Seating', glyph: 'object', label: 'A seating plan', text: 'Two seats in the front row, marked BATS and BIRD BOY. Two on stage, marked ME and HER. Nobody else.', lines: [g('nightwing', 'He gave me a seat. I hate that he gave me a seat.')] },
            { id: 'file', site: 'n9FileCopy', glyph: 'mark', label: 'A copy of the Bat file', text: 'Black Mask\'s forty pages, the cell 0801 copy. Every fight on tape, annotated in green crayon: "TOO SERIOUS", "TRY SMILING", "WHO HURT YOU".', lines: [g('oracle', 'The copy from cell 0801. He read all forty pages. His notes are in crayon. Most of them are about your posture.')] },
            { id: 'lipstick', site: 'n9Lipstick', glyph: 'drop', label: 'A mirror, written on in lipstick', text: '"Puddin\' takes the big one, I take the little one. Keep them APART. Love, H." Underlined three times.', lines: [g('batman', 'They know they win together. They lose apart.'), g('nightwing', 'Then we pull them apart.')] },
          ],
          cards: [
            { id: 'yard', text: 'The finale: the two of them on stage in the yard, together.' },
            { id: 'van', text: 'Act Two: the van, a decoy full of balloons.' },
            { id: 'pier', text: 'Act One: the pier, the Wheel and the laugh on the speakers.' },
            { id: 'parade', text: 'Act Three: the parade of painted riot drones on the drive.' },
          ],
          order: ['pier', 'van', 'parade', 'yard'],
          lines: [g('oracle', 'Nobody left to stop you reading. A programme, a seating plan, the file copy, and something written on the mirror.')],
          readyLines: [g('oracle', 'That is the lot. Board is up: put his show in order.')],
          solvedLines: [
            g('oracle', 'Everything tonight was a warm up. The act he actually cares about is in the yard, and it is built for two of them against two of you.'),
            g('batman', 'Then we do not let them be two. We make it four people having a very bad night, one at a time.'),
            g('alfred', 'For the record, sir, the soup is still warm. I mention it as an incentive.'),
          ],
        },
        {
          id: 'n9Headliners', type: 'fight', fight: 'headliners', text: 'The Headliners themselves: a knife thrower, two strongmen in armour and an escape artist, with their stagehands. Clear the yard.',
          lines: [v('clown', 'Ladies and gentlemen, the Headliners!'), v('clown', 'There is no audience, Mick.'), v('clown', 'There is ONE audience member, and he is a critic.'), g('nightwing', 'I will take the escape artist. I have always wanted to say that.')],
        },
      ],
    },
    {
      id: 'm9Wings', title: 'Old Friends', checkpoint: 'n9Gate', rewards: ['xp:400'],
      steps: [
        {
          id: 'n9Intensive', type: 'fear', site: 'n9Intensive', radius: 18, text: 'Intensive treatment: the doctor\'s gas is still in the vents. Through to the far door. Do not strike the phantoms.',
          rules: 'His gas, his wing. Phantoms are not there: do not hit them. Stay out of the watchers\' sight. Reach the far door.',
          phantoms: [{ at: 'n9Phantom1', type: 'grunt' }, { at: 'n9Phantom2', type: 'knife' }, { at: 'n9Phantom3', type: 'brute' }],
          watchers: [{ at: 'n9Watch1', yaw: Math.PI / 2, range: 9 }, { at: 'n9Watch2', yaw: -Math.PI / 2, range: 9 }],
          fear: { gas: 3.5, seen: 22 },
          failLines: [g('oracle', 'Your heart rate just did something I did not like. Back to the gate. Breathe.')],
          lines: [g('oracle', 'Fear toxin in the air handlers. Old stock, but it works. You know the drill.')],
        },
        {
          id: 'n9Greenhouse', type: 'fight', fight: 'greenhouse', thralls: true, text: 'The greenhouse. Inmates dazed by her old spores. Stun them awake.',
          lines: [v('inmate', 'The ferns told me to stand here.'), g('batman', 'The ferns are wrong.')],
        },
        {
          id: 'n9Chapel', type: 'puzzle', text: 'The chapel. The puzzler left a riddle in his cell for you. Answer it on the floor.',
          riddleTitle: 'A RIDDLE, LEFT BEHIND',
          riddle: 'I am the first to rise in the Narrows, the last to set on the Mile, and I was always here before you. Stand on: WHERE I RISE, WHERE I SET, WHERE I WAIT. (East, west, here.)',
          plates: [{ id: 'east', site: 'n9ChPlateB', label: 'EAST' }, { id: 'west', site: 'n9ChPlateA', label: 'WEST' }, { id: 'here', site: 'n9ChPlateC', label: 'HERE' }],
          order: ['east', 'west', 'here'], timer: 70, wrongCost: 10, penalty: { budget: 3, gang: 'riddler' },
          wrongLines: [v('riddler', 'Recorded message: if you are hearing this, you got it wrong. Of course you did.')],
          failLines: [v('riddler', 'Recorded message: time is up. I knew it would be. I always know.')],
          lines: [v('riddler', 'Recorded message, for the Bat only. The answer is the sun. Do try to keep up. I am in solitary, I am not dead.')],
        },
        {
          id: 'n9Clock', type: 'traverse', text: 'The clock tower is icing over (his frost cannon, left in storage, left on). To the top before it seals.',
          gates: ['n9Hall', 'n9Tower'], timer: 45, bonus: 10,
          failTitle: 'ICED', failText: 'The frost sealed the climb. Back to the hall.',
          failLines: [g('alfred', 'Defeated by a refrigerator, sir. Again.')],
          lines: [g('oracle', 'From the top of the tower you will see the yard. That is where he is. That is where she is.')],
        },
        {
          id: 'n9Look', type: 'scan', text: 'From the tower: find them in the yard.', points: [{ site: 'n9Tower' }], hold: 1.4,
          lines: [g('nightwing', 'Two of them, two of us. I like those odds.'), g('batman', 'Stay on Harley. Keep her away from him.'), g('nightwing', 'Keep her away from him. Got it. Away from the guy she is in love with. Easy.')],
        },
      ],
    },
    {
      id: 'm9Yard', title: 'Double Act', checkpoint: 'n9Gate', rewards: ['xp:800', 'lore:jokerFile', 'suit:arkhamKnight'],
      steps: [
        { id: 'n9Boss', type: 'boss', boss: 'doubleAct', text: 'Pull them apart, then daze both within a few seconds of each other.', checkpoint: 'n9Gate', villain: 'joker',
          lines: [g('oracle', 'Together they cover each other. Apart, they are two people having a very bad night. Make it apart.')] },
      ],
    },
    {
      id: 'm9Dawn', title: 'Dawn', checkpoint: 'n9Gate', rewards: [],
      steps: [
        {
          id: 'n9Walk', text: 'It is over. Walk out the gate.', site: 'n9Gate', radius: 10,
          lines: [g('gordon', 'Arkham secure. Every one of them in a cell, and the cells are locked with locks nobody bought from a man in a mask.'), g('nightwing', 'So. Breakfast?')],
        },
        { id: 'n9End', type: 'nightEnd', text: 'Dawn over the lake.', after: 'Gotham is yours. Replay any night from the Batcomputer.',
          lines: [g('alfred', 'Come home, sir. Whatever is waiting there, it is waiting for you.')] },
      ],
    },
  ],
};

// [missions] The new missions' steps are `quiet` (docs/design/story-format.md 11): no open-world
// predator encounter starts under them and holds the story.
for (const m of NIGHT.missions) if (['m9Date', 'm9Air', 'm9Parade', 'm9Breach', 'm9Ace', 'm9Signal', 'm9Bus', 'm9Bill'].includes(m.id)) m.steps = m.steps.map((s) => ({ ...s, quiet: true }));

export default NIGHT;
