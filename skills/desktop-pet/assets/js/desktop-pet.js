// Desktop pet: the whole pet in one file. Put it at the end of any page:
//
//   <script src="desktop-pet.js"></script>
//   <script src="desktop-pet.js" data-skin="chef" data-perches="button,.card"></script>
//
// and he is there: window.desktopPet.core.cheer(). Also data-acts="gnss", data-dark="true",
// data-forget (not to remember the costume the user picked), and data-manual: then nothing
// starts until the page calls DesktopPet.attachPet({ skin: "chef" }).
// github.com/louzinio/desktop-pet-skill, MIT. Generated from pet-dom.js, pet-core.js and amir/
// by scripts/bundle_js.py: edit those.
(() => {
"use strict";
const helpers = (() => {
// The few things Python does that JavaScript does not, for the generated files beside this one.

const mod = (a, b) => ((a % b) + b) % b;
const flipped = (x) => (typeof x === "string" ? [...x].reverse().join("") : [...x].reverse());
const repeated = (items, n) => Array.from({ length: n }, () => items).flat();
const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, i) => from + i);
const zipped = (a, b) => Array.from({ length: Math.min(a.length, b.length) }, (_, i) => [a[i], b[i]]);
const same = (a, b) => a === b
  || (Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => same(x, b[i])));
const radians = (degrees) => degrees * (Math.PI / 180);
const capital = (word) => word[0].toUpperCase() + word.slice(1);
return { mod, flipped, repeated, range, zipped, same, radians, capital };
})();
const props = (() => {
// Generated from ../../python/desktop_pet/amir/props.py by scripts/rig_to_js.py: edit that.
// What Amir Latex picks up: his workshop, and the rest of the nonsense. Only drawings here, in
// the letters of PROP_COLOURS - none of which his body uses, so the two never mix.

const { mod, flipped, repeated, range } = helpers;

const PROP_COLOURS = {
  n: "#E6B980",
  m: "#C48A4E",
  N: "#8A5A30",
  X: "#3A2616",
  e: "#D3D8E0",
  E: "#8A929E",
  r: "#E0493F",
  R: "#A32C2C",
  g: "#5FA85A",
  j: "#3E7A46",
  c: "#D2A36B",
  q: "#B07F4A",
  y: "#F7C93E",
  o: "#F7E8CE",
  a: "#5B8DEF",
  p: "#B06BE6",
  u: "#E3E6EB",
  U: "#B4BBC7",
};
// n m N wood, X a dark hole, e E steel, r R red, g j leaves, c q cardboard, y tape and lights,
// o shavings and milk, a p lights and a bird, u U smoke.

// A drawing turned clockwise by quarters, the one turn that keeps every pixel whole.
function turned(rows, quarters) {
  let out;
  out = rows;
  for (let _ = 0; _ < mod(quarters, 4); _ += 1) {
    out = range(0, out[0].length).map((c) => flipped(out).map((row) => row[c]).join(""));
  }
  return out;
}

function _log(height) {
  const bark = ["NmmmNmmmmmNmmN", "NmmmNmmmmmNmmN", "NmNmmmmNmmmmmN", "NmNmmmmNmmmNmN", "NmmmmNmmmmmNmN"];
  const body = range(0, height - 4).map((r) => bark[mod(r, 5)]);
  return ["..NNNNNNNNNN..", ".NnnnnnnnnnnN.", "NnnnNNNNNNnnnN", "NNnnnnnnnnnnNN", ...body];
}
const PROPS = {
  pencil: ["X......", "nyy....", ".yyyy..", "...yyrr", ".....rr"],
  hammer: ["eeeeee.", "EEEEEEE", "EEEEEE.", "..mn...", "..mn...", "..mn...", "..mn...", "..mn..."],
  mallet: ["nnnnnnnn", "mmmmmmmm", "mmmmmmmm", "NNNNNNNN", "...mn...", "...mn...", "...mn...", "...mn..."],
  chisel: ["rr......", "rrreeeee", "RRREEEE."],
  handsaw: ["rrr..........", "r.reeeeeeeeee", "rrreeeeeeeee.", ".rrE.E.E.E..."],
  block: ["nnnnnn", "nmmmmN", "nmNNmN", "nmmmmN", "nmmmmN", "NNNNNN"],
  nail: ["EEE", ".e.", ".e.", ".e.", ".e."],
  stump: ["..nnnnnnnnnn..", ".nnnNNNNNNnnn.", "NNnnnnnnnnnnNN", "NmmmNmmmmmNmmN", "NmNmmmmNmmNmmN", "NmNmmmmNmmmmmN", "NNNNNNNNNNNNNN"],
  thumb: [".rrr.", "rorrr", "rrrrr", "rrrrR", ".rRR."],
  thumb_big: ["..rrr..", ".roorr.", "rrorrrr", "rrrrrrr", "rrrrrRR", ".rrrRR.", "..RRR.."],
  bench: ["n".repeat(28), "mmmmmNmmmmmmmmmNmmmmmmmNmmmm", "N".repeat(28), ...repeated(["..mN" + ".".repeat(20) + "mN.."], 5), ".mN" + ".".repeat(22) + "mN."],
  plane: ["..N......", "..NN..rr.", ".mNNmmrr.", "mmmmmmmmm", "EEEEEEEEE"],
  curl: [".nn.", "no.n", "n.nn", ".n.."],
  curl_flat: ["n..nn", "nnno."],
  wood_0: ["nnnnnnnnnnnn", ...repeated(["nmmmmmmmmmmN", "nmmNmmmmNmmN", "nmmNmmmmNmmN"], 4), "nmmmmmmmmmmN", "NNNNNNNNNNNN"],
  wood_1: [".nn......nn.", ".nmm....mmN.", "nnnnnnnnnnnn", "nmmmmmmmmmmN", "nmmNmmmmNmmN", "nmmNmmmmNmmN", "nmmmmmmmmmmN", "nmmNmmmmNmmN", "nmmNmmmmNmmN", ".nmmmmmmmmN.", "..nmmNmmmN..", "..nmmNmmmN..", ".nmmmmmmmmN.", "nmmmmmmmmmmN", "NNNNNNNNNNNN"],
  wood_2: [".n........n.", ".nn......nn.", ".nmnnnnnnmn.", "nnnnnnnnnnnn", "nNNnnnnnnNNn", "nNNNnnnnNNNn", "nnnnnnnnnnnn", "nNNNNNNNNNNn", "nNooNooNooNn", ".nNNNNNNNNn.", "...nnmmnn...", "..nnnmmnnn..", "...nnmmnn...", "...nn..nn...", "NNNNNNNNNNNN"],
  drill: [".rrrrr....", "rrRrrreE..", "rrrrrreEee", ".RRRRR....", ".rrr......", ".rRr......", "RRRR......"],
  log: _log(22),
  leaf: ["..gg", ".ggg", "Ngg."],
  birdhouse: [".....rr.....", "....rrrr....", "...rrRRrr...", "..rrnnnnrr..", ".rrnnnnnnrr.", "rrnnNNNNnnrr", "r.nNXXXXNn.r", "..nNXXXXNn..", "..nNXXXXNn..", "..nnNNNNnn..", "..nnnNNnnn..", "..mmmmmmmm..", ...repeated([".....mN....."], 13), "...NNNNNN..."],
  bird: ["..aaa..", ".aXaaa.", "yaaaaaa", ".aooaaa", "..ooa.."],
  tape: [".yyyy.", "yyyyyy", "yyXXyy", "yyXXyy", "yyyyyy"],
  carton: ["cccccccccccccccqqccccccccccccccc", "cccccccccccccccqqccccccccccccccc", "cccccccccccccccqqccccccccccccccc", ...repeated(["c".repeat(31) + "q"], 4), ...repeated(["ccc" + "X".repeat(26) + "ccq"], 6), ...repeated(["c".repeat(31) + "q"], 3), "cccccccccccccccccccccqqcqqcccccq", "ccccccccccccccccccccqqqqqqqccccq", "cccccccccccccccccccccqccqccccccq", "cccccccccccccccccccccqccqccccccq", ...repeated(["c".repeat(31) + "q"], 3), "q".repeat(32)],
  ball: ["..eeee..", ".eaeepe.", "eeeeeeee", "EyeeEeee", "EeEeyEeE", "EEpEEEaE", ".EEEEEE.", "..EEEE.."],
  cup: ["aaaaa.", "aoaaaa", "aoaa.a", "aoaaaa", "aaaaa.", ".AAA.."],
  steam: ["..u.", ".u..", "..u.", ".u.."],
  board: ["n......................n", "nnnnnnnnnnnnnnnnnnnnnnnn", ".mmmmmmmmmmmmmmmmmmmmmm.", "...EeE............EeE...", "...EEE............EEE..."],
  note: ["..ppp", "..p.p", "..p..", "ppp..", "ppp.."],
  axe: ["rree...", "rreee..", "rreee..", "rree...", ".mn....", ".mn....", ".mn....", ".mn....", ".mn....", ".mn...."],
  tree: ["........j........", ".......jgj.......", "......jgggj......", ".....jggggjj.....", "......jggjj......", ".....jggggjj.....", "....jggggggjj....", "...jgggggggjjj...", ".....jggggjj.....", "....jggggggjj....", "...jgggggggjjj...", "..jgggggggggjjj..", ".jgggggggggggjjj.", "....jggggggjj....", "...jgggggggjjj...", "..jgggggggggjjj..", ".jgggggggggggjjj.", "jgggggggggggggjjj", ...repeated([".......mmN......."], 9)],
  tree_stump: [".nnnn.", "NnNNnN", "NmmmmN", "NmNmmN"],
  guitar: ["....................NN.", "...................NNNN", "..................mN...", "................mN.....", "..rrrr........mN.......", ".rrrrrr.rrr.mN.........", "rrrRRrrrrrmNr..........", "rrrRXXXrmNrrr..........", "rrrrXXXmNrrrr..........", "rrryyXXrrrrr...........", ".rrryyrrrrr............", "..rrrrrrr.............."],
  surfboard: ["..yyyyyyyyyyyyyyyyyyyyyyyy..", "yyyyyyrryyyyyyyyyyyyrryyyyyy", ".YYYYYYYYYYYYYYYYYYYYYYYYYY."],
  yarn: ["...ppp...", ".pppppPp.", ".pPpppPp.", "ppPppPppp", "pppPPpppP", "pPppppPPp", ".pPPPPpp.", ".pppppPp.", "...ppp..."],
  cloud: [".........UUUUUU..............", ".......UUUUUUUUUU.UUUU.......", "...UUUUUUUUUUUUUUUUUUUUU.....", "..UUUUUUUUUUUUUUUUUUUUUUUUU..", ".UUUUUUUUUUUUUUUUUUUUUUUUUUU.", "UUUUUUUUUUUUUUUUUUUUUUUUUUUUU", ".EEEEEEEEEEEEEEEEEEEEEEEEEEE.", "...EEEE..EEEEEEEE...EEEEE...."],
  umbrella: ["................r................", "............rrrrrrrrr............", "........rrrrrrooorrrrrrrr........", ".....rrrrrrrrooooorrrrrrrrrr.....", "...rrrrrrrrroooooooorrrrrrrrrr...", "..rrrrrrrrrooooooooorrrrrrrrrrr..", ".rr..rrrrr..ooooooo..rrrrr..rrrr.", "................E................", ...repeated(["................E................"], 23)],
  umbrella_out: ["..r...........................r..", "..rrr.......................rrr..", "...rrrrr......oooo.......rrrrr...", ".....rrrrrrr.oooooo.rrrrrrrr.....", ".......rrrrrroooooorrrrrrr.......", "...........rrroooorrr............", "................E................", ...repeated(["................E................"], 23)],
  barbell: ["..EE............................EE..", ".vEE............................EEv.", "vvEE............................EEvv", "vvEEeeeeeeeeeeeeeeeeeeeeeeeeeeeeEEvv", "vvEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEvv", "vvEE............................EEvv", ".vEE............................EEv.", "..EE............................EE.."],
  sheet: ["...uu....................uu...", "..uuuu..................uuuu..", "..uuuuu.uuuuuuuuuuuuuu.uuuuu..", ...repeated([".uuuuuuuuuuuuuuuuuuuuuuuuuuuU."], 4), ...repeated(["uuuuuuuuuuuuuuuuuuuuuuuuuuuuuU"], 9), ...repeated(["uuuuuuUuuuuuuuuuuUuuuuuuuuUuuU"], 8), "uuuuu..uuuuuuuu..uuuuuuu..uuuU", ".uuu....uuuuuu....uuuuu....uu."],
  pogo: ["rrr........rrr", "RRREEEEEEEERRR", ...repeated(["......EE......"], 5), "...NNNNNNNN...", "......yy......", ".....y..y.....", "......yy......", ".....y..y.....", "......XX......"],
  flag: ["Eaaaaaaaaaa.", "EaXaaaaXaaaa", "EaXXXXXXaaaa", "EaXuXXuXaaaa", "EaXXXXXXaaaa", "Eaaaaaaaaaa.", ...repeated(["E..........."], 14)],
  pan: ["vvvvvvvvvvvv", ".vvvvvvvvvv."],
  pancake: ["..yyyyyy..", "mmmmmmmmmm", ".NNNNNNNN."],
  pancake_hat: ["......yyyyyy......", "...nnnyyyynnnnn...", ".mmmmmmmmmmmmmmmm.", "mm..mm......mmm.mm", "m....m.......m...m"],
  fusebox: ["EEEEEEEEEEEE", "EeeeeeeeeeeE", "EeXXeeeeXXeE", "EeXreeeeXgeE", "EeXXeeeeXXeE", "EeeeeyyeeeeE", "EeeeyyeeeeeE", "EeeyyyyyeeeE", "EeeeeyyeeeeE", "EeeeyyeeeeeE", "EeeeeeeeeeeE", "EEEEEEEEEEEE", "..E......E..", "..E......E.."],
  wrench: [".e.e.", ".eee.", ".eeE.", "..E..", "..E..", "..E..", "..E..", "..E.."],
  flask: ["..NN..", "..uu..", "..uu..", ".uggu.", "uggggu", "ggoggg", "gggggg", ".gggg."],
  shovel: ["...NNN...", "....m....", ...repeated(["....m...."], 9), "..eeeee..", "..eeeeE..", "..eeeeE..", "...eEE...", "....E...."],
  chest: ["..NNNNNNNNNNNN..", ".NmmmmmmmmmmmmN.", "NmmmmmmmmmmmmmmN", "NyyyyyyyyyyyyyyN", "NmmmmmyyyymmmmmN", "NmmmmmyXXymmmmmN", "NmmmmmyyyymmmmmN", "NmmmmmmmmmmmmmmN", "NyyyyyyyyyyyyyyN", "NNNNNNNNNNNNNNNN"],
  chest_open: [".NNNNNNNNNNNNNN.", "NmmmmmmmmmmmmmmN", "NyyyyyyyyyyyyyyN", "NXXXXXXXXXXXXXXN", "NXyXyyXryXyyXXXN", "NyyoyyyyyyyoyayN", "yyyyyoyyayyyyyyy", "NNNNNNNNNNNNNNNN", "NmmmmmyyyymmmmmN", "NmmmmmyXXymmmmmN", "NmmmmmyyyymmmmmN", "NyyyyyyyyyyyyyyN", "NNNNNNNNNNNNNNNN"],
  wand: ["..y..", ".yoy.", "yoooy", ".yoy.", "..y..", "..N..", "..N..", "..N..", "..N..", "..N.."],
  gift: ["....yy....yy....", "...y..y..y..y...", "....yyyyyyyy....", "gggggggyyggggggg", "jjjjjjjYYjjjjjjj", ".ggggggyygggggg.", ".ggggggyygggggg.", ".yyyyyyyyyyyyyy.", ".ggggggyygggggg.", ".ggggggyygggggg.", ".jjjjjjYYjjjjjj."],
  gift_open: ["j..............j", ".jXXXXXXXXXXXXj.", ".ggggggyygggggg.", ".ggggggyygggggg.", ".yyyyyyyyyyyyyy.", ".ggggggyygggggg.", ".ggggggyygggggg.", ".jjjjjjYYjjjjjj."],
  sword: ["..n..", "..nm.", "..nm.", "..nm.", "..nm.", "..nm.", "..nm.", "..nm.", "..nm.", "..nm.", "NNNNN", "..N..", "..N..", "..N.."],
  post_low: ["...nnn......", "nnnnnnnnn...", "nmmmmmmnnnnn", "nmmNmmmmNmmN", "nmmNmmmmNmmN", "nmmmmmmmmmmN", "NNNNNNNNNNNN"],
  post_high: ["nnnnnnnnnnnn", "nmmNmmmmNmmN", "nmmNmmmmNmmN", "nmmmmmmmmmmN", "NNNmmmmmNNNN", "...NNNNN...."],
  magnifier: ["...EEEEE...", "..E.....E..", ".E..u....E.", "E..u......E", "E.u.......E", "E.........E", "E.........E", ".E.......E.", "..E.....E..", "...EEEEE...", "....NN.....", "....NN.....", "....NN.....", "....NN....."],
};
return { PROP_COLOURS, turned, _log, PROPS };
})();
const costumes = (() => {
// Generated from ../../python/desktop_pet/amir/costumes.py by scripts/rig_to_js.py: edit that.
// His wardrobe. Everything goes on over the cat suit: the ears come through the hat, the gloves,
// the feet and the tail stay latex, and he moves in it exactly as he does without.
//
// A costume is a few small drawings and three colours. To add one, copy the closest `Costume`, and
// give it a key: it becomes a skin by itself, in Python and (after scripts/rig_to_js.py) in JS.

const COSTUME_COLOURS = {
  P: "#6B45B8",
  O: "#F2873A",
  A: "#2C4C9C",
  Y: "#C8922A",
  J: "#2F7D4B",
  v: "#20222C",
};
// P robe purple, O high-vis orange, A navy, Y old gold, J deep green, v near-black that still
// shows on latex. The letters of props.py are here to use too: u U white, r R red, y gold, n m N...
const PIECES = {
  beanie: ["......RR......", "....rrrrrr....", "..rrrRrrRrrr..", ".rrrrRrrRrrrr.", ".rrrrRrrRrrrr.", "RRRRRRRRRRRRRR", "RrRrRrRrRrRrRr"],
  toque: ["...uuuu.uuuu...", ".uuuuuuuuuuuuU.", "uuuuuuuuuuuuuuU", "uuuuUuuuuuUuuuU", "uuuuUuuuuuUuuuU", ".uuuUuuuuuUuuU.", "..uuUuuuuuUuU..", "..uuuuuuuuuuU..", "..uuuuuuuuuuU..", "..UUUUUUUUUUU..", "..uuuuuuuuuuU.."],
  hard_hat: [".......yyyy.......", ".....yyyYYyyy.....", "...yyoyyYYyyyyy...", "..yyoyyyYYyyyyyy..", "..yyoyyyYYyyyyyY..", ".yyyyyyyYYyyyyyYY.", "YYYYYYYYYYYYYYYYYY"],
  wild_hair: ["..u....u....u...", "..uu..uuu..uu.u.", "u.uuu.uuuu.uuuu.", "uuuuUuuuuuuUuuuu", ".uuuUuuUuuuUuuu.", "..uuuuuUuuuuuu.."],
  goggles: ["..NNNNNNNNNNNNNNNNNNNN..", ".NEEEEEENNNNNNNNEEEEEEN.", "..EaaoaE........EaaoaE..", "..EaaaaE........EaaaaE..", "..EEEEEE........EEEEEE.."],
  puff_left: ["...rrrr..", ".rrrrrrr.", "rrrRrrrrr", "OOOOOrOOO", "OOyOOOOOy", "yyyyyyyyy", "gygggyggg", "ggggggggg", ".aagaaaa.", "..aaaaa..", "...ppp..."],
  party_hat: [".....y.....", "....yoy....", ".....a.....", "....aaa....", "....ara....", "...aaaaa...", "...yaaaa...", "..aaaaaya..", "..aaraaaa.."],
  nose: [".rr.", "rorr", "rrrR", ".RR."],
  tricorne: [".......vvvvvvvvvv.......", ".....vvvvvuuuvvvvvv.....", "...vvvvvvuXuXuvvvvvvv...", "..vvvvvvvuuuuuvvvvvvvv..", ".yvvvvvvvvuuuvvvvvvvvvy.", "yyyyvvvvuuvvvuuvvvvvyyyy", "..yyyyyyyyyyyyyyyyyyyy.."],
  patch: ["vvvvvvvv", ".vvvvvv.", ".vvvvvv.", "..vvvv.."],
  wizard_hat: ["..........PPP...", ".........PPPPP..", "........PPPP.PP.", ".......PPPPP....", "......PPyPPP....", "......PyyyPP....", ".....PPPyPPPP...", ".....PPPPPPPP...", "....PPPPPPPyPP..", "....PPyPPPPPPP..", "...PPPPPPPPPPPP.", "...yyyyyyyyyyyy.", "PPPPPPPPPPPPPPPP"],
  beard: ["uuuuuuuuuuuu", "uuuUuuuuUuuu", ".uuuUuuUuuu.", "..uuuuuuuu..", "...uuUuuu...", "....uuuu....", ".....uu....."],
  cowboy_hat: [".......mmmm.mmmm.......", "......mnmmmmmmmmm......", ".....mnmmmmmmmmmmm.....", ".....mnmmmmmmmmmmm.....", ".....NNNNNNyNNNNNN.....", "mm..mmmmmmmmmmmmmmm..mm", ".mmmmmmmmmmmmmmmmmmmmm.", "...NNNNNNNNNNNNNNNNN..."],
  helm: ["........rrrr....", ".......rrrrrrr..", "......rrRRrrrrr.", ".....eeEErRRrrr.", "...eeeeEEeeERRrr", "..eoeeeEEeeeE.RR", "..eoeeeEEeeeEE..", ".eeeeeeEEeeeeEE.", ".EEEEEEyyEEEEEE."],
  crown: ["y....yy....y", "yy..yyyy..yy", "yyyyyyyyyyyy", "yryyyayyyyry", "yyyyyyyyyyyY", "YYYYYYYYYYYY"],
  santa_hat: ["......rrrrr......", "....rrrrrrrrr....", "...rrrrrrrrRrrr..", "..rrrrrrrrRR.rrr.", "..rrrrrrrrrR..rr.", ".rrrrrrrrrrr.uuu.", ".uuuuuuuuuuuuuuuu", ".uUuuUuuUuuUuuuu."],
  fedora: ["......qqq.qqqq......", ".....qcqqqqqqqq.....", ".....qcqqqqqqqqq....", "....qqcqqqqqqqqq....", "....XXXXXXXXXXXX....", ".qqqqqqqqqqqqqqqqqq.", "..NNNNNNNNNNNNNNNN.."],
  mask: ["rrrrrrrrrrrrrrrrrrrrrrrr", "rrrrrrrrrrrrrrrrrrrrrrrr", "rrrrrrrrrrrrrrrrrrrrrrrr", ".RRRRRRRR......RRRRRRRR."],
  pack: ["uuuuuuuU", "uUUUUUuU", "uuuuuuuU", "urruaauU", "uuuuuuuU", "UUUUUUUU", ".EE..EE."],
};

// ``head``: pieces of PIECES on the head - name, column and row from the skull's top left
// corner, and whether it slides with the face as he turns. ``torso``: seven rows over his
// body from the front; from behind it is all in ``cloth``. ``sleeves`` and ``legs`` colour his
// limbs down to the gloves and the feet.
class Costume {
  constructor(name, head = [], torso = [], cloth = "", sleeves = "", legs = "", earsThrough = false, bubble = false, cape = false, pack = false, pencil = false, mask = false, loves = []) {
    Object.assign(this, { name, head, torso, cloth, sleeves, legs, earsThrough, bubble, cape, pack, pencil, mask, loves });
  }

  // How many rows his hat adds above his head.
  get crown() {
    const tall = this.head.filter(([name, _x, y, _slides]) => y < 0).map(([name, _x, y, _slides]) => PIECES[name].length - 3 - y);
    return Math.max(0, ...tall);
  }
}
const COSTUMES = {
  carpenter: new Costume("Carpenter", [["beanie", 7, -1, false]], ["..rrRrrrrrrRrr..", ".rrrRmrrrrmRrrr.", ".RRRRmRRRRmRRRR.", ".rrrmmmmmmmmrrr.", ".rrrmmNNNNmmrrr.", "..RRmmNmmNmmRR..", "..rrmmmmmmmmrr.."], "r", "r", "", undefined, undefined, undefined, undefined, true, undefined, ["hammer", "plane", "carve", "build", "measure", "drill", "chop"]),
  astronaut: new Costume("Astronaut", [], ["..UUUUUUUUUUUU..", ".uuuuuuuuuuuuuU.", ".urruuEEEEuaauU.", ".uuuuErygEuuuuU.", ".uuuuEEEEEuuuuU.", "..UUUUUUUUUUUU..", "..uuuuuuuuuuuU.."], "u", "u", "u", undefined, true, undefined, true, undefined, undefined, ["moon"]),
  clown: new Costume("Clown", [["puff_left", -4, 6, false], ["puff_left", 23, 6, false], ["party_hat", 9, -1, false], ["nose", 12, 9, true]], ["uUuuUuuUuuUuuUuu", ".uuUuuUuuUuuUuu.", ".yyyyyyyyyyyyyy.", ".yryyyayyyyryyy.", ".yyyyyyyygyyyay.", "..yyayyyyyyyyy..", "..yyyyyryyyayy.."], "y", "a", "r", undefined, undefined, undefined, undefined, undefined, undefined, ["balloon", "juggle"]),
  chef: new Costume("Chef", [["toque", 7, -1, false]], ["..rrrrrrrrrrrr..", ".uuuurrrruuuuuU.", ".uuuuurruuuuuuU.", ".uuXuuuuuuXuuuU.", ".uuuuuuuuuuuuuU.", "..uXuuuuuuXuuU..", "..uuuuuuuuuuuU.."], "u", "u", "", undefined, undefined, undefined, undefined, undefined, undefined, ["pancake", "coffee"]),
  technician: new Costume("Technician", [["hard_hat", 5, -1, false]], ["..OOoOKKKKOoOO..", ".OOOoOKKKKOoOOO.", ".OOOoOKKKKOoOOO.", ".ooooooKKoooooo.", ".OOOoOOKKOOoOOO.", "..ooooooooooOO..", "..OOOOOOOOOOOO.."], "O", "", "A", true, undefined, undefined, undefined, undefined, undefined, ["zap", "drill", "measure"]),
  scientist: new Costume("Scientist", [["wild_hair", 6, 0, false], ["goggles", 2, 4, false]], ["..uuUaaaaaaUuu..", ".uuuuUaAAaUuuuU.", ".uuuuUaAAaUuuuU.", ".uuuuuUAAUuuruU.", ".uuuuuUAAUuuauU.", "..uuuuUAAUuuuU..", "..uuuuUAAUuuuU.."], "u", "u", "", undefined, undefined, undefined, undefined, undefined, undefined, ["potion"]),
  pirate: new Costume("Pirate", [["tricorne", 2, -1, false], ["patch", 17, 7, true]], ["..NNuuuuuuuuNN..", ".NNNrrrrrrrrNNN.", ".NNyuuuuuuuuyNN.", ".NNNrrrrrrrrNNN.", ".NNyuuuuuuuuyNN.", "..XXXXXyyXXXXX..", "..NNrrrrrrrrNN.."], "N", "u", "", true, undefined, undefined, undefined, undefined, undefined, ["treasure"]),
  wizard: new Costume("Wizard", [["wizard_hat", 6, -1, false], ["beard", 8, 17, true]], ["..PPPPPPPPPPPP..", ".PPPPPPPPPPPPPP.", ".PPyPPPPPPPPyPP.", ".PPPPPPPPPPPPPP.", ".PPPPyPPPPPPPPP.", "..yyyyyyyyyyyy..", "..PPPPPPPyPPPP.."], "P", "P", "P", undefined, undefined, undefined, undefined, undefined, undefined, ["spell"]),
  cowboy: new Costume("Cowboy", [["cowboy_hat", 3, -1, false]], ["..rrrrrrrrrrrr..", ".mmmrrrrrrrrmmm.", ".mmmoorrrroommm.", ".mymooorrooommm.", ".mmmoooooooommm.", "..NNNNNyyNNNNN..", "..AAAAAAAAAAAA.."], "m", "o", "A", true, undefined, undefined, undefined, undefined, undefined, ["lasso"]),
  knight: new Costume("Knight", [["helm", 6, -1, false]], ["..EEEEEEEEEEEE..", ".eeeeeeEEeeeeeE.", ".eoeeeeEEeeeeeE.", ".eoeerrrrrreeeE.", ".eeeeeerreeeeeE.", "..EEEEErrEEEEE..", "..eeeeeeeeeeeE.."], "e", "E", "E", undefined, undefined, undefined, undefined, undefined, undefined, ["polish", "duel"]),
  king: new Costume("King", [["crown", 8, -1, false]], ["uuXuuuXuuuXuuuXu", ".uuuuXuuyuuXuuu.", ".rrruuuyyyuurrr.", ".rrrrruuyuurrrr.", ".rrrrrruurrrrrr.", "..yyyyyyyyyyyy..", "..rrrrrruurrrr.."], "r", "r", "", undefined, undefined, true, undefined, undefined, undefined, ["polish", "box"]),
  santa: new Costume("Santa", [["santa_hat", 6, -1, false]], ["..uuuuuuuuuuuu..", ".rrrrrruurrrrrr.", ".rrrrrruurrrrrr.", ".rrrrrruurrrrrr.", ".XXXXXyyyyXXXXX.", "..rrrryuuyrrrr..", "..uuuuuuuuuuuu.."], "r", "r", "r", undefined, undefined, undefined, undefined, undefined, undefined, ["gift"]),
  detective: new Costume("Detective", [["fedora", 4, -1, false]], ["..qqcooooooqqq..", ".qqccqorroqccqq.", ".qqqccqrrqccqqq.", ".qqqqcqrrqcqqqq.", ".qXqqqqqqqqqXqq.", "..NNNNNyyNNNNN..", "..qqqXqqqqqXqq.."], "q", "q", "", true, undefined, undefined, undefined, undefined, undefined, ["search"]),
  hero: new Costume("Superhero", [], ["..KKKKKKKKKKKK..", ".KKKKyyyyyyKKKK.", ".KKKyyrrrryyKKK.", ".KKKKyyrryyKKKK.", ".KKKKKyyyyKKKKK.", "..KKKKKyyKKKKK..", "..rrrrryyrrrrr.."], "K", "", "", undefined, undefined, true, undefined, undefined, true, ["hero", "flip"]),
};
return { COSTUME_COLOURS, PIECES, Costume, COSTUMES };
})();
const stage = (() => {
// Generated from ../../python/desktop_pet/amir/stage.py by scripts/rig_to_js.py: edit that.
// How Amir Latex is drawn: a small pixel puppet, with no GUI dependency.
//
// The head, torso and hands are drawn by hand, as rows of palette letters; the limbs and the tail
// from their joints, on the pixel grid. `compose` turns a pose (joints, in cells) and a `Look` into
// rows to draw. See references/drawing.md for how to change him or draw someone else this way.
//
// Everything is drawn facing right, then mirrored: x grows forwards from the middle of the body,
// y grows downwards and the ground is 0, so the lowest row of cells is y = -1.

const { mod, flipped, repeated, range, zipped, same, radians } = helpers;
const { COSTUME_COLOURS, PIECES } = costumes;
const { PROPS, PROP_COLOURS, turned } = props;

const [COLUMNS, ROWS] = [80, 60];
const FRAME_S = 1 / 20;
// He is redrawn this often: crisp steps on the grid, not a shimmer of half moves.
const PALETTE = {
  K: "#16161C",
  D: "#08080C",
  H: "#343949",
  G: "#7F8CA8",
  L: "#DCE6F7",
  S: "#EDBE9E",
  s: "#C98B6C",
  W: "#FFFFFF",
  w: "#C8D0DE",
  M: "#6E2630",
  T: "#E4775F",
  Z: "#D5DAE3",
  z: "#8E97A8",
  C: "#AEB7C7",
  b: "#F2789A",
  B: "#FF9CC2",
  h: "#D8265E",
  x: "#FFD84D",
  ...PROP_COLOURS,
  ...COSTUME_COLOURS,
};
// K latex, D its deepest shade, H G L its sheen, S s skin, W w teeth and eyes, M mouth, T tongue,
// Z z zip and buckle, C claws, b blush, B h the boxers and their hearts, x a sparkle.
const SPARKLE = "x";
const ANGRY = { S: "T", s: "M" };
const RIM = { u: "E", W: "K" };
// White would melt into a white window, so where it meets the outside it gets an edge.

// To the nearest cell. The hair on top settles a joint that eases onto a half cell from
// below, so every language rounds it the same way.
function nearest(value) {
  return Math.floor(value + 0.5 + 1e-06);
}
const EARS = {
  up: ["K.....", "KK....", "KHK...", "KHHK..", "KKHHKK"],
  back: ["......", "......", "KK....", "KHKK..", "KKHHKK"],
  droop: ["......", "......", "......", "KKK...", "KHHKKK"],
  twitch: ["......", "K.....", "KKK...", "KHHK..", "KKHHKK"],
};
const SKULL = [
  "..KKKKKKKKKKKKKKKKKKKKKKKK..",
  "..KKKKKKKKKKKKKKKKKKKKKKKK..",
  ".KKKKKKKKKKKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKKKKKKKKKKK.",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
  ".KKKKKKKKKKKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKKKKKKKKKKK.",
  "..KKKKKKKKKKKKKKKKKKKKKKKK..",
  "....KKKKKKKKKKKKKKKKKKKK....",
];
// The cowl, from the brow down; the ears stand on its first row.
const FACE = [
  ".ssssssssssssssss.",
  "sSSSSSSSSSSSSSSSSs",
  "SSSSSSSSSSSSSSSSSS",
  "SSSSSSSSSSSSSSSSSS",
  ".SSSSSSSSSSSSSSSS.",
  "..sSSSSSSSSSSSSs..",
];
// What the cowl leaves bare: cheeks, mouth and chin.
const MOUTHS = {
  grin: ["M..............M", "MWWWWWWWWWWWWWWM", ".MWwWWwWWwWWwWM.", "..MWWWWWWWWWWM.."],
  laugh: ["MMMMMMMMMMMMMMMM", "MWWWWWWWWWWWWWWM", ".MMMMTTTTTTMMMM.", "...MMTTTTTTMM..."],
  smile: ["................", "..M..........M..", "...MMMMMMMMMM...", "................"],
  teeth: [".MMMMMMMMMMMMMM.", ".MWWwWWwWWwWWwM.", ".MWWwWWwWWwWWwM.", ".MMMMMMMMMMMMMM."],
  sad: ["................", "....MMMMMMMM....", "...M........M...", "..M..........M.."],
  yawn: [".....MMMMMM.....", "....MMMMMMMM....", "....MMTTTTMM....", ".....MTTTTM....."],
  o: ["................", "......MMMM......", "......MMMM......", ".......MM......."],
  wobble: ["................", "...MM..MM..MM...", "..M..MM..MM..M..", "................"],
  lick: ["................", "..M..........M..", "...MMMMTTTMMM...", ".......TTT......"],
  nap: ["................", "....s......s....", ".....ssssss.....", "................"],
  smirk: ["..............M.", "............MM..", "...MMMMMMMMM....", "................"],
};
const EYES = {
  open: [["WWWWW.", "WWWWWW", ".WWWW."], [".WWWWW", "WWWWWW", ".WWWW."]],
  wide: [[".WWWW.", "WWWWWW", "WWWWWW", ".WWWW."], [".WWWW.", "WWWWWW", "WWWWWW", ".WWWW."]],
  half: [["......", "WWWWWW", ".WWWW."], ["......", "WWWWWW", ".WWWW."]],
  angry: [["WW....", "WWWW..", ".WWWWW"], ["....WW", "..WWWW", "WWWWW."]],
  sad: [["...WW.", ".WWWWW", "WWWWW."], [".WW...", "WWWWW.", ".WWWWW"]],
  shut: [["......", "G....G", ".GGGG."], ["......", "G....G", ".GGGG."]],
  happy: [[".WWWW.", "WW..WW", "W....W"], [".WWWW.", "WW..WW", "W....W"]],
  dizzy: [["W...W.", ".W.W..", "..W...", ".W.W..", "W...W."], [".W...W", "..W.W.", "...W..", "..W.W.", ".W...W"]],
  wince: [["WW....", "..WWW.", "WW...."], ["....WW", ".WWW..", "....WW"]],
};
const SHADES = [
  "zzzzzzzzzzzzzzzzzzzzzzzz",
  "zDLLDDDDDDz..zDLLDDDDDDz",
  "zDLDDDDDDDz..zDLDDDDDDDz",
  ".zDDDDDDDz....zDDDDDDDz.",
  "..zzzzzzz......zzzzzzz..",
];
const TORSO = [
  "..KKKKKKKKKKKK..",
  ".KKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKK.",
  "..KKKKKKKKKKKK..",
  "..KKKKKKKKKKKK..",
];
const ZIP = [
  "ZZ",
  "zZ",
  "ZZ",
  "Zz",
  "ZZ",
  "zZ",
];
const BOXERS = [
  ".BBBBBBBBBB.",
  "BBhBhBBhBhBB",
  "BBhhhBBhhhBB",
  ".BBhBBBBhBB.",
];
// Through the tear in the seat of the suit: pink, with hearts.
const CLOTH = ["WWwWW.", "WwWWWw", ".WWwW."];
const BALL = [
  ".........KKKK...........",
  "......KKKKKKKKKKK.......",
  "....KKKKKKKKKKKKKKK.....",
  "...KKKKKKKKKKKKKKKKKK...",
  "..KKKKKKKKKKKKKKKKKKKK..",
  ".KKKKKKKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKKKKKKK.",
  "KKKKKKKKKKKKKKKKKKKKKKKK",
  "KKKKKKKKKKKKKKKKKKKKKKKK",
  "KKKKKKKKKKKKKKKKKKKKKKKK",
  "KKKKKKKKKKKKKKKKKKKKKKKK",
  "KKKKKKKKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKKKKKK..",
];
const HEAD_ROWS = 18;
const TAIL_BONES = 12;
const TAIL_STEP = 2.2;

// The grid, always drawn facing right. ``flip`` says it will be mirrored, so the sheen can
// be put on the side that ends up on the left: the light never moves.
class Canvas {

  constructor(flip = false) {
    this.cells = range(0, ROWS).map((_) => repeated(["."], COLUMNS));
    this.flip = flip;
  }

  get(x, y) {
    const [column, row] = [x + Math.floor(COLUMNS / 2), y + ROWS];
    return (0 <= row && row < ROWS) && (0 <= column && column < COLUMNS) ? this.cells[row][column] : ".";
  }

  put(x, y, letter) {
    const [column, row] = [x + Math.floor(COLUMNS / 2), y + ROWS];
    if ((0 <= row && row < ROWS) && (0 <= column && column < COLUMNS)) {
      this.cells[row][column] = letter;
    }
  }

  sprite(x, y, rows, flip = false) {
    for (const [r, row] of [...rows].entries()) {
      for (const [c, letter] of [...(flip ? flipped(row) : row)].entries()) {
        if (letter !== ".") {
          this.put(x + c, y + r, letter);
        }
      }
    }
  }

  // Light on something ``width`` cells wide from ``left``, ``inset`` from its lit side.
  sheen(left, width, y, inset, rows) {
    if (this.flip) {
      this.sprite(left + width - inset - rows[0].length, y, rows, true);
    } else {
      this.sprite(left + inset, y, rows);
    }
  }

  // A tube of latex through ``points``. With ``rim`` its far half is edged where it
  // crosses the body, so black on black still reads.
  limb(points, width, rim = false, letter = "K") {
    const dots = _along(points);
    if (rim) {
      for (const [x, y] of dots.slice(Math.floor(dots.length / 2))) {
        for (let r = -1; r < width + 1; r += 1) {
          for (let c = -1; c < width + 1; c += 1) {
            if (this.get(x + c, y + r) === "K") {
              this.put(x + c, y + r, "H");
            }
          }
        }
      }
    }
    for (const [x, y] of dots) {
      for (let r = 0; r < width; r += 1) {
        for (let c = 0; c < width; c += 1) {
          this.put(x + c, y + r, letter);
        }
      }
    }
  }
}

// The grid cells a line through ``points`` visits, each once in a row.
function _along(points) {
  const out = [];
  for (const [[ax, ay], [bx, by]] of zipped(points, points.slice(1))) {
    const steps = Math.max(1, nearest(Math.max(Math.abs(bx - ax), Math.abs(by - ay))));
    for (let i = 0; i < steps + 1; i += 1) {
      const cell = [nearest(ax + (bx - ax) * i / steps), nearest(ay + (by - ay) * i / steps)];
      if (!out || !same(out.at(-1), cell)) {
        out.push(cell);
      }
    }
  }
  return out;
}
const STAND = {
  hip: 4.0,
  bx: 0.0,
  lean: 0.0,
  hx: 0.0,
  hy: 0.0,
  turn: 0.0,
  ax: -1.0,
  ay: 4.0,
  ab: 0.5,
  fx: 1.0,
  fy: 4.0,
  fb: -0.5,
  lx: -5.0,
  ly: 0.0,
  rx: 5.0,
  ry: 0.0,
  ta: -6.0,
  tc: 14.0,
  tt: 0.0,
  tu: 180.0,
  tw: 6.0,
  lift: 0.0,
};
// A pose, in cells and degrees. ``hip`` how high the hips are, ``bx`` where the body is, ``lean``
// the shoulders past the hips, ``hx hy`` the head off its rest, ``turn`` 0 to the viewer .. 1 to where
// he goes. ``ax ay ab`` the back hand from its shoulder and the elbow's bend, ``fx fy fb`` the front
// one; ``lx ly`` the back foot from the middle and off the ground, ``rx ry`` the front one. ``ta`` the
// tail's angle at its root (0 back, 90 up), ``tc`` its curl per bone, ``tt`` what the tip adds to
// that, ``tu`` as far up as it curls, ``tw`` its sway. ``lift`` raises everything.

// What a frame shows besides the joints: the parts that switch rather than ease.
class Look {

  constructor() {
    this.eyes = "open";
    this.mouth = "grin";
    this.ears = "up";
    this.twitch = false;
    this.gaze = [0, 0];
    this.view = "front";
    this.over = "";
    this.blush = false;
    this.red = false;
    this.shades = -1.0;
    this.gleam = -1.0;
    this.cloth = false;
    this.pencil = false;
    this.band = "";
    this.quarter = 0;
    this.spin = 0.0;
    this.settle = false;
    this.sore = false;
    this.costume = null;
    this.hat = 0;
    this.bareheaded = false;
    this.wind = 0.0;
    this.tint = "";
    this.wrap = "";
    this.splat = false;
    this.lens = false;
    this.balloon = null;
    this.lights = -1.0;
    this.bare = false;
    this.cape = -1.0;
    this.smoke = 0.0;
    this.props = [];
    this.holds = [];
    this.bits = [];
    this.sparkles = [];
  }

  // A prop with the middle of its foot at (x, y): 0 behind him, 1 before him but under
  // his raised hands, 2 over everything.
  put(name, x, y, layer = 1) {
    this.props.push([name, x, y, layer, -1]);
  }

  // A prop in the air, its middle at (x, y), turned by quarters.
  toss(name, x, y, quarter, layer = 2) {
    this.props.push([name, x, y, layer, mod(quarter, 4)]);
  }

  // A tool in a hand ("a" back, "f" front), off by (x, y) from its grip: upright, or
  // pointing forward after a quarter turn.
  hold(hand, name, x = 0.0, y = 0.0, quarter = 0) {
    this.holds.push([hand, name, x, y, quarter]);
  }
}

// Rows of palette letters for a pose; ``flip`` faces it left.
function compose(pose, look, tail, breath = 0, flip = false) {
  let rows;
  const c = new Canvas(flip);
  if (look.cape >= 0.0 && ["front", "back"].includes(look.view)) {
    _drawCape(c, pose, look.cape, look.wind);
  }
  _drawProps(c, look, 0);
  if (look.view === "ball") {
    _drawBall(c, pose, look, breath);
  } else if (look.view === "log") {
    _drawLog(c, pose, look);
  } else if (look.view === "ghost") {
    _drawGhost(c, pose, look, tail);
  } else if (look.view === "box") {
    _drawBox(c, pose, look, tail);
  } else {
    _drawBody(c, pose, look, tail);
  }
  if (mod(look.quarter, 4) !== 0) {
    _tumble(c, mod(look.quarter, 4), 15 + nearest(pose.lift));
  }
  if (look.spin > 0.0) {
    _spin(c, look.spin, 16 + nearest(pose.lift));
  }
  if (look.settle) {
    _settle(c);
  }
  _drawProps(c, look, 2);
  for (const [x, y, letter] of look.bits) {
    c.put(nearest(x), nearest(y), letter);
  }
  _drawRim(c);
  if (look.balloon !== null) {
    _drawBalloon(c, look.balloon, look.balloon[3] === "B" ? pose.lift : 0.0);
  }
  if (look.lights >= 0.0) {
    _drawLights(c, look.lights);
  }
  if (look.smoke > 0.0) {
    _drawSmoke(c, look.smoke, pose.bx);
  }
  for (const [x, y, size] of look.sparkles) {
    _sparkle(c, x, y, size);
  }
  rows = c.cells;
  if (look.tint !== "") {
    rows = [...rows].map((row) => [...row].map((letter) => "KHGLD".includes(letter) ? look.tint : letter));
  }
  if (look.red) {
    rows = [...rows].map((row) => [...row].map((letter) => (ANGRY[letter] ?? letter)));
  }
  return [...rows].map((row) => (flip ? flipped(row) : row).join(""));
}

function _drawBody(c, p, look, tail) {
  let x;
  const [turn, side, costume] = [p.turn, Math.abs(p.turn), look.costume];
  const [sleeves, legs] = costume !== null ? [costume.sleeves, costume.legs] : ["", ""];
  const [hipX, hipY] = [p.bx, -p.hip - p.lift];
  const [neckX, neckY] = [hipX + p.lean, hipY - 7.0];
  const away = look.view === "back";
  const spread = 4.5 - 2.5 * side;
  const reach = 7.0 - 1.5 * side;
  const [backArm, frontArm] = [[neckX - reach, neckY + 2.0], [neckX + reach - 1.0, neckY + 2.0]];
  if (!away) {
    if (costume !== null && costume.pack) {
      c.sprite(nearest(neckX - 11.0 - 2.0 * side), nearest(hipY) - 9, PIECES.pack);
    }
    _drawTail(c, [hipX - 5.0, hipY - 2.0], tail);
  }
  if (!look.over.includes("a")) {
    _drawArm(c, backArm, [p.ax, p.ay], p.ab, away, sleeves);
  }
  _drawLeg(c, [hipX - spread, hipY - 1.0], [hipX + p.lx, -p.ly - p.lift], turn, -1, legs);
  _drawLeg(c, [hipX + spread - 1.0, hipY - 1.0], [hipX + p.rx - 1.0, -p.ry - p.lift], turn, 1, legs);
  _drawTorso(c, hipX, nearest(hipY), neckX, turn, look);
  if (look.wrap !== "") {
    for (let r = 0; r < 4; r += 1) {
      for (let i = 0; i < 18; i += 1) {
        c.put(nearest(hipX) - 9 + i, nearest(hipY) - 1 - 2 * r + (mod(i + r, 6) < 3 ? 1 : 0), look.wrap);
      }
    }
  }
  if (away) {
    if (costume !== null && costume.pack) {
      c.sprite(nearest(neckX) - 4, nearest(hipY) - 8, PIECES.pack);
    }
    _drawTail(c, [hipX - 1.0, hipY - 6.0], tail);
  }
  if (!look.over.includes("f")) {
    _drawArm(c, frontArm, [p.fx, p.fy], p.fb, true, sleeves);
  }
  const [headX, chin] = [nearest(neckX + p.hx), nearest(neckY + p.hy)];
  for (let y = chin - 1; y < nearest(hipY) - TORSO.length + 1; y += 1) {
    x = nearest(neckX + (headX - neckX) * 0.5);
    c.sprite(x - 4, y, ["KKKKKKKK"]);
  }
  _drawHead(c, headX, chin, turn, look);
  _drawProps(c, look, 1);
  for (const [hand, name, x, y, quarter] of look.holds) {
    const [arm, reached] = hand === "a" ? [backArm, "a"] : [frontArm, "f"];
    _drawTool(c, name, arm[0] + p[reached + "x"] + x, arm[1] + p[reached + "y"] + y, quarter);
  }
  if (look.over.includes("a")) {
    _drawArm(c, backArm, [p.ax, p.ay], p.ab, true, sleeves);
  }
  if (look.over.includes("f")) {
    _drawArm(c, frontArm, [p.fx, p.fy], p.fb, true, sleeves);
  }
  if (look.cloth) {
    c.sprite(nearest(frontArm[0] + p.fx) - 3, nearest(frontArm[1] + p.fy) - 1, CLOTH);
  }
}

function _drawTail(c, root, bones) {
  let x, y;
  [x, y] = root;
  const points = [root];
  for (const bone of bones) {
    x -= Math.cos(bone) * TAIL_STEP;
    y = Math.min(y - Math.sin(bone) * TAIL_STEP, -2.0);
    points.push([x, y]);
  }
  c.limb(points, 2);
  const lit = _along(points);
  for (let i = Math.floor(lit.length / 3); i < lit.length - 2; i += 1) {
    if (mod(i, 6) < 2) {
      c.put(lit[i][0] + (c.flip ? 1 : 0), lit[i][1], "G");
    }
  }
}

function _drawArm(c, shoulder, hand, bend, rim, cloth) {
  let tip;
  const [sx, sy] = shoulder;
  const [hx, hy] = [sx + hand[0], sy + hand[1]];
  const length = Math.max(0.001, Math.sqrt(hand[0] * hand[0] + hand[1] * hand[1]));
  const [ex, ey] = [(sx + hx) / 2 + hand[1] / length * bend, (sy + hy) / 2 - hand[0] / length * bend];
  c.limb([[sx, sy - 1.0], [ex, ey - 1.0], [hx - 0.5, hy - 1.0]], 2, rim);
  if (cloth !== "") {
    c.limb([[sx, sy - 1.0], [ex, ey - 1.0], [ex + (hx - ex) * 0.5, ey + (hy - ey) * 0.5 - 1.0]], 2, undefined, cloth);
  }
  const [gx, gy] = [nearest(hx), nearest(hy)];
  c.sprite(gx - 1, gy - 1, ["KKK", "KKK"]);
  const [across, down] = [hx - ex, hy - ey];
  if (Math.abs(across) > Math.abs(down) * 1.2) {
    tip = across > 0 ? gx + 2 : gx - 2;
    c.put(tip, gy - 1, "C");
    c.put(tip, gy + 1, "C");
    c.put(tip - (across > 0 ? 1 : -1), gy + 1, "K");
    c.put(tip, gy, "K");
  } else {
    tip = down > 0 ? gy + 1 : gy - 2;
    for (const [i, letter] of [..."CKC"].entries()) {
      c.put(gx - 1 + i, tip, letter);
    }
  }
}

function _drawLeg(c, hip, foot, turn, which, cloth) {
  const [fx, fy] = foot;
  c.limb([[hip[0] - 1.0, hip[1]], [fx - 1.0, fy - 3.0]], 3, undefined, cloth !== "" ? cloth : "K");
  const [x, y] = [nearest(fx), nearest(fy)];
  const toe = turn > 0.3 || which > 0 && turn > -0.3 ? 1 : -1;
  for (let i = -1; i < 3; i += 1) {
    c.put(x + i * toe, y - 2, "K");
  }
  for (const [i, letter] of [..."KKCKC"].entries()) {
    c.put(x + (i - 1) * toe, y - 1, letter);
  }
  if (!same((which < 0), c.flip) && cloth === "") {
    c.put(x, y - 3, "G");
    c.put(x, y - 2, "G");
  }
}

function _drawTorso(c, hipX, hipY, neckX, turn, look) {
  const top = hipY - TORSO.length;
  const narrow = Math.abs(turn) > 0.53 ? 1 : 0;
  const front = nearest(turn * 4.0);
  for (const [r, row] of [...TORSO].entries()) {
    const x = nearest(neckX + (hipX - neckX) * r / (TORSO.length - 1)) - 8;
    c.sprite(x + narrow, top + r, [row.slice(narrow, row.length - narrow)]);
    if (look.costume !== null) {
      _drawCloth(c, look.costume, x, top + r, r, narrow, Math.floor(front / 2), look.view === "back");
    } else if (look.view === "back") {
      c.put(x + 8, top + r, "H");
    } else if (r < ZIP.length) {
      c.sprite(x + 7 + front, top + r, [ZIP[r]]);
    }
  }
  if (look.costume === null || look.costume.cloth === "K") {
    c.sheen(nearest(neckX) - 8, 16, top + 2, 3 + narrow, ["LG", "GH", "H."]);
  }
  if (look.view === "back") {
    if (!look.bare) {
      c.sprite(nearest(hipX) - 6, hipY - 4, BOXERS);
    }
  }
}

// One row of what he wears: it moves round his body as he turns, and stays inside it.
function _drawCloth(c, costume, x, y, r, narrow, slide, away) {
  let letter;
  const [row, shape] = [costume.torso[r], TORSO[r]];
  for (let i = narrow; i < shape.length - narrow; i += 1) {
    if (shape[i] === "." && row[i] === ".") {
      continue;
    }
    letter = row[Math.max(1, Math.min(14, i - slide))];
    if (away) {
      letter = costume.cloth;
    }
    if (letter !== ".") {
      c.put(x + i, y, letter);
    }
  }
}

// What he wears on his head. ``look.hat`` is how far a hat has flown up off it.
function _drawHat(c, left, top, slide, look, hatsOnly = false) {
  const costume = look.costume;
  if (costume === null) {
    return;
  }
  for (const [name, x, y, slides] of costume.head) {
    if (slides && look.view === "back" || hatsOnly && y >= 0) {
      continue;
    }
    const rows = PIECES[name];
    c.sprite(left + x + (slides ? slide : 0), y >= 0 ? top + y : top + 7 + y - rows.length - look.hat, rows, name === "puff_left" && x > 0);
  }
  if (costume.earsThrough) {
    const ears = EARS[look.ears];
    c.sprite(left + 1, top - 2, ears);
    c.sprite(left + 21, top - 2, ears, true);
  }
  if (costume.bubble && !hatsOnly) {
    _drawCollar(c, left + 14, top + 8);
  }
  if (costume.bubble && !hatsOnly && !look.bareheaded) {
    _drawBubble(c, left + 14, top + 8);
  }
}

// A glass helmet: only its rim and a glint, so his face stays the point.
function _drawBubble(c, x, y) {
  for (let dy = -15; dy < 13; dy += 1) {
    const half = 18.5 * Math.sqrt(Math.max(0.0, 1.0 - (Math.abs(dy + 1) / 14.0) ** 3));
    const inner = Math.abs(dy + 1) < 13 ? 17.5 * Math.sqrt(Math.max(0.0, 1.0 - (Math.abs(dy + 1) / 13.0) ** 3)) : 0.0;
    for (let dx = -19; dx < 19; dx += 1) {
      const across = Math.abs(dx + 0.5);
      if (inner <= across && across < half) {
        c.put(x + dx, y + dy, dx * dy > 40 ? "U" : "w");
      }
    }
  }
  c.sheen(x - 14, 28, y - 9, 1, ["..LL", ".L..", "L...", "L..."]);
}

function _drawCollar(c, x, y) {
  for (let i = 0; i < 20; i += 1) {
    c.put(x - 10 + i, y + 11, "U");
    c.put(x - 10 + i, y + 10, "E");
  }
}

function _drawHead(c, x, bottom, turn, look) {
  const [left, top] = [x - 14, bottom - HEAD_ROWS];
  const slide = nearest(turn * 3.0);
  const ears = EARS[look.ears];
  c.sprite(left + 2, top, ears);
  c.sprite(left + 20, top, look.twitch && look.ears === "up" ? EARS.twitch : ears, true);
  c.sprite(left, top + 4, SKULL);
  c.sprite(left + 2, top + 4, ears.slice(4));
  c.sprite(left + 20, top + 4, ears.slice(4), true);
  if (look.view !== "back") {
    c.sprite(left + 5 + slide, top + 11, FACE);
    c.sprite(left + 6 + slide, top + 12, MOUTHS[look.mouth]);
    if (look.blush) {
      c.sprite(left + 5 + slide, top + 12, ["bbb", "bbb"]);
      c.sprite(left + 20 + slide, top + 12, ["bbb", "bbb"]);
    }
  }
  c.sheen(left, 28, top + 6, 5, ["LLL..", "LGG..", "G...."]);
  c.sheen(left, 28, top + 5, 20, ["GG", ".G"]);
  if (look.costume !== null && look.costume.mask) {
    c.sprite(left + 2, top + 7, PIECES.mask);
  }
  if (look.view === "back") {
    for (let r = 6; r < 17; r += 1) {
      c.put(x, top + r, "H");
    }
    _drawHat(c, left, top, slide, look);
    return;
  }
  if (look.gleam >= 0.0) {
    for (let r = 4; r < 11; r += 1) {
      const at = left - 4 + nearest(look.gleam * 40.0) - r;
      for (let i = 0; i < 3; i += 1) {
        if ("KHG".includes(c.get(at + i, top + r))) {
          c.put(at + i, top + r, "L");
        }
      }
    }
  }
  const [back, front] = EYES[look.eyes];
  const [gx, gy] = look.gaze;
  const rise = back.length > 3 ? 1 : 0;
  c.sprite(left + 4 + slide + gx, top + 8 - rise + gy, back);
  c.sprite(left + 18 + slide + gx, top + 8 - rise + gy, front);
  if (look.sore) {
    c.sprite(left + 11, top + 1, ["..TT..", ".TTTT.", "TTTTTT"]);
    c.sprite(left + 16, top + 5, ["WWwrrwWW", "WWwrrwWW"]);
    c.sprite(left + 5 + slide, top + 15, ["WrW", ".WrW"]);
  }
  _drawHat(c, left, top, slide, look);
  if (look.band !== "") {
    _drawBand(c, left, top, look.band);
  }
  if (look.pencil) {
    c.sprite(left + 22, top + 5, PROPS.pencil);
  }
  if (look.splat) {
    c.sprite(left + 5 + slide, top + 10, ["..BB.....BBBB.....", ".BBBBBBBBBBBBBBB..", "BBBBBBBBBBBBBBBBBB", "BBbBBBBBBBBBBbBBBB", ".BBBB.BBBBBB.BBBB.", "..BB...BB.....BB.."]);
  }
  if (look.lens) {
    c.sprite(left + 18, top + 6, [".WWWWWWW.", "WWWWWWWWW", "WWWWWWWWW", "WWWWWWWWW", "WWWWWWWWW", "WWWWWWWWW", ".WWWWWWW."]);
  }
  if (look.shades >= 0.0) {
    c.sprite(left + 2 + slide, top + 7 - nearest((1.0 - look.shades) * 14.0), SHADES);
  }
}

// Curled up: the body a ball behind the head, the tail round it to the nose.
function _drawBall(c, p, look, breath) {
  let rows;
  rows = breath ? BALL : BALL.slice(1);
  if (look.costume !== null && look.costume.cloth !== "K") {
    rows = [...rows.slice(0, -2).map((row) => row.replaceAll("K", look.costume.cloth)), ...rows.slice(-2)];
  }
  c.sprite(-25, -rows.length, rows);
  if (look.costume === null) {
    c.sheen(-25, 24, 2 - rows.length, 7, ["LLLG..", "..GG..", ".....G"]);
  }
  const tail = [[-26.0, -6.0], [-25.0, -3.0], [-21.0, -2.0], [-9.0, -2.0]];
  for (const [x, y] of _along(tail).slice(2)) {
    c.put(x, y - 1, "D");
  }
  c.limb(tail, 2);
  for (const x of [-19, -18, -17]) {
    c.put(x, -2, "G");
  }
  const [head, chin] = [nearest(8 + p.hx), nearest(p.hy) - 1];
  for (let y = chin - 1; y < -2; y += 1) {
    c.sprite(head - 11, y, y < -4 ? ["KKKKKKKKKKKKKKKKKKKK"] : ["KKKKK..........KKKKK"]);
  }
  _drawHead(c, head, chin, 0.0, look);
  c.sprite(head - 10, -2, ["KKKKKK......KKKKKK", "KCKCKK......KKCKCK"]);
}

function _drawProps(c, look, layer) {
  for (const [name, x, y, where, quarter] of look.props) {
    if (!same(where, layer)) {
      continue;
    }
    const rows = quarter < 0 ? PROPS[name] : turned(PROPS[name], quarter);
    const top = quarter < 0 ? nearest(y) - rows.length : nearest(y - rows.length / 2);
    c.sprite(nearest(x - rows[0].length / 2), top, rows);
  }
}

function _drawTool(c, name, x, y, quarter) {
  const rows = turned(PROPS[name], quarter);
  if (mod(quarter, 2) === 0) {
    c.sprite(nearest(x) - Math.floor(rows[0].length / 2), nearest(y) + 2 - rows.length, rows);
  } else {
    c.sprite(nearest(x) - 2, nearest(y) - Math.floor(rows.length / 2), rows);
  }
}

// Round his head: a ninja's red band, or the tape measure that got him.
function _drawBand(c, left, top, kind) {
  if (kind === "tape") {
    for (let r = 0; r < 4; r += 1) {
      for (let i = 0; i < 28; i += 1) {
        c.put(left + i, top + 8 + r, r < 2 && mod(i, 4) === 1 ? "X" : "y");
      }
    }
    return;
  }
  for (let i = 0; i < 26; i += 1) {
    c.put(left + 1 + i, top + 6, "r");
    c.put(left + 1 + i, top + 7, "R");
  }
  c.limb([[left - 1.0, top + 6.0], [left - 6.0, top + 8.0]], 2, undefined, "r");
  c.limb([[left - 1.0, top + 7.0], [left - 4.0, top + 12.0]], 2, undefined, "R");
}

// Off his shoulders: it hangs down his back, and the ``wind`` (0 to 1) takes it out behind.
function _drawCape(c, p, t, wind) {
  let x, y;
  [x, y] = [p.bx + p.lean, -p.hip - p.lift - 6.0];
  const angle = radians(90.0 - 72.0 * wind);
  for (let i = 0; i < 34; i += 1) {
    const u = i / 33.0;
    const bend = angle + Math.sin(t * (3.0 + 7.0 * wind) - u * 4.0) * (0.1 + 0.35 * wind) * u;
    x -= Math.cos(bend) * 0.62 * (0.75 + 0.35 * wind);
    y += Math.sin(bend) * 0.62 * (0.55 + 0.45 * wind);
    const half = 7.0 + 4.5 * u - 3.0 * wind * (1.0 - u);
    for (let j = 0; j < nearest(half * 2.0) + 1; j += 1) {
      const side = j - half;
      const fold = Math.sin(side * 0.9 + t * 2.0) > 0.55 || Math.abs(side) > half - 1.0;
      c.put(nearest(x + side * Math.sin(bend)), Math.min(-1, nearest(y + side * Math.cos(bend))), fold ? "R" : "r");
    }
  }
}

// The ninja's trick: a log where he stood. Somebody is in it, though.
function _drawLog(c, p, look) {
  const x = nearest(p.bx);
  c.sprite(x - 7, -22, PROPS.log);
  c.sprite(x + 7, -17, PROPS.leaf);
  c.sprite(x - 5, -15, ["NXXXXXXXXN", "XXXXXXXXXX", "XXXXXXXXXX", "NXXXXXXXXN"]);
  _drawHat(c, x - 14, -28, 0, look, true);
  if (look.eyes === "open") {
    const gaze = look.gaze[0];
    c.sprite(x - 4 + gaze, -14, ["WWW", "WWW"]);
    c.sprite(x + 1 + gaze, -14, ["WWW", "WWW"]);
  }
}

function _drawGhost(c, p, look, tail) {
  const [x, y] = [nearest(p.bx), -nearest(p.lift)];
  _drawTail(c, [x - 12.0, y - 6.0], tail);
  c.sprite(x - 15, y - 32, PROPS.sheet);
  _drawHat(c, x - 14, y - 35, 0, look, true);
  const rows = [".XXXX.", "XXXXXX", "XXXXXX", "XXXXXX", ".XXXX."];
  c.sprite(x - 9, y - 22, rows);
  c.sprite(x + 4, y - 22, rows);
  for (const left of [x - 9, x + 4]) {
    c.sprite(left + 2 + look.gaze[0], y - 21, ["WW", "WW", "WW"]);
  }
  if (look.eyes === "wide") {
    c.sprite(x - 3, y - 16, [".XXXX.", "XXXXXX", "XXXXXX", "XXXXXX", ".XXXX."]);
  }
}

function _drawBalloon(c, balloon, lift) {
  const [x, y, size, letter] = balloon;
  const reach = Math.ceil(size);
  const edge = letter === "r" ? "R" : "b";
  for (let dy = -reach; dy < reach + 1; dy += 1) {
    for (let dx = -reach; dx < reach + 1; dx += 1) {
      const far = dx * dx + dy * dy;
      if (far <= size * size) {
        const shade = far > (size - 1.3) * (size - 1.3) && dx + dy > 0;
        const glint = Math.abs(dx + size * 0.45) < 1.0 && Math.abs(dy + size * 0.45) < 1.0;
        c.put(nearest(x) + dx, nearest(y - lift) + dy, glint ? "W" : shade ? edge : letter);
      }
    }
  }
}

// Under a carton: a slot of eyes, two ears through the lid, and a tail.
function _drawBox(c, p, look, tail) {
  const [x, y] = [nearest(p.bx), -nearest(p.lift)];
  _drawTail(c, [x - 13.0, y - 4.0], tail);
  c.sprite(x - 16, y - 24, PROPS.carton);
  c.sprite(x - 12, y - 29, look.twitch ? EARS.twitch : EARS.up);
  c.sprite(x + 6, y - 29, EARS.up, true);
  if (look.costume !== null && !look.costume.bubble) {
    _drawHat(c, x - 14, y - 30, 0, look, true);
  }
  const [back, front] = EYES[look.eyes];
  c.sprite(x - 9 + 2 * look.gaze[0], y - 16, back);
  c.sprite(x + 3 + 2 * look.gaze[0], y - 16, front);
}

// Turns the whole picture backwards by quarters about a point ``middle`` cells up.
function _tumble(c, quarter, middle) {
  let dx, dy, column, row;
  const before = c.cells.map((row) => [...row]);
  for (let y = -ROWS; y < 0; y += 1) {
    for (let x = Math.floor(-COLUMNS / 2); x < Math.floor(COLUMNS / 2); x += 1) {
      [dx, dy] = [x, y + middle];
      for (let _ = 0; _ < quarter; _ += 1) {
        [dx, dy] = [-dy, dx];
      }
      [column, row] = [dx + Math.floor(COLUMNS / 2), dy - middle + ROWS];
      const inside = (0 <= row && row < ROWS) && (0 <= column && column < COLUMNS);
      c.cells[y + ROWS][x + Math.floor(COLUMNS / 2)] = inside ? before[row][column] : ".";
    }
  }
}

// Turns the whole picture forwards, by any angle, about a point ``middle`` cells up.
function _spin(c, degrees, middle) {
  let row;
  const before = c.cells.map((row) => [...row]);
  const [across, down] = [Math.cos(radians(degrees)), Math.sin(radians(degrees))];
  for (let y = -ROWS; y < 0; y += 1) {
    for (let x = Math.floor(-COLUMNS / 2); x < Math.floor(COLUMNS / 2); x += 1) {
      const [dx, dy] = [x + 0.5, y + 0.5 + middle];
      const column = nearest(dx * across + dy * down - 0.5) + Math.floor(COLUMNS / 2);
      row = nearest(dy * across - dx * down - 0.5) - middle + ROWS;
      const inside = (0 <= row && row < ROWS) && (0 <= column && column < COLUMNS);
      c.cells[y + ROWS][x + Math.floor(COLUMNS / 2)] = inside ? before[row][column] : ".";
    }
  }
}

// Lowers the whole picture until something of it is on the ground: rolling, or flat out.
function _settle(c) {
  let foot;
  const before = c.cells.map((row) => [...row]);
  foot = 0;
  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      if (before[row][column] !== ".") {
        foot = row + 1;
      }
    }
  }
  const empty = ROWS - foot;
  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      c.cells[row][column] = row >= empty ? before[row - empty][column] : ".";
    }
  }
}

// A mirror ball's spots, wandering over the latex.
function _drawLights(c, t) {
  for (let i = 0; i < 9; i += 1) {
    const x = nearest(20.0 * Math.sin(t * 1.3 + i * 2.1));
    const y = -4 - nearest(12.0 + 11.0 * Math.sin(t * 0.9 + i * 1.3));
    for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      if ("KHG".includes(c.get(x + dx, y + dy))) {
        c.put(x + dx, y + dy, "yapr"[mod(i, 4)]);
      }
    }
  }
}

function _drawRim(c) {
  const edges = [];
  for (const [r, row] of [...c.cells].entries()) {
    if (!row.includes("u") && !row.includes("W")) {
      continue;
    }
    for (const [x, letter] of [...row].entries()) {
      if (!["u", "W"].includes(letter) || !(0 < r && r < ROWS - 1) || !(0 < x && x < COLUMNS - 1)) {
        continue;
      }
      const around = [[r, x - 1], [r, x + 1], [r - 1, x], [r + 1, x]];
      const empty = [...around].filter(([y, k]) => c.cells[y][k] === ".");
      if (0 < empty.length && empty.length < 3) {
        for (const [y, k] of empty) {
          edges.push([y, k, RIM[letter]]);
        }
      }
    }
  }
  for (const [y, k, letter] of edges) {
    c.cells[y][k] = letter;
  }
}

// A cartoon cloud over all of him, boiling.
function _drawSmoke(c, size, x) {
  const beat = mod(nearest(size * 1000.0), 7);
  for (let i = 0; i < 11; i += 1) {
    const angle = i * 2.4 + beat;
    const [across, up] = [13.0 * Math.cos(angle), 10.0 * Math.sin(angle * 1.7)];
    _disc(c, x + across * size, -14.0 + up * size, (8.0 + mod(i + beat, 3)) * size, mod(i, 3) === 0);
  }
}

function _disc(c, x, y, radius, dark) {
  const reach = Math.ceil(radius);
  for (let dy = -reach; dy < reach + 1; dy += 1) {
    for (let dx = -reach; dx < reach + 1; dx += 1) {
      if (dx * dx + dy * dy <= radius * radius) {
        const shade = dark || dx + dy > radius * 0.8;
        c.put(nearest(x) + dx, Math.min(-1, nearest(y) + dy), shade ? "U" : "u");
      }
    }
  }
}

function _sparkle(c, x, y, size) {
  for (let i = -size; i < size + 1; i += 1) {
    c.put(x + i, y, "x");
    c.put(x, y + i, "x");
  }
  c.put(x, y, "W");
}

// The angle each bone of the tail rests at, in radians: straight out of the hips for a
// stretch, then curling up.
function tailShape(pose) {
  return range(0, TAIL_BONES).map((i) => radians(Math.min(pose.tu, pose.ta + pose.tc * Math.max(0, i - 3)) + pose.tt * Math.max(0, i - 8)));
}

// 0 before ``start``, 1 after ``end``, smoothly up in between.
function between(t, start, end) {
  const u = Math.max(0.0, Math.min(1.0, (t - start) / (end - start)));
  return u * u * (3.0 - 2.0 * u);
}

// A slow drift between about -1 and 1 that never quite repeats.
function wander(t, seed) {
  return (Math.sin(t * 0.73 + seed) + 0.6 * Math.sin(t * 1.37 + 2.1 * seed) + 0.35 * Math.sin(t * 2.9 + 0.7 * seed)) / 1.6;
}

// A number below ``count`` for each stretch of time: scattered, but always the same.
function pick(slot, count) {
  return mod(Math.floor(mod((slot * 7919 + 13) * 104729, 2147483647) / 1009), count);
}

// Where a walking foot is: planted and passing back for half the cycle, then swung forward.
function footAt(phase, stride, height) {
  const u = phase - Math.floor(phase);
  if (u < 0.5) {
    return [stride * (1.0 - 4.0 * u), 0.0];
  }
  const v = (u - 0.5) * 2.0;
  return [stride * (2.0 * v - 1.0), height * Math.sin(Math.PI * v)];
}
return { COLUMNS, ROWS, FRAME_S, PALETTE, SPARKLE, ANGRY, RIM, nearest, EARS, SKULL, FACE, MOUTHS, EYES, SHADES, TORSO, ZIP, BOXERS, CLOTH, BALL, HEAD_ROWS, TAIL_BONES, TAIL_STEP, Canvas, _along, STAND, Look, compose, _drawBody, _drawTail, _drawArm, _drawLeg, _drawTorso, _drawCloth, _drawHat, _drawBubble, _drawCollar, _drawHead, _drawBall, _drawProps, _drawTool, _drawBand, _drawCape, _drawLog, _drawGhost, _drawBalloon, _drawBox, _tumble, _spin, _settle, _drawLights, _drawRim, _drawSmoke, _disc, _sparkle, tailShape, between, wander, pick, footAt };
})();
const acts = (() => {
// Generated from ../../python/desktop_pet/amir/acts.py by scripts/rig_to_js.py: edit that.
// His shows: the workshop he cannot stay out of, the showing off, the plain nonsense - and what
// each costume makes him do. An act is a method: seconds in, pose out, with props on the side.

const { mod } = helpers;
const { ROWS, STAND, between, footAt, nearest } = stage;

const ACTS = {
  mug: 5.2,
  hang: 5.0,
  polish: 4.6,
  hammer: 5.4,
  plane: 5.0,
  carve: 6.0,
  build: 6.4,
  measure: 4.6,
  drill: 4.8,
  ninja: 4.0,
  box: 6.0,
  dance: 5.0,
  flip: 1.9,
  juggle: 5.0,
  coffee: 5.2,
  skate: 5.4,
  hero: 5.0,
  chop: 5.0,
  guitar: 5.0,
  surf: 5.4,
  yarn: 4.8,
  umbrella: 5.0,
  laser: 4.8,
  lift: 4.8,
  gum: 4.4,
  ghost: 4.6,
  pogo: 4.2,
};
// His own, besides everyone's: trouble at an edge, then the workshop, then showing off.
const COSTUME_ACTS = {
  moon: 5.2,
  balloon: 5.6,
  pancake: 5.0,
  zap: 4.8,
  potion: 5.2,
  treasure: 5.4,
  spell: 5.0,
  lasso: 5.0,
  gift: 5.0,
  duel: 5.0,
  search: 4.6,
};
// What a costume is for: he does these by himself only while he wears it, or whenever asked.
const LOVES = [
  "saw",
  "hammer",
  "plane",
  "carve",
  "build",
  "measure",
  "drill",
  "chop",
  "guitar",
];
// Woodwork, which he gets up to twice as often as anything else.
const ROLLS = { skate: [170.0, 0.3, 4.9] };
const CUES = {
  mug: [[3.45, "!"], [4.1, "♪"]],
  hang: [[0.7, "!"]],
  polish: [[3.6, "heart"]],
  hammer: [[3.05, "!"]],
  plane: [[4.2, "♪"]],
  carve: [[4.6, "heart"]],
  build: [[4.7, "♪"], [5.3, "♪"]],
  measure: [[2.3, "!"]],
  drill: [[1.6, "!"], [3.4, "?"]],
  ninja: [[1.7, "?"]],
  box: [[4.6, "!"]],
  dance: [[0.5, "♪"], [1.5, "♪"], [2.5, "♪"], [3.5, "♪"]],
  juggle: [[4.05, "!"]],
  coffee: [[2.0, "!"]],
  hero: [[4.2, "heart"]],
  chop: [[2.9, "!"]],
  guitar: [[4.7, "heart"]],
  yarn: [[3.0, "!"]],
  umbrella: [[3.4, "!"]],
  gum: [[3.3, "!"]],
  laser: [[3.4, "?"]],
  lift: [[4.05, "!"]],
  ghost: [[1.8, "!"]],
  moon: [[4.3, "♪"]],
  balloon: [[3.9, "!"]],
  pancake: [[4.0, "heart"]],
  zap: [[1.6, "!"]],
  potion: [[2.2, "?"]],
  treasure: [[3.5, "!"], [4.4, "heart"]],
  lasso: [[2.6, "?"]],
  gift: [[2.4, "!"], [3.6, "heart"]],
  duel: [[4.0, "♪"]],
  search: [[3.0, "!"]],
};
// The marks that go up over his head during an act, and when.
const HAMMER_HITS = [0.9, 1.5, 2.1, 2.7];
// The last one is his thumb.
const SKATE_HOPS = [1.5, 3.4];
const [HANG_DROP, HANG_OUT] = [74.0, 20.0];
// How far below the edge, and beyond it, his feet are while he dangles (px).
const [HANG_FROM, HANG_UNTIL] = [0.9, 3.9];
const MUG_PUSHES = [1.5, 2.3, 3.0];
// When he nudges the mug; the last one sends it over.

// Where the mug of a "mug" act is, ``t`` seconds in: from his feet, the way he faces, and
// how solid. A nudge at a time, then over the edge.
function mugAt(t) {
  let x;
  x = 24.0;
  for (const [i, at] of [...MUG_PUSHES].entries()) {
    x += [6.0, 6.0, 14.0][i] * between(t, at - 0.15, at + 0.05);
  }
  const fall = t - MUG_PUSHES.at(-1) - 0.05;
  if (fall <= 0.0) {
    return [x, -7.5, Math.min(1.0, t / 0.3)];
  }
  return [x + 40.0 * fall, -7.5 + 500.0 * fall * fall, Math.max(0.0, 1.0 - Math.max(0.0, fall - 0.3) * 6.0)];
}

// The acts a `Rig` can put on, kept apart from the everyday business of being a cat.
class Shows {

  _pose(joints = {}) {
    return { ...STAND, ...joints };
  }

  // Puts a hand ("a" back, "f" front) at a place in the frame rather than off its shoulder.
  _at(pose, hand, x, y) {
    const side = Math.abs(pose.turn);
    const reach = 7.0 - 1.5 * side;
    const neck = pose.bx + pose.lean;
    const shoulderX = hand === "a" ? neck - reach : neck + reach - 1.0;
    const shoulderY = -pose.hip - pose.lift - 5.0;
    [pose[hand + "x"], pose[hand + "y"]] = [x - shoulderX, y - shoulderY];
  }

  // How much taller his hat makes him, for whatever lands on it.
  _crown() {
    return this.look.costume === null ? 0 : this.look.costume.crown;
  }

  // At work: a step back from it, a pencil behind his ear.
  _bench(joints = {}) {
    this.look.pencil = this.look.costume === null || this.look.costume.pencil;
    this.look.gaze = [1, 1];
    this.pace = 40.0;
    return this._pose({ turn: 0.7, bx: -5.0, lean: 1.0, lx: -10.0, rx: 0.0, ...joints });
  }

  // Three good ones on the nail, then one on the thumb. It takes a moment to arrive.
  _actHammer(pet, t) {
    let sunk, up, pose;
    const [look, last] = [this.look, HAMMER_HITS.at(-1)];
    const since = t - last;
    sunk = 0.0;
    up = 0.0;
    for (const [i, at] of [...HAMMER_HITS].entries()) {
      sunk += i < 3 ? 1.3 * between(t, at - 0.02, at + 0.02) : 0.0;
      up = Math.max(up, between(t, at - 0.42, at - 0.14) - between(t, at - 0.09, at));
    }
    look.put("nail", 20.0, -6.0 + sunk);
    look.put("stump", 20.0, 0.0);
    for (const at of HAMMER_HITS.slice(0, 3)) {
      if (0.0 <= t - at && t - at < 0.15) {
        look.sparkles.push([20, -12 + nearest(sunk), 2]);
      }
    }
    if (since < 0.35) {
      pose = this._bench({ hy: 0.6 - 1.2 * up });
      [look.over, look.mouth] = ["af", up > 0.0 ? "lick" : "smile"];
      if (since >= 0.0) {
        [look.eyes, look.mouth, look.gaze] = ["wide", "smile", [0, 0]];
      }
      this._at(pose, "a", 16.0, -9.0);
      this._at(pose, "f", 13.0, -11.0 - 12.0 * up);
      look.hold("f", "hammer", 0.0, 0.0, up > 0.45 ? 0 : 1);
      return pose;
    }
    const throb = Math.sin(t * 16.0) > 0.0 ? "thumb_big" : "thumb";
    [look.pencil, look.over, look.ears] = [true, "f", "back"];
    this.pace = 36.0;
    if (since < 1.7) {
      [look.eyes, look.mouth] = ["wince", "yawn"];
      const hop = Math.abs(Math.sin((since - 0.35) * 9.0));
      pose = this._pose({ bx: -5.0, lift: 6.0 * hop, hip: 4.0 + 1.5 * hop, lx: -9.0, rx: -1.0, ry: 3.0 * hop, ta: 30.0, tw: 20.0 });
      this._at(pose, "f", 9.0, -17.0 - 5.0 * hop);
    } else {
      [look.eyes, look.mouth] = ["sad", "o"];
      pose = this._pose({ bx: -5.0, hy: 0.6, lx: -10.0, rx: 0.0, ta: -30.0, tc: 6.0 });
      this._at(pose, "f", 6.0 + Math.sin(t * 5.0), -12.0);
    }
    look.hold("f", throb, 1.0, 1.0);
    return pose;
  }

  // Long strokes, and the shavings come off in curls. One of them has other plans.
  _actPlane(pet, t) {
    let pose;
    const look = this.look;
    look.put("bench", 21.0, 0.0);
    for (let i = 0; i < 5; i += 1) {
      const age = t - 0.75 - i * 0.65;
      if (age < 0.0) {
        continue;
      }
      if (i === 4) {
        const rise = Math.min(1.0, age / 0.8);
        look.put("curl", 22.0 - 25.0 * rise, -12.0 - (15.0 + this._crown()) * rise - 60.0 * rise * (1.0 - rise), 2);
      } else if (age < 0.7) {
        look.toss("curl", 24.0 + age * (6.0 + 4.0 * i), -13.0 - 30.0 * age + 65.0 * age * age, Math.trunc(age * 12.0));
      } else {
        look.put("curl_flat", 28.0 + 2.8 * i, 0.0, 2);
      }
    }
    if (t > 4.0) {
      look.put("plane", 14.0, -9.0);
      pose = this._bench({ turn: 0.0 });
      [look.eyes, look.mouth, look.gaze] = ["open", "grin", [0, -1]];
      return pose;
    }
    const stroke = t > 0.3 ? 0.5 - 0.5 * Math.cos((t - 0.3) / 0.65 * 2.0 * Math.PI) : 0.0;
    [look.mouth, look.over] = [stroke > 0.5 ? "lick" : "smile", "af"];
    pose = this._bench({ lean: 1.0 + 3.0 * stroke, hx: stroke, hip: 4.0 - 0.8 * stroke });
    const at = 13.0 + 10.0 * stroke;
    look.put("plane", at, -9.0);
    this._at(pose, "a", at - 3.0, -12.0);
    this._at(pose, "f", at + 2.0, -12.0);
    return pose;
  }

  // Out of a block of wood, chip by chip: himself.
  _actCarve(pet, t) {
    let pose, x, y;
    const look = this.look;
    look.put("stump", 21.0, 0.0);
    const stage = t < 1.7 ? 0 : t < 3.2 ? 1 : 2;
    look.put(["wood_0", "wood_1", "wood_2"][stage], 21.0, -6.0);
    if (t >= 4.3) {
      for (const [start, x, y] of [[4.3, 15, -21], [4.6, 28, -14], [4.9, 14, -10], [5.3, 27, -22]]) {
        if (0.0 <= t - start && t - start < 0.35) {
          look.sparkles.push([x, y, 2]);
        }
      }
      pose = this._bench({ turn: t < 5.0 ? 0.5 : 0.0, ax: -7.0, ay: -6.0, fx: 6.0, fy: -6.0 });
      [look.mouth, look.eyes, look.gaze] = [t < 5.0 ? "laugh" : "smirk", t < 5.0 ? "happy" : "open", [0, 0]];
      return pose;
    }
    const beat = t > 0.4 ? t * 3.0 : 0.0;
    const [u, count] = [beat - Math.floor(beat), Math.trunc(beat)];
    const swing = between(u, 0.2, 0.7) - between(u, 0.85, 1.0);
    const aim = -20.0 + 3.0 * mod(count, 4);
    [look.over, look.mouth] = ["af", "lick"];
    look.eyes = mod(count, 5) === 4 ? "half" : "open";
    pose = this._bench({ hy: 0.5 - swing });
    this._at(pose, "a", 9.0, aim + 6.0);
    this._at(pose, "f", 5.0, aim - 1.0 - 7.0 * swing);
    look.hold("a", "chisel", 5.0, -1.0);
    look.hold("f", "mallet", 0.0, 0.0, swing > 0.4 ? 0 : 1);
    if (count > 1) {
      for (let i = 0; i < 5; i += 1) {
        x = 15.0 - (4.0 + 5.0 * i) * u + 9.0 * i * u * mod(i, 2);
        y = aim + 5.0 - (16.0 + 4.0 * i) * u + 38.0 * u * u;
        look.bits.push([x, y, "nmoNn"[i]]);
        look.bits.push([x + 1.0, y, "nmoNn"[i]]);
      }
    }
    return pose;
  }

  // A cloud of dust with tools coming out of it, and then there is a birdhouse.
  _actBuild(pet, t) {
    let pose;
    const look = this.look;
    if (t < 0.7) {
      look.toss("hammer", 12.0, -16.0, Math.trunc(t * 14.0), 1);
      [look.mouth, look.over] = ["smirk", "f"];
      pose = this._bench({ bx: 0.0, lx: -5.0, rx: 5.0 });
      this._at(pose, "f", 12.0, -15.0);
      return pose;
    }
    if (t < 3.6) {
      this.pace = 50.0;
      const shake = Math.sin(t * 45.0);
      const fade = between(t, 0.7, 0.95) - between(t, 3.3, 3.6);
      look.smoke = Math.max(0.01, fade);
      const things = ["hammer", "block", "handsaw", "chisel", "mallet", "block", "handsaw", "hammer"];
      for (const [i, name] of [...things].entries()) {
        const age = t - 0.9 - i * 0.3;
        if (0.0 <= age && age < 0.8) {
          const side = mod(i, 2) === 0 ? 1.0 : -1.0;
          look.toss(name, side * (8.0 + 30.0 * age), -22.0 - 50.0 * age + 95.0 * age * age, Math.trunc(age * 14.0), 0);
        }
      }
      [look.eyes, look.mouth] = ["wide", "teeth"];
      return this._pose({ bx: shake, hx: -2.0 * shake, ax: -9.0, ay: -8.0 * shake, fx: 9.0, fy: 8.0 * shake });
    }
    look.put("birdhouse", 23.0, 0.0, 0);
    if (t < 4.6) {
      pose = this._bench({ turn: 0.0, ax: -8.0, ay: -6.0, fx: 8.0, fy: 1.0 });
      [look.mouth, look.gaze] = ["laugh", [0, 0]];
      return pose;
    }
    const out = between(t, 4.6, 4.8);
    const bob = Math.sin(t * 14.0) > 0.0 ? 1.0 : 0.0;
    look.put("bird", 23.0 - 5.0 * out, -14.0 - bob, 2);
    [look.mouth, look.eyes] = t < 5.0 ? ["o", "wide"] : ["laugh", "happy"];
    pose = this._bench({ turn: 0.8, lean: 0.0, tw: 20.0 });
    look.gaze = [1, -1];
    return pose;
  }

  // Measure twice, get slapped once.
  _actMeasure(pet, t) {
    let pose;
    const look = this.look;
    if (t < 2.15) {
      const length = 26.0 * between(t, 0.3, 1.3) * (1.0 - between(t, 2.0, 2.15));
      for (let i = 0; i < nearest(length); i += 1) {
        look.bits.push([13.0 + i, -10.0, "y"]);
        look.bits.push([13.0 + i, -9.0, mod(i, 4) === 0 ? "X" : "y"]);
      }
      look.bits.push([13.0 + length, -10.0, "E"]);
      look.bits.push([13.0 + length, -8.0, "E"]);
      look.bits.push([13.0 + length, -9.0, "E"]);
      pose = this._bench({ lean: 2.0 * between(t, 0.3, 1.3), hy: 1.0 });
      [look.eyes, look.mouth, look.over] = ["half", "lick", "f"];
      this._at(pose, "f", 9.0, -8.0);
      look.put("tape", 11.0, -6.0);
      return pose;
    }
    const since = t - 2.15;
    [look.pencil, look.band] = [true, "tape"];
    [look.ears, look.mouth] = ["back", since < 0.5 ? "yawn" : "wobble"];
    this.pace = 30.0;
    const wobble = Math.exp(-since * 1.6) * Math.sin(since * 20.0);
    const hit = 1.0 - between(since, 0.1, 0.6);
    for (let i = 0; i < 9; i += 1) {
      look.bits.push([15.0 + i, -19.0 + 2.5 * Math.sin(t * 9.0 - i * 0.6) * i / 8.0, "y"]);
      look.bits.push([15.0 + i, -18.0 + 2.5 * Math.sin(t * 9.0 - i * 0.6) * i / 8.0, "y"]);
    }
    pose = this._pose({ bx: -2.0 * hit, hx: -3.0 * hit + 2.0 * wobble, lean: -2.0 * hit, hip: 4.0 - hit, ax: -7.0, ay: 0.0, fx: 6.0, fy: 0.0, tw: 20.0 });
    if (since > 1.2) {
      look.over = "af";
      const pat = Math.sin(t * 10.0);
      this._at(pose, "a", -9.0, -17.0 + 1.5 * pat);
      this._at(pose, "f", 9.0, -17.0 - 1.5 * pat);
    }
    return pose;
  }

  // The bit jams, the drill does not, and something has to turn.
  _actDrill(pet, t) {
    const look = this.look;
    look.put("wood_0", 27.0, 0.0);
    if (t < 1.6) {
      const shake = t > 0.5 ? 0.6 * Math.sin(t * 60.0) : 0.0;
      const pose = this._bench({ lean: 1.0 + 2.0 * between(t, 0.5, 1.5), hx: shake });
      [look.over, look.mouth] = ["af", t > 0.5 ? "teeth" : "smile"];
      look.put("drill", 17.0 + shake, -7.0);
      this._at(pose, "a", 11.0, -10.0);
      this._at(pose, "f", 13.0 + shake, -8.0);
      if (t > 0.6) {
        for (let i = 0; i < 5; i += 1) {
          const u = mod(t * 3.5 + i * 0.2, 1.0);
          look.bits.push([21.0 - 9.0 * u, -11.0 - 7.0 * u * mod(i, 3) + 11.0 * u * u, "nmN"[mod(i, 3)]]);
        }
      }
      return pose;
    }
    if (t < 3.2) {
      this.pace = 60.0;
      const angle = (t - 1.6) * 21.0;
      look.put("drill", 17.0, -7.0 + (Math.sin(t * 50.0) > 0.0 ? 1.0 : 0.0));
      look.view = Math.cos(angle) < 0.0 ? "back" : "front";
      look.bare = true;
      [look.eyes, look.mouth, look.ears] = ["wide", "yawn", "back"];
      return this._pose({ bx: -3.0, turn: Math.sin(angle), lift: 2.0, hip: 5.0, ax: -9.0, ay: -3.0, fx: 9.0, fy: -3.0, lx: -8.0, rx: 2.0, ta: 8.0, tc: 0.0, tw: 2.0 });
    }
    look.put("drill", 17.0, 0.0);
    [look.eyes, look.mouth, look.ears] = ["dizzy", "wobble", "back"];
    const sway = Math.sin(t * 6.0);
    return this._pose({ bx: -3.0 + 2.0 * sway, hx: 2.0 * Math.sin(t * 6.0 - 0.8), hip: 3.0, lx: -9.0, rx: 3.0, ta: -30.0, tc: 2.0 });
  }

  // A sign, a puff of smoke, a log.
  _actNinja(pet, t) {
    const look = this.look;
    look.band = "ninja";
    for (const at of [0.8, 2.9]) {
      if (at - 0.08 <= t && t < at + 0.45) {
        look.smoke = between(t, at - 0.08, at + 0.05) - 0.95 * between(t, at + 0.1, at + 0.45);
      }
    }
    if (t < 0.8) {
      [look.over, look.mouth, look.eyes] = ["af", "smirk", "half"];
      const pose = this._pose({ hip: 3.4, lx: -6.0, rx: 6.0 });
      this._at(pose, "a", -1.5, -8.0);
      this._at(pose, "f", 1.5, -10.0);
      return pose;
    }
    if (t < 2.9) {
      look.view = "log";
      const peek = 1.6 < t && t < 1.9 || 2.0 < t && t < 2.7;
      [look.eyes, look.gaze] = [peek ? "open" : "shut", [t < 2.0 ? -1 : t < 2.35 ? 1 : 0, 0]];
      return this._pose({ bx: 1.35 < t && t < 1.55 ? Math.sin(t * 40.0) : 0.0 });
    }
    [look.mouth, look.eyes] = ["laugh", t > 3.3 ? "happy" : "open"];
    look.gaze = [0, 0];
    this.pace = 40.0;
    return this._pose({ hip: 3.0, lx: -8.0, rx: 7.0, ax: -8.0, ay: 1.0, fx: 8.0, fy: -9.0, tw: 14.0 });
  }

  // If it fits.
  _actBox(pet, t) {
    const look = this.look;
    if (t < 0.6) {
      [look.gaze, look.mouth] = [[0, -1], "o"];
      const fall = t / 0.6;
      look.put("carton", 0.0, -62.0 * (1.0 - fall * fall), 2);
      return this._pose({ hip: 4.0 - 2.0 * between(t, 0.4, 0.6) });
    }
    if (t < 4.6) {
      look.view = "box";
      this.pace = 30.0;
      const steps = between(t, 1.9, 2.1) - between(t, 3.5, 3.7);
      look.eyes = t < 0.9 || 1.6 < t && t < 1.75 || 4.2 < t && t < 4.3 ? "shut" : steps > 0.5 ? "wide" : "open";
      look.gaze = [t < 1.2 ? 0 : t < 1.6 ? -1 : t < 2.7 ? 1 : t < 3.6 ? -1 : 0, 0];
      const along = 1.9 < t && t < 3.5 ? 9.0 * Math.sin((t - 1.9) / 1.6 * 2.0 * Math.PI) : 0.0;
      return this._pose({ bx: along, lift: steps * 2.4 * Math.abs(Math.sin(t * 13.0)), ta: 10.0, tw: 18.0 });
    }
    const since = t - 4.6;
    this.pace = 40.0;
    [look.mouth, look.eyes] = ["laugh", since > 0.4 ? "happy" : "wide"];
    if (since < 0.9) {
      look.toss("carton", 14.0 * since, -14.0 - 110.0 * since + 40.0 * since * since, Math.trunc(since * 7.0));
    }
    const hop = Math.sin(Math.PI * Math.min(1.0, since / 0.5));
    return this._pose({ lift: 7.0 * hop, hip: 4.0 + 2.0 * hop, ax: -8.0, ay: -9.0, fx: 8.0, fy: -9.0, ta: 4.0, tc: 24.0, tu: 92.0, tw: 16.0 });
  }

  _actDance(pet, t) {
    const look = this.look;
    this.pace = 26.0;
    const down = between(t, 0.0, 0.4) - between(t, 4.6, 5.0);
    look.lights = 0.4 < t && t < 4.6 ? t : -1.0;
    const ball = -36.0 - 24.0 * (1.0 - down);
    look.put("ball", 0.0, ball, 0);
    for (let y = -ROWS; y < nearest(ball) - 8; y += 1) {
      look.bits.push([0.0, y, "E"]);
    }
    const beat = t * 4.0;
    const [step, side] = [mod(Math.trunc(beat), 16), mod(Math.trunc(beat), 2) === 0 ? 1.0 : -1.0];
    const bounce = Math.abs(Math.sin(beat * Math.PI));
    look.mouth = mod(step, 4) < 2 ? "grin" : "laugh";
    look.eyes = step >= 12 ? "happy" : "open";
    look.gaze = [Math.trunc(side), 0];
    if (step < 8) {
      const up = mod(step, 4) < 2;
      const pose = this._pose({ hip: 4.4 - 1.2 * bounce, bx: 1.5 * side, hx: -1.0 * side, turn: 0.35 * side, tw: 22.0, ax: up ? -7.0 : -8.0, ay: up ? 2.0 : -13.0, fx: up ? 8.0 : 7.0, fy: up ? -13.0 : 2.0 });
      pose[up ? "ry" : "ly"] = 1.6 * bounce;
      return pose;
    }
    if (step < 12) {
      const angle = beat * Math.PI / 2.0;
      look.view = Math.cos(angle) < -0.01 ? "back" : "front";
      look.bare = true;
      return this._pose({ turn: Math.sin(angle), hip: 5.0, ax: -8.0, ay: -3.0, fx: 8.0, fy: -3.0, lx: -3.0, rx: 3.0 });
    }
    return this._pose({ hip: 3.6 - 1.4 * bounce, bx: 2.5 * side, lean: -1.5 * side, hx: 1.5 * side, ax: 5.0, ay: -1.0 + 3.0 * side, fx: -5.0, fy: -1.0 - 3.0 * side, lx: -6.0, rx: 6.0, tw: 24.0 });
  }

  // Backwards, twice, tail and all.
  _actFlip(pet, t) {
    const look = this.look;
    if (t < 0.35) {
      [look.gaze, look.mouth] = [[0, -1], "smirk"];
      return this._pose({ hip: 4.0 - 2.4 * between(t, 0.0, 0.25), hy: 1.0, ax: -7.0, ay: 3.0, fx: 6.0, fy: 3.0 });
    }
    if (t < 1.25) {
      const u = (t - 0.35) / 0.9;
      this.pace = 60.0;
      look.quarter = Math.trunc(u * 8.0);
      [look.eyes, look.mouth] = ["happy", "laugh"];
      return this._pose({ lift: 88.0 * u * (1.0 - u), hip: 3.0, ax: 2.0, ay: 4.0, fx: -1.0, fy: 4.0, lx: -4.0, ly: 2.0, rx: 4.0, ry: 2.0, ta: 2.0, tc: 24.0, tu: 100.0, tw: 2.0 });
    }
    const since = t - 1.25;
    this.pace = 40.0;
    const sink = 1.0 - between(since, 0.05, 0.3);
    [look.mouth, look.eyes] = ["grin", "open"];
    for (const [x, y] of [[-20, -24], [20, -26], [18, -8]]) {
      if (0.1 < since && since < 0.45) {
        look.sparkles.push([x, y, 2]);
      }
    }
    return this._pose({ hip: 4.0 - 2.4 * sink, hy: 2.0 * sink, ax: -8.0, ay: -8.0, fx: 8.0, fy: -8.0, lx: -6.0, rx: 6.0, tw: 14.0 });
  }

  // A hammer, a saw and a block. What could go wrong.
  _actJuggle(pet, t) {
    const look = this.look;
    if (t < 4.0) {
      [look.over, look.mouth] = ["af", mod(t, 1.4) < 0.7 ? "laugh" : "grin"];
      this.pace = 45.0;
      const low = [0.0, 0.0];
      for (const [i, name] of [...["hammer", "block", "handsaw"]].entries()) {
        const phase = t * 1.5 + i * 2.0 / 3.0;
        const [throw_, u] = [Math.trunc(phase), phase - Math.floor(phase)];
        const side = mod(throw_, 2) === 0 ? -1.0 : 1.0;
        const high = 4.0 * u * (1.0 - u);
        const x = side * 13.0 * (1.0 - 2.0 * u);
        if (t > 0.4) {
          look.toss(name, x, -14.0 - 28.0 * high, Math.trunc(phase * 4.0));
        }
        const hand = side < 0.0 ? 0 : 1;
        low[hand] = Math.max(low[hand], 1.0 - 3.0 * u);
      }
      const at = mod(t * 1.5, 1.0);
      look.gaze = [at < 0.33 ? -1 : at < 0.66 ? 0 : 1, -1];
      const pose = this._pose({ hip: 4.0 - 0.5 * low[0], hx: 0.5 * Math.sin(t * 9.4), tw: 12.0 });
      this._at(pose, "a", -13.0, -10.0 - 2.0 * low[0]);
      this._at(pose, "f", 13.0, -10.0 - 2.0 * low[1]);
      return pose;
    }
    const since = t - 4.0;
    const hit = 1.0 - between(since, 0.05, 0.4);
    [look.eyes, look.mouth, look.ears] = [since < 0.35 ? "wince" : "dizzy", "wobble", "back"];
    look.toss("block", 14.0 * since, -34.0 - this._crown() - 30.0 * since + 75.0 * since * since, Math.trunc(since * 8.0));
    look.put("hammer", -20.0, 0.0, 0);
    look.put("handsaw", 24.0, 0.0, 0);
    return this._pose({ hip: 4.0 - 2.0 * hit, hy: 2.0 * hit, hx: 1.4 * Math.sin(t * 7.0), ax: -4.0, ay: 3.0, fx: 4.0, fy: 3.0, ta: -20.0, tc: 6.0 });
  }

  // One sip.
  _actCoffee(pet, t) {
    const look = this.look;
    look.bareheaded = t < 1.9;
    if (t < 1.9) {
      const sip = between(t, 0.5, 0.8) - between(t, 1.5, 1.8);
      look.over = "f";
      [look.eyes, look.mouth] = sip > 0.6 ? ["shut", "o"] : ["open", "smile"];
      const pose = this._pose({ turn: 0.3, hy: -0.8 * sip });
      this._at(pose, "f", 13.0 - 6.0 * sip, -8.0 - 4.0 * sip);
      look.hold("f", "cup", 1.0, 0.0);
      if (sip < 0.3) {
        look.put("steam", 14.0 + (Math.sin(t * 9.0) > 0.0 ? 1.0 : 0.0), -14.0, 2);
      }
      return pose;
    }
    if (t < 2.3) {
      [look.eyes, look.mouth, look.gaze] = ["wide", "smile", [0, 0]];
      return this._pose({ hip: 5.0, hy: -1.0, ta: 80.0, tc: 0.0, tw: 0.0, ax: -3.0, fx: 3.0 });
    }
    if (t < 4.7) {
      [this.pace, this.swaySpeed] = [60.0, 40.0];
      [look.eyes, look.mouth, look.twitch] = ["wide", "teeth", Math.sin(t * 50.0) > 0.0];
      look.gaze = [0, 0];
      const [run, shake] = [t * 5.0, mod(Math.trunc(t * 20.0), 2) === 0 ? 1.0 : -1.0];
      const [front, back] = [footAt(run, 6.0, 4.0), footAt(run + 0.5, 6.0, 4.0)];
      for (let i = 0; i < 4; i += 1) {
        const reach = 4 + mod(i * 3 + Math.trunc(t * 20.0), 5);
        for (let j = 0; j < reach; j += 1) {
          look.bits.push([-21.0 - j, -6.0 - 6.0 * i, "U"]);
          look.bits.push([19.0 + j, -4.0 - 6.0 * i, "U"]);
        }
      }
      return this._pose({ hip: 4.0, hx: shake, bx: 0.6 * shake, rx: front[0], ry: front[1], lx: back[0], ly: back[1], ax: -6.0, ay: -4.0 * shake, fx: 6.0, fy: 4.0 * shake, ta: 60.0, tc: 4.0, tw: 20.0 });
    }
    [look.eyes, look.mouth] = ["happy", "grin"];
    return this._pose({ hip: 3.4 });
  }

  // On a board he made himself. The core rolls him along; here he rides it.
  _actSkate(pet, t) {
    let hop, spin;
    const look = this.look;
    this.pace = 30.0;
    const rolling = between(t, 0.3, 0.6) - between(t, 4.9, 5.2);
    [hop, spin] = [0.0, -1];
    for (const at of SKATE_HOPS) {
      const u = (t - at) / 0.75;
      if (0.0 < u && u < 1.0) {
        [hop, spin] = [4.0 * u * (1.0 - u), Math.trunc(u * 4.0)];
      }
    }
    if (spin >= 0) {
      look.toss("board", 0.0, -2.5 - 9.0 * hop, mod(spin, 2) * 2, 0);
    } else {
      look.put("board", 0.0, 0.0, 0);
    }
    if (rolling > 0.5 && hop === 0.0) {
      for (let i = 0; i < 3; i += 1) {
        look.bits.push([-16.0 - mod(t * 40.0 + i * 5.0, 12.0), -2.0 - i * 5.0, "U"]);
      }
    }
    [look.mouth, look.gaze] = [hop > 0.0 ? "laugh" : "grin", [1, 0]];
    look.eyes = hop > 0.3 ? "happy" : "open";
    const balance = Math.sin(t * 7.0);
    return this._pose({ turn: 0.8 * rolling, lift: 4.0 + 15.0 * hop, hip: 3.4 - 0.8 * rolling + 1.4 * hop, lean: -1.0 + 2.0 * hop, lx: -7.0, rx: 7.0, ax: -8.0, ay: -2.0 + balance - 4.0 * hop, fx: 8.0, fy: -2.0 - balance - 4.0 * hop, ta: 12.0, tc: 6.0, tw: 14.0 });
  }

  // Is it a bird?
  _actHero(pet, t) {
    const look = this.look;
    [look.cape, look.wind] = [t, 0.35];
    if (t < 1.1) {
      [look.mouth, look.gaze] = ["smirk", [1, -1]];
      return this._pose({ turn: 0.5, hip: 4.8, ax: 1.0, ay: 4.0, ab: 5.0, fx: -1.0, fy: 4.0, fb: -5.0 });
    }
    if (t < 4.0) {
      const up = between(t, 1.2, 1.7) - between(t, 3.6, 4.0);
      look.wind = 0.35 + 0.6 * up;
      [this.pace, look.over] = [24.0, "f"];
      [look.mouth, look.gaze] = ["laugh", [1, -1]];
      const drift = Math.sin(t * 3.0);
      for (let i = 0; i < 4; i += 1) {
        const fall = mod(t * 45.0 + i * 13.0, 40.0);
        if (up > 0.8) {
          for (let j = 0; j < 4; j += 1) {
            look.bits.push([-18.0 + 13.0 * i, -46.0 + fall + j, "u"]);
          }
        }
      }
      const pose = this._pose({ turn: 0.7, lift: (15.0 + 2.0 * drift) * up, hip: 5.0 + up, lean: 1.5, lx: -7.0 * up - 2.0, ly: 1.0, rx: 1.0, ry: 2.0 * up, ax: -3.0, ay: 4.0, ta: -20.0, tc: 6.0, tw: 16.0 });
      Object.assign(pose, { fx: 5.0, fy: -20.0 * up });
      return pose;
    }
    const since = t - 4.0;
    this.pace = 40.0;
    const sink = 1.0 - between(since, 0.25, 0.6);
    [look.mouth, look.eyes] = ["grin", "open"];
    return this._pose({ turn: 0.4, hip: 4.0 - 2.2 * sink, hy: 1.5 * sink, lx: -8.0, rx: 7.0, ax: -7.0, ay: 0.0, fx: sink > 0.5 ? 2.0 : 1.0, fy: 5.0 });
  }
}
return { ACTS, COSTUME_ACTS, LOVES, ROLLS, CUES, HAMMER_HITS, SKATE_HOPS, HANG_DROP, HANG_OUT, HANG_FROM, HANG_UNTIL, MUG_PUSHES, mugAt, Shows };
})();
const stunts = (() => {
// Generated from ../../python/desktop_pet/amir/stunts.py by scripts/rig_to_js.py: edit that.
// More of his acts: the second helping of nonsense, and the one thing each costume is for.

const { mod } = helpers;
const { Shows } = acts;
const { between, nearest } = stage;


// Acts, written like the ones in acts.py.
class Stunts extends Shows {

  _confetti(t, x, y) {
    for (let i = 0; i < 14; i += 1) {
      const across = 26.0 * Math.sin(i * 2.4);
      const up = 30.0 + 9.0 * Math.sin(i * 5.1);
      const side = across > 0.0 ? 15.0 : -15.0;
      this.look.bits.push([x + side + across * t, Math.min(-1.0, y - up * t + 42.0 * t * t), "ryagp"[mod(i, 5)]]);
    }
  }

  // Timber.
  _actChop(pet, t) {
    let up, shake, pose;
    const look = this.look;
    const hits = [0.9, 1.6, 2.3];
    if (t < 2.9) {
      [up, shake] = [0.0, 0.0];
      for (const at of hits) {
        up = Math.max(up, between(t, at - 0.5, at - 0.15) - between(t, at - 0.1, at));
        if (0.0 <= t - at && t - at < 0.3) {
          shake = Math.sin((t - at) * 60.0);
          for (let i = 0; i < 5; i += 1) {
            const u = (t - at) / 0.3;
            look.bits.push([17.0 - (3.0 + 3.0 * i) * u, -7.0 - 8.0 * u * mod(i, 3) + 8.0 * u * u, "nmN"[mod(i, 3)]]);
          }
        }
      }
      look.put("tree", 21.0 + shake, 0.0, 0);
      [look.over, look.mouth] = ["f", up > 0.5 ? "teeth" : "grin"];
      pose = this._bench({ lean: 2.5 - 4.0 * up, hy: 0.5 - up });
      this._at(pose, "f", 10.0 - 8.0 * up, -8.0 - 12.0 * up);
      look.hold("f", "axe", 0.0, 0.0, up > 0.4 ? 0 : 1);
      return pose;
    }
    const fall = between(t, 2.9, 3.7);
    if (fall < 0.5) {
      look.put("tree", 21.0 + 4.0 * fall, 0.0, 0);
    } else {
      look.toss("tree", 27.0, -8.0, 1, 0);
    }
    look.put("tree_stump", 20.0, 0.0);
    [look.mouth, look.eyes, look.gaze] = [t < 3.7 ? "yawn" : "laugh", t < 3.9 ? "open" : "happy", [1, 0]];
    const jolt = t > 3.6 ? 1.0 - between(t, 3.7, 4.1) : 0.0;
    look.over = t < 3.7 ? "af" : "";
    pose = this._bench({ lift: 3.0 * jolt, ax: -7.0, ay: -7.0, fx: 7.0, fy: -7.0 });
    if (t < 3.7) {
      this._at(pose, "a", -11.0, -13.0);
      this._at(pose, "f", 7.0, -13.0);
    }
    return pose;
  }

  // Solo. He made the guitar, of course.
  _actGuitar(pet, t) {
    const look = this.look;
    this.pace = 40.0;
    const wild = t > 2.4;
    const [strum, nod] = [Math.sin(t * (wild ? 26.0 : 13.0)), Math.abs(Math.sin(t * (wild ? 9.0 : 6.5)))];
    look.eyes = wild ? "shut" : mod(t, 2.0) > 1.2 ? "happy" : "open";
    look.mouth = wild && mod(t, 1.0) < 0.6 ? "yawn" : wild ? "teeth" : "grin";
    look.over = "af";
    look.put("guitar", 3.0, -3.0 + (nod < 0.5 ? 0.0 : 1.0));
    for (let i = 0; i < 3; i += 1) {
      const u = mod(t * 0.9 + i / 3.0, 1.0);
      if (t > 0.4) {
        look.put("note", 20.0 + 6.0 * Math.sin(i * 2.0 + t), -16.0 - 20.0 * u, 2);
      }
    }
    const pose = this._pose({ hip: 4.5 - 1.5 * nod, hy: 2.0 * nod, hx: Math.sin(t * 4.0), lean: wild ? -1.0 : 0.0, lx: -7.0, rx: 7.0, ry: wild ? 2.0 * nod : 0.0, tw: 24.0 });
    this._at(pose, "a", -3.0, -6.0 + 1.6 * strum);
    this._at(pose, "f", 13.0 + 1.5 * Math.sin(t * 5.0), -11.0);
    return pose;
  }

  // The sea comes to him.
  _actSurf(pet, t) {
    const look = this.look;
    const sea = between(t, 0.0, 0.9) - between(t, 4.6, 5.4);
    [this.pace, this.swaySpeed] = [24.0, 5.0];
    for (let x = -40; x < 40; x += 1) {
      const top = 9.0 * sea + 2.0 * sea * Math.sin(x * 0.22 + t * 6.0) + 5.0 * sea * Math.exp(-(((x + 30.0) / 9.0) ** 2));
      for (let y = 1; y < nearest(top) + 1; y += 1) {
        const foam = y >= nearest(top) - (Math.sin(x * 0.9 + t * 8.0) > 0.2 ? 1 : 0);
        look.bits.push([x, -y, foam ? "u" : Math.sin(x * 0.4 + t * 5.0 + y) > 0.6 ? "A" : "a"]);
      }
    }
    for (let i = 0; i < 6; i += 1) {
      const u = mod(t * 1.6 + i / 6.0, 1.0);
      if (sea > 0.8) {
        look.bits.push([-18.0 - 12.0 * u, -10.0 - 14.0 * u * (1.0 + 0.3 * mod(i, 3)) + 18.0 * u * u, "u"]);
      }
    }
    const rock = Math.sin(t * 6.0);
    look.put("surfboard", 0.0, -10.5 * sea - rock, 1);
    [look.mouth, look.eyes] = ["laugh", mod(t, 2.0) > 1.4 ? "happy" : "open"];
    look.gaze = [1, 0];
    return this._pose({ turn: 0.8, lift: 12.0 * sea + rock, hip: 2.8, lean: 1.5 * rock, hx: -rock, lx: -7.0, rx: 7.0, ax: -8.0, ay: -4.0 + 2.0 * rock, fx: 8.0, fy: -4.0 - 2.0 * rock, ta: 20.0, tc: 8.0, tw: 20.0 });
  }

  // Pat, pat, pat - and then it has him.
  _actYarn(pet, t) {
    const look = this.look;
    if (t < 3.0) {
      const hop = mod(t * 1.5, 1.0);
      const away = 6.0 * Math.sin(Math.PI * hop);
      look.toss("yarn", 19.0 + away, -4.5, Math.trunc(t * 9.0), 1);
      for (let i = 0; i < nearest(12.0 + away); i += 1) {
        look.bits.push([7.0 + i, -1.0 - (Math.sin(i * 0.9) > 0.3 ? 1.0 : 0.0), "p"]);
      }
      [look.eyes, look.mouth, look.gaze] = ["wide", hop < 0.4 ? "laugh" : "smile", [1, 1]];
      [this.pace, look.ears] = [40.0, hop < 0.2 ? "twitch" : "up"];
      const low = between(hop, 0.75, 0.98) - between(hop, 0.0, 0.2) + (hop < 0.2 ? 1.0 : 0.0);
      return this._pose({ turn: 0.9, hip: 2.4, bx: -3.0, lean: 2.0, hy: 1.0, lx: -9.0, rx: 1.0, ax: 5.0, ay: 4.0, fx: 8.0 + 2.0 * low, fy: -4.0 + 8.0 * low, ta: 30.0, tc: 10.0, tw: 24.0 });
    }
    look.wrap = "p";
    const struggle = mod(t, 0.9) < 0.5 ? Math.sin(t * 24.0) : 0.0;
    [look.eyes, look.mouth] = mod(t, 0.9) < 0.5 ? ["wince", "teeth"] : ["open", "wobble"];
    [look.gaze, look.ears] = [[0, 0], "back"];
    look.toss("yarn", 22.0, -4.5, 0, 1);
    this.pace = 50.0;
    return this._pose({ bx: struggle, hx: -struggle, hip: 3.0, ax: 3.0, ay: 3.0, fx: -3.0, fy: 3.0, lx: -3.0, rx: 3.0, tw: 10.0 });
  }

  // A cloud of his very own.
  _actUmbrella(pet, t) {
    let pose;
    const look = this.look;
    const come = between(t, 0.0, 0.6) - between(t, 4.4, 5.0);
    const x = -40.0 + 40.0 * between(t, 0.0, 0.6) + 45.0 * between(t, 4.4, 5.0);
    look.put("cloud", x, -48.0, 0);
    const openUp = 1.5 < t && t < 3.4;
    if (come > 0.9) {
      for (let i = 0; i < 14; i += 1) {
        const u = mod(t * 2.2 + i * 0.37, 1.0);
        const [column, floor] = [-13.0 + mod(i * 11, 27), openUp ? -40.0 : -28.0];
        const y = -47.0 + 46.0 * u;
        if (y < floor || Math.abs(column) > 16.0) {
          look.bits.push([column, y, "a"]);
          look.bits.push([column, y + 1.0, "a"]);
        }
      }
    }
    if (t < 1.5) {
      const wet = t > 0.7;
      [look.eyes, look.mouth, look.ears] = wet ? ["sad", "wobble", "droop"] : ["open", "o", "up"];
      look.gaze = [0, wet ? 0 : -1];
      return this._pose({ hy: wet ? 1.0 : 0.0, ta: wet ? -40.0 : 0.0, tc: 2.0, tw: 3.0 });
    }
    look.over = "f";
    if (openUp) {
      [look.mouth, look.eyes] = ["smirk", "open"];
      pose = this._pose({ tw: 10.0 });
      this._at(pose, "f", 13.0, -14.0);
      look.hold("f", "umbrella", 0.0, 0.0);
      return pose;
    }
    [look.mouth, look.eyes, look.ears] = ["teeth", "half", "back"];
    pose = this._pose({ hx: t < 3.9 ? Math.sin(t * 30.0) : 0.0, ta: -20.0 });
    this._at(pose, "f", 13.0, -14.0);
    look.hold("f", "umbrella_out", 0.0, 0.0);
    return pose;
  }

  // There is a red dot. There is nothing else.
  _actLaser(pet, t) {
    let x, y, pose;
    const look = this.look;
    this.pace = 45.0;
    if (t < 3.4) {
      [x, y] = [24.0 * Math.sin(t * 3.1), -1.0 - 14.0 * Math.max(0.0, Math.sin(t * 2.3 + 1.0))];
      const side = x > 0.0 ? 1.0 : -1.0;
      const swipe = Math.sin(t * 15.0) > 0.0 ? 1.0 : 0.0;
      [look.eyes, look.mouth, look.gaze] = ["wide", swipe > 0.0 ? "laugh" : "smile", [Math.trunc(side), y > -6.0 ? 1 : 0]];
      pose = this._pose({ turn: 0.8 * side, bx: x * 0.25, hip: 2.6 + 2.0 * swipe, lean: 1.5 * side, hx: side, lift: 2.0 * swipe, lx: -6.0 + x * 0.25, rx: 6.0 + x * 0.25, ta: 30.0, tw: 26.0 });
      const hand = side > 0.0 ? "f" : "a";
      look.over = hand;
      this._at(pose, hand, x * 0.8, Math.min(-4.0, y - 6.0 + 6.0 * swipe));
    } else {
      [x, y] = [0.0, -17.0];
      [look.eyes, look.mouth, look.gaze] = ["wide", "smile", [0, 1]];
      if (t > 4.1) {
        [look.eyes, look.mouth, look.ears] = ["wince", "wobble", "back"];
      }
      pose = this._pose({ hip: 3.4, tw: 2.0 });
      if (t > 4.0) {
        look.over = "f";
        this._at(pose, "f", 1.0, -15.0);
      }
    }
    for (const dx of [0, 1]) {
      for (const dy of [0, 1]) {
        look.bits.push([x + dx, Math.min(-1.0, y + dy), "r"]);
      }
    }
    return pose;
  }

  // Personal best.
  _actLift(pet, t) {
    const look = this.look;
    look.over = "af";
    if (t < 3.6) {
      const up = 0.45 * between(t, 0.6, 1.1) + 0.55 * between(t, 1.9, 2.5);
      const shake = Math.sin(t * 55.0) * (up > 0.2 ? 0.7 : 0.0);
      [look.eyes, look.mouth, look.ears] = t < 2.6 ? ["wince", "teeth", "back"] : ["happy", "laugh", "up"];
      look.red = 1.1 < t && t < 2.5;
      const high = -4.0 - 32.0 * up;
      const pose = this._pose({ hip: 2.0 + 2.4 * up, hx: 0.4 * shake, bx: 0.4 * shake, lx: -8.0, rx: 8.0, ta: -20.0, tw: 4.0 });
      this._at(pose, "a", -14.0, high);
      this._at(pose, "f", 14.0, high + shake);
      look.put("barbell", 0.0, high + 4.0, 1);
      return pose;
    }
    const since = t - 3.6;
    look.put("barbell", 0.0, Math.min(0.0, -32.0 + 130.0 * since * since), 1);
    const jump = 0.45 < since && since < 0.9 ? Math.max(0.0, Math.sin((since - 0.45) * 7.0)) : 0.0;
    [look.eyes, look.mouth] = since < 0.9 ? ["wide", "o"] : ["open", "grin"];
    this.pace = 40.0;
    return this._pose({ lift: 8.0 * jump, hip: 4.0, ax: -7.0, ay: -4.0, fx: 7.0, fy: -4.0, lx: -7.0, rx: 7.0 });
  }

  // Blows a bubble. Then the bubble has a go.
  _actGum(pet, t) {
    const look = this.look;
    look.bareheaded = true;
    if (t < 0.8) {
      look.mouth = mod(Math.trunc(t * 10.0), 2) === 0 ? "wobble" : "smile";
      return this._pose({ hy: 0.5 * Math.sin(t * 20.0) });
    }
    if (t < 3.3) {
      const size = 2.0 + 9.0 * between(t, 0.8, 2.4);
      look.balloon = [0.0, -13.0 + size * 0.45, size, "B"];
      [look.eyes, look.mouth] = [t > 1.8 ? "wide" : "half", "o"];
      const up = between(t, 1.9, 3.0);
      const kick = Math.sin(t * 12.0);
      return this._pose({ lift: 15.0 * up, hip: 5.0, ax: -7.0, ay: 1.0 + 2.0 * kick * up, fx: 7.0, fy: 1.0 - 2.0 * kick * up, ly: Math.max(0.0, 2.0 * kick) * up, ry: Math.max(0.0, -2.0 * kick) * up, ta: -20.0, tw: 16.0 });
    }
    const since = t - 3.3;
    this.pace = 30.0;
    look.splat = true;
    [look.eyes, look.mouth, look.ears] = [since < 0.4 ? "wide" : "half", "smile", "back"];
    const down = 1.0 - between(since, 0.0, 0.3);
    return this._pose({ lift: 14.0 * down, hip: 4.0 - 1.5 * (1.0 - between(since, 0.3, 0.6)), ax: -5.0, ay: 2.0, fx: 5.0, fy: 2.0 });
  }

  // Very frightening. Mind the ears.
  _actGhost(pet, t) {
    const look = this.look;
    if (t < 0.7) {
      look.put("sheet", 0.0, -62.0 * (1.0 - between(t, 0.0, 0.7)), 2);
      [look.gaze, look.mouth] = [[0, -1], "smirk"];
      return this._pose();
    }
    if (t < 3.9) {
      look.view = "ghost";
      const boo = 1.8 < t && t < 2.6;
      look.eyes = boo ? "wide" : "open";
      look.gaze = [boo ? 0 : Math.sin(t * 2.4) > 0.0 ? 1 : -1, 0];
      return this._pose({ lift: 3.0 + 2.0 * Math.sin(t * 3.0) + (boo ? 7.0 : 0.0), bx: 6.0 * Math.sin(t * 1.9), ta: 0.0, tw: 22.0 });
    }
    look.toss("sheet", 30.0 * (t - 3.9), -20.0 - 60.0 * (t - 3.9) + 90.0 * (t - 3.9) ** 2, Math.trunc((t - 3.9) * 6.0));
    [look.mouth, look.eyes] = ["laugh", "happy"];
    return this._pose({ ax: -8.0, ay: -7.0, fx: 8.0, fy: -7.0, tw: 16.0 });
  }

  _actPogo(pet, t) {
    const look = this.look;
    this.pace = 50.0;
    const going = between(t, 0.2, 0.6) - between(t, 3.9, 4.2);
    const u = mod(t * 1.9, 1.0);
    const high = 4.0 * u * (1.0 - u) * going * (8.0 + 8.0 * between(t, 1.0, 3.0));
    const press = 2.0 * going * (1.0 - Math.min(1.0, high / 4.0));
    look.put("pogo", 0.0, -high, 1);
    look.over = "af";
    [look.mouth, look.eyes] = [high > 4.0 ? "laugh" : "teeth", high > 9.0 ? "happy" : "open"];
    const pose = this._pose({ lift: 5.0 + high - press, hip: 3.4, lx: -3.0, rx: 3.0, hy: 0.5 * press, ta: -30.0 + 5.0 * high, tc: 8.0, tw: 8.0 });
    this._at(pose, "a", -6.0, -11.0 - high + press);
    this._at(pose, "f", 6.0, -11.0 - high + press);
    return pose;
  }

  // One small step, very slowly.
  _actMoon(pet, t) {
    const look = this.look;
    for (let i = 0; i < 12; i += 1) {
      if (Math.sin(t * 3.0 + i * 1.9) > -0.2) {
        look.bits.push([mod(i * 29, 78) - 39.0, -58.0 + mod(i * 17, 34), mod(i, 4) === 0 ? "y" : "u"]);
      }
    }
    this.pace = 14.0;
    if (t < 3.8) {
      const u = mod(t / 1.9, 1.0);
      const high = 4.0 * u * (1.0 - u);
      [look.mouth, look.gaze] = [high > 0.6 ? "o" : "grin", [1, -1]];
      const drift = Math.sin(t * 2.0);
      return this._pose({ turn: 0.5, lift: 17.0 * high, hip: 5.0, ax: -7.0, ay: -3.0 + 2.0 * drift, fx: 7.0, fy: -3.0 - 2.0 * drift, lx: -6.0, ly: 3.0 * high, rx: 5.0, ry: 1.0 * high, ta: 0.0, tc: 8.0, tw: 20.0 });
    }
    look.put("flag", 24.0, -14.0 * (1.0 - between(t, 3.8, 4.1)), 0);
    [look.mouth, look.over] = ["grin", "f"];
    const pose = this._pose({ turn: 0.3, hip: 4.6 });
    this._at(pose, "f", 9.0, -23.0);
    return pose;
  }

  _actBalloon(pet, t) {
    let pose;
    const look = this.look;
    look.bareheaded = true;
    if (t < 1.7) {
      const size = 1.5 + 6.5 * between(t, 0.3, 1.6);
      const puff = Math.sin(t * 9.0);
      look.balloon = [12.0 + size * 0.7, -15.0, size, "r"];
      [look.over, look.mouth, look.eyes] = ["f", "o", puff > 0.0 ? "wince" : "half"];
      pose = this._pose({ turn: 0.5, hx: 0.5 * puff, hy: 0.4 * puff });
      this._at(pose, "f", 11.0, -14.0);
      return pose;
    }
    if (t < 3.9) {
      const up = between(t, 1.7, 2.6);
      const [sway, lift] = [Math.sin(t * 3.0), 13.0 * up];
      look.balloon = [12.0 + 2.0 * sway, -36.0 - lift * 0.9, 8.0, "r"];
      for (let i = 0; i < 9; i += 1) {
        look.bits.push([12.0 + 2.0 * sway * (1.0 - i / 9.0), -28.0 - lift + i, "E"]);
      }
      [look.over, look.mouth, look.eyes] = ["f", "laugh", t > 2.8 ? "happy" : "wide"];
      const kick = Math.sin(t * 10.0);
      pose = this._pose({ lift: lift, hip: 6.0, bx: sway, lx: -3.0 + kick, rx: 3.0 + kick, ly: Math.max(0.0, kick), ry: Math.max(0.0, -kick), ax: -7.0, ay: 0.0, ta: -20.0, tc: 12.0 });
      this._at(pose, "f", 12.0, -20.0 - lift);
      return pose;
    }
    const since = t - 3.9;
    if (since < 0.3) {
      for (let i = 0; i < 10; i += 1) {
        const angle = i * 0.63;
        look.bits.push([12.0 + (8.0 + 30.0 * since) * Math.cos(angle), -48.0 + (8.0 + 30.0 * since) * Math.sin(angle), "r"]);
      }
    }
    const fall = Math.max(0.0, 13.0 - 160.0 * since * since);
    const flat = fall <= 0.0 ? 1.0 - between(since, 0.5, 0.9) : 0.0;
    [look.eyes, look.mouth, look.ears] = fall > 0.0 ? ["wide", "yawn", "up"] : since < 1.2 ? ["dizzy", "wobble", "back"] : ["open", "grin", "up"];
    this.pace = 60.0;
    return this._pose({ lift: fall, hip: 4.0 - 2.4 * flat, hy: 2.0 * flat, ax: -8.0, ay: fall > 0.0 ? -6.0 : 2.0, fx: 8.0, fy: fall > 0.0 ? -6.0 : 2.0, lx: -7.0, rx: 7.0 });
  }

  // Two perfect flips. Then the third.
  _actPancake(pet, t) {
    let pose;
    const [look, crown] = [this.look, this._crown()];
    look.bareheaded = true;
    const [u, count] = [mod(t / 1.1, 1.0), Math.trunc(t / 1.1)];
    look.over = "f";
    this.pace = 45.0;
    if (t < 3.3) {
      const toss = between(u, 0.0, 0.12) - between(u, 0.15, 0.4);
      pose = this._pose({ turn: 0.4, hy: -0.5 * toss, bx: -2.0 });
      this._at(pose, "f", 10.0, -9.0 - 4.0 * toss);
      look.hold("f", "pan", 7.0, 0.0);
      const air = Math.max(0.0, (u - 0.1) / 0.9);
      const high = 4.0 * air * (1.0 - air) * (count === 2 ? 24.0 + crown : 20.0);
      const along = 17.0 - (count === 2 ? 15.0 * between(air, 0.3, 0.9) : 0.0);
      const drop = count === 2 ? (15.0 + crown) * between(air, 0.6, 1.0) : 0.0;
      if (high > 3.0) {
        look.toss("pancake", along, -11.0 - high - drop, mod(Math.trunc(air * 6.0), 2) * 2);
      } else {
        look.put("pancake", along, -9.0 - drop, 2);
      }
      [look.gaze, look.mouth] = [[count < 2 ? 1 : 0, -1], high > 8.0 ? "laugh" : "grin"];
      return pose;
    }
    look.put("pancake_hat", 0.0, -23.0 - crown, 2);
    [look.eyes, look.mouth] = t < 3.9 ? ["wide", "smile"] : ["happy", "lick"];
    look.gaze = [0, t < 3.9 ? 0 : -1];
    pose = this._pose();
    this._at(pose, "f", 10.0, -8.0);
    look.hold("f", "pan", 7.0, 0.0);
    return pose;
  }

  // Have you tried turning it off first?
  _actZap(pet, t) {
    const look = this.look;
    look.put("fusebox", 24.0, -5.0);
    if (t < 1.6) {
      const twist = Math.sin(t * 9.0);
      [look.over, look.mouth, look.eyes] = ["f", "lick", "half"];
      const pose = this._bench({ turn: 0.7 });
      look.gaze = [1, 0];
      this._at(pose, "f", 14.0, -13.0 + 1.5 * twist);
      look.hold("f", "wrench", 0.0, 0.0, 1);
      return pose;
    }
    if (t < 3.0) {
      const flick = mod(Math.trunc(t * 16.0), 2) === 0;
      look.tint = flick ? "y" : "";
      [look.eyes, look.mouth, look.ears] = ["wide", "teeth", "up"];
      look.gaze = [0, 0];
      this.pace = 80.0;
      for (let i = 0; i < 4; i += 1) {
        const angle = i * 1.57 + (flick ? 0.8 : 0.0);
        for (let j = 0; j < 5; j += 1) {
          const reach = 17.0 + j * 1.6;
          look.bits.push([-3.0 + reach * Math.cos(angle) + mod(j, 2) * 2.0, Math.min(-1.0, -17.0 + reach * Math.sin(angle)), "y"]);
        }
      }
      const jerk = flick ? 1.0 : -1.0;
      return this._pose({ bx: -5.0 + jerk, hip: 5.5, hx: -jerk, ax: -9.0, ay: -6.0 * jerk, fx: 9.0, fy: -5.0, lx: -12.0, rx: 2.0, ta: 50.0 * jerk, tc: 0.0, tw: 0.0 });
    }
    const since = t - 3.0;
    for (let i = 0; i < 6; i += 1) {
      const u = mod(since * 0.9 + i / 6.0, 1.0);
      look.bits.push([-9.0 + 3.0 * i + 2.0 * Math.sin(u * 6.0 + i), -31.0 - 14.0 * u, "U"]);
      look.bits.push([-8.0 + 3.0 * i + 2.0 * Math.sin(u * 6.0 + i), -31.0 - 14.0 * u, "U"]);
    }
    [look.eyes, look.mouth, look.ears] = [since < 0.8 ? "wide" : "half", since < 0.8 ? "wobble" : "grin", "back"];
    look.gaze = [0, 0];
    return this._pose({ bx: -4.0, hip: 3.4, lx: -10.0, rx: 2.0, ax: -5.0, ay: 2.0, fx: 5.0, fy: 2.0, ta: 70.0, tc: -9.0, tw: 4.0 });
  }

  // For science.
  _actPotion(pet, t) {
    const look = this.look;
    look.bareheaded = true;
    look.over = "f";
    if (t < 2.2) {
      const drink = between(t, 1.1, 1.5);
      for (let i = 0; i < 4; i += 1) {
        const u = mod(t * 1.3 + i / 4.0, 1.0);
        if (drink < 0.3) {
          look.bits.push([13.0 + 1.5 * Math.sin(i * 2.0 + t * 5.0), -17.0 - 12.0 * u, "g"]);
        }
      }
      [look.eyes, look.mouth] = drink > 0.5 ? ["shut", "o"] : ["half", "smirk"];
      look.gaze = [1, 0];
      const pose = this._pose({ turn: 0.4, hy: -drink });
      this._at(pose, "f", 12.0 - 5.0 * drink, -9.0 - 3.0 * drink);
      look.hold("f", "flask", 1.0, 0.0);
      return pose;
    }
    if (t < 4.4) {
      [this.pace, this.swaySpeed] = [60.0, 20.0];
      look.over = "";
      look.tint = "gpaO"[mod(Math.trunc((t - 2.2) * 5.0), 4)];
      const grow = between(t, 2.2, 3.0);
      const wobble = Math.sin(t * 16.0);
      [look.eyes, look.mouth] = [mod(t, 0.8) < 0.4 ? "dizzy" : "wide", mod(t, 0.6) < 0.3 ? "wobble" : "yawn"];
      return this._pose({ hip: 4.0 + 3.0 * grow * Math.abs(wobble), hy: -2.0 * wobble * grow, hx: 2.0 * Math.sin(t * 11.0), ax: -9.0, ay: -7.0 * wobble, fx: 9.0, fy: 7.0 * wobble, tw: 40.0 });
    }
    look.smoke = between(t, 4.35, 4.45) - 0.95 * between(t, 4.6, 5.0);
    look.over = "";
    [look.mouth, look.eyes] = ["laugh", "happy"];
    return this._pose({ ax: -8.0, ay: -7.0, fx: 8.0, fy: -7.0 });
  }

  _actTreasure(pet, t) {
    const look = this.look;
    if (t < 2.8) {
      const u = mod(t * 1.5, 1.0);
      const dig = between(u, 0.0, 0.35) - between(u, 0.45, 0.8);
      [look.over, look.mouth] = ["af", dig > 0.5 ? "teeth" : "lick"];
      const pose = this._bench({ lean: 3.0 - 3.0 * dig, hip: 3.4 });
      this._at(pose, "a", 10.0 - 2.0 * dig, -12.0 - 3.0 * dig);
      this._at(pose, "f", 13.0 - 3.0 * dig, -7.0 - 4.0 * dig);
      look.put("shovel", 15.0 - 3.0 * dig, 0.0 - 5.0 * dig, 1);
      for (let i = 0; i < 6; i += 1) {
        if (u > 0.4) {
          const v = (u - 0.4) / 0.6;
          look.bits.push([14.0 - (5.0 + 5.0 * i) * v, Math.min(-1.0, -8.0 - (24.0 + 3.0 * i) * v + 34.0 * v * v), "Nm"[mod(i, 2)]]);
        }
      }
      const heap = Math.min(5, Math.trunc(t * 2.0));
      for (let i = 0; i < heap; i += 1) {
        for (let j = 0; j < 11 - 2 * i; j += 1) {
          look.bits.push([26.0 + i + j, -1.0 - i, mod(i + j, 3) === 0 ? "N" : "m"]);
        }
      }
      return pose;
    }
    const rise = between(t, 2.8, 3.2);
    const lid = t > 3.5;
    look.put(lid ? "chest_open" : "chest", 23.0, rise < 1.0 ? 11.0 * (1.0 - rise) : 0.0, 1);
    if (lid) {
      for (let i = 0; i < 5; i += 1) {
        if (Math.sin(t * 7.0 + i * 1.7) > 0.3) {
          look.sparkles.push([14 + mod(i * 7, 20), -14 - mod(i * 5, 12), 1 + mod(i, 2)]);
        }
      }
      [look.eyes, look.mouth] = [t > 4.2 ? "happy" : "wide", "laugh"];
    } else {
      look.mouth = "o";
    }
    return this._bench({ ax: -7.0, ay: lid ? -6.0 : 2.0, fx: 7.0, fy: lid ? -6.0 : 2.0, lift: t > 4.2 ? 2.0 * Math.abs(Math.sin(t * 9.0)) : 0.0 });
  }

  // Woodwork, the easy way.
  _actSpell(pet, t) {
    const look = this.look;
    look.over = "f";
    const wave = Math.sin(t * 8.0);
    const magic = between(t, 0.9, 1.4) - between(t, 4.2, 4.6);
    [look.eyes, look.mouth] = t < 0.9 ? ["shut", "smirk"] : ["open", t > 2.4 ? "laugh" : "o"];
    const lift = 6.0 * magic + Math.sin(t * 3.0) * magic;
    const pose = this._pose({ turn: 0.2, lift: lift, hip: 4.6 + magic, tw: 16.0 });
    this._at(pose, "f", 13.0 + 2.0 * wave, -20.0 - lift + wave);
    look.hold("f", "wand", 0.0, 0.0);
    for (const [i, name] of [...["hammer", "block", "handsaw", "mallet"]].entries()) {
      const angle = t * 3.2 + i * Math.PI / 2.0;
      if (magic > 0.15) {
        look.toss(name, 27.0 * magic * Math.cos(angle), -20.0 - 9.0 * magic * Math.sin(angle), Math.trunc(t * 6.0 + i), Math.sin(angle) > 0.0 ? 0 : 2);
      }
    }
    for (let i = 0; i < 9; i += 1) {
      const u = mod(t * 1.1 + i * 0.31, 1.0);
      if (magic > 0.2) {
        look.bits.push([20.0 * Math.sin(i * 2.2 + t), Math.min(-1.0, -4.0 - 38.0 * u), "ypa"[mod(i, 3)]]);
      }
    }
    return pose;
  }

  _actLasso(pet, t) {
    const look = this.look;
    this.pace = 40.0;
    if (t < 2.6) {
      const size = 6.0 + 9.0 * between(t, 0.2, 1.4);
      for (let i = 0; i < 44; i += 1) {
        const angle = i / 44.0 * 2.0 * Math.PI;
        look.bits.push([4.0 + size * Math.cos(angle), -40.0 + size * 0.28 * Math.sin(angle + t * 3.0) + Math.sin(angle + t * 13.0), "n"]);
      }
      for (let i = 0; i < 12; i += 1) {
        look.bits.push([9.0 + (4.0 + size * Math.cos(t * 13.0) - 9.0) * i / 11.0, -28.0 - i, "m"]);
      }
      [look.over, look.mouth, look.gaze] = ["f", t < 1.4 ? "grin" : "laugh", [0, -1]];
      const pose = this._pose({ hx: 0.8 * Math.sin(t * 13.0), hip: 4.4, tw: 20.0 });
      this._at(pose, "f", 9.0 + Math.cos(t * 13.0), -27.0);
      return pose;
    }
    look.wrap = "n";
    [look.eyes, look.mouth, look.ears] = t < 3.2 ? ["wide", "o", "up"] : ["half", "wobble", "back"];
    look.gaze = [0, t < 3.6 ? 1 : 0];
    const hop = t > 3.6 ? Math.abs(Math.sin(t * 8.0)) : 0.0;
    return this._pose({ lift: 3.0 * hop, hip: 4.0, hx: Math.sin(t * 8.0), ax: 3.0, ay: 3.0, fx: -3.0, fy: 3.0, lx: -2.5, rx: 2.5, tw: 16.0 });
  }

  _actGift(pet, t) {
    const look = this.look;
    if (t < 2.4) {
      const shake = mod(t, 0.8) > 0.35 ? Math.sin(t * 34.0) : 0.0;
      [look.over, look.mouth, look.ears] = ["af", shake !== 0.0 ? "o" : "smile", shake !== 0.0 ? "twitch" : "up"];
      look.gaze = [0, 1];
      const pose = this._pose({ hx: mod(t, 1.6) > 0.8 ? 1.0 : -1.0 });
      look.put("gift", shake, -2.0, 1);
      this._at(pose, "a", -8.0 + shake, -7.0);
      this._at(pose, "f", 8.0 + shake, -7.0);
      return pose;
    }
    const since = t - 2.4;
    if (since < 1.4) {
      this._confetti(since, 0.0, -12.0);
    }
    look.put("gift_open", 0.0, 0.0, 1);
    const up = between(since, 0.05, 0.3);
    look.put("bird", 10.0 * Math.sin(since * 4.0) * up, -12.0 - 26.0 * up - 2.0 * Math.sin(since * 9.0), 2);
    [look.eyes, look.mouth] = since < 0.7 ? ["wide", "yawn"] : ["happy", "laugh"];
    look.gaze = [0, -1];
    return this._pose({ ax: -9.0, ay: -7.0, fx: 9.0, fy: -7.0, lift: since > 0.7 ? 3.0 * Math.abs(Math.sin(since * 7.0)) : 0.0, tw: 20.0 });
  }

  // Him, against a post that never did anything to anyone.
  _actDuel(pet, t) {
    let up, pose;
    const look = this.look;
    const hits = [1.0, 1.6, 2.2, 3.2];
    up = 0.0;
    for (const at of hits) {
      up = Math.max(up, between(t, at - 0.35, at - 0.12) - between(t, at - 0.08, at));
      if (0.0 <= t - at && t - at < 0.18) {
        look.sparkles.push([22, -14, 2]);
      }
    }
    if (t < 3.2) {
      const jolt = hits.some((at) => 0.0 <= t - at && t - at < 0.1) ? 1.0 : 0.0;
      look.put("wood_0", 26.0 + jolt, -6.0);
    } else {
      const slide = 8.0 * between(t, 3.4, 4.0);
      look.put("post_low", 26.0, -6.0);
      look.put("post_high", 26.0 + slide, -13.0 + 13.0 * between(t, 3.6, 4.0));
    }
    look.put("stump", 26.0, 0.0);
    [look.over, look.mouth] = ["f", t < 3.2 ? "teeth" : "grin"];
    if (t > 3.9) {
      [look.eyes, look.mouth] = ["happy", "laugh"];
      pose = this._bench();
      this._at(pose, "f", 7.0, -22.0);
      look.hold("f", "sword", 0.0, 0.0);
      return pose;
    }
    look.eyes = t < 3.2 ? "angry" : "half";
    pose = this._bench({ lean: 3.0 - 3.0 * up, bx: -5.0, rx: 3.0 });
    look.gaze = [1, 0];
    this._at(pose, "f", 11.0 - 6.0 * up, -10.0 - 10.0 * up);
    look.hold("f", "sword", 0.0, 0.0, up > 0.4 ? 0 : 1);
    return pose;
  }

  // The clue was himself all along.
  _actSearch(pet, t) {
    let pose;
    const look = this.look;
    const side = t < 1.6 ? 1.0 : t < 3.0 ? -1.0 : 0.0;
    [look.over, look.mouth] = ["f", t < 3.0 ? "smile" : "o"];
    look.gaze = [Math.trunc(side), t < 3.0 ? 1 : 0];
    const creep = Math.sin(t * 7.0);
    if (t < 3.0) {
      for (let i = 0; i < 4; i += 1) {
        look.bits.push([-24.0 + 14.0 * i, -1.0, "N"]);
        look.bits.push([-22.0 + 14.0 * i, -1.0, "N"]);
      }
      pose = this._pose({ turn: 0.8 * side, hip: 2.6, lean: 2.0 * side, hx: side, hy: 1.5, lx: -6.0 + creep, rx: 6.0 + creep, ly: Math.max(0.0, creep), ry: Math.max(0.0, -creep), tw: 12.0 });
      this._at(pose, "f", 15.0 * side + 2.0 * creep, -8.0);
    } else {
      look.lens = true;
      pose = this._pose({ hx: 0.5 * creep });
      this._at(pose, "f", 9.0, -8.0);
    }
    look.hold("f", "magnifier", 0.0, 0.0);
    return pose;
  }
}
return { Stunts };
})();
const rig = (() => {
// Generated from ../../python/desktop_pet/amir/rig.py by scripts/rig_to_js.py: edit that.
// The puppet itself: it is stepped along with the pet, eases a pose towards what the pet's mood
// or act calls for, and redraws. Here is the everyday business of being a cat; acts.py has the shows.

const { mod, same, radians, capital } = helpers;
const { HANG_FROM, HANG_UNTIL, MUG_PUSHES, mugAt } = acts;
const { FRAME_S, Look, STAND, TAIL_BONES, between, compose, footAt, nearest, pick, tailShape, wander } = stage;
const { Stunts } = stunts;

const SPIN_MIN_S = 0.45;
// A shorter fall has no time for a turn: he only gets his feet under him.
const SPIN_ROOM = 14.0;
// How far up the picture he is drawn while he turns, so that nothing of him leaves it.

// The puppet's state between frames. `step` it once per `Pet.step`; `rows` is what to draw.
class Rig extends Stunts {

  constructor() {
    super();
    this.costume = null;
    this.poof = 0.0;
    this.pose = { ...STAND };
    this.tail = tailShape(STAND);
    this.look = new Look();
    this.clock = 0.0;
    this.mood = "";
    this.since = 0.0;
    this.facing = 0;
    this.stride = 0.0;
    this.curl = 0.0;
    this.swing = 0.0;
    this.swinging = 0.0;
    this.sway = 0.0;
    this.headY = 0.0;
    this.hat = 0.0;
    this.hatSpeed = 0.0;
    this.wind = 0.0;
    this.held = 0.0;
    this.hook = 0.0;
    this.swaySpeed = 2.2;
    this.pace = 16.0;
    this.last = null;
    this.velocity = 0.0;
    this.due = 0.0;
    this.rows = compose(this.pose, this.look, this.tail);
  }

  // Changes his clothes, in a puff of smoke - at once, if nobody has seen him yet.
  wear(costume) {
    if (costume !== this.costume) {
      this.costume = costume;
      this.poof = this.clock > 0.0 ? 0.5 : 0.0;
    }
  }

  step(dt, pet) {
    this.clock += dt;
    this._follow(dt, pet);
    const mood = pet.act === null ? pet.mood : pet.act;
    if (!same(mood, this.mood)) {
      [this.mood, this.since] = [mood, 0.0];
      this.due = 0.0;
    } else {
      this.since += dt;
    }
    this._curl(dt, pet);
    this.look = new Look();
    if (this.costume !== null) {
      [this.look.costume, this.look.pencil] = [this.costume, this.costume.pencil];
      if (this.costume.cape) {
        this.look.cape = this.clock;
      }
    }
    if (this.poof > 0.0) {
      this.poof = Math.max(0.0, this.poof - dt);
      this.look.smoke = between(this.poof, 0.0, 0.3);
    }
    this.look.twitch = pet.ear > 0.0;
    this.look.sore = pet.sore > 0.0;
    [this.pace, this.swaySpeed] = [16.0, 2.2];
    const target = this._target(pet);
    const ease = 1.0 - Math.exp(-this.pace * dt);
    for (const [key, value] of Object.entries(target)) {
      this.pose[key] += (value - this.pose[key]) * ease;
    }
    this.sway += dt * this.swaySpeed;
    this._wag(dt, pet);
    this._flutter(dt, pet);
    this.due -= dt;
    if (this.due <= 0.0) {
      this.due = FRAME_S;
      const breath = Math.sin(this.clock * 1.3) > 0.0 ? 1 : 0;
      this.rows = compose(this.pose, this.look, this.tail, breath, this.facing < 0);
    }
  }

  _follow(dt, pet) {
    if (this.facing === 0) {
      this.facing = pet.facing;
    } else if (!same(pet.facing, this.facing)) {
      this._turnRound();
      this.facing = pet.facing;
    }
    if (this.last === null) {
      this.last = [pet.x, pet.y];
    }
    const moved = pet.x - this.last[0];
    this.last = [pet.x, pet.y];
    if (["walk", "crouch"].includes(pet.mood) && Math.abs(moved) < 20.0) {
      this.stride += Math.abs(moved) / 40.0;
    }
    const speed = dt > 0.0 ? Math.max(-900.0, Math.min(900.0, moved / dt)) : 0.0;
    this.velocity += (speed - this.velocity) * Math.min(1.0, dt * 10.0);
    const pull = Math.max(-1.0, Math.min(1.0, -this.velocity / 300.0));
    this.swinging += ((pull - this.swing) * 70.0 - this.swinging * 5.0) * dt;
    this.swing += this.swinging * dt;
  }

  // What he wears answers to how he moves: a hat lifts off as he drops and slaps down as
  // he lands, a cape streams out behind.
  _flutter(dt, pet) {
    const [p, fall] = [this.pose, pet.mood === "air" ? pet.vy : 0.0];
    const headY = p.hy - p.hip - p.lift;
    const speed = dt > 0.0 ? (headY - this.headY) / dt + fall / 2.0 : 0.0;
    this.headY = headY;
    this.hatSpeed += (Math.max(0.0, Math.min(400.0, speed)) * 1.1 - this.hat * 140.0 - this.hatSpeed * 14.0) * dt;
    this.hat = Math.max(0.0, Math.min(4.0, this.hat + this.hatSpeed * dt));
    if (this.hat <= 0.0) {
      this.hatSpeed = Math.max(0.0, this.hatSpeed);
    }
    this.look.hat = nearest(this.hat);
    const blow = Math.min(1.0, Math.abs(this.velocity) / 130.0 + Math.max(0.0, fall) / 700.0);
    this.wind += (Math.max(blow, this.look.wind) - this.wind) * Math.min(1.0, dt * 5.0);
    this.look.wind = this.wind;
  }

  // He faces the other way: the same pose seen in the mirror, for the easing to turn.
  _turnRound() {
    const p = this.pose;
    for (const [a, b] of [["ax", "fx"], ["lx", "rx"]]) {
      [p[a], p[b]] = [-p[b], -p[a]];
    }
    for (const [a, b] of [["ay", "fy"], ["ly", "ry"]]) {
      [p[a], p[b]] = [p[b], p[a]];
    }
    [p.ab, p.fb] = [-p.fb, -p.ab];
    for (const key of ["turn", "bx", "lean", "hx"]) {
      p[key] = -p[key];
    }
    this.tail = this.tail.map((bone) => Math.PI - bone);
  }

  _curl(dt, pet) {
    if (pet.mood === "sleep") {
      this.curl = Math.min(1.0, this.curl + dt / 1.1);
    } else if (["air", "held", "ride"].includes(pet.mood)) {
      this.curl = 0.0;
    } else {
      this.curl = Math.max(0.0, this.curl - dt / 0.55);
    }
  }

  // A wave that runs down the tail, a slower one under it, and now and then a flick of the
  // tip or a change of mind about where to hold it: it is never still, not even asleep.
  _wag(dt, pet) {
    let goal;
    const rest = tailShape(this.pose);
    const [t, swing] = [this.clock, radians(this.pose.tw)];
    const idle = ["idle", "walk", "land"].includes(pet.mood) && pet.expression === null && !pet.thinking;
    const mind = idle ? pick(Math.trunc(t / 3.7), 6) : 0;
    const held = idle ? [0.0, 0.5, -0.25, 0.25, 0.75, 0.1][mind] : 0.0;
    const curl = idle ? [0.0, -0.05, 0.03, 0.12, -0.03, -0.1][mind] : 0.0;
    this.held += (held - this.held) * Math.min(1.0, dt * 3.0);
    this.hook += (curl - this.hook) * Math.min(1.0, dt * 2.5);
    const flick = mod(t / 1.9, 1.0);
    const snap = flick < 0.22 && pick(Math.trunc(t / 1.9), 3) !== 0 ? Math.sin(Math.PI * flick / 0.22) : 0.0;
    for (const [i, bone] of [...this.tail].entries()) {
      const down = i / (TAIL_BONES - 1);
      goal = rest[i] + this.held * Math.min(1.0, i / 3.0) + this.hook * i;
      goal += swing * Math.sin(this.sway - i * 0.55) * (i + 2) / 6.0;
      goal += 0.16 * down * Math.sin(t * 1.27 - i * 0.3) + 0.1 * down * Math.sin(t * 3.1 - i * 0.8);
      goal += 0.75 * snap * Math.max(0.0, down - 0.55) * 2.0;
      this.tail[i] = bone + (goal - bone) * (1.0 - Math.exp(-(17.0 - i) * dt));
    }
  }

  _target(pet) {
    let pose;
    if (this.curl > 0.0) {
      return this._sleepy(pet);
    }
    const mood = pet.mood;
    if (mood === "act") {
      const act = this["_act" + capital(pet.act)]?.bind(this) ?? null;
      pose = act !== null ? act(pet, pet.actTime) : this._standing(pet);
      if (act === null && pet.armsRaised) {
        Object.assign(pose, { ax: -8.0, ay: -7.0, fx: 8.0, fy: -7.0 });
      }
      this._feel(pet, pose);
      return pose;
    }
    if (mood === "walk") {
      pose = this._walking(pet);
    } else if (mood === "crouch") {
      pose = this._crouching(pet);
    } else if (mood === "air") {
      pose = this._airborne(pet);
    } else if (mood === "land") {
      pose = this._landed(pet);
    } else if (mood === "ride") {
      pose = this._riding(pet);
    } else if (mood === "held") {
      pose = this._held(pet);
    } else {
      pose = this._standing(pet);
    }
    this._feel(pet, pose);
    return pose;
  }

  // Eyes to where he looks; returns -1 back, 0 at the viewer, 1 ahead.
  _gaze(pet) {
    let up;
    const ahead = pet.look() * pet.facing;
    up = 0;
    if (pet.act === null) {
      const away = pet.cursor[1] - (pet.y - 40.0);
      const near = Math.abs(pet.cursor[0] - pet.x) < 500.0;
      up = near ? away > 70.0 ? 1 : away < -70.0 ? -1 : 0 : 0;
    }
    this.look.gaze = [ahead, up];
    return ahead;
  }

  // The face, and whatever a feeling does to the whole body.
  _feel(pet, pose) {
    const [look, feeling] = [this.look, pet.expression];
    if (feeling === "angry") {
      [look.eyes, look.ears, look.mouth, look.red] = ["angry", "back", "teeth", true];
      look.gaze = [0, 0];
      Object.assign(pose, { tw: 26.0, ta: 20.0, tc: 8.0 });
      this.swaySpeed = 11.0;
    } else if (feeling === "sad") {
      [look.eyes, look.ears, look.mouth] = ["sad", "droop", "sad"];
      look.gaze = [0, 0];
      pose.hy += 1.0;
      Object.assign(pose, { ta: -40.0, tc: 2.0, tt: 0.0, tw: 2.0 });
    } else if (feeling === "happy") {
      [look.eyes, look.mouth] = ["happy", "laugh"];
      Object.assign(pose, { ta: 4.0, tc: 24.0, tu: 92.0, tw: 16.0 });
      this.swaySpeed = 9.0;
    } else if (feeling === "embarrassed") {
      [look.eyes, look.ears, look.mouth, look.blush] = ["sad", "droop", "wobble", true];
    } else if (pet.dizzy > 0.0 && ["idle", "land"].includes(pet.mood)) {
      [look.eyes, look.mouth, look.ears] = ["dizzy", "wobble", "back"];
    }
    if (pet.blink > 0.0 && ["open", "wide", "half"].includes(look.eyes)) {
      look.eyes = "shut";
    }
    if (pet.speech) {
      look.mouth = mod(Math.trunc(this.clock * 9.0), 2) === 0 ? "laugh" : "teeth";
    }
  }

  // The core's squash and stretch, taken by the knees and the neck: whole cells only.
  _press(pet, pose) {
    const squash = pet.squash;
    if (squash > 0.0) {
      pose.hip = Math.max(1.5, pose.hip - squash * 8.0);
      pose.hy += squash * 5.0;
    } else {
      pose.hip -= squash * 8.0;
    }
    return pose;
  }

  _standing(pet) {
    const [look, clock] = [this.look, this.clock];
    const ahead = this._gaze(pet);
    const breath = 0.6 - 0.6 * Math.sin(clock * 2.2);
    const pose = this._pose({ turn: 0.55 * ahead, hy: breath, tw: 11.0, ay: 4.0 + 0.6 * breath, fy: 4.0 + 0.6 * breath });
    if (pet.purring) {
      [look.eyes, look.mouth] = ["happy", "smile"];
      const knead = Math.sin(clock * 7.0);
      Object.assign(pose, { hx: 2.0 * ahead + 0.8 * Math.sin(clock * 3.2), hy: 0.5 + 0.5 * Math.sin(clock * 6.4), ay: 3.0 + knead, fy: 3.0 - knead, ax: 1.0, fx: -1.0, ta: 2.0, tc: 26.0, tu: 88.0, tt: 18.0, tw: 8.0 });
      this.swaySpeed = 7.0;
      return this._press(pet, pose);
    }
    if (pet.thinking) {
      [look.over, look.mouth, look.gaze] = ["f", "smile", [1, -1]];
      const tap = Math.sin(clock * 9.0) > 0.4 ? 1.0 : 0.0;
      Object.assign(pose, { turn: 0.4, fb: -2.5, ax: 5.0, ay: 3.0, ry: tap, tw: 12.0 });
      this._at(pose, "f", 7.0, -13.0);
      return this._press(pet, pose);
    }
    this._idle(pet, pose);
    if (pet.quiet > 12.0) {
      look.mouth = "smile";
    }
    if (pet.quiet > 28.0) {
      look.eyes = "half";
      pose.hy += 1.0;
    }
    if (pet.dizzy > 0.0) {
      Object.assign(pose, { bx: 1.6 * Math.sin(clock * 6.0), hx: 1.6 * Math.sin(clock * 6.0 - 0.8), ta: -30.0, tc: 2.0 });
    }
    return this._press(pet, pose);
  }

  // Nothing to do, and never still: his weight wanders, his eyes and his face with it, and
  // every few seconds one small habit or another.
  _idle(pet, pose) {
    const [look, clock] = [this.look, this.clock];
    const shift = wander(clock, 1.0);
    Object.assign(pose, { bx: 1.1 * shift, hx: 0.9 * wander(clock, 4.0) - 0.5 * shift, lean: -0.4 * shift, hip: 4.0 + 0.45 * wander(clock, 7.0) });
    const [slot, into] = [Math.trunc(clock / 2.6), mod(clock / 2.6, 1.0)];
    const glance = pick(Math.trunc(clock / 0.9), 7);
    if (same(look.gaze, [0, 0]) || Math.abs(pet.cursor[0] - pet.x) > 500.0) {
      look.gaze = [[0, 1, 1, 0, -1, 0, 1][glance], [0, 0, -1, 0, 0, 1, 0][glance]];
    }
    look.mouth = ["grin", "grin", "smirk", "grin", "smile", "grin", "lick"][pick(Math.trunc(clock / 1.7), 7)];
    const habit = pick(slot, 18);
    const calm = Math.sin(Math.PI * into);
    if (habit === 1) {
      Object.assign(pose, { bx: 1.0, lean: -1.0, fx: -1.0, fy: 3.0, fb: -3.5 });
    } else if (habit === 2) {
      Object.assign(pose, { ry: Math.sin(clock * 10.0) > 0.2 ? 1.0 : 0.0 });
    } else if (habit === 3) {
      Object.assign(pose, { hip: 4.6 + 0.8 * Math.sin(clock * 6.0), ax: -2.0, fx: 2.0 });
    } else if (habit === 4) {
      [look.over, look.ears, look.eyes] = ["f", "twitch", "half"];
      this._at(pose, "f", 12.0 + 0.8 * Math.sin(clock * 26.0), -22.0 + Math.sin(clock * 26.0));
    } else if (habit === 5) {
      look.mouth = "o";
      Object.assign(pose, { hx: 1.2 * Math.sin(clock * 4.0), ry: Math.sin(clock * 8.0) > 0.0 ? 1.0 : 0.0 });
      const drift = mod(clock * 0.8, 1.0);
      look.put("note", 17.0 + 2.0 * Math.sin(clock * 5.0), -14.0 - 14.0 * drift, 2);
    } else if (habit === 6) {
      const u = mod(clock * 1.1, 1.0);
      [look.gaze, look.over] = [[1, 0.2 < u && u < 0.8 ? -1 : 0], "f"];
      Object.assign(pose, { turn: 0.4, fy: 1.0 - 1.5 * Math.sin(Math.PI * u) });
      look.toss("hammer", 14.0, -12.0 - 72.0 * u * (1.0 - u), Math.trunc(u * 8.0), 1);
    } else if (habit === 7) {
      const side = into < 0.5 ? 1.0 : -1.0;
      [look.gaze, look.mouth, look.ears] = [[Math.trunc(side), 0], "smile", "up"];
      Object.assign(pose, { turn: 0.9 * side, hip: 4.8, hx: side });
    } else if (habit === 8) {
      [look.gaze, look.mouth] = [[1, -1], "smile"];
      Object.assign(pose, { turn: 0.5, hy: -1.0 * calm + (Math.sin(clock * 16.0) > 0.0 ? 0.6 : 0.0), hx: 1.5 * calm });
    } else if (habit === 9) {
      [look.gaze, look.eyes, look.mouth] = [[-1, 1], into > 0.5 ? "wide" : "open", "smile"];
      Object.assign(pose, { turn: -0.7, hx: -1.5 * calm, hy: 0.5, ax: -3.0 - 3.0 * calm, ay: 2.0 - 2.0 * calm });
    } else if (habit === 10) {
      [look.mouth, look.eyes] = ["smirk", "half"];
      const rub = 1.5 * Math.sin(clock * 14.0);
      Object.assign(pose, { ax: 5.0, ay: 2.0 + rub, fx: -4.0, fy: 2.0 - rub, hy: 0.8, hx: 0.5 * rub });
    } else if (habit === 11) {
      Object.assign(pose, { hx: 2.2 * Math.sin(2.0 * Math.PI * into), hy: 0.6 - 0.9 * Math.cos(2.0 * Math.PI * into) });
      look.eyes = "half";
    } else if (habit === 12) {
      [look.eyes, look.mouth] = 0.25 < into && into < 0.7 ? ["shut", "yawn"] : ["half", "smile"];
      Object.assign(pose, { ax: -1.0 - 7.0 * calm, ay: 4.0 - 9.0 * calm, fx: 1.0 + 7.0 * calm, fy: 4.0 - 9.0 * calm, hip: 4.0 + 1.6 * calm, hy: -0.8 * calm });
    } else if (habit === 13) {
      [look.over, look.eyes, look.mouth] = ["f", "half", Math.sin(clock * 9.0) > 0.0 ? "lick" : "smile"];
      this._at(pose, "f", 5.0, -10.0 + 0.7 * Math.sin(clock * 9.0));
    } else if (habit === 14) {
      [look.gaze, look.over, look.mouth] = [[1, 0], "f", "smirk"];
      Object.assign(pose, { turn: 0.3, hx: -0.5 });
      this._at(pose, "f", 14.0, -14.0 - calm);
    } else if (habit === 15) {
      const jab = Math.sin(clock * 15.0);
      [this.pace, look.mouth, look.gaze] = [36.0, "teeth", [1, 0]];
      Object.assign(pose, { turn: 0.7, bx: jab, ax: 5.0 + 4.0 * jab, ay: -1.0, fx: 5.0 - 4.0 * jab, fy: -1.0, lx: -6.0, ry: 0.8 * Math.abs(jab), hip: 3.6 });
    } else if (habit === 16) {
      const groove = Math.sin(clock * 7.0);
      look.eyes = "happy";
      Object.assign(pose, { bx: 1.8 * groove, hx: -1.2 * groove, hip: 4.0 - 0.9 * Math.abs(groove), ax: -4.0, ay: 1.0 + 2.0 * groove, fx: 4.0, fy: 1.0 - 2.0 * groove });
    }
  }

  _walking(pet) {
    let reach, height, arms;
    const [look, feeling] = [this.look, pet.expression];
    this.pace = 45.0;
    this._gaze(pet);
    look.gaze = [Math.max(0, look.gaze[0]), look.gaze[1]];
    const angle = 2.0 * Math.PI * this.stride;
    const [bob, swing] = [Math.abs(Math.sin(angle)), Math.cos(angle)];
    [reach, height, arms] = [5.0, 2.4, 5.0];
    const pose = this._pose({ turn: 1.0, lean: 1.0, hx: 1.0, ta: 10.0 + 6.0 * swing, tc: 11.0, tt: -34.0 });
    if (feeling === "sad") {
      [reach, height, arms] = [5.0, 1.0, 1.0];
      Object.assign(pose, { lean: 2.0, hx: 2.0, hy: 1.0 });
    } else if (feeling === "angry") {
      [height, arms] = [3.4, 3.0];
      Object.assign(pose, { lean: 2.0, hx: 2.0 });
    }
    const [front, back] = [footAt(this.stride, reach, height), footAt(this.stride + 0.5, reach, height)];
    Object.assign(pose, { rx: front[0], ry: front[1], lx: back[0], ly: back[1], hip: 4.0 + 0.9 * bob, fx: -arms * swing, ax: arms * swing, fy: 3.6 - Math.abs(swing), ay: 3.6 - Math.abs(swing), fb: -0.8, ab: -0.8 });
    pose.hy += 0.5 - 0.5 * Math.cos(2.0 * angle - 0.9);
    return pose;
  }

  _crouching(pet) {
    const look = this.look;
    this.pace = 26.0;
    this._gaze(pet);
    if (!(pet.pouncing && pet.stalks)) {
      return this._pose({ turn: 0.6, hip: 2.0, hy: 1.5, ax: -6.0, ay: 1.0, fx: -3.0, fy: 3.0, ta: 25.0, tc: 6.0 });
    }
    [look.eyes, look.mouth, look.ears] = ["wide", "smile", "back"];
    look.gaze = [1, look.gaze[1]];
    const wiggle = pet.timer < 0.5 ? 1.5 * Math.sin(this.clock * 24.0) : 0.0;
    return this._pose({ turn: 1.0, hip: 1.8, bx: -1.0 + wiggle, lean: 2.0, hx: 2.0, hy: 2.0, ax: 4.0, ay: 3.0, fx: 5.0, fy: 3.0, lx: -6.0, rx: 2.0, ta: 2.0, tc: 0.0, tt: 24.0, tw: 16.0 });
  }

  // A cat lands on its feet: over onto its back, pedalling at the air, then tucked in and
  // round again, and down with all four of them reaching for the ground.
  _thrown(pet) {
    if (pet.hurled) {
      return this._hurled(pet);
    }
    const [look, u] = [this.look, pet.fall];
    this.pace = 24.0;
    look.eyes = "wide";
    if (pet.fallS < SPIN_MIN_S) {
      return this._pose({ turn: 1.0, hip: 7.0, bx: -5.0, lean: 9.0, hx: 3.0, hy: -2.0, ax: 1.0, ay: 11.0, fx: 2.0, fy: 11.0, lx: -13.0, rx: -4.0, ta: 60.0, tc: 10.0, tw: 14.0 });
    }
    look.spin = 180.0 * between(u, 0.05, 0.38) + 180.0 * between(u, 0.48, 0.86);
    if (look.spin >= 360.0) {
      look.spin = 0.0;
    }
    const tuck = between(u, 0.05, 0.2) - between(u, 0.26, 0.4) + between(u, 0.5, 0.6) - between(u, 0.7, 0.86);
    const flail = between(u, 0.0, 0.1) - between(u, 0.68, 0.86);
    const beat = this.clock * 21.0;
    const [near, far, slow] = [Math.sin(beat), Math.cos(beat), Math.sin(this.clock * 9.0)];
    if (u < 0.3) {
      [look.mouth, look.ears] = ["o", "back"];
    } else if (u < 0.5) {
      [look.mouth, look.ears] = ["wobble", "droop"];
      look.gaze = [slow > 0.0 ? 1 : -1, 0];
    } else if (u < 0.74) {
      [look.eyes, look.mouth, look.ears] = ["angry", "teeth", "back"];
    } else {
      [look.eyes, look.mouth] = ["open", "grin"];
    }
    const lift = SPIN_ROOM * (between(u, 0.0, 0.05) - between(u, 0.6, 0.95));
    return this._pose({ turn: 1.0 - 0.7 * flail * Math.abs(slow), hip: 7.0 - 3.0 * tuck, bx: -5.0 + 3.0 * tuck, lean: 9.0 - 6.0 * tuck + flail * slow, hx: 3.0 - 2.0 * tuck + 1.5 * flail * slow, hy: -2.0 + 3.0 * tuck + flail * far, ax: 1.0 + 5.0 * flail * near, ay: 11.0 - 5.0 * tuck + 2.5 * flail * far, fx: 2.0 - 5.0 * flail * near, fy: 11.0 - 5.0 * tuck - 2.5 * flail * far, lx: -13.0 + 8.0 * tuck + 3.5 * flail * far, ly: flail * (2.0 + 2.0 * near), rx: -4.0 + 5.0 * tuck - 3.5 * flail * far, ry: flail * (2.0 - 2.0 * near), lift: lift, ta: 60.0 - 70.0 * flail * slow, tc: 10.0 + 8.0 * tuck, tw: 14.0 + 14.0 * flail });
  }

  // Too fast for any cat: head over heels, arms and legs everywhere, and down on his head.
  _hurled(pet) {
    const [look, u] = [this.look, pet.fall];
    this.pace = 30.0;
    const turns = 180.0 + 360.0 * Math.floor(pet.fallS / 0.5);
    look.spin = mod(turns * Math.min(1.0, u / 0.92), 360.0);
    look.ears = "back";
    look.eyes = Math.sin(this.clock * 11.0) > -0.3 ? "wide" : "wince";
    look.mouth = Math.sin(this.clock * 8.0) > 0.0 ? "o" : "wobble";
    const beat = this.clock * 27.0;
    const [near, far] = [Math.sin(beat), Math.cos(beat)];
    const lift = SPIN_ROOM * (between(u, 0.0, 0.05) - between(u, 0.9, 1.0));
    return this._pose({ hip: 6.0, hx: 1.5 * near, hy: far, bx: far, ax: -6.0 + 2.0 * near, ay: -1.0 + 6.0 * far, fx: 6.0 + 2.0 * far, fy: -1.0 - 6.0 * near, lx: -6.0 + 3.0 * near, ly: 1.5 + 1.5 * far, rx: 6.0 + 3.0 * far, ry: 1.5 - 1.5 * near, lift: lift, ta: 30.0 + 40.0 * near, tc: 8.0, tw: 26.0 });
  }

  _touchdown(pet) {
    const t = this.since;
    this.pace = 34.0;
    if (pet.touchdown === "pushups") {
      return this._landPushups(t);
    }
    if (pet.touchdown === "hero") {
      return this._landHero(t);
    }
    if (pet.touchdown === "roll") {
      return this._landRoll(t);
    }
    if (pet.touchdown === "stick") {
      return this._landStick(t);
    }
    if (pet.touchdown === "crash") {
      return this._landCrash(t);
    }
    const dip = 1.0 - between(t, 0.0, 0.3);
    this.look.eyes = dip > 0.5 ? "half" : "open";
    return this._pose({ turn: 1.0, hip: 7.0 - 3.0 * dip, bx: -5.0, lean: 9.0, hx: 3.0, hy: -2.0 + 2.0 * dip, ax: 1.0, ay: 11.0 - 3.0 * dip, fx: 2.0, fy: 11.0 - 3.0 * dip, lx: -13.0, rx: -4.0, ta: 45.0, tc: 8.0, tw: 10.0 });
  }

  // What a landing kicks up, to both sides of ``x``.
  _dust(t, x, seconds = 0.45) {
    if (t < seconds) {
      const u = t / seconds;
      for (let i = 0; i < 8; i += 1) {
        const side = mod(i, 2) === 0 ? 1.0 : -1.0;
        this.look.bits.push([x + side * (8.0 + (6.0 + 2.0 * i) * u), Math.min(-1.0, -1.0 - (2.0 + mod(i, 3) * 2.0) * 4.0 * u * (1.0 - u)), "w"]);
      }
    }
  }

  // Since he is down there anyway: three of them, the last one hard work.
  _landPushups(t) {
    let down;
    const look = this.look;
    this._dust(t, 0.0);
    const beat = Math.max(0.0, t - 0.25) / 0.7;
    down = beat < 3.0 ? 0.5 - 0.5 * Math.cos(2.0 * Math.PI * beat) : 0.0;
    if (t < 0.25) {
      down = 1.0 - t / 0.25;
    }
    look.eyes = down > 0.6 ? "wince" : "angry";
    look.mouth = beat < 3.0 ? "teeth" : "laugh";
    look.gaze = [0, 0];
    const shake = 2.0 < beat && beat < 3.0 ? 0.5 * Math.sin(this.clock * 40.0) : 0.0;
    if (beat > 1.0) {
      const drop = mod(this.clock * 1.6, 1.0);
      look.bits.push([22.0 + 5.0 * drop, Math.min(-1.0, -24.0 - 8.0 * drop + 26.0 * drop * drop), "a"]);
      look.bits.push([22.0 + 5.0 * drop, Math.min(-1.0, -23.0 - 8.0 * drop + 26.0 * drop * drop), "a"]);
    }
    if (beat >= 3.0) {
      look.eyes = "happy";
    }
    return this._pose({ turn: 1.0, hip: 6.5 - 4.5 * down + shake, bx: -7.0, lean: 11.0, hx: 4.0, hy: -1.0, ax: 1.0, ay: 10.5 - 4.5 * down, ab: -3.0 * down, fx: 2.0, fy: 10.5 - 4.5 * down, fb: -3.0 * down, lx: -16.0, rx: -13.0, ta: 20.0, tc: 6.0, tw: 6.0 });
  }

  // One knee, one fist on the ground, the other arm out behind - and then he looks up.
  _landHero(t) {
    const look = this.look;
    this._dust(t, 0.0, 0.6);
    const up = between(t, 0.45, 0.65);
    look.mouth = up > 0.5 ? "smirk" : "smile";
    look.eyes = up > 0.5 ? "angry" : "shut";
    look.gaze = [1, 0];
    if (0.65 < t && t < 0.95) {
      look.sparkles.push([17, -24, 2]);
    }
    return this._pose({ turn: 0.8, hip: 2.0, bx: -2.0, lean: 5.0, hx: 2.0, hy: 3.0 - 4.0 * up, ax: -10.0, ay: -5.0, fx: 3.0, fy: 6.5, fb: -1.0, lx: -10.0, rx: 5.0, ta: 35.0, tc: 6.0, tw: 8.0 });
  }

  // Tucks his head in and takes it over his shoulder; up again, and what was all the fuss?
  _landRoll(t) {
    const look = this.look;
    this._dust(t, 0.0);
    if (t < 0.75) {
      look.spin = 360.0 * between(t, 0.08, 0.72);
      if (look.spin >= 360.0) {
        look.spin = 0.0;
      }
      [look.settle, look.eyes, look.mouth, look.ears] = [true, "shut", "smile", "back"];
      return this._pose({ turn: 0.6, hip: 1.5, hy: 3.0, lean: 1.0, ax: 3.0, ay: 5.0, fx: 2.0, fy: 5.0, lx: -3.0, rx: 4.0, lift: SPIN_ROOM, ta: -10.0, tc: 22.0, tw: 2.0 });
    }
    this.pose.lift = 0.0;
    return this._taDa(t - 0.75);
  }

  // Both feet together, like a gymnast: the knees give, he nearly goes over, and he has it.
  _landStick(t) {
    const look = this.look;
    this._dust(t, 0.0);
    if (t < 0.25) {
      [look.eyes, look.mouth] = ["wince", "teeth"];
      return this._pose({ hip: 1.5, hy: 2.0, ax: -7.0, ay: 1.0, fx: 7.0, fy: 1.0, lx: -4.0, rx: 4.0, ta: 30.0, tc: 6.0 });
    }
    if (t < 0.65) {
      const tip = Math.sin((t - 0.25) * 16.0);
      [look.eyes, look.mouth, look.ears] = ["wide", "wobble", "back"];
      return this._pose({ hip: 3.0, bx: 1.5 * tip, lean: 2.0 * tip, hx: 1.5 * tip, ax: -8.0, ay: -1.0 + 4.0 * tip, fx: 8.0, fy: -1.0 - 4.0 * tip, lx: -4.0, rx: 4.0, ta: 20.0 + 30.0 * tip, tc: 5.0, tw: 20.0 });
    }
    return this._taDa(t - 0.65);
  }

  _taDa(t) {
    [this.look.eyes, this.look.mouth, this.look.gaze] = ["happy", "laugh", [0, 0]];
    if (0.1 < t && t < 0.4) {
      this.look.sparkles.push([-19, -30, 1]);
      this.look.sparkles.push([19, -32, 2]);
    }
    return this._pose({ hip: 5.0, hy: -1.0, ax: -13.0, ay: -8.0, fx: 13.0, fy: -8.0, lx: -3.0, rx: 3.0, ta: 4.0, tc: 22.0, tw: 14.0 });
  }

  // On his head, legs in the air; over he goes, flat out; and up again, seeing stars.
  _landCrash(t) {
    const look = this.look;
    this._dust(t, 0.0, 0.6);
    [look.ears, look.mouth] = ["back", "wobble"];
    if (t >= 2.4) {
      this.pose.lift = 0.0;
      const sway = Math.sin(this.clock * 6.0);
      return this._pose({ hip: 2.0, bx: 1.6 * sway, hx: 1.6 * Math.sin(this.clock * 6.0 - 0.8), hy: 1.0, ax: -5.0, ay: 2.0, fx: 5.0, fy: 2.0, lx: -6.0, rx: 6.0, ta: -30.0, tc: 2.0 });
    }
    look.settle = true;
    const over = between(t, 0.55, 0.8);
    look.spin = 180.0 + 90.0 * over + 90.0 * between(t, 1.9, 2.35);
    if (look.spin >= 360.0) {
      look.spin = 0.0;
    }
    if (t < 0.6) {
      look.mouth = "teeth";
    }
    const twitch = t < 0.6 || 1.2 < t && t < 1.45 ? Math.sin(this.clock * 24.0) : 0.0;
    const crushed = 1.0 - between(t, 0.0, 0.18);
    return this._pose({ hip: 6.0 - 4.0 * crushed, hy: 4.0 * crushed, ax: -7.0, ay: 1.0 + 4.0 * over, fx: 7.0, fy: 1.0 + 4.0 * over, lx: -6.0 - 3.0 * over + 2.0 * twitch, rx: 6.0 + 3.0 * over + 2.0 * twitch, lift: SPIN_ROOM, ta: 10.0 + 75.0 * over, tc: 2.0 - 2.0 * over, tw: 4.0 });
  }

  _airborne(pet) {
    if (pet.fall !== null) {
      return this._thrown(pet);
    }
    const [look, vy] = [this.look, pet.vy];
    this.pace = 22.0;
    this._gaze(pet);
    const turn = Math.abs(pet.vx) > 30.0 ? 0.8 : 0.0;
    const flutter = Math.sin(this.clock * 30.0);
    if (vy < -140.0) {
      look.mouth = pet.pouncing ? "laugh" : "grin";
      return this._pose({ turn: turn, hip: 6.5, hy: -1.0, lean: 1.0 * turn, ax: -2.0, ay: -6.0, fx: 6.0, fy: -6.0, lx: -5.0, ly: 0.0, rx: turn ? -1.0 : 4.0, ry: 1.0, ta: -10.0, tc: 1.0 });
    }
    if (vy < 260.0) {
      look.ears = "up";
      return this._pose({ turn: turn, hip: 6.0, ax: -6.0, ay: -1.0, fx: 7.0, fy: -2.0, lx: -4.0, ly: 3.0, rx: 3.0, ry: 3.0, ta: 0.0, tc: 8.0 });
    }
    const fast = vy > 1100.0;
    look.eyes = "wide";
    look.mouth = fast ? "o" : "grin";
    if (pet.pouncing) {
      look.mouth = "laugh";
      return this._pose({ turn: 1.0, hip: 6.0, lean: 2.0, ax: 9.0, ay: -1.0, fx: 8.0, fy: -3.0, lx: -5.0, ly: 2.0, rx: -2.0, ry: 1.0, ta: 26.0, tc: 12.0, tu: 80.0 });
    }
    return this._pose({ turn: turn * 0.6, hip: 6.0, ax: -7.0, ay: -5.0 + flutter, fx: 7.0, fy: -5.0 - flutter, lx: -5.0, ly: 1.0 + 0.6 * flutter, rx: 5.0, ry: 1.0 - 0.6 * flutter, ta: 30.0, tc: 16.0, tu: 95.0, tw: 12.0 });
  }

  _landed(pet) {
    if (pet.touchdown !== null) {
      return this._touchdown(pet);
    }
    const look = this.look;
    this.pace = 38.0;
    this._gaze(pet);
    const pose = this._pose({ ax: -5.0, ay: 2.0, fx: 5.0, fy: 2.0, lx: -6.0, rx: 6.0, ta: 30.0, tc: 8.0 });
    if (pet.dizzy > 0.0) {
      const sway = Math.sin(this.clock * 6.0);
      Object.assign(pose, { hip: 2.0, bx: 1.6 * sway, hx: 1.6 * Math.sin(this.clock * 6.0 - 0.8), hy: 1.0, ta: -30.0, tc: 2.0 });
      return pose;
    }
    if (this.since < 0.12) {
      look.eyes = pet.vyAtLanding > 900.0 ? "wince" : "half";
    }
    return this._press(pet, pose);
  }

  // Surfing the cursor: knees bent, arms out, leaning into it.
  _riding(pet) {
    const [look, clock] = [this.look, this.clock];
    look.mouth = "laugh";
    look.eyes = Math.abs(this.velocity) > 500.0 ? "wide" : "open";
    const lean = Math.max(-3.0, Math.min(3.0, this.swing * 3.0 * pet.facing));
    const wobble = Math.sin(clock * 8.0);
    return this._pose({ turn: 0.5, hip: 3.0, lean: lean, hx: lean * 0.6, lx: -6.0, rx: 6.0, ax: -8.0, ay: -1.0 + wobble, fx: 8.0, fy: -1.0 - wobble, ta: 25.0 + 20.0 * this.swing * pet.facing, tc: 5.0, tw: 18.0 });
  }

  // By the scruff: everything hangs, and swings after the hand.
  _held(pet) {
    const [look, t] = [this.look, this.since];
    const swing = Math.max(-5.0, Math.min(5.0, this.swing * 5.0 * pet.facing));
    const kick = mod(t, 2.4) < 0.7 ? Math.sin(this.clock * 16.0) : 0.0;
    look.ears = "back";
    look.eyes = t < 1.0 ? "wide" : "half";
    look.mouth = t < 0.5 ? "o" : "wobble";
    return this._pose({ hip: 6.0, bx: swing * 0.4, lean: -swing * 0.4, lx: -3.0 + swing + kick, ly: 0.4 + kick, rx: 3.0 + swing + kick, ry: 0.4 - kick, ax: -2.0 + swing * 0.6, ay: 5.0, fx: 2.0 + swing * 0.6, fy: 5.0, ta: -24.0, tc: 17.0, tw: 10.0 });
  }

  // Down to sit, round into a ball - and back up the same way on waking.
  _sleepy(pet) {
    const [look, u] = [this.look, this.curl];
    const waking = pet.mood !== "sleep";
    look.mouth = "smile";
    look.eyes = waking || u < 0.25 ? "half" : "shut";
    if (u < 0.4) {
      look.ears = waking ? "up" : "droop";
      return this._pose({ hip: 1.5, hy: 1.0 + 2.0 * between(u, 0.1, 0.4), lx: -7.0, rx: 7.0, ax: 0.0, ay: 4.0, fx: 0.0, fy: 4.0, ta: -20.0, tc: 6.0 });
    }
    look.view = "ball";
    look.mouth = u > 0.7 ? "nap" : "smile";
    const rise = Math.sin(this.clock * 1.3 - 0.6) > 0.0;
    this.pace = 12.0;
    return this._pose({ hy: -5.0 * (1.0 - between(u, 0.6, 0.95)) - (rise && u >= 1.0 ? 1.0 : 0.0) });
  }

  _actYawn(pet, t) {
    const look = this.look;
    const wide = t < 0.9;
    [look.mouth, look.eyes] = wide ? ["yawn", "shut"] : ["smile", "half"];
    const pose = this._pose({ hip: wide ? 4.5 : 3.0, hy: wide ? -1.0 : 1.0, tw: 2.0 });
    if (wide) {
      look.over = "f";
      this._at(pose, "f", 7.0, -15.0);
    }
    return pose;
  }

  _actWave(pet, t) {
    const look = this.look;
    [look.mouth, look.over] = ["laugh", "f"];
    look.gaze = [this._gaze(pet), 0];
    this.pace = 40.0;
    const pose = this._pose({ turn: 0.2, hx: -1.5, lean: -0.5, fb: 2.0, ta: 6.0, tc: 16.0, tw: 16.0 });
    this._at(pose, "f", 17.0 + 3.0 * Math.sin(t * 17.0), -20.0 + Math.abs(Math.sin(t * 17.0)));
    return pose;
  }

  _actLook(pet, t) {
    const ahead = this._gaze(pet);
    this.look.mouth = "smile";
    return this._pose({ turn: 1.0 * ahead, hx: 1.0 * ahead, hip: 4.6, ax: -1.0, fx: 1.0 });
  }

  // Sitting: licks the glove, then rubs it over an ear.
  _actGroom(pet, t) {
    const [look, u] = [this.look, mod(t, 1.3)];
    look.bareheaded = true;
    look.over = "f";
    const pose = this._pose({ hip: 1.5, lx: -7.0, rx: 7.0, ax: 1.0, ay: 4.0, ta: -4.0, tc: 9.0 });
    if (u < 0.65) {
      look.mouth = mod(Math.trunc(t * 9.0), 2) === 0 ? "lick" : "smile";
      look.eyes = "half";
      this._at(pose, "f", 4.0, -9.0 + 0.8 * Math.sin(t * 28.0));
    } else {
      [look.mouth, look.eyes, look.ears] = ["smile", "shut", "twitch"];
      const rub = Math.sin((u - 0.65) / 0.65 * Math.PI * 2.0);
      pose.hx = -1.0;
      this._at(pose, "f", 11.0, -19.0 - 3.0 * rub);
    }
    return pose;
  }

  _actStretch(pet, t) {
    const look = this.look;
    if (t < 1.3) {
      const up = between(t, 0.0, 0.5);
      const shake = t > 0.6 ? 0.6 * Math.sin(t * 40.0) : 0.0;
      [look.mouth, look.eyes] = ["yawn", "shut"];
      return this._pose({ hip: 4.0 + 3.0 * up, hy: -1.0 * up, hx: shake, ax: -8.0, ay: -15.0 * up, fx: 8.0, fy: -15.0 * up, ab: -2.0, fb: 2.0, lx: -4.0, rx: 4.0, ta: 6.0, tc: 26.0, tu: 86.0, tw: 3.0 });
    }
    [look.mouth, look.eyes] = ["smile", "happy"];
    return this._pose({ hip: 3.2, bx: Math.sin(t * 34.0), hx: -Math.sin(t * 34.0) });
  }

  _actChase(pet, t) {
    const look = this.look;
    this.pace = 40.0;
    [look.eyes, look.mouth] = ["wide", "laugh"];
    look.gaze = [-1, 1];
    const run = t * 3.2;
    const [front, back] = [footAt(run, 5.0, 3.0), footAt(run + 0.5, 5.0, 3.0)];
    return this._pose({ turn: 0.6, hip: 3.4, lean: -1.5, hx: -2.0, hy: 1.0, rx: front[0], ry: front[1], lx: back[0], ly: back[1], ax: -7.0, ay: 1.0, fx: -5.0, fy: 3.0, ta: 4.0, tc: 18.0, tu: 110.0, tw: 10.0 });
  }

  _actFly(pet, t) {
    const [look, at] = [this.look, pet.flyAt];
    if (at !== null) {
      const across = at[0] * pet.facing;
      look.gaze = [Math.abs(across) < 8.0 ? 0 : across > 0 ? 1 : -1, -1];
      [look.mouth, look.ears] = ["smile", "up"];
      const ready = between(t, 2.4, 2.9);
      return this._pose({ turn: Math.max(-1.0, Math.min(1.0, across / 30.0)), hx: Math.max(-1.5, Math.min(1.5, across / 16.0)), hy: -1.0 + 2.0 * ready, hip: 4.0 - 2.0 * ready, ax: -3.0 * ready - 1.0, tw: 14.0 });
    }
    this.pace = 40.0;
    const swat = t < 3.3;
    [look.eyes, look.mouth, look.over] = swat ? ["angry", "laugh", "f"] : ["happy", "grin", ""];
    if (swat) {
      return this._pose({ hip: 6.0, lift: 2.0, lean: 1.0, fx: 7.0, fy: -13.0, ax: -6.0, ay: 1.0, ta: -30.0, tc: 6.0 });
    }
    return this._pose({ hip: 4.0, ax: 2.0, ay: 2.0, fx: -2.0, fy: 2.0, ta: 4.0, tc: 22.0, tu: 92.0 });
  }

  _actSneeze(pet, t) {
    const look = this.look;
    if (t < 0.8) {
      const build = between(t, 0.0, 0.7);
      [look.eyes, look.mouth, look.ears] = [t > 0.3 ? "shut" : "half", t > 0.4 ? "yawn" : "o", "back"];
      return this._pose({ turn: 0.6, hip: 4.0 + 1.5 * build, hx: -2.0 * build, hy: -2.0 * build, lean: -1.0 * build, ax: -3.0, ay: 2.0 });
    }
    this.pace = 60.0;
    [look.eyes, look.mouth, look.ears] = ["wince", "wobble", "back"];
    const fade = between(t, 0.95, 1.3);
    return this._pose({ turn: 0.8, hip: 2.5 + 1.5 * fade, lean: 2.0 - 2.0 * fade, hx: 4.0 - 4.0 * fade, hy: 3.0 - 3.0 * fade, ax: -5.0, ay: 1.0, fx: -1.0, fy: 4.0, ta: 10.0, tc: 30.0, tu: 80.0 });
  }

  // Sits and swings its feet.
  _actSit(pet, t) {
    const look = this.look;
    const ahead = this._gaze(pet);
    look.mouth = "smile";
    const swing = Math.sin(t * 5.0);
    return this._pose({ hip: 1.5, turn: 0.5 * ahead, lx: -7.0, rx: 7.0, ly: Math.max(0.0, 1.6 * swing), ry: Math.max(0.0, -1.6 * swing), ax: -2.0, ay: 3.0, fx: 2.0, fy: 3.0, hx: 0.8 * Math.sin(t * 2.5), hy: 0.5 + 0.5 * Math.sin(t * 5.0), ta: -4.0, tc: 8.0, tw: 14.0 });
  }

  _actSaw(pet, t) {
    const look = this.look;
    this.pace = 40.0;
    look.over = "f";
    if (t < 0.8) {
      look.gaze = [1, 1];
      return this._pose({ turn: 0.8, hip: 3.0 + 1.0 * between(t, 0.0, 0.8), ax: 8.0, ay: 3.0, fx: 5.0, fy: 3.0 });
    }
    if (t >= 4.4) {
      [look.mouth, look.eyes, look.over] = ["laugh", "happy", ""];
      return this._pose({ hip: 5.0, ax: -7.0, ay: -7.0, fx: 7.0, fy: -7.0, ta: 4.0, tc: 24.0, tu: 92.0, tw: 16.0 });
    }
    const stroke = Math.sin((t - 0.8) * 14.0);
    [look.gaze, look.mouth, look.eyes] = [[1, 1], "teeth", "half"];
    const pose = this._pose({ turn: 0.8, lean: 1.0 + 0.7 * stroke, hx: 1.0, hip: 3.6, lx: -6.0, rx: 4.0, hy: 0.5 - 0.5 * stroke });
    this._at(pose, "a", 9.0, -5.0);
    this._at(pose, "f", 8.0 + 3.5 * stroke, -9.0);
    return pose;
  }

  // Turns round, none the wiser, with the seat of his suit torn and his boxers out.
  _actOops(pet, t) {
    const look = this.look;
    if (t < 0.3) {
      return this._pose({ turn: 1.0 });
    }
    if (t < 1.9) {
      look.view = "back";
      const wiggle = Math.sin(t * 11.0);
      return this._pose({ bx: 1.2 * wiggle, hx: -1.2 * wiggle, ax: -2.0, ay: 3.0, fx: 2.0, fy: 3.0, ab: -2.0, fb: 2.0, ta: 2.0, tc: 17.0, tw: 14.0 });
    }
    look.gaze = [-1, 1];
    const pose = this._pose({ hip: 3.0, hy: 1.0, lx: -3.0, rx: 3.0, hx: 0.5 * Math.sin(t * 24.0), ta: -60.0, tc: 6.0, tw: 2.0 });
    if (t > 2.2) {
      look.over = "af";
      this._at(pose, "a", -11.0, -11.0);
      this._at(pose, "f", 11.0, -11.0);
    }
    return pose;
  }

  // Pushes it over the edge, a nudge at a time, looking you in the eye.
  _actMug(pet, t) {
    let nudge;
    const look = this.look;
    const fallen = t - MUG_PUSHES.at(-1);
    if (fallen > 0.9) {
      [look.mouth, look.gaze] = ["o", [-1, -1]];
      return this._pose({ turn: -0.4, hx: 0.6 * Math.sin(t * 6.0), ax: 2.0, ay: 4.0, fx: -2.0, fy: 4.0, tw: 12.0 });
    }
    if (fallen > 0.3) {
      [look.eyes, look.ears, look.mouth] = fallen < 0.6 ? ["wince", "back", "teeth"] : ["wide", "up", "smile"];
      return this._pose({ turn: 0.6, hip: 3.2, ax: -3.0, ay: 2.0, fx: 2.0, fy: 2.0 });
    }
    this.pace = 24.0;
    nudge = 0.0;
    for (const at of MUG_PUSHES) {
      nudge = Math.max(nudge, between(t, at - 0.25, at) - between(t, at + 0.12, at + 0.4));
    }
    if (t < 0.7) {
      [look.gaze, look.mouth] = [[1, 1], "smile"];
      return this._pose({ turn: 0.9, lean: 1.0, hx: 1.0, tw: 12.0 });
    }
    [look.gaze, look.mouth] = [[0, 0], "smirk"];
    const pose = this._pose({ turn: 0.25, lean: 0.6 + 0.8 * nudge, tw: 20.0, tt: 20.0 });
    this._at(pose, "f", 7.0 + mugAt(t)[0] / 2.0 * nudge * 0.45, -5.0);
    return pose;
  }

  _actHang(pet, t) {
    let pose;
    const [look, clock] = [this.look, this.clock];
    if (t < 0.5) {
      [look.gaze, look.mouth] = [[1, 1], "smile"];
      return this._pose({ turn: 1.0, lean: 2.0, hx: 2.0, hy: 1.0, hip: 3.4, ax: -6.0, ay: 0.0 });
    }
    if (t > HANG_UNTIL + 0.75) {
      [look.eyes, look.mouth, look.over] = ["happy", "laugh", "f"];
      pose = this._pose({ turn: 0.0, fx: 1.0, fy: -2.0 });
      this._at(pose, "f", 8.0, -21.0);
      return pose;
    }
    this.pace = 34.0;
    const climbing = t > HANG_UNTIL;
    const kick = Math.sin(clock * (climbing ? 26.0 : 7.0));
    const swing = climbing ? 0.0 : 1.6 * Math.sin(t * 3.4);
    if (t < HANG_FROM + 0.5) {
      [look.eyes, look.mouth, look.ears] = ["wide", "o", "back"];
    } else if (climbing) {
      [look.eyes, look.mouth] = ["wince", "teeth"];
    } else {
      look.gaze = mod(t, 2.0) < 1.0 ? [0, 0] : [-1, -1];
      look.mouth = t < 2.6 ? "wobble" : "grin";
    }
    pose = this._pose({ turn: -0.25, hip: 6.0, bx: swing, lean: -swing * 0.5, lx: -3.0 + swing + kick, ly: Math.max(0.0, 1.5 * kick), rx: 3.0 + swing + kick, ry: Math.max(0.0, -1.5 * kick), ta: -22.0, tc: 17.0, tw: 14.0 });
    if (pet.edge !== null) {
      const [cornerX, cornerY] = [(pet.edge[0] - pet.x) * pet.facing / 2.0, (pet.edge[1] - pet.y) / 2.0];
      this._at(pose, "a", Math.max(-26.0, cornerX - 5.0), Math.max(-46.0, cornerY));
      this._at(pose, "f", Math.max(-26.0, cornerX - 1.0), Math.max(-46.0, cornerY));
    }
    return pose;
  }

  _actPolish(pet, t) {
    let pose;
    const look = this.look;
    look.bareheaded = true;
    if (t < 0.5) {
      [look.mouth, look.eyes, look.over, look.cloth] = ["o", "half", "f", true];
      pose = this._pose({ hy: 0.5 });
      this._at(pose, "f", 5.0, -9.0);
      return pose;
    }
    if (t < 2.6) {
      [look.mouth, look.gaze, look.eyes] = ["smile", [0, 1], "open"];
      [look.gleam, look.cloth] = [mod(t, 1.05) / 1.05, true];
      const angle = t * 15.0;
      pose = this._pose({ hx: 0.7 * Math.sin(angle), hy: 0.5 });
      this._at(pose, "f", 1.0 + 3.5 * Math.cos(angle), -7.0 + 1.6 * Math.sin(angle));
      return pose;
    }
    for (const [start, x, y] of [[2.6, -9, -25], [2.9, 12, -18], [3.2, -6, -8], [3.9, 6, -23]]) {
      const age = t - start;
      if (0.0 <= age && age < 0.4) {
        look.sparkles.push([x, y, age < 0.1 || age > 0.3 ? 1 : 2]);
      }
    }
    look.mouth = "smirk";
    if (t >= 3.0) {
      look.shades = between(t, 3.0, 3.35);
    }
    const cool = between(t, 3.3, 3.6);
    look.over = t >= 3.3 ? "f" : "";
    pose = this._pose({ hip: 4.0, lean: -0.6 * cool, turn: 0.25 * cool, ax: 5.0 * cool - 1.0, ay: 4.0 - cool, tw: 12.0 });
    if (cool > 0.0) {
      this._at(pose, "f", 7.0, -13.0 + 2.0 * (1.0 - cool));
      pose.fb = -3.0;
    }
    return pose;
  }
}
return { SPIN_MIN_S, SPIN_ROOM, Rig };
})();
const pet_core = (() => {
// The desktop pet's core -- physics, behaviour and pixel art -- ported line for line from
// assets/python/desktop_pet/core.py. No DOM here: pet-dom.js is the browser adapter.
// A seeded pet reproduces assets/reference_trace.json exactly; keep it that way when editing.

const { ACTS, COSTUME_ACTS, CUES, HANG_DROP, HANG_OUT, HANG_UNTIL, LOVES, ROLLS, mugAt } = acts;
const { COSTUMES: WARDROBE } = costumes;
const { Rig } = rig;
const { ANGRY, PALETTE, between } = stage;

const GRAVITY = 2200.0;
const WALK_SPEED = 70.0;
const MAX_JUMP_UP = 420.0;
const MAX_JUMP_ACROSS = 700.0;
const EDGE_MARGIN = 14.0;
const CATCH_RADIUS = 30.0;
const SHAKE_SPEED = 2600.0;
const SLEEP_AFTER = 40.0;
const MAX_SPEED = 2600.0;

const Mood = Object.freeze({
  IDLE: "idle", WALK: "walk", CROUCH: "crouch", AIR: "air", LAND: "land",
  RIDE: "ride", HELD: "held", SLEEP: "sleep", ACT: "act",
});

const GNSS_ACTS = Object.freeze({ gps: 3.0, jam: 3.0, spoof: 3.0, pps: 5.2, cesium: 4.0, holdover: 5.0 });
const ACT_PACKS = Object.freeze({ gnss: GNSS_ACTS });
const ACT_CHANCE = 0.12;
const REACTIONS = Object.freeze({ yawn: 1.4, wave: 1.0, look: 2.4 });
// What the pet does on its own, between everything else; "oops" only for a skin drawn from behind.
const EVERYDAY_ACTS = Object.freeze({
  groom: 2.6, stretch: 1.8, chase: 2.4, fly: 3.6, sneeze: 1.3, sit: 4.0, oops: 4.4, saw: 5.4,
});
const OOPS_BACK = Object.freeze([0.3, 1.9]);
const SAW_FROM = 0.8;
const SAW_UNTIL = 4.4;
const POKES_TO_FUME = 5;
const POKE_WINDOW_S = 2.0;
const SPEECH_S = 3.5;
const EVERYDAY_CHANCE = 0.2;
// Acts that need an edge with nothing beyond it, and how far from it they are done.
const ERRANDS = Object.freeze({ mug: 40.0, hang: 14.0 });
const EDGE_ROOM = 48.0;
const DIZZY_SPEED = 1500.0;
const DIZZY_S = 1.8;
// The ways a puppet comes down from a throw, never the same one twice running, and their seconds.
const LANDINGS = Object.freeze({ paws: 0.7, pushups: 2.8, hero: 1.3, roll: 1.3, stick: 1.2 });
// Thrown faster than this, a puppet does not land: it crashes, and is sore for a while after.
const HARD_THROW = 1500.0;
const WALL_HURTS = 600.0;
const CRASH_S = 2.8;
const SORE_S = 12.0;
const PURR_AFTER = 0.5;
const LOOK_CHANCE = 0.1;
const STALK_SPEED = 22.0;

class Mulberry32 {
  constructor(seed) { this.state = seed >>> 0; }
  random() {
    this.state = (this.state + 0x6D2B79F5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  uniform(a, b) { return a + (b - a) * this.random(); }
  choice(seq) { return seq[Math.floor(this.random() * seq.length)]; }
}

class MathRandom {
  random() { return Math.random(); }
  uniform(a, b) { return a + (b - a) * Math.random(); }
  choice(seq) { return seq[Math.floor(Math.random() * seq.length)]; }
}

const dist = (dx, dy) => Math.sqrt(dx * dx + dy * dy);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

class Ledge {
  constructor(left, right, y, key = null) { Object.assign(this, { left, right, y, key }); }
  holds(x, slack = 6.0) { return this.left - slack <= x && x <= this.right + slack; }
}

class Bounds {
  constructor(left, top, right, bottom) { Object.assign(this, { left, top, right, bottom }); }
}

class Particle {
  constructor(kind, x, y, vx, vy, life) { Object.assign(this, { kind, x, y, vx, vy, life }); }
}

function ballistic([sx, sy], [tx, ty], lift) {
  const apex = Math.min(sy, ty) - lift;
  const vy = -Math.sqrt(2.0 * GRAVITY * (sy - apex));
  const rise = -vy / GRAVITY;
  const fall = Math.sqrt(2.0 * (ty - apex) / GRAVITY);
  return [(tx - sx) / (rise + fall), vy];
}

class Pet {
  constructor(x, y, { rng = new MathRandom(), skin = AMIR, acts = {} } = {}) {
    Object.assign(this, {
      x, y, rng, vx: 0.0, vy: 0.0, mood: Mood.AIR, facing: 1, ledge: null, timer: 0.0, clock: 0.0,
      walkPhase: 0.0, squash: 0.0, blink: 0.0, pouncing: false, launch: [0.0, 0.0], aimY: null,
      plannedY: null, rideOffset: [4.0, 0.0], quiet: 0.0, emotion: null, feelingLeft: 0.0, beat: 0.0,
      particles: [], skin, nextBlink: 3.0, cursor: [0.0, 0.0], cursorStill: 0.0, cursorSpeed: 0.0,
      cursorVelocity: [0.0, 0.0], act: null, actTime: 0.0, actBeat: 0.0, lastAct: null, thinking: false,
      acts: { ...acts }, gaze: null, gazeLeft: 0.0, away: 0.0, target: null, ear: 0.0, nextEar: 5.0,
      dizzy: 0.0, vyAtLanding: 0.0, fall: null, fallS: 0.0, hurled: false,
      touchdown: null, lastLanding: "", sore: 0.0, petting: 0.0, purrBeat: 0.0, speech: null, speechLeft: 0.0, pokes: [],
      errand: null, edge: null, bounds: null, puppet: null,
    });
  }

  // The puppet that draws it, for a skin that has one.
  get rig() {
    if (this.skin.rig === null) return null;
    if (this.puppet === null) this.puppet = new this.skin.rig();
    this.puppet.wear(this.skin.costume);
    return this.puppet;
  }

  get purring() {
    return this.petting >= PURR_AFTER && [Mood.IDLE, Mood.SLEEP, Mood.LAND, Mood.ACT].includes(this.mood);
  }

  get breathing() {
    if (this.mood === Mood.SLEEP) return 0.06 * Math.sin(this.clock * 1.3);
    if (this.mood === Mood.IDLE || (this.mood === Mood.ACT && this.act === "sit")) {
      return (this.purring ? 0.05 : 0.025) * Math.sin(this.clock * (this.purring ? 3.2 : 2.2));
    }
    return 0.0;
  }

  get tailUp() {
    if (this.mood === Mood.SLEEP) return false;
    if (this.purring || this.mood === Mood.AIR) return true;
    const rate = this.expression === "angry" ? 6.0 : (this.expression === "sad" ? 0.0 : 1.6);
    return rate > 0.0 && Math.trunc(this.clock * rate) % 2 === 0;
  }

  get flyAt() {
    if (this.act !== "fly" || this.actTime >= 3.0) return null;
    const t = this.actTime;
    return [30.0 * Math.cos(t * 2.6), -this.skin.height - 26.0 + 10.0 * Math.sin(t * 5.3)];
  }

  get facingAway() {
    return this.act === "oops" && OOPS_BACK[0] <= this.actTime && this.actTime < OOPS_BACK[1];
  }

  get expression() {
    if (this.emotion !== null || this.act === null) return this.emotion;
    const t = this.actTime;
    if ((this.act === "jam" && 0.8 <= t && t < 2.2) || (this.act === "spoof" && t >= 1.8)) return "angry";
    if (this.act === "holdover" && t >= 1.0) return "sad";
    if (this.act === "oops" && t >= OOPS_BACK[1]) return "embarrassed";
    return null;
  }

  get eyesClosed() {
    if (this.mood === Mood.SLEEP || this.blink > 0.0 || this.purring) return true;
    if (this.act === "yawn" && this.actTime < 0.9) return true;
    if (this.act === "stretch" && this.actTime < 1.3) return true;
    if (this.act === "sneeze" && 0.3 <= this.actTime && this.actTime < 0.9) return true;
    return this.act === "groom" && Math.trunc(this.actTime * 3) % 2 === 1;
  }

  get armsRaised() {
    if (this.mood === Mood.HELD || this.mood === Mood.RIDE || (this.mood === Mood.AIR && this.vy < 0)) return true;
    if (this.act === "wave") return Math.trunc(this.actTime * 6) % 2 === 0;
    if (this.act === "yawn") return this.actTime < 0.9;
    if (this.act === "stretch") return 0.4 <= this.actTime && this.actTime < 1.3;
    if (this.act === "fly") return 3.0 <= this.actTime && this.actTime < 3.5;
    if (this.act === "saw") {
      return SAW_FROM <= this.actTime && this.actTime < SAW_UNTIL && Math.trunc(this.actTime * 7) % 2 === 0;
    }
    return this.act === "cesium" || (this.act === "gps" && this.actTime >= 1.2);
  }

  look() {
    if (this.act === "spoof" && this.actTime >= 0.4) return -1;
    if (this.act === "oops" && this.actTime >= OOPS_BACK[1]) return -1;
    if (this.act === "saw") return this.facing;
    const fly = this.flyAt;
    if (fly !== null) return Math.abs(fly[0]) < 10 ? 0 : (fly[0] > 0 ? 1 : -1);
    if (this.act === "look") return [-1, 1, 0][Math.trunc(this.actTime / 0.8) % 3];
    if (this.gaze !== null) {
      const dx = this.gaze[0] - this.x;
      return Math.abs(dx) < 24 ? 0 : (dx > 0 ? 1 : -1);
    }
    const [cx, cy] = this.cursor;
    if (dist(cx - this.x, cy - this.y) < 900) {
      const dx = cx - this.x;
      return Math.abs(dx) < 24 ? 0 : (dx > 0 ? 1 : -1);
    }
    return this.facing;
  }

  step(dt, ledges, cursor, bounds) {
    dt = Math.max(0.0, Math.min(dt, 0.05));
    this.clock += dt;
    this.trackCursor(dt, cursor);
    this.tickFace(dt);
    this.tickParticles(dt);
    this.squash *= Math.exp(-10.0 * dt);
    if (Math.abs(this.squash) < 0.01) this.squash = 0.0;
    this.tickFeeling(dt);
    this.tickPetting(dt);
    if (this.speechLeft > 0.0) {
      this.speechLeft = Math.max(0.0, this.speechLeft - dt);
      if (this.speechLeft === 0.0) this.speech = null;
    }
    if (this.dizzy > 0.0) this.dizzy = Math.max(0.0, this.dizzy - dt);
    this.sore = Math.max(0.0, this.sore - dt);
    if (this.mood !== Mood.AIR) this.fall = null;
    if (this.mood !== Mood.LAND) this.touchdown = null;
    if (this.mood !== Mood.ACT) this.act = null;
    if (this.mood !== Mood.WALK || this.emotion !== null) this.errand = null;
    this.bounds = bounds;
    // A widget too close to the top would leave its head outside the window. The floor has no key.
    ledges = ledges.filter((ledge) => ledge.key === null || ledge.y - this.skin.height >= bounds.top);
    const handler = {
      [Mood.IDLE]: this.grounded, [Mood.WALK]: this.grounded, [Mood.SLEEP]: this.sleeping,
      [Mood.CROUCH]: this.crouching, [Mood.AIR]: this.flying, [Mood.LAND]: this.landing,
      [Mood.RIDE]: this.riding, [Mood.HELD]: this.held, [Mood.ACT]: this.acting,
    }[this.mood];
    handler.call(this, dt, ledges);
    this.keepInside(bounds, ledges);
    this.rig?.step(dt, this);
  }

  grab() {
    this.mood = Mood.HELD;
    this.ledge = null;
    this.pouncing = false;
    this.vx = this.vy = 0.0;
    this.say("!");
  }

  dragTo(x, y) { this.x = x; this.y = y; }

  throw(vx, vy) {
    this.vx = clamp(vx, -MAX_SPEED, MAX_SPEED);
    this.vy = clamp(vy, -MAX_SPEED, MAX_SPEED);
    this.mood = Mood.AIR;
    this.pouncing = false;
    this.aimY = null;
    if (this.skin.rig !== null) {
      [this.fall, this.fallS, this.touchdown] = [0.0, 0.0, null];
      this.hurled = dist(this.vx, this.vy) >= HARD_THROW;
      if (Math.abs(this.vx) > 30.0) this.facing = this.vx > 0.0 ? 1 : -1;
    }
  }

  cheer() {
    this.say("heart");
    if ([Mood.IDLE, Mood.WALK, Mood.SLEEP, Mood.LAND].includes(this.mood)) {
      this.vy = -520.0;
      this.vx = 0.0;
      this.mood = Mood.AIR;
      this.ledge = null;
    }
  }

  // A click on it. One too many, too fast, and it is fed up -- cross, and tells you so.
  // Says something, in a bubble over its head.
  tell(text, seconds = SPEECH_S) {
    this.speech = text;
    this.speechLeft = seconds;
  }

  poke() {
    this.pokes = this.pokes.filter((at) => this.clock - at < POKE_WINDOW_S);
    this.pokes.push(this.clock);
    if (this.pokes.length < POKES_TO_FUME) return;
    this.pokes = [];
    this.tell(this.skin.fedUp);
    this.feel("angry", SPEECH_S);
  }

  watch(x, y, seconds = 1.5) { this.gaze = [x, y]; this.gazeLeft = seconds; }

  startle() {
    if (![Mood.IDLE, Mood.WALK, Mood.LAND, Mood.SLEEP, Mood.ACT].includes(this.mood)) return;
    this.act = null;
    this.say("!");
    this.squash = -0.2;
    this.leave(0.0, -330.0);
  }

  perform(act) {
    const known = [this.acts, REACTIONS, EVERYDAY_ACTS, this.skin.acts].some((acts) => Object.hasOwn(acts, act));
    if (act === "oops" && !this.skin.hasBack) return false;
    if (!known || this.ledge === null || ![Mood.IDLE, Mood.WALK, Mood.LAND].includes(this.mood)) return false;
    if (Object.hasOwn(ERRANDS, act)) return this.setOut(act);
    this.begin(act);
    return true;
  }

  begin(act) {
    this.act = act; this.actTime = 0.0; this.actBeat = 0.0;
    this.mood = Mood.ACT;
    this.vx = 0.0;
    if (act === "wave") this.say("hi");
  }

  // Off to an edge to do `act` there -- if there is one with room beyond it.
  setOut(act) {
    for (const side of [this.facing, -this.facing]) {
      const spot = this.spot(act, side);
      if (spot === null) continue;
      if (Math.abs(spot - this.x) < 3.0) {
        this.x = spot; this.facing = side;
        this.begin(act);
      } else {
        this.errand = [act, side];
        this.mood = Mood.WALK;
        this.facing = spot > this.x ? 1 : -1;
      }
      return true;
    }
    return false;
  }

  spot(act, side) {
    const { ledge, bounds } = this;
    if (ledge === null || bounds === null) return null;
    const edge = side > 0 ? ledge.right : ledge.left;
    const spot = edge - side * ERRANDS[act];
    const beyond = edge + side * EDGE_ROOM;
    if (beyond < bounds.left || beyond > bounds.right) return null;
    if (spot < ledge.left + EDGE_MARGIN || spot > ledge.right - EDGE_MARGIN) return null;
    if (act === "hang" && ledge.y + HANG_DROP > bounds.bottom) return null;
    return spot;
  }

  endAct() {
    this.act = null;
    this.edge = null;
    this.mood = Mood.IDLE;
    this.timer = this.rng.uniform(0.8, 2.0);
  }

  // The ground of a "hang": over the edge, down, and back up, wherever the edge goes.
  holdOn(ledges) {
    const ledge = Pet.refresh(this.ledge, ledges);
    if (ledge === null) {
      this.edge = null;
      this.leave(0.0, 0.0);
      return false;
    }
    this.ledge = ledge;
    const t = this.actTime;
    const side = this.facing;
    const corner = side > 0 ? ledge.right : ledge.left;
    const out = between(t, 0.5, 0.75) - between(t, HANG_UNTIL + 0.35, HANG_UNTIL + 0.7);
    const down = between(t, 0.6, 0.9) - between(t, HANG_UNTIL, HANG_UNTIL + 0.5);
    this.edge = [corner, ledge.y];
    this.x = corner + side * (out * (ERRANDS.hang + HANG_OUT) - ERRANDS.hang);
    this.y = ledge.y + down * HANG_DROP;
    return true;
  }

  acting(dt, ledges) {
    if (!(this.act === "hang" ? this.holdOn(ledges) : this.stand(ledges))) return;
    const before = this.actTime;
    this.actTime += dt;
    const t = this.actTime;
    const act = this.act;
    const reached = (moment) => before < moment && moment <= t;
    if (act === "yawn") {
      this.squash = t < 0.9 ? -0.16 : 0.1;
      if (t >= REACTIONS.yawn) {
        this.act = null;
        this.mood = Mood.SLEEP;
        this.timer = 0.0;
      }
      return;
    }
    if (act === "gps" && reached(GNSS_ACTS.gps)) {
      this.endAct();
      this.say("FIX");
      this.cheer();
      return;
    }
    if (act === "jam" && t >= 2.2) {
      this.walkPhase += dt * 16.0;
    } else if (act === "spoof") {
      if (reached(1.8)) this.say("!");
      if (reached(2.4)) {
        for (const side of [-1, 1]) {
          this.particles.push(new Particle("puff", ghostOffset(2.4), -this.skin.height / 2, side * 50.0, -30.0, 0.6));
        }
      }
    } else if (act === "pps" && t >= 1.0 && Math.floor(before) < Math.floor(t)) {
      this.squash = 0.12;
      this.particles.push(new Particle("ring", 0.0, 0.0, 0.0, 0.0, 0.4));
    } else if (act === "holdover" && t >= 1.0) {
      this.actBeat -= dt;
      if (this.actBeat <= 0.0) {
        this.actBeat = 0.8;
        const side = this.rng.choice([-1, 1]);
        this.particles.push(new Particle("tear", side * (this.skin.width / 2 + 3), -this.skin.height * 0.85,
          side * 18.0, 40.0, 0.6));
      }
    } else if (act === "groom") {
      this.squash = 0.05 * Math.sin(t * 12.0);
    } else if (act === "stretch") {
      this.squash = t < 1.2 ? 0.3 * Math.sin(Math.PI * Math.min(t, 1.2) / 1.2) : -0.1;
    } else if (act === "chase") {
      this.walkPhase += dt * 14.0;
      if (Math.floor(before / 0.22) < Math.floor(t / 0.22)) this.facing = -this.facing;
      if (reached(EVERYDAY_ACTS.chase - 0.05)) {
        this.say("?");
        this.dizzy = 1.0;
      }
    } else if (act === "fly") {
      if (reached(2.8)) this.squash = 0.25;
      if (reached(3.0)) {
        this.squash = -0.25;
        this.say("!");
        const fx = 30.0 * Math.cos(3.0 * 2.6);
        const fy = -this.skin.height - 26.0;
        this.particles.push(new Particle("puff", fx, fy, 0.0, -20.0, 0.5));
      }
    } else if (act === "sneeze") {
      if (t < 0.8) this.squash = -0.18 * Math.min(1.0, t / 0.6);
      if (reached(0.8)) {
        this.squash = 0.28;
        for (const spread of [-25.0, 0.0, 25.0]) {
          this.particles.push(new Particle("puff", this.facing * this.skin.width / 2, -this.skin.height * 0.55,
            this.facing * 110.0, spread, 0.5));
        }
      }
    } else if (act === "sit") {
      this.squash = Math.max(this.squash, 0.1);
    } else if (act === "oops") {
      const [backFrom, backUntil] = OOPS_BACK;
      if (backFrom <= t && t < backUntil) this.squash = 0.05 * Math.sin(t * 11.0);
      if (reached(backUntil)) {
        this.squash = -0.2;
        this.say("!");
      } else if (t >= backUntil) {
        this.squash = Math.max(this.squash, 0.12);
        this.actBeat -= dt;
        if (this.actBeat <= 0.0) {
          this.actBeat = 0.7;
          const side = this.rng.choice([-1, 1]);
          this.particles.push(new Particle("tear", side * (this.skin.width / 2 + 2), -this.skin.height * 0.9,
            side * 12.0, 30.0, 0.6));
        }
      }
    } else if (act === "saw") {
      const [plankX, plankY] = sawPlankAt(this);
      if (SAW_FROM <= t && t < SAW_UNTIL) {
        this.actBeat -= dt;
        if (this.actBeat <= 0.0) {
          this.actBeat = 0.12;
          const x = plankX + this.rng.uniform(-3, 3);
          this.particles.push(new Particle("dust", x, plankY + 4, this.rng.uniform(-25, 25), 70.0, 0.5));
        }
      }
      if (reached(SAW_UNTIL)) {
        this.particles.push(new Particle("puff", plankX, plankY, 0.0, -20.0, 0.5));
        this.say("heart");
      }
    }
    if (Object.hasOwn(ROLLS, act) && this.skin.rig !== null) {
      const [speed, start, stop] = ROLLS[act];
      const rolling = between(t, start, start + 0.3) - between(t, stop, stop + 0.3);
      this.x += this.facing * speed * rolling * dt;
      const left = this.ledge.left + EDGE_MARGIN;
      const right = this.ledge.right - EDGE_MARGIN;
      if ((this.x >= right && this.facing > 0) || (this.x <= left && this.facing < 0)) {
        this.x = Math.max(left, Math.min(right, this.x));
        this.facing = -this.facing;
      }
    }
    for (const [moment, mark] of this.skin.cues[act] ?? []) if (reached(moment)) this.say(mark);
    const length = [this.acts, REACTIONS, EVERYDAY_ACTS, this.skin.acts].find((acts) => Object.hasOwn(acts, act))?.[act] ?? 0.0;
    if (t >= length) this.endAct();
  }

  feel(emotion, seconds) {
    if (this.mood === Mood.ACT) this.endAct();
    if (emotion === this.emotion) {
      this.feelingLeft = Math.max(this.feelingLeft, seconds);
      return;
    }
    this.emotion = emotion;
    this.feelingLeft = seconds;
    this.beat = 0.0;
    if (this.mood === Mood.SLEEP) {
      this.mood = Mood.IDLE;
      this.timer = 1.0;
    }
    if (emotion === "angry") this.say("vein");
    else if (emotion === "sad") this.pouncing = false;
  }

  tickFeeling(dt) {
    if (this.emotion === null) return;
    this.feelingLeft -= dt;
    if (this.feelingLeft <= 0.0) {
      this.emotion = null;
      return;
    }
    const grounded = [Mood.IDLE, Mood.WALK, Mood.LAND].includes(this.mood);
    if (this.emotion === "sad") this.squash = Math.max(this.squash, 0.08);
    this.beat -= dt;
    if (this.beat > 0.0) return;
    if (this.emotion === "sad") {
      this.beat = 0.9;
      for (const [row, column] of this.skin.tears) {
        const [x, y] = this.skin.offset(row, column);
        this.particles.push(new Particle("tear", x, y, 0.0, 70.0, 0.6));
      }
    } else if (this.emotion === "angry") {
      this.beat = 0.45;
      for (const side of [-1, 1]) {
        const x = side * this.skin.width * 0.4;
        const y = -this.skin.height * 0.83;
        this.particles.push(new Particle("puff", x, y, side * 30.0, -60.0, 0.6));
      }
      if (grounded) {
        this.squash = 0.25;
        this.leave(0.0, -260.0);
      }
    } else if (this.emotion === "happy") {
      this.beat = 0.8;
      this.cheer();
    }
  }

  trackCursor(dt, cursor) {
    const [px, py] = this.cursor;
    const [cx, cy] = cursor;
    const moved = dist(cx - px, cy - py);
    if (dt > 0) {
      this.cursorVelocity = [(cx - px) / dt, (cy - py) / dt];
      this.cursorSpeed = moved / dt;
    }
    this.cursorStill = moved < 1.0 ? this.cursorStill + dt : 0.0;
    this.quiet = moved < 1.0 ? this.quiet + dt : 0.0;
    this.cursor = [cx, cy];
    if (this.gaze !== null) {
      this.gazeLeft -= dt;
      if (this.gazeLeft <= 0.0) this.gaze = null;
    }
    if (dist(cx - this.x, cy - this.y) > 400) this.away += dt;
  }

  tickFace(dt) {
    if (this.blink > 0.0) this.blink = Math.max(0.0, this.blink - dt);
    this.nextBlink -= dt;
    if (this.nextBlink <= 0.0) {
      this.blink = 0.12;
      this.nextBlink = this.rng.uniform(2.0, 6.0);
    }
    if (this.ear > 0.0) this.ear = Math.max(0.0, this.ear - dt);
    this.nextEar -= dt;
    if (this.nextEar <= 0.0) {
      this.ear = 0.18;
      this.nextEar = this.rng.uniform(4.0, 10.0);
    }
  }

  // The cursor moving over it, gently, is a hand stroking it: it purrs and stays put for it.
  tickPetting(dt) {
    const [cx, cy] = this.cursor;
    const over = dist(cx - this.x, cy - (this.y - this.skin.height / 2)) < this.skin.width * 0.6;
    const stroking = over && this.cursorStill < 0.3 && this.cursorSpeed < 900.0;
    if (stroking && [Mood.IDLE, Mood.WALK, Mood.SLEEP, Mood.LAND, Mood.ACT].includes(this.mood)) {
      this.petting += dt;
    } else if (!over) {
      this.petting = Math.max(0.0, this.petting - dt * 2.0);
    }
    if (!this.purring) return;
    if (this.mood === Mood.WALK) this.mood = Mood.IDLE;
    this.timer = Math.max(this.timer, 1.0);
    this.purrBeat -= dt;
    if (this.purrBeat <= 0.0) {
      this.purrBeat = 0.9;
      this.say(this.rng.choice(["heart", "~"]));
    }
  }

  tickParticles(dt) {
    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0.0);
  }

  say(kind) {
    const drift = this.rng.uniform(-10, 10);
    const top = -this.skin.height - 8.0;
    this.particles.push(new Particle(kind, this.rng.uniform(-6, 6), top, drift, -26.0, 1.1));
  }

  grounded(dt, ledges) {
    if (!this.stand(ledges)) return;
    if (this.mood === Mood.WALK) {
      this.walkPhase += dt * 9.0;
      this.x += this.facing * WALK_SPEED * (PACE[this.emotion] ?? 1.0) * dt;
      const ledge = this.ledge;
      if (this.errand !== null) {
        const [act, side] = this.errand;
        const spot = this.spot(act, side);
        if (spot === null) {
          this.errand = null;
        } else if ((spot - this.x) * this.facing <= 0.0) {
          this.errand = null;
          this.x = spot; this.facing = side;
          this.begin(act);
        }
        return;
      }
      if (this.x <= ledge.left + EDGE_MARGIN || this.x >= ledge.right - EDGE_MARGIN) {
        this.atEdge(ledge);
        if (this.mood === Mood.AIR) return;
      }
    }
    this.timer -= dt;
    if (this.dizzy > 0.0) return;
    if (this.quiet > SLEEP_AFTER && this.mood === Mood.IDLE) {
      this.perform("yawn");
      return;
    }
    const [cx, cy] = this.cursor;
    if (dist(cx - this.x, cy - this.y) < 220) {
      if (this.away > 4.0 && this.emotion === null) {
        this.away = 0.0;
        this.perform("wave");
        return;
      }
      this.away = 0.0;
    }
    if (this.timer <= 0.0) this.decide(ledges);
  }

  atEdge(ledge) {
    const roll = this.rng.random();
    if (roll < 0.55) {
      this.facing = this.x >= ledge.right - EDGE_MARGIN ? -1 : 1;
      this.x = Math.min(Math.max(this.x, ledge.left + EDGE_MARGIN), ledge.right - EDGE_MARGIN);
    } else if (roll < 0.8) {
      this.leave(this.facing * WALK_SPEED * 1.6, -380.0);
    } else {
      this.leave(this.facing * WALK_SPEED, 0.0);
    }
  }

  leave(vx, vy, aimY = null) {
    this.vx = vx; this.vy = vy;
    this.mood = Mood.AIR;
    this.ledge = null;
    this.aimY = aimY;
  }

  decide(ledges) {
    this.timer = this.rng.uniform(1.2, 3.5);
    const [cx, cy] = this.cursor;
    const near = dist(cx - this.x, cy - this.y) < 600;
    const reachable = this.y - cy <= MAX_JUMP_UP && Math.abs(cx - this.x) <= MAX_JUMP_ACROSS;
    let pounceChance = near && this.cursorStill > 0.6 ? 0.45 : 0.12;
    if (this.emotion === "angry") pounceChance = near ? 0.6 : 0.25;
    let roll = this.rng.random();
    if (this.emotion !== "sad" && reachable && roll < pounceChance) {
      this.aim([cx + this.rideOffset[0], cy + this.rideOffset[1]], true);
      return;
    }
    if (this.emotion === null && this.rng.random() < LOOK_CHANCE) {
      this.perform("look");
      return;
    }
    if (this.emotion === null && this.rng.random() < this.skin.lively) {
      const choices = [...Object.keys(EVERYDAY_ACTS), ...this.skin.picks]
        .filter((act) => act !== this.lastAct && (act !== "oops" || this.skin.hasBack));
      const chosen = this.rng.choice(choices);
      if (this.perform(chosen)) {
        this.lastAct = chosen;
        return;
      }
    }
    if (this.emotion === null && this.rng.random() < ACT_CHANCE) {
      const choices = Object.keys(this.acts).filter((act) => act !== this.lastAct);
      if (choices.length) {
        this.perform(this.rng.choice(choices));
        this.lastAct = this.act;
        if (this.act !== null) return;
      }
    }
    roll = this.rng.random();
    if (this.emotion === "sad" && roll < 0.7) {
      this.mood = Mood.IDLE;
    } else if (roll < 0.4) {
      this.mood = Mood.WALK;
      this.facing = this.rng.choice([-1, 1]);
    } else if (roll < 0.65) {
      this.mood = Mood.IDLE;
    } else {
      const target = this.pickLedge(ledges);
      if (target === null) this.mood = Mood.WALK;
      else this.aim(target);
    }
  }

  pickLedge(ledges) {
    const options = [];
    for (const ledge of ledges) {
      if (ledge === this.ledge || ledge.right - ledge.left < 2 * EDGE_MARGIN) continue;
      const tx = this.rng.uniform(ledge.left + EDGE_MARGIN, ledge.right - EDGE_MARGIN);
      if (Math.abs(tx - this.x) <= MAX_JUMP_ACROSS && this.y - ledge.y <= MAX_JUMP_UP) options.push([tx, ledge.y]);
    }
    return options.length ? this.rng.choice(options) : null;
  }

  aim(target, pounce = false) {
    this.launch = ballistic([this.x, this.y], target, this.rng.uniform(50.0, 110.0));
    this.plannedY = target[1];
    this.target = target;
    this.facing = target[0] >= this.x ? 1 : -1;
    this.pouncing = pounce;
    this.mood = Mood.CROUCH;
    this.timer = pounce ? 0.35 : 0.18;
    if (pounce && this.stalks) this.timer = 0.9;
    if (pounce) this.say("!");
  }

  get stalks() { return this.skin.stalks; }

  crouching(dt, ledges) {
    if (!this.stand(ledges)) return;
    const creeping = this.pouncing && this.stalks;
    this.squash = creeping ? 0.32 : 0.22;
    if (creeping) {
      this.x += this.facing * STALK_SPEED * dt;
      this.walkPhase += dt * 5.0;
    }
    this.timer -= dt;
    if (this.timer <= 0.0) {
      this.squash = -0.2;
      if (creeping && this.target !== null) this.launch = ballistic([this.x, this.y], this.target, 60.0);
      this.leave(this.launch[0], this.launch[1], this.plannedY);
    }
  }

  sleeping(dt, ledges) {
    if (!this.stand(ledges)) return;
    this.timer -= dt;
    if (this.timer <= 0.0) {
      this.particles.push(new Particle("z", 10.0, -this.skin.height - 4.0, 14.0, -22.0, 1.6));
      this.timer = 1.1;
    }
    const [cx, cy] = this.cursor;
    if (this.quiet === 0.0 && dist(cx - this.x, cy - this.y) < 250) {
      this.mood = Mood.IDLE;
      this.timer = 0.6;
      this.say("!");
    }
  }

  stand(ledges) {
    const ledge = Pet.refresh(this.ledge, ledges);
    if (ledge !== null && this.ledge !== null && ledge.key !== null) this.x += ledge.left - this.ledge.left;
    if (ledge === null || !ledge.holds(this.x)) {
      this.leave(0.0, 0.0);
      return false;
    }
    this.ledge = ledge;
    this.y = ledge.y;
    return true;
  }

  static refresh(ledge, ledges) {
    if (ledge === null) return null;
    if (ledge.key === null) {
      return ledges.find((item) => item.key === null && item.y === ledge.y && item.left === ledge.left) ?? null;
    }
    return ledges.find((item) => item.key === ledge.key) ?? null;
  }

  flying(dt, ledges) {
    const before = this.y;
    this.vy = Math.min(this.vy + GRAVITY * dt, MAX_SPEED);
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (this.pouncing && this.nearCursor()) {
      this.catchCursor();
      return;
    }
    if (this.fall !== null) {
      const left = this.timeToLand(ledges);
      if (this.fallS === 0.0) this.fallS = left;
      if (this.fallS > 0.0) this.fall = Math.max(this.fall, Math.min(1.0, 1.0 - left / this.fallS));
    }
    if (this.vy <= 0.0) return;
    const landing = ledges.filter((ledge) => before <= ledge.y + 0.5 && this.y >= ledge.y && ledge.holds(this.x)
      && (this.aimY === null || ledge.y >= this.aimY - 1.0));
    if (landing.length) {
      const ledge = landing.reduce((best, item) => (item.y < best.y ? item : best));
      this.y = ledge.y;
      this.ledge = ledge;
      this.squash = Math.min(0.35, 0.12 + this.vy / 4000.0);
      this.vyAtLanding = this.vy;
      this.vx = this.vy = 0.0;
      if (this.pouncing) this.say("?");
      const hard = this.vyAtLanding >= DIZZY_SPEED;
      this.pouncing = false;
      this.aimY = null;
      this.mood = Mood.LAND;
      this.timer = 0.25;
      if (this.fall !== null) {
        this.touchDown();
      } else if (hard) {
        this.dizzy = DIZZY_S;
        this.timer = DIZZY_S;
      }
    }
  }

  // The end of a throw: on its feet one way or another - or, thrown too hard, on its head.
  touchDown() {
    this.fall = null;
    if (this.hurled) {
      [this.touchdown, this.timer] = ["crash", CRASH_S];
      [this.dizzy, this.sore] = [CRASH_S + DIZZY_S, SORE_S];
      return;
    }
    this.touchdown = this.rng.choice(Object.keys(LANDINGS).filter((name) => name !== this.lastLanding));
    this.lastLanding = this.touchdown;
    this.timer = LANDINGS[this.touchdown];
  }

  // Seconds until it comes down on something, as it is flying now; 0 with nothing below.
  timeToLand(ledges) {
    let best = 0.0;
    for (const ledge of ledges) {
      if (ledge.y < this.y) continue;
      const t = (Math.sqrt(this.vy * this.vy + 2.0 * GRAVITY * (ledge.y - this.y)) - this.vy) / GRAVITY;
      // The floor holds it wherever it comes down: the walls send it back.
      if ((ledge.key === null || ledge.holds(this.x + this.vx * t)) && (best === 0.0 || t < best)) best = t;
    }
    return best;
  }

  held(dt) { this.walkPhase += dt * 16.0; }

  nearCursor() {
    const [cx, cy] = this.cursor;
    const [ox, oy] = this.rideOffset;
    return dist(cx + ox - this.x, cy + oy - this.y) <= CATCH_RADIUS;
  }

  catchCursor() {
    this.mood = Mood.RIDE;
    this.pouncing = false;
    this.aimY = null;
    this.timer = this.rng.uniform(2.5, 6.0);
    this.vx = this.vy = 0.0;
    this.say("heart");
  }

  landing(dt, ledges) {
    if (!this.stand(ledges)) return;
    this.timer -= dt;
    if (this.timer <= 0.0) {
      this.mood = Mood.IDLE;
      this.timer = this.rng.uniform(0.6, 1.8);
    }
  }

  riding(dt) {
    const [cx, cy] = this.cursor;
    this.x = cx + this.rideOffset[0];
    this.y = cy + this.rideOffset[1];
    this.walkPhase += dt * 14.0;
    if (this.cursorSpeed > SHAKE_SPEED) {
      const [vx, vy] = this.cursorVelocity;
      this.say("!");
      this.throw(vx * 0.6, vy * 0.6 - 200.0);
      return;
    }
    this.timer -= dt;
    if (this.timer <= 0.0) this.leave(this.rng.choice([-1, 1]) * 160.0, -420.0);
  }

  keepInside(bounds, ledges) {
    if (this.fall !== null && this.hurled && Math.abs(this.vx) > WALL_HURTS
      && !(bounds.left + EDGE_MARGIN <= this.x && this.x <= bounds.right - EDGE_MARGIN)) this.say("!");
    if (this.x < bounds.left + EDGE_MARGIN) {
      this.x = bounds.left + EDGE_MARGIN;
      this.vx = Math.abs(this.vx) * 0.5;
      this.facing = 1;
    } else if (this.x > bounds.right - EDGE_MARGIN) {
      this.x = bounds.right - EDGE_MARGIN;
      this.vx = -Math.abs(this.vx) * 0.5;
      this.facing = -1;
    }
    if (this.y < bounds.top + 40 && this.vy < 0) {
      this.y = bounds.top + 40;
      this.vy = 0.0;
    }
    if (this.y > bounds.bottom + 200) {
      const floor = ledges.length ? ledges.reduce((best, item) => (item.y > best.y ? item : best)) : null;
      this.x = floor ? (floor.left + floor.right) / 2 : (bounds.left + bounds.right) / 2;
      this.y = bounds.top + 60;
      this.vx = this.vy = 0.0;
      this.mood = Mood.AIR;
      this.ledge = null;
    }
  }
}

// -- pixel art ---------------------------------------------------------------------------

const PIXEL = 4;

const PACE = { sad: 0.45, angry: 1.8 };

const CAT_BODY = [
  ".K..........K.", ".KK........KK.", ".KHKKKKKKKKHK.", "KKKKKKKKKKKKKK", "KKKKKKKKKKKKKK",
  "KKKKSSSSSSKKKK", "KKKSWWWWWWSKKK", ".KKSSWWWWSSKK.", "..KKSSSSSSKK..", "..KKKKZZKKKK..",
  ".CKHKKZZKKKKC.", "...KKKKKKKK..K",
];
const CAT_ARMS_UP = [...CAT_BODY.slice(0, 8), "C.KKSSSSSSKK.C", ".KKKKKZZKKKKK.", "..KHKKZZKKKK..", CAT_BODY[11]];
const CAT_GROOM = [...CAT_BODY.slice(0, 7), ".KKSSWWWWSSKC.", "..KKSSSSSSKKC.", "..KKKKZZKKKK..",
  ".CKHKKZZKKKK..", CAT_BODY[11]];
// From behind -- and the pink thong it did not mean anyone to see.
const CAT_BACK = [
  ".K..........K.", ".KK........KK.", ".KKKKKKKKKKKK.", "KKKKKKKKKKKKKK", "KKKKKKKKKKKKKK",
  "KKKKKKKKKKKKKK", "KKKKKKKKKKKKKK", ".KKKKKKKKKKKK.", "..KKKKKKKKKK..", "..KPPKKKKPPK..",
  ".CKKKPPPPKKKC.", "...KKKPPKKK..K",
];
const CAT_SAD_BODY = [...CAT_BODY.slice(0, 9), ".KKKKKZZKKKKK.", ".CKHKKZZKKKKC.", CAT_BODY[11]];
const CAT_LEGS = {
  stand: ["...KK....KK.K.", "..KKK....KKK.."],
  walk_a: ["..KK.....KK.K.", ".KK.......KK.."],
  walk_b: ["....KK..KK..K.", "....KK..KK...."],
  tuck: ["...KKK..KKK.K.", ".............."],
  dangle: ["..K..K..K..KK.", ".K....KK....K."],
};
const CAT_EYES = [2, 10];
const CAT_MOUTH = {
  sad: ["KKKSSMMMMSSKKK", ".KKSMSSSSMSKK."],
  angry: ["KKKSWMWWMWSKKK", ".KKSSWWWWSSKK."],
};

function catFace(rows, pet) {
  if (pet.eyesClosed) {
    for (const left of CAT_EYES) rows[4][left] = rows[4][left + 1] = "H";
  } else if (pet.expression === "sad") {
    rows[3][3] = rows[4][2] = rows[3][10] = rows[4][11] = "W";
  } else if (pet.expression === "angry") {
    rows[3][2] = rows[4][3] = rows[3][11] = rows[4][10] = "W";
  } else {
    const shift = pet.look();
    for (const left of CAT_EYES) rows[4][left + shift] = rows[4][left + 1 + shift] = "W";
  }
  if (pet.expression === "embarrassed") {
    rows[5][2] = rows[5][3] = rows[5][10] = rows[5][11] = "b";
    rows[7][6] = rows[7][7] = "M";
  }
  if (pet.expression in CAT_MOUTH) {
    [rows[6], rows[7]] = CAT_MOUTH[pet.expression].map((row) => [...row]);
  } else if (pet.act === "groom" && Math.trunc(pet.actTime * 6) % 2 === 0) {
    rows[7][7] = "p";
  } else if (pet.act === "sneeze" && pet.actTime < 0.8) {
    rows[6][6] = rows[6][7] = "M";
  }
  if (pet.dizzy > 0.0 && !pet.eyesClosed) {
    for (const left of CAT_EYES) {
      rows[3][left] = rows[4][left + 1] = "W";
      rows[4][left] = rows[3][left + 1] = "K";
    }
  }
  if (pet.ear > 0.0) {
    rows[0][1] = ".";
    rows[0][2] = "K";
  }
}

class Skin {
  constructor(spec) {
    Object.assign(this, {
      outline: false, stalks: false, groom: null, tail: null, back: null, fedUp: "Hey! Stop poking me!",
      // For a skin drawn by a puppet: see Skin in core.py.
      pixel: PIXEL, rig: null, costume: null, size: null, acts: {}, cues: {}, picks: [], lively: EVERYDAY_CHANCE, hold: 0.45,
      ...spec,
    });
  }
  get hasBack() { return this.back !== null || this.rig !== null; }
  get columns() { return this.size ? this.size[0] : this.body[0].length; }
  get rows() { return this.size ? this.size[1] : this.body.length + 2; }
  get height() { return this.rows * this.pixel; }
  get width() { return this.columns * this.pixel; }
  offset(row, column) { return [(column + 0.5 - this.columns / 2) * this.pixel, -(this.rows - row) * this.pixel]; }
}

const CAT = new Skin({
  key: "cat", name: "Latex OG", body: CAT_BODY, armsUp: CAT_ARMS_UP, sadBody: CAT_SAD_BODY, legs: CAT_LEGS,
  face: catFace,
  palette: {
    K: "#16161C", H: "#3C4150", S: "#E8B99A", p: "#E4775F", W: "#FFFFFF", M: "#7A2E34", Z: "#D5DAE3", C: "#9EA7B8",
    P: "#FF5FA8", b: "#F2789A",
  },
  angry: { S: "p" }, tears: [[5.0, 2.5], [5.0, 11.5]], outline: true, stalks: true,
  groom: CAT_GROOM, tail: [[11, 13], [10, 13]], back: CAT_BACK, fedUp: "אין לי מפתח לשירותים פה!",
});
// The same cat, finely drawn and fully animated: see amir/.
const V2 = {
  key: "amir", name: "Latex V2", body: [], palette: PALETTE, angry: ANGRY, tears: [[12.0, 6.0], [12.0, 21.0]],
  outline: true, stalks: true, fedUp: CAT.fedUp, pixel: 2, rig: Rig, size: [28, 30],
  acts: { ...ACTS, ...COSTUME_ACTS }, cues: CUES, picks: [...Object.keys(ACTS), ...LOVES], lively: 0.45, hold: 0.2,
};
const AMIR = new Skin(V2);
// Him again, dressed up: each one is a skin, and he changes into it in a puff of smoke.
const COSTUMES = Object.entries(WARDROBE).map(([key, costume]) => new Skin({
  ...V2, key, name: costume.name, costume, picks: [...V2.picks, ...Array(6).fill(costume.loves).flat()],
}));
const SKINS = Object.fromEntries([AMIR, CAT, ...COSTUMES].map((skin) => [skin.key, skin]));

function skinNamed(key) { return Object.hasOwn(SKINS, key) ? SKINS[key] : AMIR; }

// Where to draw frame(pet) with its feet at (x, feet): [left, top, cell width, cell height].
function cells(pet, x, feet) {
  const rows = frame(pet);
  const { pixel, rig } = pet.skin;
  if (rig !== null) {
    return [Math.floor(x + 0.5) - (rows[0].length * pixel) / 2, Math.floor(feet + 0.5) - rows.length * pixel, pixel, pixel];
  }
  const squash = pet.squash + pet.breathing;
  const across = pixel * (1.0 + squash);
  const down = pixel * (1.0 - squash);
  return [x - (rows[0].length * across) / 2, feet - rows.length * down, across, down];
}

// The same picture as strips -- [row, first column, length, letter] -- without the transparent cells.
function runs(rows) {
  const out = [];
  rows.forEach((row, r) => {
    let start = 0;
    for (let c = 1; c <= row.length; c++) {
      if (c === row.length || row[c] !== row[start]) {
        if (row[start] !== ".") out.push([r, start, c - start, row[start]]);
        start = c;
      }
    }
  });
  return out;
}

function frame(pet) {
  const skin = pet.skin;
  if (skin.rig !== null) return pet.rig.rows;
  if (pet.facingAway && skin.back) {
    return [...skin.back, ...skin.legs.stand];
  }
  let body;
  if (pet.act === "groom" && skin.groom) body = skin.groom;
  else if (pet.armsRaised) body = skin.armsUp;
  else body = pet.expression === "sad" ? skin.sadBody : skin.body;
  let rows = body.map((row) => [...row]);
  skin.face(rows, pet);
  if (pet.expression === "angry") rows = rows.map((row) => row.map((cell) => skin.angry[cell] ?? cell));
  rows.push(...skin.legs[legsFor(pet)].map((row) => [...row]));
  if (skin.tail && pet.tailUp) {
    const [[downRow, downCol], [upRow, upCol]] = skin.tail;
    if (rows[downRow][downCol] !== "." && rows[upRow][upCol] === ".") {
      rows[upRow][upCol] = rows[downRow][downCol];
      rows[downRow][downCol] = ".";
    }
  }
  return rows.map((row) => row.join(""));
}

function legsFor(pet) {
  const stepping = () => (Math.trunc(pet.walkPhase) % 2 === 0 ? "walk_a" : "walk_b");
  if ([Mood.WALK, Mood.RIDE, Mood.HELD].includes(pet.mood)) return stepping();
  if (pet.mood === Mood.AIR) return pet.vy < 0 ? "tuck" : "dangle";
  if (pet.mood === Mood.CROUCH && pet.pouncing && pet.stalks) return stepping();
  if (pet.act === "jam" && pet.actTime >= 2.2) return stepping();
  if (pet.act === "pps" && pet.actTime >= 1.0 && pet.actTime % 1.0 < 0.15) return "walk_a";
  if (pet.act === "chase") return stepping();
  if (pet.act === "sit" || pet.act === "groom" || (pet.act === "stretch" && pet.actTime < 1.2)) return "tuck";
  return "stand";
}

const PROPS = {
  satellite: [["b.s.b", "bbsbb", "b.s.b"], { b: "#3E6FD8", s: "#9AA3B0" }],
  antenna: [["y...y", ".y.y.", "..g..", "..g..", "..g.."], { y: "#F2B632", g: "#6B6B6B" }],
  zigzag: [["x...x...x", ".x.x.x.x.", "..x...x.."], { x: "#E0442E" }],
  clock: [[".ggggg.", "gwwwwwg", "gwwkwwg", "gwwkkwg", "gwwwwwg", "gwwwwwg", ".ggggg."],
    { g: "#6B6B6B", w: "#FFFFFF", k: "#1E1E1E" }],
  plank: [["wwwwdwwwwwww", "dddddddddddd", "wwwwwwwdwwww"], { w: "#C8925A", d: "#A0703F" }],
  half_plank: [["wwwwdw", "dddddd", "wwwwww"], { w: "#C8925A", d: "#A0703F" }],
  saw: [["hhh.........", "hhbbbbbbbbbb", "hh.t.t.t.t.t"], { h: "#B5482F", b: "#C9CED6", t: "#8A929E" }],
};
// The saw held from the other side: handle towards the pet either way.
PROPS.saw_left = [PROPS.saw[0].map((row) => [...row].reverse().join("")), PROPS.saw[1]];
PROPS.mug = [["rrrrr.", "rwwrrr", "rwwr.r", "rrrrrr", "rrrrr."], { r: "#D8453E", w: "#F7D9D2" }];
PROPS.mug_left = [PROPS.mug[0].map((row) => [...row].reverse().join("")), PROPS.mug[1]];

// Where the plank of a "saw" act is, from the feet: lifted off the floor to its paws, on the side it faces.
function sawPlankAt(pet) {
  const lift = Math.min(1.0, pet.actTime / SAW_FROM);
  return [pet.facing * 30.0, -4.0 - lift * (pet.skin.height * pet.skin.hold - 4.0)];
}

function ghostOffset(t) { return -Math.min(40.0, Math.max(0.0, t - 0.4) * 30.0); }

function actView(pet) {
  const view = {
    props: [], labels: [], shift: {}, ghost: null, noise: null, wave: null, orbit: null, bars: null, dots: null,
    fly: null, stars: null, speech: null,
  };
  const act = pet.act;
  const t = pet.actTime;
  const top = -pet.skin.height;
  if (pet.thinking && act === null && pet.mood !== Mood.SLEEP) view.dots = 1 + (Math.trunc(pet.clock * 3) % 3);
  if (pet.dizzy > 0.0) view.stars = pet.clock * 6.0;
  if (pet.speech) view.speech = pet.speech;
  const fly = pet.flyAt;
  if (fly !== null) view.fly = [fly[0], fly[1], Math.trunc(pet.clock * 20) % 2 === 0];
  if (act === "gps") {
    if (t < 1.2) {
      view.props.push(["satellite", 0.0, top - 44, Math.min(1.0, t)]);
      view.labels.push(["SEARCH", 0.0, top - 22, "dim"]);
    } else {
      for (const [x, y] of [[-40, 38], [0, 48], [40, 38]]) view.props.push(["satellite", x, top - y, 1.0]);
      view.props.push(["antenna", 0.0, top - 10, 1.0]);
      view.bars = Math.min(4, Math.trunc((t - 1.2) / 0.4));
    }
  } else if (act === "jam") {
    if (t < 0.8) {
      view.props.push(["zigzag", -38.0, top - 16, 1.0], ["zigzag", 38.0, top - 4, 1.0]);
    } else if (t < 2.2) {
      const seed = Math.trunc(t * 12);
      view.noise = seed;
      for (const row of [2, 3, 5, 6]) view.shift[row] = ((seed * (row + 3)) % 5) - 2;
      if (pet.skin.rig !== null) { // finer rows, and room above the head
        const first = frame(pet).length - pet.skin.rows;
        view.shift = Object.fromEntries(Object.entries(view.shift)
          .flatMap(([row, by]) => [0, 1, 2].map((i) => [first + row * 3 + i, 2 * by])));
      }
      view.labels.push(["JAMMED", 0.0, top - 22, "bad"]);
    }
  } else if (act === "spoof") {
    if (0.4 <= t && t < 2.4) view.ghost = ghostOffset(t);
    if (1.8 <= t && t < 2.4) view.labels.push(["SPOOF!", 0.0, top - 34, "bad"]);
  } else if (act === "pps") {
    view.wave = t >= 1.0 ? Math.trunc(t) % 5 : -1;
    view.labels.push([`1PPS #${Math.trunc(t)}`, 0.0, top - 44, "dim"]);
  } else if (act === "cesium") {
    view.orbit = t * 4.0;
    if (t >= 2.0) view.labels.push(["Cs-133", 0.0, top - 46, "dim"]);
  } else if (act === "holdover") {
    if (t < 1.0) {
      view.props.push(["satellite", 0.0, top - 40, 0.3]);
      view.labels.push(["NO SV", 0.0, top - 20, "bad"]);
    } else {
      view.props.push(["clock", 0.0, top * 0.45, 1.0]);
      const text = t < 3.0 ? "HOLDOVER" : `+${((t - 1.0) * 1.6).toFixed(1)} ns`;
      view.labels.push([text, 0.0, top - 20, t < 3.0 ? "dim" : "bad"]);
    }
  } else if (act === "saw") {
    const [x, y] = sawPlankAt(pet);
    if (t < SAW_UNTIL) {
      view.props.push(["plank", x, y, 1.0]);
      if (t >= SAW_FROM) {
        const stroke = 7.0 * Math.sin((t - SAW_FROM) * 14.0);
        view.props.push([pet.facing > 0 ? "saw" : "saw_left", x + stroke, y - 8.0, 1.0]);
      }
    } else {
      const fall = t - SAW_UNTIL;
      const drop = Math.min(-4.0, y + 160.0 * fall * fall);
      for (const side of [-1, 1]) view.props.push(["half_plank", x + side * (9.0 + 25.0 * fall), drop, 1.0]);
    }
  } else if (act === "mug") {
    const [x, y, solid] = mugAt(t);
    if (solid > 0.0) view.props.push([pet.facing > 0 ? "mug" : "mug_left", pet.facing * x, y, solid]);
  }
  return view;
}
return { GRAVITY, WALK_SPEED, MAX_JUMP_UP, MAX_JUMP_ACROSS, EDGE_MARGIN, CATCH_RADIUS, SHAKE_SPEED, SLEEP_AFTER, MAX_SPEED, Mood, GNSS_ACTS, ACT_PACKS, ACT_CHANCE, REACTIONS, EVERYDAY_ACTS, OOPS_BACK, SAW_FROM, SAW_UNTIL, POKES_TO_FUME, POKE_WINDOW_S, SPEECH_S, EVERYDAY_CHANCE, ERRANDS, EDGE_ROOM, DIZZY_SPEED, DIZZY_S, LANDINGS, HARD_THROW, WALL_HURTS, CRASH_S, SORE_S, PURR_AFTER, LOOK_CHANCE, STALK_SPEED, Mulberry32, MathRandom, Ledge, Bounds, Particle, ballistic, Pet, PIXEL, Skin, CAT, AMIR, COSTUMES, SKINS, skinNamed, cells, runs, frame, PROPS, sawPlankAt, ghostOffset, actView };
})();
const pet_dom = (() => {
// Browser adapter for the desktop pet: web apps, Electron and Tauri renderers, anything with a DOM.
//
//   import { attachPet } from "./pet-dom.js";
//   const pet = attachPet();                  // walks on buttons, inputs, cards... of the page
//   pet.core.feel("happy", 3);                // the app can make it feel things
//   pet.stop();
//
// The pet is drawn on a small canvas that follows it; only a box the size of its body takes
// the pointer, so the page underneath stays clickable everywhere else.

const { ACT_PACKS, Bounds, Ledge, PROPS, Pet, SKINS, actView, cells, frame, runs, skinNamed } = pet_core;

const WIDTH = 160;
const HEIGHT = 200; // room below the feet for what falls off an edge
const BOX = 120; // what it says, and the noise round it, stay this wide
const FEET = 124;
const MIN_PERCH = 56;
const PERCH_REFRESH_MS = 500;
const DEFAULT_PERCHES = [
  "button", "input", "select", "textarea", "progress", "[role=button]", "[role=tab]", "nav", "header",
  "table", "img", "pre", "fieldset", "[data-pet-perch]",
].join(",");

const OUTLINE = "#8C95A8";
const SHAPES = {
  heart: [[".x.x.", "xxxxx", ".xxx.", "..x.."], "#E0557A"],
  vein: [[".x.x.", "xx.xx", ".....", "xx.xx", ".x.x."], "#C8432B"],
};
const MARK = "#D97757";
const SLEEP = "#7A8BA8";
const TEAR = "#5DB8F0";
const PUFF = "#7D8691";
const PROP_PIXEL = 3;
const TONES = { dim: "#7A8BA8", bad: "#E0442E", good: "#3FA34D" };
const SIGNAL = "#3E6FD8";
const NOISE = ["#9AA3B0", "#6B6B6B", "#E0442E", "#3E6FD8"];
const BAR_ON = "#3FA34D";
const BAR_OFF = "#C9CED6";
const FLY = "#2B2B33";
const STAR = "#F2B632";
const DUST = "#D9B07A";
const BUBBLE_EDGE = "#16161C";

function paintPet(ctx, pet, { width = WIDTH, feet = FEET, dark = false } = {}) {
  const palette = pet.skin.palette;
  const [left, top, across, down] = cells(pet, width / 2, feet);
  const bleed = pet.skin.rig !== null ? 0 : 0.5; // squashed cells overlap, to leave no hairlines
  const view = actView(pet);
  const strips = runs(frame(pet)).filter(([, , , cell]) => cell in palette)
    .map(([r, c, n, cell]) => [r, c + (view.shift[r] ?? 0), n, palette[cell]]);
  const fill = (x, y, w, h, colour) => { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); };
  const strip = (r, c, n, rows, colour) => fill(left + c * across, top + r * down, n * across + bleed, rows * down + bleed, colour);
  const outline = pet.skin.outline && dark;
  if (view.ghost !== null) {
    ctx.globalAlpha = outline ? 0.4 : 0.3;
    for (const [r, c, n, colour] of strips) {
      fill(left + c * across + view.ghost, top + r * down, n * across, down, outline ? OUTLINE : colour);
    }
    ctx.globalAlpha = 1.0;
  }
  if (outline) {
    for (const [r, c, n] of strips) {
      strip(r, c - 1, n + 2, 1, OUTLINE);
      strip(r - 1, c, n, 3, OUTLINE);
    }
  }
  for (const [r, c, n, colour] of strips) strip(r, c, n, 1, colour);
  paintAct(ctx, pet, view, width, feet);
  paintParticles(ctx, pet, width, feet);
}

function paintParticles(ctx, pet, width, feet) {
  for (const p of pet.particles) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2));
    const x = width / 2 + p.x;
    const y = feet + p.y;
    if (p.kind === "tear") {
      ctx.fillStyle = TEAR; ctx.fillRect(x - 1.5, y, 3, 5);
    } else if (p.kind === "dust") {
      ctx.fillStyle = DUST; ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
    } else if (p.kind === "ring") {
      const grow = (0.4 - p.life) * 90;
      ctx.strokeStyle = SIGNAL; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(x, y - 1, 10 + grow, 3 + grow / 8, 0, 0, Math.PI * 2); ctx.stroke();
    } else if (p.kind === "puff") {
      const size = 4 + (0.6 - p.life) * 10;
      ctx.fillStyle = PUFF; ctx.fillRect(x - size / 2, y - size / 2, size, size);
    } else if (p.kind in SHAPES) {
      const [shape, colour] = SHAPES[p.kind];
      ctx.fillStyle = colour;
      shape.forEach((row, r) => [...row].forEach((mark, c) => {
        if (mark === "x") ctx.fillRect(x - 7.5 + c * 3, y + r * 3, 3, 3);
      }));
    } else {
      ctx.fillStyle = p.kind === "z" ? SLEEP : MARK;
      ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(p.kind, x, y);
    }
  }
  ctx.globalAlpha = 1.0;
}

function paintAct(ctx, pet, view, width, feet) {
  const top = feet - pet.skin.height;
  const centre = width / 2;
  if (view.noise !== null) {
    let seed = view.noise * 9301 + 49297;
    const next = (n) => { seed = (seed * 9301 + 49297) % 233280; return Math.floor((seed / 233280) * n); };
    for (let i = 0; i < 50; i++) {
      ctx.fillStyle = NOISE[next(NOISE.length)];
      ctx.fillRect(centre - BOX / 2 + next(BOX / 3) * 3, next((top + 20) / 3) * 3, 3, 3);
    }
  }
  for (const [name, x, y, alpha] of view.props) {
    const [grid, palette] = PROPS[name];
    const left = centre + x - (grid[0].length * PROP_PIXEL) / 2;
    const upper = feet + y - (grid.length * PROP_PIXEL) / 2;
    ctx.globalAlpha = alpha;
    grid.forEach((row, r) => [...row].forEach((mark, c) => {
      if (mark in palette) {
        ctx.fillStyle = palette[mark];
        ctx.fillRect(left + c * PROP_PIXEL, upper + r * PROP_PIXEL, PROP_PIXEL, PROP_PIXEL);
      }
    }));
    ctx.globalAlpha = 1.0;
  }
  if (view.bars !== null) {
    for (let i = 0; i < 4; i++) {
      const height = 3 + i * 3;
      ctx.fillStyle = i < view.bars ? BAR_ON : BAR_OFF;
      ctx.fillRect(centre + 38 + i * 5, top - height, 3, height);
    }
  }
  if (view.wave !== null) {
    const base = top - 26;
    ctx.strokeStyle = SIGNAL; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(centre - 50, base);
    for (let i = 0; i < 5; i++) {
      const x = centre - 44 + i * 20;
      const high = base - (i === view.wave ? 10 : 4);
      ctx.lineTo(x, base); ctx.lineTo(x, high); ctx.lineTo(x + 6, high); ctx.lineTo(x + 6, base);
    }
    ctx.lineTo(centre + 50, base); ctx.stroke();
  }
  if (view.orbit !== null) {
    const cx = centre;
    const cy = top - 20;
    ctx.strokeStyle = BAR_OFF; ctx.lineWidth = 1;
    for (const tilt of [0, 60]) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate((tilt * Math.PI) / 180);
      ctx.beginPath(); ctx.ellipse(0, 0, 22, 7, 0, 0, Math.PI * 2); ctx.stroke();
      const phase = view.orbit + tilt / 30;
      ctx.fillStyle = SIGNAL; ctx.fillRect(22 * Math.cos(phase) - 2, 7 * Math.sin(phase) - 2, 4, 4);
      ctx.restore();
    }
    ctx.fillStyle = TONES.bad; ctx.fillRect(cx - 3, cy - 3, 6, 6);
  }
  if (view.fly !== null) {
    const [fx, fy, wingsUp] = view.fly;
    const x = centre + fx;
    const y = feet + fy;
    const wing = wingsUp ? -3 : 0;
    ctx.globalAlpha = 0.55; ctx.fillStyle = BAR_OFF;
    ctx.fillRect(x - 4, y - 2 + wing, 3, 2); ctx.fillRect(x + 1, y - 2 + wing, 3, 2);
    ctx.globalAlpha = 1.0; ctx.fillStyle = FLY; ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
  }
  if (view.stars !== null) {
    ctx.fillStyle = STAR;
    for (let i = 0; i < 3; i++) {
      const phase = view.stars + (i * 2 * Math.PI) / 3;
      const sx = centre + 20 * Math.cos(phase);
      const sy = top - 6 + 5 * Math.sin(phase);
      ctx.fillRect(sx - 1, sy - 3, 2, 6); ctx.fillRect(sx - 3, sy - 1, 6, 2);
    }
  }
  if (view.dots !== null) {
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i < view.dots ? TONES.dim : BAR_OFF;
      ctx.fillRect(centre - 11 + i * 8, top - 12, 5, 5);
    }
  }
  if (view.speech) paintSpeech(ctx, view.speech, width, top);
  ctx.font = "bold 10px monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  for (const [text, x, y, tone] of view.labels) {
    ctx.fillStyle = TONES[tone];
    ctx.fillText(text, centre + x, feet + y);
  }
}

// A speech bubble over its head, wrapped to fit the pet's own box, its tail pointing down.
function paintSpeech(ctx, text, width, top) {
  ctx.font = "bold 11px sans-serif";
  const room = Math.min(width, BOX) - 16;
  const lines = [];
  for (const word of text.split(" ")) {
    const line = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
    if (lines.length && ctx.measureText(line).width <= room) lines[lines.length - 1] = line;
    else lines.push(word);
  }
  const textWidth = Math.min(room, Math.max(...lines.map((line) => ctx.measureText(line).width)));
  const w = textWidth + 12;
  const h = lines.length * 13 + 6;
  const x = width / 2 - w / 2;
  const y = top - 18 - h;
  ctx.lineWidth = 1.5; ctx.strokeStyle = BUBBLE_EDGE; ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect?.(x, y, w, h, 6) ?? ctx.rect(x, y, w, h);
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(width / 2 - 5, y + h - 0.5); ctx.lineTo(width / 2, top - 10); ctx.lineTo(width / 2 + 5, y + h - 0.5);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = BUBBLE_EDGE; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.direction = /[\u0590-\u08FF]/.test(text) ? "rtl" : "ltr"; // Hebrew, Arabic: the "!" goes on the left
  lines.forEach((line, i) => ctx.fillText(line, width / 2, y + 3 + 6.5 + i * 13));
  ctx.direction = "inherit";
}

const MEMORY = "desktop-pet-skin";
function recall() { try { return localStorage.getItem(MEMORY); } catch { return null; } } // storage may be blocked
function keep(key) { try { localStorage.setItem(MEMORY, key); } catch { /* then only until the page closes */ } }

function wardrobe(root, worn, x, y, zIndex, choose) {
  const menu = document.createElement("div");
  menu.dataset.desktopPet = "menu";
  menu.setAttribute("role", "menu");
  Object.assign(menu.style, {
    position: "fixed", zIndex: String(zIndex), left: "0", top: "0", padding: "4px", maxHeight: "80vh", overflowY: "auto",
    background: "#FFFFFF", color: "#16161C", border: "1px solid #16161C", borderRadius: "6px",
    font: "13px system-ui, sans-serif", boxShadow: "0 4px 14px rgba(0, 0, 0, 0.25)", direction: "ltr",
  });
  const close = () => {
    menu.remove();
    document.removeEventListener("pointerdown", outside, true);
    document.removeEventListener("keydown", escape, true);
  };
  const outside = (event) => { if (!menu.contains(event.target)) close(); };
  const escape = (event) => { if (event.key === "Escape") close(); };
  Object.values(SKINS).forEach((skin, place) => {
    const item = document.createElement("div");
    item.dataset.desktopPet = skin.key;
    item.setAttribute("role", "menuitemradio");
    item.setAttribute("aria-checked", String(skin.key === worn));
    item.tabIndex = 0;
    item.textContent = `${skin.key === worn ? "•" : "\u2003"} ${skin.name}`;
    Object.assign(item.style, {
      padding: "4px 14px 4px 6px", cursor: "pointer", borderRadius: "4px",
      ...(place === 2 ? { borderTop: "1px solid #C9CED6" } : {}), // his two selves, then his clothes
    });
    const pick = () => { close(); choose(skin.key); };
    item.addEventListener("click", pick);
    item.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") pick(); });
    item.addEventListener("pointerenter", () => { item.style.background = "#E8EBF0"; });
    item.addEventListener("pointerleave", () => { item.style.background = ""; });
    menu.append(item);
  });
  root.append(menu);
  const { width, height } = menu.getBoundingClientRect();
  menu.style.left = `${Math.max(4, Math.min(x, window.innerWidth - width - 4))}px`;
  menu.style.top = `${Math.max(4, Math.min(y, window.innerHeight - height - 4))}px`;
  document.addEventListener("pointerdown", outside, true);
  document.addEventListener("keydown", escape, true);
  return close;
}

function attachPet({
  root = document.body, skin = "amir", acts = null, perches = DEFAULT_PERCHES, dark = null, zIndex = 2147483000,
  rng = undefined, onSkin = null, remember = false,
} = {}) {
  const saved = remember ? recall() : null;
  const pet = new Pet(window.innerWidth / 2, -60, {
    rng,
    skin: skinNamed(saved ?? skin),
    acts: acts === "gnss" ? ACT_PACKS.gnss : (acts ?? {}),
  });
  const ratio = window.devicePixelRatio || 1;
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH * ratio;
  canvas.height = HEIGHT * ratio;
  Object.assign(canvas.style, {
    position: "fixed", left: "0", top: "0", width: `${WIDTH}px`, height: `${HEIGHT}px`,
    pointerEvents: "none", zIndex: String(zIndex), imageRendering: "pixelated",
  });
  canvas.dataset.desktopPet = "sprite";
  const hit = document.createElement("div");
  Object.assign(hit.style, { position: "fixed", left: "0", top: "0", cursor: "grab", zIndex: String(zIndex + 1), touchAction: "none" });
  hit.dataset.desktopPet = "body";
  root.append(canvas, hit);
  const ctx = canvas.getContext("2d");

  let cursor = [-5000, -5000];
  let perchList = [];
  let perchAge = Infinity;
  let last = performance.now();
  let frameId = null;
  let samples = [];
  let grip = [0, 0];
  const isDark = () => dark ?? window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;

  const onMove = (event) => { cursor = [event.clientX, event.clientY]; };
  const onInput = (event) => {
    const rect = event.target.getBoundingClientRect?.();
    if (rect) pet.watch(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("input", onInput, { passive: true });

  function findPerches() {
    return [...root.querySelectorAll(perches)].filter((el) => !el.dataset.desktopPet);
  }

  function ledges() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const out = [new Ledge(0, width, height)];
    for (const el of perchList) {
      if (!el.isConnected) continue;
      const rect = el.getBoundingClientRect();
      const left = Math.max(rect.left, 0);
      const right = Math.min(rect.right, width);
      if (rect.top > 0 && rect.top < height && right - left >= MIN_PERCH && rect.height > 0) {
        out.push(new Ledge(left, right, rect.top, el));
      }
    }
    return out;
  }

  function place() {
    canvas.style.transform = `translate(${Math.round(pet.x - WIDTH / 2)}px, ${Math.round(pet.y - FEET)}px)`;
    const { width, height } = pet.skin;
    Object.assign(hit.style, {
      width: `${width}px`, height: `${height}px`,
      transform: `translate(${Math.round(pet.x - width / 2)}px, ${Math.round(pet.y - height)}px)`,
    });
  }

  function tick(now) {
    frameId = requestAnimationFrame(tick);
    const dt = (now - last) / 1000;
    last = now;
    perchAge += dt * 1000;
    if (perchAge >= PERCH_REFRESH_MS) {
      perchList = findPerches();
      perchAge = 0;
    }
    pet.step(dt, ledges(), cursor, new Bounds(0, 0, window.innerWidth, window.innerHeight));
    place();
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    paintPet(ctx, pet, { dark: isDark() });
  }

  hit.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    hit.setPointerCapture(event.pointerId);
    pet.poke();
    grip = [pet.x - event.clientX, pet.y - event.clientY];
    samples = [[performance.now() / 1000, event.clientX, event.clientY]];
    pet.grab();
    hit.style.cursor = "grabbing";
  });
  hit.addEventListener("pointermove", (event) => {
    if (!samples.length) return;
    pet.dragTo(event.clientX + grip[0], event.clientY + grip[1]);
    const now = performance.now() / 1000;
    samples = [...samples.filter((s) => now - s[0] < 0.1), [now, event.clientX, event.clientY]];
    place();
  });
  const release = () => {
    if (!samples.length) return;
    const first = samples[0];
    const lastSample = samples[samples.length - 1];
    const span = lastSample[0] - first[0];
    pet.throw(span > 0 ? (lastSample[1] - first[1]) / span : 0, span > 0 ? (lastSample[2] - first[2]) / span : 0);
    samples = [];
    hit.style.cursor = "grab";
  };
  hit.addEventListener("pointerup", release);
  hit.addEventListener("pointercancel", release);
  // Both presses of a double click were poked already, on pointerdown.
  hit.addEventListener("dblclick", () => { samples = []; if (pet.speech === null) pet.cheer(); });

  function setSkin(key) { pet.skin = skinNamed(key); }
  function choose(key) {
    if (key === pet.skin.key) return;
    setSkin(key);
    pet.cheer();
    if (remember) keep(key);
    onSkin?.(key);
  }
  // A right click on it: its wardrobe.
  let closeMenu = null;
  hit.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    closeMenu?.();
    closeMenu = wardrobe(root, pet.skin.key, event.clientX, event.clientY, zIndex + 2, choose);
  });

  place();
  frameId = requestAnimationFrame(tick);

  return {
    core: pet,
    canvas,
    hit,
    setSkin,
    setDark(on) { dark = on; }, // for an app with a dark theme of its own
    stop() {
      cancelAnimationFrame(frameId);
      closeMenu?.();
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("input", onInput);
      canvas.remove();
      hit.remove();
    },
  };
}
return { DEFAULT_PERCHES, paintPet, attachPet };
})();
window.DesktopPet = { ...pet_dom, ...pet_core };
const { dataset = {} } = document.currentScript ?? {};
if (!("manual" in dataset) && !window.desktopPet) {
  const start = () => {
    window.desktopPet = pet_dom.attachPet({
      skin: dataset.skin, perches: dataset.perches, acts: dataset.acts,
      dark: dataset.dark === undefined ? undefined : dataset.dark !== "false", remember: !("forget" in dataset),
    });
  };
  if (document.body && document.readyState !== "loading") start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
}
})();
