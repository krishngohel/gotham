// Night Five, "Cold Storage" (Act III, The Underside). The cold-suit scientist's crew is stripping
// the Yards of coolant to turn the old cold-storage plant into a freezer the size of a district.
// The night is about endurance and the environment: frost at the gate (investigation), his crew at
// the steelworks (the first pistols), a run up the grain elevators ahead of the frost, a reefer
// van chase on the yard roads, a predator room in the roundhouse, a ledger that changes the act,
// a choice between the night shift and the coolant cores, and a boss you cannot hit head-on.
// New role this night: the pistol (tutorial beat at the furnace). Format:
// docs/design/story-format.md. Every site below was checked against the live collision.
// [m45] Four more missions (docs/design/briefs/missions-round.md), each with a reason in the plot:
//   m5Pressure the coolant they took was the furnace's emergency supply: four valves in the
//              foreman's order against a clock, and the first look at what steam does to frost
//   m5Odessa   three hijacked trucks and no drivers: the truck stop in Little Odessa, then bearings
//              on a keyed radio from the church, the bathhouse and the freight viaduct
//   m5Freight  down the viaduct between a lookout's sweeps to the stock pens: a predator room round
//              a locked reefer (the guards wear the same masks as Night Four's quay)
// Second pass (the same four, deeper): a climb up the venting furnace to cap the stack; Bruce Wayne at
// the Odessa social club for how the pens are guarded; the relief shift arriving at the open
// reefer (the one plain brawl among the additions); the drones' control van down the harbour road.
//   m5Ice      second-hand drone tanks (the battle mode's own models) icing the river bridge: the Batmobile in battle mode, on the way to the plant
import { titleCard } from '../../ui/comicArt.js';
import { freezePanel } from '../../bosses/defs/scarecrowArt.js';
import { W, route } from '../rooms.js';
import { recap } from './common.js'; // [story2]
import '../missions/n6/steps.js'; // [fin] step types: freeing, hack, escape, caseboard
// [fin] Four more missions, so the night runs past an hour (scripts/night-length.mjs), each hung on
// a thread the night already pulls:
//   m5Brownout the plant pulls its power backwards through the Yards substation: the shelter and the
//              row houses are going dark. A predator yard, the breakers in order, the linemen his
//              crew iced to the pylons, a relief crew, and the sprayer rig they left behind.
//   m5Rime     the drivers name the man who sealed them in: Teodor Rask, "Rime", the crew's engineer.
//              A tail to the rail sidings, a predator yard, Rask and his minders, the switches
//              that turn the last coolant tanker away from the plant, and his notebook.
//   m5Main     the ledger paid for "river intake works": the old pumphouse chills brine for the
//              plant down a main. Its yard, the isolation valves, the fitters iced to the pipe, a
//              case on the brine, and the tanker that runs for the plant.
//   m5Sionis   the control van's receipts lead to Sionis Cold Holdings' office in Little Odessa:
//              Black Mask's guards in the lane, the case on the office, and a precinct sergeant on
//              the same payroll who sends his cars after you.

const g = (speaker, text) => ({ speaker, portrait: speaker, text });
const v = (speaker, text) => ({ speaker, portrait: 'radio', text }); // villains, goons, civilians
const B = (text, x = 50, y = 6, extra = {}) => ({ text, x, y, w: 70, ...extra });

const SITES = {
  n5ScanA: { x: -524, y: 0, z: -32 },
  n5ScanB: { x: -512, y: 0, z: -30 },
  n5ScanC: { x: -520, y: 0, z: -2 },
  n5Furnace: { x: -418, y: 0.2, z: 50 },
  n5SiloBase: { x: -375, y: 0, z: 20 },
  n5SiloSouth: { x: -340, y: 37.2, z: 8 },
  n5SiloNorth: { x: -340, y: 37.2, z: 52 },
  n5Headhouse: { x: -340, y: 42.2, z: 30 },
  n5Car: { x: -460, y: 0.15, z: 60, yaw: 0 },
  n5Roundhouse: { x: -530, y: 0.1, z: 160 },
  n5RoundhouseEntry: { x: -554, y: 9, z: 166 },
  n5Ledger: { x: -536, y: 0.1, z: 176 },
  n5Workers: { x: -460, y: 0, z: 197 },
  n5Cores: { x: -405, y: 0.1, z: 190 },
  n5JackSpot: { x: -460, y: 0, z: 120 },
  coldRoofEntry: { x: -351, y: 20, z: 111 },
  freezeArena: { x: -340, y: 20, z: 122 },
  freezeStart: { x: -330, y: 20, z: 132 },
  n5Core: { x: -344, y: 20, z: 124 },
  // [story2] the Wayne Foundation's warming shelter, opening at the Yards gate tonight
  n5Shelter: { x: -505, y: 2.55, z: -20 },
  n5ShelterLine: { x: -512, y: 0, z: -30 },
  n5Crusher: { x: -405, y: 0.1, z: 176 },
  n5PlantDoor: { x: -361, y: 0, z: 122 },
  // [m45] the control house and the four valves round the furnace
  n5Cabin: { x: -412, y: 0.15, z: -1 },
  n5ValveN: { x: -418, y: 0.15, z: 16 },
  n5ValveE: { x: -404, y: 0.15, z: 30 },
  n5ValveS: { x: -418, y: 0.15, z: 44 },
  n5ValveW: { x: -432, y: 0.15, z: 30 },
  // [m45] Little Odessa: the truck stop, the three high places, the freight viaduct's deck
  n5OdessaCorner: { x: -520, y: 0, z: -75 },
  n5TruckStop: { x: -566, y: 0, z: -150 },
  n5TruckA: { x: -570, y: 0, z: -146 },
  n5TruckB: { x: -566, y: 0, z: -156 },
  n5TruckC: { x: -574, y: 0, z: -160 },
  n5BearChurch: { x: -490, y: 13, z: -193 },
  n5BearBath: { x: -490, y: 10, z: -120 },
  n5BearViaduct: { x: -546.5, y: 6.2, z: -150 },
  n5ViaA: { x: -546.5, y: 6.2, z: -110 },
  n5ViaB: { x: -546.5, y: 6.2, z: -60 },
  n5ViaC: { x: -546.5, y: 6.2, z: -10 },
  n5PensPerch: { x: -546.5, y: 6.2, z: 28 },
  n5Pens: { x: -514, y: 0.15, z: 27 },
  n5ReeferDoor: { x: -513, y: 0.15, z: 28 },
  // [m45] the car on the harbour road, the junction at the foot of the river bridge
  n5Car2: { x: -430, y: 0.15, z: 197, yaw: Math.PI / 2 },
  n5IceSite: { x: -316, y: 0, z: 90 },
  // [m45] second pass: the furnace's ledge, rim and cap; the social club's door and pavement table
  n5Ledge: { x: -418, y: 11, z: 22 },
  n5Rim: { x: -418, y: 30, z: 25 },
  n5Cap: { x: -418, y: 37, z: 30 },
  n5ClubDoor: { x: -527, y: 0.15, z: -60 },
  n5ClubTable: { x: -523, y: 0, z: -56 },
  n5BathDoor: { x: -490, y: 0.15, z: -104 },
  n5BathRoof: { x: -490, y: 10, z: -120 },
  n5BathEdge: { x: -504, y: 10, z: -132 },
  n5Codes: { x: -478, y: 10, z: -114 },
  // [fin] m5Brownout: the Yards substation, in the open yard round the fast-travel point
  n5SubEntry: { x: -490, y: 0, z: 58 },
  n5Sub: { x: -466, y: 0, z: 90 },
  n5BreakerA: { x: -484, y: 0, z: 64 },
  n5BreakerB: { x: -452, y: 0, z: 64 },
  n5BreakerC: { x: -466, y: 0, z: 112 },
  n5LineA: { x: -488, y: 0, z: 112 },
  n5LineB: { x: -446, y: 0, z: 112 },
  n5LineC: { x: -446, y: 0, z: 58 },
  n5LineD: { x: -488, y: 0, z: 82 },
  n5RigA: { x: -470, y: 0, z: 94 },
  n5RigB: { x: -463, y: 0, z: 86 },
  n5RigC: { x: -476, y: 0, z: 108 },
  n5RigD: { x: -456, y: 0, z: 98 },
  // [fin] m5Rime: the tail starts on the yard road, the rail sidings by the river
  n5RimeFrom: { x: -460, y: 0, z: 120 },
  n5SidingsEntry: { x: -356, y: 0, z: 202 },
  n5Sidings: { x: -332, y: 0, z: 178 },
  n5SwitchA: { x: -314, y: 0, z: 152 },
  n5SwitchB: { x: -350, y: 0, z: 152 },
  n5RimeBook: { x: -338, y: 0, z: 182 },
  // [fin] m5Main: the old pumphouse yard and the brine main along it
  n5PumpEntry: { x: -410, y: 0, z: 170 },
  n5Pump: { x: -440, y: 0, z: 142 },
  n5MainA: { x: -430, y: 0, z: 132 },
  n5MainB: { x: -416, y: 0, z: 132 },
  n5MainC: { x: -410, y: 0, z: 122 },
  n5FitterA: { x: -454, y: 0, z: 124 },
  n5FitterB: { x: -438, y: 0, z: 123 },
  n5FitterC: { x: -424, y: 0, z: 134 },
  n5FitterD: { x: -446, y: 0, z: 134 },
  n5BrineA: { x: -458, y: 0, z: 120 },
  n5BrineB: { x: -432, y: 0, z: 122 },
  n5BrineC: { x: -420, y: 0, z: 136 },
  n5BrineD: { x: -452, y: 0, z: 146 },
  // [fin] m5Sionis: the lane behind the Odessa middle street, the office door, the bathhouse roof
  n5LeaseEntry: { x: -517, y: 0, z: -138 },
  n5Lease: { x: -517, y: 0, z: -172 },
  n5LeaseDoor: { x: -511.5, y: 0, z: -167 },
  n5LeaseBins: { x: -525, y: 0, z: -176 },
  n5LeaseCar: { x: -519, y: 0, z: -196 },
  n5LeasePost: { x: -513, y: 0, z: -158 },
};

const ROOMS = {
  roundhouseRoom: {
    id: 'roundhouseRoom', site: 'n5Roundhouse', entry: 'n5RoundhouseEntry', radius: 22, gang: 'freeze',
    lights: [{ x: -530, y: 3.5, z: 150, r: 5, post: true }, { x: -524, y: 3.5, z: 172, r: 4, post: true }],
    cover: [{ x: -528, y: 0.1, z: 153, w: 3, d: 1.6, h: 1.6 }, { x: -536, y: 0.1, z: 163, w: 1.6, d: 3, h: 1.6 }, { x: -521, y: 0.1, z: 165, w: 1.6, d: 1.6, h: 1.4 }],
    huddle: { x: -530, y: 0.1, z: 160 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(-541, 0.1, 146, 2, 0), W(-516, 0.1, 146, 2, 0)) },
      { type: 'rifle', route: route('pingpong', W(-517, 0.1, 140, 2.5, -Math.PI / 2), W(-517, 0.1, 176, 2.5, -Math.PI / 2)) },
      { type: 'medic', route: route('pingpong', W(-541, 0.1, 172, 3, Math.PI / 2), W(-528, 0.1, 172, 3, Math.PI / 2)) },
      { type: 'grunt', route: route('loop', W(-532, 0.1, 157), W(-532, 0.1, 168, 1.5, Math.PI), W(-525, 0.1, 168), W(-525, 0.1, 157, 1.5, 0)) },
    ],
  },
  // [m45] The stock pens under the freight viaduct: two open lanes between the fenced pens, the
  // reefer in the middle, the viaduct deck as the way in. Three lamps: the yard is lit enough to
  // read every guard from the deck, with dark between the pools to move in.
  pensRoom: {
    id: 'pensRoom', site: 'n5Pens', entry: 'n5PensPerch', radius: 28, gang: 'blackMask',
    lights: [{ x: -522, y: 3.6, z: 31, r: 5, post: true, fill: true }, { x: -499, y: 3.6, z: 23.5, r: 4.5, post: true, fill: true }, { x: -534, y: 3.6, z: 15.5, r: 4, post: true, fill: true }],
    cover: [{ x: -526, y: 0.15, z: 26, w: 1.6, d: 2.6, h: 1.5 }, { x: -505, y: 0.15, z: 30.5, w: 2.6, d: 1.4, h: 1.5 }, { x: -516, y: 0.15, z: 15.5, w: 2.4, d: 1.4, h: 1.4 }, { x: -494, y: 0.15, z: 28, w: 1.4, d: 1.4, h: 1.2 }],
    huddle: { x: -514, y: 0.15, z: 27 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(-534, 0.15, 24, 2, Math.PI / 2), W(-492, 0.15, 24, 2.5, -Math.PI / 2)) },
      { type: 'rifle', route: route('pingpong', W(-496, 0.15, 33, 2.5, -Math.PI / 2), W(-530, 0.15, 33, 2.5, Math.PI / 2)) },
      { type: 'medic', route: route('pingpong', W(-519, 0.15, 28.5, 3, Math.PI / 2), W(-508, 0.15, 28.5, 3, -Math.PI / 2)) },
      { type: 'grunt', route: route('loop', W(-536, 0.15, 14), W(-502, 0.15, 14, 1.5, 0), W(-502, 0.15, 17), W(-536, 0.15, 17, 1.5, Math.PI)) },
      { type: 'grunt', route: route('pingpong', W(-512, 0.15, 32, 2, 0), W(-512, 0.15, 23, 2, Math.PI)) },
    ],
  },
  // [m45] second pass. The bathhouse roof (34 by 28 m, flat, ten metres up, the only warm roof in
  // four districts): the hijack crew's radio man and his minders among the steam stacks. All on
  // one level, so it is about timing the two walkers, not about height.
  bathRoom: {
    id: 'bathRoom', site: 'n5BathRoof', entry: 'n5BathEdge', radius: 24, gang: 'blackMask',
    lights: [{ x: -496, y: 13.2, z: -126, r: 4.5, post: true, fill: true, base: 10 }, { x: -482, y: 13.2, z: -120, r: 4.5, post: true, fill: true, base: 10 }, { x: -492, y: 13.2, z: -111, r: 4, post: true, fill: true, base: 10 }],
    cover: [{ x: -498, y: 10, z: -119, w: 2.2, d: 2.2, h: 1.8 }, { x: -487, y: 10, z: -127, w: 2.2, d: 2.2, h: 1.8 }, { x: -484, y: 10, z: -112.5, w: 2.2, d: 1.6, h: 1.5 }, { x: -494, y: 10, z: -131, w: 1.6, d: 1.4, h: 1.3 }],
    huddle: { x: -490, y: 10, z: -120 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(-502, 10, -124, 2, Math.PI / 2), W(-478, 10, -124, 2.5, -Math.PI / 2)) },
      { type: 'grunt', route: route('loop', W(-492, 10, -130), W(-481, 10, -130, 1.5, 0), W(-481, 10, -117), W(-492, 10, -117, 1.5, Math.PI)) },
      { type: 'medic', route: route('pingpong', W(-500, 10, -113, 3, Math.PI / 2), W(-489, 10, -113, 2, -Math.PI / 2)) },
      { type: 'rifle', route: route('pingpong', W(-478, 10, -116, 4, Math.PI), W(-478, 10, -111, 3, Math.PI)) },
    ],
  },
  // [fin] The Yards substation: an open yard of transformer cabinets (the crates), three lamps on
  // posts, six of his crew. Come in from the north-west corner by the road.
  substationRoom: {
    id: 'substationRoom', site: 'n5Sub', entry: 'n5SubEntry', radius: 30, gang: 'freeze',
    bounds: { minX: -492, maxX: -444, minY: -1, maxY: 12, minZ: 56, maxZ: 116 },
    lights: [{ x: -476, y: 4, z: 78, r: 5, post: true, fill: true }, { x: -458, y: 4, z: 100, r: 5, post: true, fill: true }, { x: -474, y: 4, z: 106, r: 4.5, post: true, fill: true }],
    fill: [{ x: -466, y: 9, z: 90, ground: 0, color: 0xdfe8ff, pool: 10 }],
    cover: [{ x: -470, y: 0, z: 84, w: 2.2, d: 1.6, h: 2 }, { x: -460, y: 0, z: 78, w: 1.6, d: 2.2, h: 2 }, { x: -481, y: 0, z: 96, w: 2, d: 2, h: 1.8 }, { x: -452, y: 0, z: 107, w: 2.2, d: 1.6, h: 1.8 }],
    huddle: { x: -466, y: 0, z: 90 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(-486, 0, 70, 2, Math.PI / 2), W(-450, 0, 70, 2, -Math.PI / 2)) },
      { type: 'rifle', route: route('pingpong', W(-448, 0, 76, 2.5, 0), W(-448, 0, 108, 2.5, Math.PI)) },
      { type: 'medic', route: route('pingpong', W(-486, 0, 88, 3, Math.PI / 2), W(-474, 0, 90, 3, -Math.PI / 2)) },
      { type: 'grunt', route: route('loop', W(-476, 0, 100), W(-464, 0, 100, 1.5, 0), W(-464, 0, 93), W(-476, 0, 93, 1.5, Math.PI)) },
      { type: 'grunt', route: route('pingpong', W(-456, 0, 88, 2, 0), W(-456, 0, 102, 2, Math.PI)) },
      { type: 'shield', route: route('pingpong', W(-484, 0, 111, 2, Math.PI / 2), W(-462, 0, 112, 2, -Math.PI / 2)) },
    ],
  },
  // [fin] The rail sidings by the river: boxcar crates, signal masts the city already has, three
  // lamps. Rask's minders walk the tracks. In from the south-west, along the buffer stops.
  sidingsRoom: {
    id: 'sidingsRoom', site: 'n5Sidings', entry: 'n5SidingsEntry', radius: 28, gang: 'freeze',
    bounds: { minX: -358, maxX: -306, minY: -1, maxY: 12, minZ: 148, maxZ: 204 },
    lights: [{ x: -342, y: 4, z: 158, r: 5, post: true, fill: true }, { x: -316, y: 4, z: 172, r: 5, post: true, fill: true }, { x: -336, y: 4, z: 196, r: 4.5, post: true, fill: true }],
    fill: [{ x: -332, y: 9, z: 178, ground: 0, color: 0xdfe8ff, pool: 10 }],
    cover: [{ x: -350, y: 0, z: 160, w: 2.6, d: 1.6, h: 1.6 }, { x: -326, y: 0, z: 166, w: 1.6, d: 1.6, h: 1.4 }, { x: -340, y: 0, z: 190, w: 1.6, d: 2.6, h: 1.6 }, { x: -326, y: 0, z: 201, w: 2.6, d: 1.4, h: 1.4 }],
    huddle: { x: -332, y: 0, z: 178 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(-347, 0, 156, 2, Math.PI / 2), W(-317, 0, 156, 2, -Math.PI / 2)) },
      { type: 'rifle', route: route('pingpong', W(-312, 0, 162, 2.5, 0), W(-312, 0, 194, 2.5, Math.PI)) },
      { type: 'medic', route: route('pingpong', W(-332, 0, 190, 3, Math.PI / 2), W(-321, 0, 192, 3, -Math.PI / 2)) },
      { type: 'grunt', route: route('loop', W(-332, 0, 160), W(-318, 0, 160, 1.5, 0), W(-318, 0, 172), W(-332, 0, 172, 1.5, Math.PI)) },
      { type: 'grunt', route: route('pingpong', W(-338, 0, 197, 2, Math.PI / 2), W(-316, 0, 197, 2, -Math.PI / 2)) },
      { type: 'shield', route: route('pingpong', W(-346, 0, 176, 2, 0), W(-346, 0, 186, 2, Math.PI)) },
    ],
  },
  // [fin] The old pumphouse yard: the brine main runs along it at knee height (the city's own
  // pipe), so the patrols keep to one side of it or the other. Five of his crew, three lamps.
  pumpRoom: {
    id: 'pumpRoom', site: 'n5Pump', entry: 'n5PumpEntry', radius: 36, gang: 'freeze',
    bounds: { minX: -466, maxX: -408, minY: -1, maxY: 12, minZ: 110, maxZ: 172 },
    lights: [{ x: -448, y: 4, z: 131, r: 5, post: true, fill: true }, { x: -422, y: 4, z: 152, r: 5, post: true, fill: true }, { x: -452, y: 4, z: 158, r: 4.5, post: true, fill: true }],
    fill: [{ x: -440, y: 9, z: 142, ground: 0, color: 0xdfe8ff, pool: 10 }],
    cover: [{ x: -452, y: 0, z: 127, w: 2, d: 1.4, h: 1.6 }, { x: -436, y: 0, z: 148, w: 1.6, d: 1.6, h: 1.4 }, { x: -460, y: 0, z: 138, w: 1.6, d: 2.4, h: 1.6 }, { x: -419, y: 0, z: 141, w: 1.6, d: 1.6, h: 1.4 }],
    huddle: { x: -440, y: 0, z: 142 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(-462, 0, 116, 2, Math.PI / 2), W(-422, 0, 116, 2, -Math.PI / 2)) },
      { type: 'rifle', route: route('pingpong', W(-414, 0, 137, 2.5, 0), W(-414, 0, 158, 2.5, Math.PI)) },
      { type: 'medic', route: route('pingpong', W(-452, 0, 141, 3, Math.PI / 2), W(-430, 0, 140, 3, -Math.PI / 2)) },
      { type: 'grunt', route: route('loop', W(-456, 0, 150), W(-444, 0, 150, 1.5, 0), W(-444, 0, 160), W(-456, 0, 160, 1.5, Math.PI)) },
      { type: 'grunt', route: route('pingpong', W(-426, 0, 148, 2, 0), W(-426, 0, 160, 2, Math.PI)) },
    ],
  },
  // [fin] The lane behind the Odessa middle street: Sionis Cold Holdings' door, and five of the
  // same hired masks as the quay and the pens. Two walkers in the lane, a rifle by the office, a
  // medic between, a shield at the street end. In from the north end of the lane.
  leaseRoom: {
    id: 'leaseRoom', site: 'n5Lease', entry: 'n5LeaseEntry', radius: 28, gang: 'blackMask',
    bounds: { minX: -530, maxX: -504, minY: -1, maxY: 12, minZ: -200, maxZ: -136 },
    lights: [{ x: -522, y: 3.6, z: -184, r: 4.5, post: true, fill: true }, { x: -512, y: 3.6, z: -166, r: 4.5, post: true, fill: true }, { x: -522, y: 3.6, z: -152, r: 4.5, post: true, fill: true }],
    fill: [{ x: -517, y: 9, z: -170, ground: 0, color: 0xffd9a0, pool: 9 }],
    cover: [{ x: -521, y: 0, z: -188, w: 1.6, d: 2.4, h: 1.5 }, { x: -513, y: 0, z: -178, w: 1.6, d: 2.4, h: 1.5 }, { x: -521, y: 0, z: -162, w: 1.6, d: 2.4, h: 1.5 }, { x: -513, y: 0, z: -146, w: 1.6, d: 1.6, h: 1.3 }],
    huddle: { x: -517, y: 0, z: -172 },
    squad: [
      { type: 'pistol', route: route('pingpong', W(-525, 0, -194, 2, 0), W(-525, 0, -154, 2, Math.PI)) },
      { type: 'rifle', route: route('pingpong', W(-511, 0, -192, 2.5, 0), W(-510, 0, -173, 3, Math.PI)) },
      { type: 'medic', route: route('pingpong', W(-517, 0, -186, 3, 0), W(-517, 0, -170, 3, Math.PI)) },
      { type: 'grunt', route: route('pingpong', W(-517, 0, -164, 2, 0), W(-517, 0, -153, 2, Math.PI)) },
      { type: 'shield', route: route('pingpong', W(-508, 0, -158, 2, 0), W(-508, 0, -149, 2, Math.PI)) },
    ],
  },
};

const FIGHTS = {
  // [balance] optional interrupts on travel steps (docs/design/balance.md 5)
  n5Siphon: { site: 'n5SiloBase', radius: 12, gang: 'freeze', act: 3, district: 'yards', waves: [{ budget: 6, ring: 4.5 }] },
  n5Pickets: { site: 'n5Car', radius: 12, gang: 'freeze', act: 3, district: 'yards', waves: [{ budget: 6, ring: 4.5 }] },
  // The pistol's tutorial at the steelworks furnace, then a mixed second wave.
  // [m45] The second wave led with a shield: on Hard that composed two shields and a brute (three
  // walls, no opening: the fight the regression bench found too close to call). It leads with the
  // night's own role now: Hard is pistol, shield, brute (three different answers).
  furnaceCrew: { site: 'n5Furnace', radius: 14, gang: 'freeze', act: 3, district: 'yards', waves: [{ budget: 5, ring: 7, lead: 'pistol' }, { budget: 8, ring: 7, lead: 'pistol' }] },
  roundhouse: { stealth: 'roundhouseRoom' },
  // The choice: the night shift or the coolant cores. Both are four-type fights (hard means mix).
  workersFight: { site: 'n5Workers', radius: 13, gang: 'freeze', act: 3, district: 'yards', waves: [{ budget: 8, ring: 6, lead: 'medic' }, { budget: 9, ring: 7, lead: 'baton' }] },
  coresFight: { site: 'n5Cores', radius: 13, gang: 'freeze', act: 3, district: 'yards', waves: [{ budget: 8, ring: 6, lead: 'pistol' }, { budget: 10, ring: 7, add: [{ type: 'brute', dx: 0, dz: 8 }] }] },
  yardsJack: { site: 'n5JackSpot', radius: 10, gang: 'freeze', act: 3, district: 'yards', waves: [{ budget: 3, ring: 4 }] },
  // [story2]
  crusherRaid: { site: 'n5Crusher', radius: 13, gang: 'freeze', act: 3, district: 'yards', waves: [{ budget: 7, ring: 7, lead: 'pistol' }, { budget: 8, ring: 7, lead: 'shield' }] },
  plantGuard: { site: 'n5PlantDoor', radius: 12, gang: 'freeze', act: 3, district: 'yards', waves: [{ budget: 8, ring: 7, lead: 'brute' }, { budget: 8, ring: 7, lead: 'pistol' }] },
  // [m45]
  n5Strippers: { site: 'n5OdessaCorner', radius: 12, gang: 'blackMask', act: 3, district: 'littleOdessa', waves: [{ budget: 5, ring: 4.5 }] },
  pens: { stealth: 'pensRoom' },
  bathRoof: { stealth: 'bathRoom' },
  // [m45] second pass: the relief shift walks in on an open reefer (this night's one plain brawl
  // among the additions): two lanes, so they come along them, not in a ring.
  pensHold: { site: 'n5Pens', radius: 16, gang: 'blackMask', act: 3, district: 'yards', waves: [{ budget: 7, lead: 'baton', spots: [[-12, 0], [12, 0], [-9, 4], [9, -3], [-14, -3], [14, 4]] }, { budget: 9, lead: 'pistol', spots: [[14, 0], [-14, 0], [10, 5], [-10, -3], [16, -3], [-16, 4], [0, 6]] }] },
  n5Doormen: { site: 'n5BathDoor', radius: 12, gang: 'blackMask', act: 3, district: 'littleOdessa', waves: [{ budget: 5, ring: 4.5 }] },
  // [fin]
  substation: { stealth: 'substationRoom' },
  n5Relief: { site: 'n5Sub', radius: 14, gang: 'freeze', act: 3, district: 'yards', waves: [{ budget: 6, ring: 6, lead: 'pistol' }, { budget: 7, ring: 7, lead: 'shield' }] },
  sidings: { stealth: 'sidingsRoom' },
  // Rask and the men he keeps close: a pistol pair first, then a brute off the tanker.
  rimeCrew: { site: 'n5Sidings', radius: 14, gang: 'freeze', act: 3, district: 'yards', waves: [{ budget: 6, ring: 6, lead: 'pistol' }, { budget: 8, ring: 7, add: [{ type: 'brute', dx: 0, dz: 6 }] }] },
  pumphouse: { stealth: 'pumpRoom' },
  lease: { stealth: 'leaseRoom' },
};

const SCENES = {
  // [story2]
  n5Recap: (stage) => recap(stage, {
    title: 'The Hollow Men',
    panels: [
      'The doctor on the Stack gassed the Narrows to see what a frightened city looks like. His notebook named who paid for it.',
      { shot: { cam: [-380, 44, -420], look: [-397, 36, -445] }, caption: 'The morning train ran on time. Nobody on it knew why that mattered.' },
      { shot: { cam: [-500, 12, 0], look: [-520, 4, -23] }, caption: 'Tonight the Yards gate froze solid, in the mildest week of the autumn.' },
    ],
  }),
  n5Twist: (stage) => [{
    layout: 'trio',
    panels: [
      { img: stage.shot({ cam: [-516, 6, 150], look: [-536, 1, 176], hero: { at: [-534, 0.1, 173], yaw: 0.6, anim: 'Interact' } }), caption: 'A ledger, under a frozen coffee cup in the roundhouse office.' },
      { img: titleCard('PAID IN FULL', 'Sionis Cold Holdings', { bg: '#111116' }), caption: 'Coolant, trucks, the plant lease. One company paid for all of it: the same one that paid the doctor in the Narrows.', captionPos: 'bottom' },
      { img: freezePanel('cold'), balloons: [B('I do not care whose money it is. The plant will be cold by dawn, and she will be safe for another year.', 50, 6, { w: 82 })] },
    ],
  }],
  freezeIntro: (stage) => [{
    layout: 'duo',
    panels: [
      { img: stage.shot({ cam: [-320, 30, 100], look: [-340, 21, 122], hero: { at: [-354, 20, 108], yaw: 0.8, anim: 'Idle_Loop' } }), caption: 'The roof of the cold-storage plant. The frost has already reached the gutters.' },
      { img: freezePanel('cold'), balloons: [B('You cannot hurt me, Batman. Twelve millimetres of insulated alloy. You may as well punch the weather.', 50, 6, { w: 80 })] },
    ],
  }],
  freezeOutro: (stage) => [{
    layout: 'duo',
    panels: [
      { img: freezePanel('beaten'), balloons: [B('The seals... the coolant... You do not understand what this costs.', 50, 6, { w: 80 })] },
      { img: stage.shot({ cam: [-330, 25, 112], look: [-340, 20.5, 124], hero: { at: [-338, 20, 120], yaw: Math.PI, anim: 'Idle_Loop' } }), caption: 'He does. That is why Lucius is already on his way with a new chamber for her. Paid for honestly.', captionPos: 'bottom' },
    ],
  }],
};

export default {
  id: 'n5', act: 'act3', number: 5, actNumber: 3,
  title: 'Night Five: Cold Storage',
  blurb: 'The Yards are icing over from the old cold-storage plant outward, and somebody is paying the heating bill in reverse.',
  villain: 'mrFreeze', gang: 'freeze',
  districts: ['yards'],
  timeOfDay: 0.5, weather: 'snow',
  start: 'yardsGate',
  day: {
    hook: 'day.n5',
    context: { day: 5, appointments: [{ id: 'narrowsVote', at: 9, place: 'wayneTowerLobby', title: 'The board vote on the Narrows land sale' }], lead: 'A shell company bidding on the Narrows land shares a registered address with a cold-storage lease in the Yards.' },
    fallback: [
      g('alfred', 'The board voted to delay the Narrows sale, sir, chiefly because you asked a question about the buyer that nobody could answer. Well done. You were also wearing odd socks.'),
      g('alfred', 'The weather service has issued a frost warning for the Yards. Only the Yards. In the mildest week of the autumn. I mention it purely for meteorological interest.'),
    ],
  },
  sites: SITES,
  rooms: ROOMS,
  fights: FIGHTS,
  scenes: SCENES,
  missions: [
    {
      id: 'm5Frost', title: 'Frost Warning', checkpoint: 'yardsGate', rewards: ['xp:150'],
      steps: [
        { id: 'n5Recap', type: 'cutscene', scene: 'n5Recap' },
        {
          id: 'n5Start', text: 'Go to the Yards gate. The frost started there.', site: 'yardsGate', radius: 12,
          title: { text: 'NIGHT FIVE: COLD STORAGE', sub: 'The Yards, below freezing' },
          nudge: g('oracle', "South-west, past Chinatown. The Yards gate is the arch with the iron cattle on it. It's the only arch in Gotham with cattle on it, which helps."),
          lines: [
            g('gordon', 'Gordon. Three coolant trucks hijacked tonight, and the Yards gate froze solid an hour ago. It was fifteen degrees at teatime.'),
            g('oracle', "Thermal imaging has the whole district six degrees colder than the river, and it's dropping. The cold is coming from somewhere in the middle."),
          ],
          banter: [
            v('dispatch', 'Units in the Yards: the frost is not a crime. Please stop arresting the frost.'),
            g('alfred', 'I have packed the thermal lining, sir. And a flask. The flask is tea. Mostly.'),
          ],
        },
        {
          id: 'n5Scan', type: 'scan', text: 'Scan the frozen gate for what froze it. Detective vision.',
          points: [
            { site: 'n5ScanA', lines: [g('oracle', 'Frost in a spray pattern, not a spread. Something fired cold at the gate on purpose. Deliberately pretty, too.')] },
            { site: 'n5ScanB', lines: [g('oracle', 'Tyre tracks, a heavy reefer van, and a puddle of coolant that never froze. Pressurised. Military grade.')] },
            { site: 'n5ScanC', lines: [g('oracle', "Boot prints with spikes, the insulated kind. Heading east, toward the steelworks and the silos. That's his crew.")] },
          ],
          lines: [g('oracle', 'Detective vision on the gate. Cold leaves a signature like anything else.')],
          optional: [{ id: 'n5Graffiti', title: 'Optional: read the frost on the gate arch', site: { x: -520, y: 0, z: -12 }, radius: 4, xp: 40, done: 'Somebody scratched "STAY COOL" in the frost. Goons.', lines: [v('graffiti', 'STAY COOL. signed, the Cold Crew. P.S. it is VERY cold.')] }],
        },
      ],
    },
    {
      id: 'm5Steel', title: 'Hot and Cold', checkpoint: 'n5Furnace', rewards: ['lore:coldCrew', 'gadget:shock'] /* [onboard] gadget reward */,
      steps: [
        {
          id: 'n5ToFurnace', text: 'His crew is at the steelworks furnace. Get there.', site: 'n5Furnace', radius: 16,
          interrupts: [{ id: 'n5Siphon', at: 'n5SiloBase', radius: 24, fight: 'n5Siphon', xp: 80, label: "Optional: the coolant siphon is stopped", lines: [{ speaker: 'dispatch', portrait: 'radio', text: "Yards units: suspects siphoning coolant from the silo lines. Frost on the rails in a warm spell. You know who." }] }], // [balance]
          nudge: g('oracle', 'The blast furnace, east of the gate. Tallest chimney in the Yards. You could warm your hands, if they stop shooting.'),
          lines: [g('oracle', "They're stealing the furnace's emergency coolant. Six of them, and a couple are carrying handguns.")],
          banter: [
            v('coldCrew', 'Why do we always rob the warm places? Just once, a sauna. One sauna.'),
            v('coldCrew', 'Boss says heat is the enemy. I said what about soup. He froze my soup.'),
          ],
        },
        {
          id: 'n5FurnaceFight', type: 'fight', fight: 'furnaceCrew', text: 'The Cold Crew at the furnace. Close on the pistols between shots.',
          tip: { title: 'NEW: THE PISTOL', text: 'He ducks into cover and fires between breaths. Close the gap while he reloads, or batarang him out of cover. Do not stand still in the open.' },
          lines: [v('coldCrew', 'It is the Bat. Pistols up. Remember the training.'), v('coldCrew', 'We had training?')],
        },
      ],
    },
    // [m45] The coolant they stole was the furnace's emergency supply: with it gone the blast
    // furnace runs away, and the night crew is locked in the control house beside it. Four valves,
    // one right order, a clock. Steam is the lesson here; the roof of the plant is the exam.
    {
      id: 'm5Pressure', title: 'Pressure Drop', checkpoint: 'n5Furnace', rewards: ['xp:200'],
      steps: [
        {
          id: 'n5ToCabin', text: 'The furnace is running away without its coolant. The night crew is locked in the control house, north side.', site: 'n5Cabin', radius: 6,
          nudge: g('oracle', 'The brick control house on the north side of the furnace. The one with four men hammering on the inside of the door.'),
          lines: [
            g('oracle', 'Bad news about what they took. That was the emergency coolant. Without it the furnace has nothing to stop it climbing, and it is climbing.'),
            v('foreman', 'Hello? Anybody? Kowalczyk, night foreman. They locked us in the control house and took the valve keys. She blows in about two minutes and I would rather not be here for it.'),
          ],
        },
        {
          id: 'n5Valves', type: 'puzzle', site: 'n5Furnace', text: 'Four valves round the furnace. Turn them in the foreman\'s order before she blows: stand on each one.', checkpoint: 'n5Cabin',
          riddleTitle: 'THE FOREMAN, THROUGH THE DOOR',
          riddle: 'First let her breathe: the bleeder on the north side, toward the gate. Then shut her mouth: the blast gate on the south, facing the harbour. Then give her a drink: the river main, east. The bypass on the west is last, and only when she is quiet.',
          plates: [{ id: 'N', site: 'n5ValveN', label: 'Bleeder' }, { id: 'E', site: 'n5ValveE', label: 'River main' }, { id: 'S', site: 'n5ValveS', label: 'Blast gate' }, { id: 'W', site: 'n5ValveW', label: 'Bypass' }],
          order: ['N', 'S', 'E', 'W'], timer: 80, wrongCost: 10, plateRadius: 1.6,
          penalty: { budget: 3, gang: 'freeze', site: 'n5Furnace', ring: 7 },
          wrongLines: [
            v('foreman', 'Not that one! Breathe, mouth, drink, bypass! North, south, east, west!'),
            v('foreman', 'You are making her angry. I have been married to this furnace for nineteen years. I know angry.'),
            v('foreman', 'North. South. East. West. I would draw you a picture but they took my pencil with the keys.'),
          ],
          failLines: [g('oracle', 'The relief stack caught it, barely, and the gauges have reset. You get one more go before it does not.')],
          lines: [g('oracle', 'Four valve wheels at the compass points of the furnace, lit green. The foreman knows the order. Listen to him, not to me.')],
        },
        // [m45] second pass: the bleeder you opened will not close from the ground. Up the furnace
        // between its bursts: the charging ledge, the shell rim, the stack cap.
        {
          id: 'n5Gantry', type: 'traverse', text: 'The bleeder is stuck open and venting over the control house. Climb the furnace between bursts: ledge, rim, cap.',
          gates: ['n5Ledge', 'n5Rim', 'n5Cap'], timer: 35, bonus: 12, checkpoint: 'n5Cabin',
          failTitle: 'SCALDED', failText: 'The stack vented with you on it. Back to the ground and climb between the bursts.',
          failLines: [v('foreman', 'She breathes out every half minute! Count it! Climb on the in breath!')],
          lines: [
            v('foreman', 'She is quiet but she is not shut. That bleeder you opened has stuck. Every burst goes straight over this roof, and it is getting hotter each time.'),
            g('oracle', 'There is a hand cap on top of the stack. Thirty-seven metres. The charging ledge on the north face, then the shell rim, then the cap. Move when the steam stops, not when it starts.'),
          ],
        },
        {
          id: 'n5CapShut', type: 'collect', item: 'n5CapWheel', site: 'n5Cap', radius: 3, text: 'Spin the stack cap shut.',
          lines: [g('alfred', 'I am told the view from up there is the finest in the Yards, sir. I am also told that is not saying a great deal.')],
        },
        {
          id: 'n5Hatch', type: 'collect', item: 'n5Hatch', site: 'n5Cabin', radius: 3, text: 'She is quiet. Break the lock on the control house and let the crew out.',
          lines: [
            v('foreman', 'She is settling. Hear that? That is the nicest sound in the Yards. Now the door, if you would. Dembski has needed the washroom since midnight.'),
            g('oracle', 'Note for later: when that bleeder opened, every bit of frost within ten metres came off the steel. Steam and his kind of cold do not get along.'),
          ],
        },
      ],
    },
    // [fin] The plant is running its compressors backwards off the Yards feeder: every light on the
    // substation's side of the district is going brown, the Foundation's shelter included.
    {
      id: 'm5Brownout', title: 'Brownout', checkpoint: 'n5Cabin', rewards: ['xp:250'],
      steps: [
        {
          id: 'n5ToSub', text: 'The Yards substation is overloading. His crew is holding it. Get to the north-west corner of the yard, by the road.', site: 'n5SubEntry', radius: 7,
          nudge: g('oracle', 'The open yard west of the furnace, full of grey cabinets humming like a beehive. North-west corner, by the road.'),
          lines: [
            v('foreman', 'One more thing, while I have you. The lights in my control house went brown just before they locked us in. Not off. Brown. Like the whole Yards was breathing in.'),
            g('oracle', 'He is right. The cold-storage plant is pulling power backwards through the Yards substation, and it is pulling more every minute. The row houses on that feeder are going dark. So is the Foundation\'s shelter.'),
            g('oracle', 'Six of his crew are sitting on the breakers. Their radios go to the plant. Quietly, please.'),
          ],
          banter: [
            v('coldCrew', 'Boss says do not touch the cabinets. They bite.'),
            v('coldCrew', 'Everything here bites. I touched a fence an hour ago and I am still married to it.'),
          ],
        },
        {
          id: 'n5SubRoom', type: 'fight', fight: 'substation', text: 'The substation yard. Six of his crew among the cabinets. Take them without a radio call.', checkpoint: 'n5SubEntry',
          tutorial: ['crouch', 'silent'],
          lines: [
            v('coldCrew', 'Why is it so loud in here?'),
            v('coldCrew', 'It is a substation, Milo. It is the sound of electricity being angry.'),
          ],
        },
        {
          id: 'n5Breakers', type: 'hack', text: 'Three breakers, in Oracle\'s order, before the feeder melts: west cabinet, east cabinet, then the main by the south fence. Hack them, or throw each by hand.', checkpoint: 'n5SubEntry', retry: true,
          terminals: [
            { site: 'n5BreakerA', label: 'West breaker', lines: [g('oracle', 'West breaker open. The row houses are off his feeder and on the river line.')] },
            { site: 'n5BreakerB', label: 'East breaker', lines: [g('oracle', 'East breaker. The shelter is back on its own power. Lucius says the urn is boiling again. He sounded moved.')] },
            { site: 'n5BreakerC', label: 'Main breaker', lines: [g('oracle', 'And the main. The plant just lost a third of what it was stealing.')] },
          ],
          ordered: true, hold: 5, timer: 80,
          failTitle: 'FEEDER MELTED', failText: 'The relay tripped the whole yard and reset. West cabinet first, again.',
          failLines: [g('oracle', 'Out of order, or too slow, and the relay trips and resets the lot. West, east, then the main.')],
          lines: [g('oracle', 'If you cut the main first the shelter goes dark with it. West cabinet, east cabinet, then the main by the south fence. In that order.')],
        },
        {
          id: 'n5Linemen', type: 'freeing', text: 'Four linemen were up the pylons when his crew arrived. They are iced to the steel. Thaw each one loose before the cold gets in.', checkpoint: 'n5SubEntry', retry: true,
          timer: 80, bonus: 10, hold: 2.5, verb: 'THAWING',
          points: [
            { site: 'n5LineA', label: 'Lineman, south-west pylon', lines: [v('lineman', 'I told my wife I would be home by one. It is one. I am home. This is my home now.')] },
            { site: 'n5LineB', label: 'Lineman, south-east pylon', lines: [v('lineman', 'They sprayed my ladder. Who sprays a ladder?')] },
            { site: 'n5LineC', label: 'Lineman, north-east pylon', lines: [v('lineman', 'Is Dorota all right? She was on the west pole. She is very small and very angry.')] },
            { site: 'n5LineD', label: 'Lineman, west pylon', lines: [v('lineman', 'I am very small and very angry. Thank you. Put me down.')] },
          ],
          failTitle: 'TOO COLD', failText: 'The cold got into their hands. Gordon\'s medics took over and you go round again.',
          failLines: [g('alfred', 'Thermal charges in the belt, sir. Hold one to the ice and count to three. Then the next man.')],
          lines: [g('oracle', 'Four linemen on the pylons, all frozen to the steel. Stand with each one and let the suit\'s heater do its work.')],
          doneLines: [g('gordon', 'My people have the linemen. One of them bit a paramedic. I gather that is a good sign.')],
        },
        {
          id: 'n5Relief', type: 'fight', fight: 'n5Relief', text: 'His relief crew has come to check why the plant went quiet. Pistols and a shield.', checkpoint: 'n5SubEntry',
          lines: [v('coldCrew', 'Boss says the power dropped. Who touched the cabinets?'), v('coldCrew', 'The cabinets touched themselves. Also there is a bat.')],
        },
        {
          id: 'n5RigCase', type: 'caseboard', text: 'The relief crew left their sprayer rig in the yard. Work out how the cold gets moved: four pieces, then the board.', checkpoint: 'n5SubEntry',
          caseTitle: 'The Sprayer', blurb: 'A rig on a hand cart that can freeze a gate, a ladder and a man. Somebody built it. Somebody fills it.',
          prompt: 'How does a tank of coolant become a frozen gate? Put it in order.',
          evidence: [
            { id: 'tank', site: 'n5RigA', glyph: 'object', label: 'The tank', text: 'Pressurised coolant, stencilled with the furnace\'s own stock number. The emergency supply, decanted into carry tanks.', lines: [g('oracle', 'The tank is the furnace\'s emergency coolant, decanted. Which explains why the furnace was running away.')] },
            { id: 'nozzle', site: 'n5RigB', glyph: 'mark', label: 'The nozzle', text: 'A fan nozzle, hand machined, with initials stamped under the trigger: T.R. Not shop bought. Made.', lines: [g('oracle', 'Hand machined, and signed. T.R. Somebody in his crew is proud of his work.')] },
            { id: 'cart', site: 'n5RigC', glyph: 'print', label: 'Cart tracks', text: 'Narrow wheels, frost in the tread, coming in from the gate and the silo lines. The rig has done a round tonight.', lines: [g('oracle', 'The cart came here from the gate, by way of the silos. The same rig froze both.')] },
            { id: 'docket', site: 'n5RigD', glyph: 'drop', label: 'A refill docket', text: '"Refill at the sidings, ask for Rime." Torn off a pad, timed for two in the morning.', lines: [g('oracle', 'A refill docket. Two o\'clock at the rail sidings, ask for Rime. A man with a nickname and a lathe.')] },
          ],
          cards: [
            { id: 'decant', text: 'The furnace\'s emergency coolant is decanted into carry tanks.' },
            { id: 'build', text: 'A man who signs himself T.R. machines a nozzle that sprays it in a fan.' },
            { id: 'round', text: 'The rig is wheeled from the gate to the silos to the substation, freezing as it goes.' },
            { id: 'refill', text: 'Empty, it goes back to the sidings to be filled by the man they call Rime.' },
          ],
          order: ['decant', 'build', 'round', 'refill'],
          lines: [g('oracle', 'They dropped the rig and ran. A tank, a nozzle, the tracks it came in on, and whatever is in that clipboard. Detective vision.')],
          readyLines: [g('oracle', 'That is all of it. Board is up. Walk me through it.')],
          solvedLines: [
            g('oracle', 'So the frost has a maker. T.R., the one they call Rime. Hold that name. Right now I need you up high to see where the cold is coming from.'),
            g('alfred', 'A man who signs his nozzles, sir. One does so dislike a craftsman gone wrong.'),
          ],
        },
        // The climb that follows runs on a clock from its first step: start it at the foot.
        {
          id: 'n5ToSiloFoot', text: 'Up high, to see where the cold comes from. The foot of the grain elevators, east of the substation.', site: 'n5SiloBase', radius: 8, checkpoint: 'n5SubEntry',
          nudge: g('oracle', 'The row of tall concrete silos east of you. Their feet are on the yard road.'),
          lines: [g('oracle', 'The grain elevators are the tallest thing in the Yards. From the top of the row I can see the whole district.')],
        },
      ],
    },
    {
      id: 'm5Silos', title: 'The Grain Elevators', checkpoint: 'n5Furnace', rewards: ['xp:200'],
      steps: [
        {
          id: 'n5Silos', type: 'traverse', text: 'The frost is climbing the grain elevators. Get to the top of the row before it does.',
          gates: ['n5SiloBase', 'n5SiloSouth', 'n5SiloNorth', 'n5Headhouse'], timer: 75, bonus: 8,
          failTitle: 'FROSTED OVER', failText: 'The ice beat you to the top. Back to the base and climb again.',
          failLines: [g('alfred', 'You have been overtaken by a weather pattern, sir. I shall not mention it at dinner.')],
          lines: [g('oracle', 'From the top of the silos you can see the whole district. I need eyes on where that cold is coming from. Up the south silo, the north one, then the headhouse.')],
          // [story2] the shelter opening, ringing while you climb
          calls: [{
            id: 'ribbon', from: 'alfred', after: 10, timeout: 12, default: 'send',
            lines: [g('alfred', 'Sir, the Foundation\'s warming shelter opens at the Yards gate at one. The press is there. The scissors are there. You, I note, are up a silo.')],
            prompt: 'The warming shelter needs its ribbon cut',
            options: [
              { id: 'send', tag: 'delegate', text: 'Ask Lucius to stand by with the scissors, just in case.', effects: { standing: -1, threads: { lucius: 0.3 } }, lines: [v('lucius', 'I will stand by. I do like scissors. I will tell them you are on your way, which may even be true.')] },
              { id: 'promise', tag: 'promise', text: '"Hold it. I will be there."', effects: { flags: { 'lead.the shelter is waiting for Bruce': true } }, lines: [g('alfred', 'Then I shall hold it, sir, with a smile that is costing me years.')] },
            ],
          }],
        },
        {
          id: 'n5Vista', type: 'scan', text: 'From the headhouse, scan the Yards for the source of the cold.', points: [{ site: 'n5Headhouse' }], hold: 1.5,
          lines: [
            g('oracle', 'There. The old cold-storage plant, south-east of you. Its roof is white. Everything around it is white.'),
            g('oracle', 'And a reefer van just left the roundhouse heading for it with a full load of coolant. Stop the van, then the roundhouse.'),
          ],
        },
      ],
    },
    {
      id: 'm5Reefer', title: 'Reefer Madness', checkpoint: 'n5Car', rewards: ['xp:250'], // [fix1] gadget reward
      steps: [
        {
          id: 'n5Board', type: 'board', text: 'Get to the Batmobile on the yard road.', site: 'n5Car', talk: 'over',
          nudge: g('alfred', 'The car is on the yard road below the silos. I left the heater on. It seemed only fair.'),
          lines: [g('alfred', 'The car is on the road west of the silos, sir. Running, warm, and frankly the best place in the district to be.')],
        },
        {
          id: 'n5Chase', type: 'chase', text: 'Ram the reefer van three times before it reaches the plant.', site: 'n5Car',
          path: [{ x: -480, z: 90 }, { x: -400, z: 90 }, { x: -330, z: 90 }, { x: -400, z: 90 }],
          // [story2] its own quarry: a white reefer truck, not the Joker's van
          van: { type: 'box_truck', color: 0xdedad0, toast: 'Stop the reefer truck. Ram it three times!', label: 'REEFER' },
          lines: [g('oracle', "It's doing laps of the yard road waiting for the plant gates. Ram it. It's full of coolant, so maybe from the side.")],
        },
      ],
    },
    // [story2] Two places at once: the warming shelter's opening at the Yards gate (Bruce cuts the
    // ribbon, the press is there, and so is a family the frost drove out) and a coolant raid on the
    // crusher. The one you leave goes worse, and the plant remembers.
    {
      id: 'm5Shelter', title: 'Warm Hands', checkpoint: 'n5Car', rewards: ['xp:200', 'gadget:emp'] /* [onboard] gadget reward */,
      steps: [
        {
          id: 'n5Dilemma', type: 'dilemma', key: 'n5.shelter', text: 'The shelter opens at the Yards gate (gold, Bruce cuts the ribbon). His crew is raiding the crusher for coolant.',
          timer: 50, heading: 'TWO PLACES AT ONCE',
          card: 'The Foundation\'s warming shelter opens at the gate (gold): the press wants Bruce Wayne and his scissors. Or the crusher, where his crew is loading the coolant that makes the plant colder.',
          bruce: { site: 'n5Shelter', radius: 7, label: 'Cut the ribbon', lines: [g('alfred', 'The suit is in the boot, sir. It is very warm. I checked.')],
            miss: { effects: { standing: -4, suspicion: { reporter: 2 } }, lines: [v('kerr', 'The shelter opened without its patron. Mr. Wayne was, quote, unavoidably cold. I am writing that down.')] } },
          batman: { site: 'n5Crusher', radius: 12, label: 'The crusher raid', lines: [g('batman', 'Lucius. The scissors.')],
            miss: { effects: { city: -4 }, lines: [g('oracle', 'The coolant from the crusher reached the plant. It is colder in there now. Much.')] } },
          both: { effects: { standing: 2 }, lines: [g('alfred', 'Ribbon cut, raid stopped. The Gazette will be so confused.')] },
          branches: { bruce: 'n5Ribbon', batman: 'n5CrusherFight', both: 'n5CrusherFight' },
        },
        {
          id: 'n5Ribbon', type: 'civvy', outfit: 'suit', text: 'The shelter. Smile for the cameras.', next: 'n5ToOdessa', // [m45] was n5ToRoundhouse: the Odessa missions sit between
          card: 'Bruce Wayne in an overcoat at the Yards gate, with a family the frost drove out of their home.',
          beats: [
            { id: 'family', site: 'n5ShelterLine', text: 'The first family in the queue.', lines: [v('mother', 'Our pipes burst at nine. Then the windows. The kids thought it was snow. It was the kitchen.'), g('bruce', 'You will be warm tonight. And tomorrow, I promise you, the Yards will be too.')],
              choice: { key: 'n5.kids', prompt: 'Her son is staring at your knuckles', default: 'glove', options: [
                { id: 'glove', tag: 'cover', text: 'Pull your gloves on. "Cold hands."', effects: { suspicion: { reporter: -1 } }, lines: [v('boy', 'You have big hands for a rich man.')] },
                { id: 'joke', tag: 'joke', text: '"Fell off a polo pony. The pony was fine."', effects: { suspicion: { reporter: 1 }, standing: 1 }, lines: [v('boy', 'Ponies are not real. Ponies are a story for babies.')] },
              ] } },
            { id: 'ribbon', site: 'n5Shelter', text: 'The ribbon.', lines: [v('kerr', 'Mr. Wayne, Nadia Kerr, Gazette. Why open a warming shelter in a warm spell?'), g('bruce', 'Because somebody turned the weather off.'), g('alfred', 'Very good, sir. Now leave, before she asks a second question.')] },
          ],
        },
        {
          id: 'n5CrusherFight', type: 'fight', fight: 'crusherRaid', text: 'His crew at the crusher, loading coolant. Pistols and shields.',
          lines: [v('coldCrew', 'Load it, load it, load it!'), v('coldCrew', 'It is literally frozen to the truck, Phil!')],
        },
      ],
    },
    // [m45] Three coolant trucks were hijacked tonight and nobody has asked where the drivers are.
    // Little Odessa, the truck stop on the west edge street: a scene, then bearings on a keyed
    // radio from three high places, which cross on the stock pens under the freight viaduct.
    {
      id: 'm5Odessa', title: 'Cold Chain', checkpoint: 'yardsGate', rewards: ['xp:200'],
      steps: [
        {
          id: 'n5ToOdessa', text: 'Three coolant trucks were hijacked in Little Odessa. Nobody has seen the drivers. The truck stop, north-west.', site: 'n5TruckStop', radius: 12,
          nudge: g('oracle', 'North through the Yards gate, then the west edge street. The truck stop is the lot with three sets of skid marks and no trucks.'),
          lines: [
            g('gordon', 'Something has been bothering me. Three coolant trucks hijacked, three drivers on the manifests, and not one of them has called his wife. The trucks were taken at the Odessa truck stop.'),
            g('oracle', 'Little Odessa, north of the gate. The freight viaduct runs right past it. If the drivers were moved, that is how.'),
          ],
          banter: [
            v('dispatch', 'Odessa units: the bathhouse reports a queue round the block. It is the only warm building in four districts. Please stop taking statements in the steam room.'),
            g('alfred', 'Little Odessa, sir. Do try the pelmeni if the evening permits. It will not, but I like to offer.'),
          ],
          interrupts: [{ id: 'n5Strippers', at: 'n5OdessaCorner', radius: 22, fight: 'n5Strippers', xp: 80, label: 'Optional: the last truck keeps its wheels', lines: [v('dispatch', 'Odessa units: men in masks stripping a refrigerated truck on the Yards line. They have a jack and no sense of occasion.')] }],
        },
        {
          id: 'n5TruckScan', type: 'scan', text: 'Scan the truck stop for what happened to the drivers. Detective vision.', checkpoint: 'n5TruckStop',
          points: [
            { site: 'n5TruckA', lines: [g('oracle', 'Three thermos flasks in a row on the kerb, lids off, coffee frozen solid. They were on their break. Nobody finished.')] },
            { site: 'n5TruckB', lines: [g('oracle', 'Zip ties, cut, and boot prints that are not work boots. Good tread, all the same make. A crew that gets its kit from one supplier.')] },
            { site: 'n5TruckC', lines: [g('oracle', 'A CB handset, torn off its cord and still warm. One of the drivers palmed his radio. If he is clever, he is holding the key down right now.')] },
          ],
          lines: [g('oracle', 'Three trucks stood here an hour ago. Detective vision. Find me the drivers, not the trucks.')],
        },
        {
          id: 'n5Bearings', type: 'scan', text: 'A driver is holding his radio key down. Take a bearing from three high places: the church roof, the bathhouse roof, the viaduct.', hold: 1.5, radius: 5, checkpoint: 'n5TruckStop',
          points: [
            { site: 'n5BearChurch', lines: [g('oracle', 'Bearing one, from the church. South, a little east. And I can hear breathing on the carrier. Somebody is alive and very cold.')] },
            { site: 'n5BearBath', lines: [g('oracle', 'Bearing two, from the bathhouse. South-west. The lines are closing.')] },
            { site: 'n5BearViaduct', lines: [g('oracle', 'Bearing three, from the viaduct deck. Almost due south, straight down the rails.')] },
          ],
          lines: [
            g('oracle', 'There it is. Channel nineteen, an open carrier, no voice. He cannot talk, so he is letting us listen. I need three bearings to place it. High ground, detective vision, hold still.'),
            g('alfred', 'A man keeping his thumb on a button in the dark, sir, trusting that somebody is listening. I do hope we deserve him.'),
          ],
        },
        // [m45] second pass: the bearings say where. The people who hired the hijackers say how it
        // is guarded, and they do their talking at the social club, to people with money.
        {
          id: 'n5ToClub', text: 'The bearings cross somewhere at the Yards end of the viaduct. The men who arranged it drink at the Odessa social club. Go there first.', site: 'n5ClubDoor', radius: 7,
          nudge: g('oracle', 'The social club on the Odessa middle street, south of the bathhouse. Green door, no sign, a doorman the size of the door.'),
          lines: [
            g('oracle', 'South, a kilometre of rail and a dozen sheds it could be. I can give you the place in ten minutes or you can ask the people who booked it. The hijack crew was hired through the Odessa social club.'),
            g('alfred', 'They do not admit masks, sir. They do admit money. I have laid out the grey overcoat.'),
          ],
          interrupts: [{ id: 'n5Doormen', at: 'n5BathDoor', radius: 20, fight: 'n5Doormen', xp: 80, label: 'Optional: the bathhouse keeps its takings', lines: [v('dispatch', 'Odessa units: masked men at the bathhouse door collecting, quote, a heating surcharge. The bathhouse would like it noted it is the one doing the heating.')] }],
        },
        {
          id: 'n5Club', type: 'civvy', outfit: 'suit', text: 'The Odessa social club. Somebody here booked the hijack crew.', checkpoint: 'n5ClubDoor',
          card: 'Bruce Wayne in an overcoat on the wrong side of the river, where the Wayne name buys a chair and no trust at all.',
          beats: [
            { id: 'door', site: 'n5ClubDoor', text: 'The doorman.', lines: [
              v('doorman', 'Members only.'),
              g('bruce', 'I own the building.'),
              v('doorman', 'Members, and landlords. Mrs. Kol is at the pavement table. She does not like the cold either. She likes it less than you.'),
            ] },
            { id: 'kol', site: 'n5ClubTable', text: 'Vesna Kol, who books things.', lines: [
              v('kol', 'Mr. Wayne. You have come about the rent, or you have come about the trucks. Nobody comes about the rent at one in the morning.'),
              g('bruce', 'Three drivers. I would like them back before they freeze.'),
            ],
              choice: { key: 'n5.kol', prompt: 'She is waiting to hear what it is worth', default: 'rent', options: [
                { id: 'rent', tag: 'deal', text: 'A deal. "A year of rent on this building. For a place and a number of guards."', effects: { standing: -1, city: 1 }, lines: [v('kol', 'A year. You bargain like a man who has never needed to. The old stock pens, under the viaduct. Five men. A lookout on the deck who sweeps every minute and is bored by it.')] },
                { id: 'name', tag: 'risky', text: 'Pressure. "I know whose money hired them. Shall I say the name out loud?"', effects: { suspicion: { villain: 2 }, city: 1 }, lines: [v('kol', 'You do not know the name. But you know there is one, which is more than I like. The stock pens, under the viaduct. Five men and a lookout. Go away, Mr. Wayne.')] },
                { id: 'plain', tag: 'honest', text: 'Plainly. "They have families in this neighbourhood. So do you."', effects: { city: 1, threads: { alfred: 0.1 } }, lines: [v('kol', 'Marek drinks here. He owes me forty dollars. The stock pens, under the viaduct, five men, a lookout on the deck. Get him back. He owes me forty dollars.')] },
              ] } },
          ],
          endLines: [g('alfred', 'The stock pens, five men and a bored lookout. I do like a witness who counts, sir. One thing first: she mentioned a radio.')],
        },
        // [m45] second pass: the lookout calls in after every sweep. The man he calls is on the
        // bathhouse roof with the code sheet; take the sheet and the calls can be answered by Oracle.
        {
          id: 'n5ToBathRoof', text: 'The lookout reports to a radio man on the bathhouse roof. Get up on the roof edge, north-west corner.', site: 'n5BathEdge', radius: 6,
          nudge: g('oracle', 'The bathhouse, the long flat roof with the steam coming off it, one block north-east of the club. North-west corner.'),
          lines: [
            g('oracle', 'Mrs. Kol left something out, or did not know it. The lookout on the viaduct calls in after every sweep, and the calls go to a set on the bathhouse roof. If they stop, the pens know.'),
            g('oracle', 'So we do not stop them. Get me his code sheet and I will answer the lookout myself. I do a very good bored man.'),
          ],
        },
        {
          id: 'n5BathRoom', type: 'fight', fight: 'bathRoof', text: 'The bathhouse roof. A radio man and three minders among the steam stacks. Nobody gets to the handset.', checkpoint: 'n5BathEdge',
          lines: [
            v('guard', 'Warmest posting in the city and you are complaining.'),
            v('guard', 'My boots are melting, Ilya. I can smell my own boots.'),
          ],
        },
        {
          id: 'n5Codes', type: 'collect', item: 'n5Codes', site: 'n5Codes', radius: 3, text: 'Take the code sheet from the radio set.',
          lines: [
            g('oracle', 'Got it. "Deck clear, nothing, I am cold." Every minute, word for word. I can keep that up all night. The viaduct stairs are across the street. Go and be nothing.'),
          ],
        },
      ],
    },
    // [m45] The bearings cross on the old stock pens at the south end of the viaduct. Along the
    // deck, between the lookout's sweeps; then five guards round a locked reefer, quietly, because
    // the thermostat is in their hands.
    {
      id: 'm5Freight', title: 'Night Freight', checkpoint: 'n5BearViaduct', rewards: ['xp:250'],
      steps: [
        {
          id: 'n5ViaductRun', type: 'traverse', text: 'The bearings cross on the stock pens, south down the viaduct. Run the deck between the lookout\'s sweeps.',
          gates: ['n5ViaA', 'n5ViaB', 'n5ViaC', 'n5PensPerch'], timer: 50, bonus: 7,
          failTitle: 'THE LOOKOUT SAW YOU', failText: 'He swept the deck with his lamp. Back to the first marker and go again.',
          failLines: [g('alfred', 'He has seen a shape on the viaduct, sir, and has decided it was a pigeon. A very large pigeon. He will not decide that twice.')],
          lines: [
            g('oracle', 'All three lines cross on the stock pens at the Yards end of the viaduct. Two hundred metres of open deck, and a lookout at the far end who sweeps it with a lamp every minute.'),
            g('oracle', 'Go between sweeps. If he sees you coming, whoever is holding those drivers turns the thermostat down.'),
          ],
        },
        {
          id: 'n5PensRoom', type: 'fight', fight: 'pens', text: 'The stock pens. Five guards and a locked reefer with three drivers in it. Silently: the thermostat is theirs.', checkpoint: 'n5PensPerch',
          tutorial: ['crouch', 'silent'],
          lines: [
            g('oracle', 'Same masks as the quay last night. Black, good boots, one radio each. This is not his crew. Somebody lent him professionals.'),
            v('guard', 'How long do they keep in there?'),
            v('guard', 'It is a refrigerator, Lenny. That is the whole idea of a refrigerator.'),
          ],
        },
        {
          id: 'n5Reefer', type: 'collect', item: 'n5Reefer', site: 'n5ReeferDoor', radius: 3, text: 'Open the reefer. Get the drivers out.',
          lines: [
            v('driver', 'Is that... it is. Told you, Marek. Told you somebody was on nineteen.'),
            g('gordon', 'Three drivers, alive, blue round the edges. My people have blankets and a great deal of soup. Whoever held that radio key gets my parking space.'),
          ],
        },
        // [m45] second pass: the relief shift, on time, with the drivers still in the yard.
        {
          id: 'n5PensHold', type: 'fight', fight: 'pensHold', text: 'The relief shift just walked into the pens. Keep them off the drivers until Gordon\'s van gets here.', checkpoint: 'n5PensPerch',
          lines: [
            g('oracle', 'Headlights at the pen gate. That is not Gordon. That is the two o\'clock shift, and nobody told them the job was over.'),
            v('guard', 'Why is the door open? Lenny? Why is the door open, Lenny?'),
            v('driver', 'We will just... stay in the refrigerator. For now. If that is all right.'),
          ],
        },
      ],
    },
    // [fin] The drivers saw the man who sealed them in: the one who signs his nozzles. Rime picks up
    // the last hijacked load at the truck stop and takes it to the rail sidings for the plant.
    {
      id: 'm5Rime', title: 'Rime', checkpoint: 'n5Car', rewards: ['xp:250'],
      steps: [
        {
          id: 'n5RimeBoard', type: 'board', text: 'The man who sealed the drivers in is called Rime, and he is leaving the Yards with the last truck. The Batmobile is on the yard road.', site: 'n5Car', talk: 'over',
          nudge: g('alfred', 'The car is on the yard road below the silos, sir, where you left it. Nobody has iced it. I asked them not to.'),
          lines: [
            v('driver', 'The one who shut the door on us. Thin, grey coat, goggles on his head. The others called him Rime. He checked the thermostat like he was tuning a piano.'),
            g('oracle', 'T.R. on the nozzle, Rime on the docket. Teodor Rask, refrigeration engineer, fired from the plant two years ago for "unsafe modifications". His pickup just left the truck stop towing a coolant trailer.'),
          ],
        },
        {
          id: 'n5RimeTail', type: 'carTail', text: 'Tail Rask\'s pickup. Hang back: he checks his mirrors like he checks his gauges.', from: 'n5RimeFrom', model: 'pickup', nodes: 6, checkpoint: 'n5Car',
          lines: [g('oracle', 'Grey pickup, coolant trailer, coming down the yard road ahead of you. Do not stop him. I want to know where he fills his tanks.')],
          spottedLines: [g('oracle', 'He saw you. He is doing a lap of the block to be sure. Drop back and let him think he imagined it.')],
          lostLines: [g('oracle', 'Lost him behind the grain trucks. I have him on a level crossing camera. Pick him up again, and closer this time.')],
          arrivedLines: [g('oracle', 'He has pulled in at the rail sidings by the river, south-east of the roundhouse. A tanker car on the siding and a lot of men round it.')],
        },
        {
          id: 'n5ToSidings', text: 'The rail sidings by the river. Leave the car and come in from the buffer stops, south-west corner.', site: 'n5SidingsEntry', radius: 7, checkpoint: 'n5Car',
          nudge: g('oracle', 'East along the harbour road to the river, then the sidings: three tracks, a tanker car and the buffer stops at the south-west end.'),
          lines: [
            g('oracle', 'Six of them round the tanker, and Rask in the middle checking dials. The tanker is the last of the coolant, going to the plant on the river spur at two.'),
            g('alfred', 'If he is the man who builds the sprayers, sir, one would prefer he not see you coming. He strikes me as a man who would have planned for it.'),
          ],
          banter: [v('coldCrew', 'Rime says the tanker is ready when the needle is blue.'), v('coldCrew', 'It has been blue for an hour. He keeps tapping it.')],
        },
        {
          id: 'n5SidingsRoom', type: 'fight', fight: 'sidings', text: 'The rail sidings. Six of Rask\'s minders on the tracks. Take them silently and leave him on his own.', checkpoint: 'n5SidingsEntry',
          tutorial: ['crouch', 'silent'],
          lines: [
            v('rask', 'Nobody touches the valves. Nobody touches the dials. If you are bored, count the rivets.'),
            v('coldCrew', 'I counted them. There are four hundred and twelve.'),
            v('rask', 'There are four hundred and sixteen. Count again.'),
          ],
        },
        {
          id: 'n5RimeFight', type: 'fight', fight: 'rimeCrew', text: 'Rask has called the tanker crew down off the car. Pistols first, then the big one. Rask stays behind them.', checkpoint: 'n5SidingsEntry',
          lines: [
            v('rask', 'You are the one who opened my bleeder at the furnace. That was a good valve. I made that valve.'),
            g('batman', 'You froze three men in a box.'),
            v('rask', 'At four degrees. Precisely four. I am not an animal. Gentlemen.'),
          ],
        },
        {
          id: 'n5Switches', type: 'hack', text: 'The tanker is coupled for the plant spur. Throw both switches to turn it onto the dead siding. Hack them, or throw each by hand.', checkpoint: 'n5SidingsEntry', retry: true,
          terminals: [
            { site: 'n5SwitchA', label: 'River switch', lines: [g('oracle', 'River switch over. The spur to the plant is closed.')] },
            { site: 'n5SwitchB', label: 'Yard switch', lines: [g('oracle', 'Yard switch. The tanker goes nowhere but the buffers. Gordon can have it in the morning.')] },
          ],
          hold: 5, timer: 70,
          failTitle: 'THE TANKER ROLLED', failText: 'It slid onto the spur before the switches closed. The yard engine pulled it back. Again.',
          failLines: [g('oracle', 'It is on a gradient. Both switches, quickly, before it rolls.')],
          lines: [g('oracle', 'The brakes are off and it is on a slope toward the plant spur. Two switches, the river one and the yard one. Either order. Quickly.')],
        },
        {
          id: 'n5TankerScan', type: 'scan', text: 'Detective vision on the tanker: the seals, the gauge and the waybill. Find out what it was carrying and for whom.', checkpoint: 'n5SidingsEntry', radius: 4,
          points: [
            { site: 'n5SwitchA', lines: [g('oracle', 'The seals are plant seals, the same stamp as the cold-storage plant\'s own stock. This was not stolen from them. It was going home to them.')] },
            { site: 'n5RimeBook', lines: [g('oracle', 'The gauge reads minus thirty. Rask was cooling it on the way, with a coil he built into the car. Show off.')] },
            { site: 'n5SwitchB', lines: [g('oracle', 'And the waybill. Consignor: the hijacked trucks. Consignee: the plant. Paid by: a company in Odessa. Every road tonight goes through that company.')] },
          ],
          lines: [g('oracle', 'Before you take his notebook, the tanker. Seals, gauge, waybill. Three looks.')],
        },
        {
          id: 'n5RimeBook', type: 'collect', item: 'n5RimeBook', site: 'n5RimeBook', radius: 3, text: 'Rask dropped his notebook by the tanker. Take it.', checkpoint: 'n5SidingsEntry',
          lines: [
            g('oracle', 'His drawings. The sprayer, the bleeder, the plant\'s compressors run in reverse, all in a lovely hand. And on the back page a delivery schedule, paid in advance by a company with an office in Odessa.'),
            g('gordon', 'Rask is in the back of my car asking for a pencil. I have told him no. Whatever you are doing next, do it soon. The roundhouse crew will have heard.'),
          ],
        },
      ],
    },
    {
      id: 'm5Roundhouse', title: 'The Roundhouse', checkpoint: 'n5RoundhouseEntry', rewards: ['upgrade:thermalLining'],
      steps: [
        {
          id: 'n5ToRoundhouse', text: 'Back to the roundhouse, where the reefer van came from. Rask\'s schedule runs out of it too. Get onto its roof, west side.', site: 'n5RoundhouseEntry', radius: 8,
          nudge: g('oracle', 'The roundhouse is at the south-west corner of the Yards. The stalls have a roof you can stand on.'),
          lines: [
            g('gordon', "The reefer driver from earlier finally talked. The boss keeps his books in the roundhouse office, and Rask's schedule says the same."),
            g('oracle', 'Four in the yard: a pistol, a rifle on the turntable side, a medic and one wandering in circles. Quiet would be better. Their radios go straight to the plant.'),
          ],
          interrupts: [{ id: 'n5Jack', at: 'n5JackSpot', radius: 22, fight: 'yardsJack', xp: 80, label: 'Optional: truck jacking stopped', lines: [v('dispatch', 'Any unit in the Yards: three suspects jacking a refrigerated truck on the yard road. It is, quote, very cold in there.')] }],
        },
        {
          id: 'n5RoundhouseRoom', type: 'fight', fight: 'roundhouse', text: 'Clear the roundhouse yard without raising the alarm.',
          tutorial: ['crouch', 'silent'],
          lines: [v('coldCrew', 'You hear that? Sounded like wings.'), v('coldCrew', "It's minus twelve. Even bats have the sense to stay in.")],
        },
        {
          id: 'n5Ledger', type: 'collect', item: 'n5Ledger', site: 'n5Ledger', radius: 3, text: 'Take the ledger from the roundhouse office.',
          lines: [g('oracle', "Bag it. I'll read it while you drive. I'm a fast reader. It's my one vice. Well. One of several.")],
        },
      ],
    },
    {
      id: 'm5Choice', title: 'Two Problems', checkpoint: 'n5Roundhouse', rewards: ['lore:sionisLedger'],
      steps: [
        { id: 'n5Twist', type: 'cutscene', scene: 'n5Twist', panels: 3 },
        {
          id: 'n5Choice', type: 'fork', text: 'The night shift is locked in a reefer car on the harbour road. The coolant cores are loading at the crusher. Pick one.',
          options: [
            { id: 'workers', text: 'Free the night shift', site: 'n5Workers', radius: 14, lines: [g('batman', 'People first.'), g('oracle', "Then the cores reach the plant and he gets stronger. I'll tell Gordon to brace.")] },
            { id: 'cores', text: 'Stop the coolant cores', site: 'n5Cores', radius: 14, lines: [g('batman', 'Gordon. The harbour road. A reefer car with people in it.'), g('gordon', "On it. My people will freeze their fingers off, but they'll get them out.")] },
          ],
          branches: { workers: 'n5WorkersFight', cores: 'n5CoresFight' },
          lines: [
            g('oracle', 'Two things at once, and he timed it that way. The night shift from the plant is locked in a reefer car on the harbour road. The last coolant cores are loading at the crusher.'),
            g('alfred', 'Another refrigerator full of people, sir. He does have a type.'),
          ],
        },
        {
          id: 'n5WorkersFight', type: 'fight', fight: 'workersFight', text: 'Get the night shift out. His crew is guarding the car.', next: 'n5Board2', // [m45] was n5ToPlant: Black Ice sits between
          lines: [v('nightShift', "Is that him? Please tell me that's him. I can't feel my everything.")],
        },
        {
          id: 'n5CoresFight', type: 'fight', fight: 'coresFight', text: 'Stop the cores loading. Brute on the truck, pistols behind the crusher.',
          lines: [v('coldCrew', 'Load faster! The Bat is here!'), v('coldCrew', 'They are cores! They are heavy! They are COLD!')],
        },
      ],
    },
    // [m45] The money behind the ledger bought more than coolant: remote drone tanks are icing the
    // river bridge so nothing with a siren can get into the Yards. The Batmobile in battle mode,
    // on the junction at the foot of the bridge, on the way to the plant.
    {
      id: 'm5Ice', title: 'Black Ice', checkpoint: 'n5Car2', rewards: ['xp:250'],
      steps: [
        {
          id: 'n5Board2', type: 'board', text: 'Drone tanks are icing the river bridge. The Batmobile is on the harbour road.', site: 'n5Car2', talk: 'over',
          nudge: g('alfred', 'The car is on the harbour road, sir, between the roundhouse and the crusher. I have turned the seat warmers to "apology".'),
          lines: [
            g('gordon', 'My fire trucks cannot get in. Something is spraying the Ninetieth Street bridge, and the junction in front of it is a skating rink with turrets.'),
            g('oracle', 'Six remote tanks, and I know them. Purple and green. Those are the old clown drones, sold out of a police auction last spring, with frost sprayers bolted on. That is not his kit. That is the ledger again. The car is on the harbour road.'),
          ],
        },
        {
          id: 'n5IceBattle', type: 'battle', text: 'Six second-hand drone tanks are icing the river bridge. Battle mode: break them all before the bridge freezes shut.', site: 'n5IceSite', drones: 6,
          lines: [g('alfred', 'Lucius asks me to remind you that the cannon is non-lethal, the tanks are unmanned, and the paintwork is new. In that order of importance, sir. I asked. Somebody did not even repaint theirs.')],
        },
        // [m45] second pass: drones need a driver somewhere. A delivery van with too many aerials.
        {
          id: 'n5ControlChase', type: 'chase', text: 'The drones were driven from a van, and it is running for the harbour road. Ram it three times.', site: 'n5IceSite',
          path: [{ x: -370, z: 90 }, { x: -370, z: 197 }, { x: -310, z: 197 }, { x: -310, z: 90 }],
          van: { type: 'van_delivery', color: 0x3a3f4a, toast: 'Stop the control van. Ram it three times!', label: 'CONTROL VAN' },
          lines: [
            g('oracle', 'Six drones, one signal, and it just started moving. A delivery van with far too many aerials, south down the middle street. Whoever is in it has the receipts for all of this.'),
            g('gordon', 'Bring me a driver who can say a name in court and I will name a bridge after you. A small one.'),
          ],
        },
      ],
    },
    // [fin] The ledger paid for "river intake works" as well as trucks: the old pumphouse west of
    // the crusher chills river brine and sends it down a main to the plant's reservoir.
    {
      id: 'm5Main', title: 'Main Line', checkpoint: 'n5PumpEntry', rewards: ['xp:250'],
      steps: [
        {
          id: 'n5ToPump', text: 'The ledger paid for "river intake works". The old pumphouse west of the crusher is feeding the plant. Come in from the south-east corner of its yard.', site: 'n5PumpEntry', radius: 7,
          nudge: g('oracle', 'The pumphouse yard, west of the crusher and north of the harbour road. Follow the pipe that is sweating ice.'),
          lines: [
            g('oracle', 'One line in the ledger I skipped: "river intake works, Yards pumphouse". The old pumphouse draws river water, and his crew has turned it into a brine chiller. The main runs straight to the plant\'s reservoir.'),
            g('oracle', 'If that main keeps flowing, the plant stays cold whatever you do on the roof. Five of his crew in the yard, and the main at knee height down the middle of it.'),
          ],
          banter: [v('coldCrew', 'Do not sit on the pipe.'), v('coldCrew', 'I sat on the pipe. I am now part of the pipe.')],
        },
        {
          id: 'n5PumpRoom', type: 'fight', fight: 'pumphouse', text: 'The pumphouse yard. Five of his crew, either side of the brine main. Quietly.', checkpoint: 'n5PumpEntry',
          tutorial: ['crouch', 'silent'],
          lines: [v('coldCrew', 'Rime said the pressure has to stay at nine.'), v('coldCrew', 'Rime is in a police car. I am keeping it at eight and a half. For my nerves.')],
        },
        {
          id: 'n5MainValves', type: 'hack', text: 'Three isolation valves on the main, from the pumphouse end toward the plant: shut them in order or the pressure splits the pipe. Hack them, or turn each by hand.', checkpoint: 'n5PumpEntry', retry: true,
          terminals: [
            { site: 'n5MainA', label: 'Pumphouse valve', lines: [g('oracle', 'First valve. The pumps are pushing against a wall. Next one along.')] },
            { site: 'n5MainB', label: 'Middle valve', lines: [g('oracle', 'Middle valve. The pressure is falling the right way.')] },
            { site: 'n5MainC', label: 'Plant valve', lines: [g('oracle', 'And the plant end. The reservoir is on its own now, and it is already warming.')] },
          ],
          ordered: true, hold: 5, timer: 75,
          failTitle: 'WATER HAMMER', failText: 'The main bucked and the relief valves reset it. From the pumphouse end, again.',
          failLines: [g('oracle', 'Close the far end first and the pressure has nowhere to go. Pumphouse, middle, plant.')],
          lines: [g('oracle', 'Shut the pumphouse end first, then the middle, then the plant end. Any other order and you get a burst main and a skating rink.')],
        },
        {
          id: 'n5Fitters', type: 'freeing', text: 'The night fitters who run the pumphouse are iced to the main where they tried to stop it. Free all four.', checkpoint: 'n5PumpEntry', retry: true,
          timer: 70, bonus: 10, hold: 2.5, verb: 'THAWING',
          points: [
            { site: 'n5FitterA', label: 'Fitter, by the pumps', lines: [v('fitter', 'We tried to shut it off ourselves. They sprayed the valve and then they sprayed us.')] },
            { site: 'n5FitterB', label: 'Fitter, on the main', lines: [v('fitter', 'Twenty years I have kept this pipe from freezing. Twenty years.')] },
            { site: 'n5FitterC', label: 'Fitter, south of the main', lines: [v('fitter', 'Tell Hania I am fine. Do not tell her I was stuck to a pipe.')] },
            { site: 'n5FitterD', label: 'Apprentice', lines: [v('apprentice', 'First week. First week! My mother said take the bakery job.')] },
          ],
          failTitle: 'TOO COLD', failText: 'The cold got in. Gordon\'s medics took them, and the next shift was iced in their place. Again.',
          failLines: [g('alfred', 'Four of them, sir, and the frost is not patient. Nearest first.')],
          lines: [g('oracle', 'Four fitters frozen to the pipe on both sides of it. Thaw them before the frost reaches their hands.')],
          doneLines: [g('gordon', 'Four fitters, all blue and all furious. They want to give evidence. I said they could have soup first.')],
        },
        {
          id: 'n5BrineCase', type: 'caseboard', text: 'The pumphouse logbook was kept honestly until three weeks ago. Work out how the plant was made cold: four pieces, then the board.', checkpoint: 'n5PumpEntry',
          caseTitle: 'Brine', blurb: 'A pumphouse that fed the city clean river water, until somebody taught it to make ice.',
          prompt: 'How was the pumphouse turned against the Yards? In order.',
          evidence: [
            { id: 'lease', site: 'n5BrineA', glyph: 'print', label: 'A maintenance contract', text: 'The pumphouse maintenance went out to tender three weeks ago. Won by Sionis Cold Holdings, the only bidder.', lines: [g('oracle', 'Three weeks ago the city put the pumphouse out to tender. One bidder. Guess which company.')] },
            { id: 'salt', site: 'n5BrineB', glyph: 'drop', label: 'Salt on the floor', text: 'Rock salt, tons of it, tipped into the intake. Brine stays liquid well below freezing.', lines: [g('oracle', 'Rock salt by the ton. Salt water stays runny far below zero. Run it cold enough and you have a refrigerant you can pump.')] },
            { id: 'chiller', site: 'n5BrineC', glyph: 'object', label: 'A chiller coil', text: 'Rask\'s work, signed T.R.: the plant\'s own compressor coils, moved here and run in reverse.', lines: [g('oracle', 'Rask\'s signature again, on a chiller coil that belongs in the plant. He moved the plant\'s heart down here and ran it backwards.')] },
            { id: 'gauge', site: 'n5BrineD', glyph: 'mark', label: 'The reservoir gauge', text: 'The plant\'s reservoir, at minus nineteen and falling, logged every hour since midnight.', lines: [g('oracle', 'The reservoir at the plant. Minus nineteen, logged every hour since midnight. That is where tonight\'s frost comes from.')] },
          ],
          cards: [
            { id: 'tender', text: 'Sionis Cold Holdings wins the pumphouse contract with the only bid.' },
            { id: 'coil', text: 'Rask moves the plant\'s compressor coils to the pumphouse and runs them backwards.' },
            { id: 'salt', text: 'Rock salt goes into the intake, so the chilled water stays liquid.' },
            { id: 'pump', text: 'The brine is pumped down the main and the plant\'s reservoir falls toward minus twenty.' },
          ],
          order: ['tender', 'coil', 'salt', 'pump'],
          lines: [g('oracle', 'Look round before you go. A contract, the floor, a coil that is in the wrong building, and the gauge for the plant\'s reservoir. Detective vision.')],
          readyLines: [g('oracle', 'Board is up. Walk me through how a waterworks becomes a freezer.')],
          solvedLines: [
            g('oracle', 'So the city paid Black Mask\'s company to maintain a pumphouse, and he used it to freeze the Yards. The control van\'s receipts point at the same company. Its office is in Little Odessa.'),
            g('alfred', 'I find I am beginning to take this personally, sir. I was born in a house with a pump.'),
          ],
        },
        {
          id: 'n5BrineBoard', type: 'board', text: 'A tanker of brine filled before the valves closed is pulling out for the plant. The Batmobile is on the harbour road.', site: 'n5Car2', talk: 'over', checkpoint: 'n5PumpEntry',
          nudge: g('alfred', 'The car is on the harbour road, sir, just south of the pumphouse. Engine running. I anticipated you.'),
          lines: [g('oracle', 'One last load got out before you shut the main: a brine tanker on the harbour road, heading for the plant\'s reservoir hatch. If it tips that in, you have undone half of it.')],
        },
        {
          id: 'n5BrineChase', type: 'chase', text: 'Ram the brine tanker three times before it reaches the plant.', site: 'n5Car2', checkpoint: 'n5PumpEntry',
          path: [{ x: -430, z: 197 }, { x: -370, z: 197 }, { x: -370, z: 90 }, { x: -480, z: 90 }],
          van: { type: 'box_truck', color: 0xb8c8d8, toast: 'Stop the brine tanker. Ram it three times!', label: 'BRINE' },
          lines: [g('oracle', 'It is heavy and it is sloshing, so it corners like a wardrobe. Ram it on the turns.')],
        },
      ],
    },
    // [fin] Sionis Cold Holdings has an office in Odessa, in a lane behind the middle street, and
    // Black Mask has put his own guards on the door. Its paperwork is the case against him. Its
    // precinct sergeant is on the same payroll.
    {
      id: 'm5Sionis', title: 'Paid in Full', checkpoint: 'n5LeaseEntry', rewards: ['xp:250'],
      steps: [
        {
          id: 'n5ToLease', text: 'Sionis Cold Holdings, Little Odessa: a door in the lane behind the middle street. Come in from the north end of the lane.', site: 'n5LeaseEntry', radius: 7,
          nudge: g('oracle', 'North through the Yards gate into Odessa, past the church. The lane runs behind the middle street, south of the bathhouse block.'),
          lines: [
            g('oracle', 'The control van, the pumphouse, the trucks, the plant lease: every receipt says Sionis Cold Holdings, and they all go to one door in Little Odessa.'),
            g('oracle', 'Five men in the lane, and they are not his crew. Black masks again. Whoever owns that office pays well enough to guard it at two in the morning.'),
          ],
          banter: [
            g('alfred', 'One does not like to rush you, sir, but the plant is still cold and the gentleman on its roof is not getting any warmer.'),
            v('dispatch', 'Odessa units: noise complaint, a lane off the middle street. Caller says men in masks are, quote, standing very menacingly. Precinct says leave it.'),
          ],
        },
        {
          id: 'n5LeaseRoom', type: 'fight', fight: 'lease', text: 'The lane. Five hired guards between you and the office door. Take them silently: the office has a panic button.', checkpoint: 'n5LeaseEntry',
          tutorial: ['crouch', 'silent'],
          lines: [
            v('guard', 'Why are we guarding a filing cabinet?'),
            v('guard', 'Because the man who pays us has a lot of files, and you have a lot of teeth. For now.'),
          ],
        },
        {
          id: 'n5LeaseCase', type: 'caseboard', text: 'The office of Sionis Cold Holdings. Four pieces of evidence, then the board: who paid for the cold?', checkpoint: 'n5LeaseEntry',
          caseTitle: 'Paid in Full', blurb: 'A company with one office, one secretary, no telephone number and a great deal of money.',
          prompt: 'How did one company pay for a frozen district? Put it in order.',
          evidence: [
            { id: 'plate', site: 'n5LeaseDoor', glyph: 'object', label: 'The brass plate', text: '"Sionis Cold Holdings. Deliveries by appointment." Registered office: the Wolf Point tower.', lines: [g('oracle', 'A brass plate, and a registered office in a tower at Wolf Point. I will look it up when we are not standing in a lane.')] },
            { id: 'bins', site: 'n5LeaseBins', glyph: 'print', label: 'Shredding in the bins', text: 'Half shredded invoices: the coolant trucks, Rask\'s wages, a police auction lot of six drone tanks.', lines: [g('oracle', 'They tried to shred it and got bored. The trucks, Rask\'s wages, and six drones bought at a police auction.')] },
            { id: 'car', site: 'n5LeaseCar', glyph: 'mark', label: 'A car in the lane', text: 'A precinct patrol car, parked here every night this week. Its log says "routine patrol". There is an envelope on the seat.', lines: [g('oracle', 'A patrol car from the Yards precinct, parked outside every night this week. An envelope on the passenger seat, already opened.')] },
            { id: 'note', site: 'n5LeasePost', glyph: 'drop', label: 'A note in the letterbox', text: '"V. Fries: chamber running costs, paid in full until the plant is cold. Then we discuss next year." Signed with a black thumbprint.', lines: [g('oracle', 'A note for the scientist himself. His wife\'s chamber, paid for until the plant is cold. Then, quote, we discuss next year.'), g('alfred', 'He bought a grieving man, sir. On instalments.')] },
          ],
          cards: [
            { id: 'office', text: 'Sionis Cold Holdings is registered to the Wolf Point tower and opens one door in Odessa.' },
            { id: 'buy', text: 'It pays the chamber\'s running costs, for as long as the plant is made cold.' },
            { id: 'spend', text: 'It buys the coolant trucks, Rask\'s time and six second-hand drone tanks.' },
            { id: 'cover', text: 'It pays the precinct to park outside and look the other way.' },
          ],
          order: ['office', 'buy', 'spend', 'cover'],
          lines: [g('oracle', 'The office door, what is left in the bins, the car parked in the lane, and the letterbox. Detective vision, and quick: someone will have heard.')],
          readyLines: [g('oracle', 'That is the lot. Board is up. Lay it out for me, because Gordon will need to lay it out for a judge.')],
          solvedLines: [
            g('oracle', 'Black Mask paid the man in the cold suit by paying for his wife. Then he paid the precinct to watch. And the precinct just got a call from the office panic button.'),
            v('dispatch', 'All Yards units: burglary in progress, Sionis Cold Holdings, a masked suspect. Sergeant Brandt says, quote, bring him in breathing if convenient.'),
          ],
        },
        {
          id: 'n5LeaseHeat', type: 'escape', level: 2, at: 'n5Lease', hide: 'n5BathRoof', mercy: 120, text: 'The precinct sergeant on the Sionis payroll has sent his cars. Lose them: get up high and out of sight. The bathhouse roof is warm.', checkpoint: 'n5LeaseEntry',
          lines: [
            g('oracle', 'Two cars from the Yards precinct, and they were parked round the corner. They knew. Get off the street. The bathhouse roof is warm and nobody looks up in the cold.'),
            g('gordon', 'Brandt. I will deal with Brandt. Do not let his men touch you and do not touch them. Just go.'),
          ],
          hintLines: [g('oracle', 'They are walking the lane with torches. Up, and away from the windows. Stay out of their sight and they lose interest.')],
          doneLines: [
            g('oracle', 'They have lost you. Brandt is on the radio complaining about the cold.'),
            g('gordon', 'I have the envelope from that patrol car. And Brandt\'s badge number. This is the best night I have had in a year, and I am standing in a snowdrift.'),
          ],
          mercyLines: [g('gordon', 'I have pulled Brandt\'s cars off on my own authority. Go. The plant is waiting and so is he.')],
          caughtLines: [g('oracle', 'They had you against a wall. Gordon talked them down, barely. Try again, higher up.')],
        },
      ],
    },
    {
      id: 'm5Plant', title: 'The Cold-Storage Plant', checkpoint: 'yardsColdStorageDoor', rewards: ['xp:300'],
      steps: [
        {
          id: 'n5ToPlant', text: 'The cold-storage plant. Get to the loading door.', site: 'yardsColdStorageDoor', radius: 10,
          interrupts: [{ id: 'n5Pickets', at: 'n5Car', radius: 24, fight: 'n5Pickets', xp: 80, label: "Optional: the road to the plant is clear", lines: [{ speaker: 'oracle', portrait: 'oracle', text: "His crew put pickets on the yard road with cold packs. They will warn the plant if you walk past them." }] }], // [balance]
          nudge: g('oracle', 'The big white block south-east of the silos. You cannot miss it. It is the only building in Gotham with icicles in a warm spell.'),
          lines: [
            g('oracle', "He's on the roof, running the whole plant in reverse. Every compressor in there is pushing cold out instead of in."),
            g('gordon', 'Whatever you did back there, it mattered. Everybody from the plant is accounted for, one way or another. Finish it.'),
          ],
          banter: [g('alfred', 'For what it is worth, sir, the man is doing this for someone he loves. It does not make it right. It does make it sad.')],
        },
        {
          id: 'n5IfCold', type: 'life', test: 'choice:n5.shelter=bruce',
          yesLines: [g('oracle', 'The coolant from the crusher made it in. He has more men on the door than he should. Your choice, your consequences.')],
          branches: { yes: 'n5PlantGuard', no: 'n5Roof' },
        },
        {
          id: 'n5PlantGuard', type: 'fight', fight: 'plantGuard', text: 'The coolant you let go bought him a door crew. Clear them.',
          lines: [v('coldCrew', 'Boss says you would come in cold. Ha. Cold. Get it?'), v('coldCrew', 'Please stop.')],
        },
        {
          id: 'n5Roof', text: 'Up to the plant roof. Stay near the heat vents.', site: 'coldRoofEntry', radius: 6,
          nudge: g('oracle', 'Grapple to the roof edge on the west side. Twenty metres. It will be colder up there. Considerably.'),
          lines: [g('oracle', "His suit is armoured everywhere. You won't dent it with your hands. But the roof has steam valves on every edge. Steam plus a cold suit equals a very bad day for the seals.")],
        },
        {
          id: 'n5Boss', type: 'boss', boss: 'freeze', text: 'Lure him over a vent and turn its valve. Steam cracks his suit. Use the units for cover.', checkpoint: 'coldRoofEntry', villain: 'mrFreeze',
          lines: [g('oracle', 'Valves on the edges, vents in the middle. Get him standing on a vent, then turn its valve. And stay behind something when he raises that gun.')],
        },
      ],
    },
    {
      id: 'm5After', title: 'Thaw', checkpoint: 'coldRoofEntry', rewards: ['lore:freezeFile', 'gadget:thermalCharge'],
      steps: [
        {
          id: 'n5Core', type: 'collect', item: 'n5Core', site: 'n5Core', radius: 3, text: 'Pull the master coolant core out of his rig.',
          lines: [
            g('gordon', 'Temperature in the Yards is climbing. My officers are taking their scarves off. One of them is crying, but I think that is just relief.'),
            g('oracle', 'And his wife\'s chamber is on its own power now. Lucius sent a team. Nobody had to freeze a district for it.'),
          ],
        },
        {
          id: 'n5End', type: 'nightEnd', text: 'Dawn in the Yards. The ice is melting.',
          after: 'Act III is over. Black Mask paid for the fear and the frost. Free roam: Gotham is yours until the next signal.',
          lines: [
            g('oracle', 'Same company on the ledger as on the doctor\'s notebook. Sionis Cold Holdings. Registered office: the Wolf Point tower.'),
            g('alfred', 'Black Mask, then. Bankrolling other people\'s nightmares and keeping his own hands warm. I shall put the kettle on. It seems we have a long week ahead.'),
          ],
        },
      ],
    },
  ],
};
