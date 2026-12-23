// Generated from ../../python/desktop_pet/amir/props.py by scripts/rig_to_js.py: edit that.
// What Amir Latex picks up: his workshop, and the rest of the nonsense. Only drawings here, in
// the letters of PROP_COLOURS - none of which his body uses, so the two never mix.

import { mod, flipped, repeated, range } from "./helpers.js";

export const PROP_COLOURS = {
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
export function turned(rows, quarters) {
  let out;
  out = rows;
  for (let _ = 0; _ < mod(quarters, 4); _ += 1) {
    out = range(0, out[0].length).map((c) => flipped(out).map((row) => row[c]).join(""));
  }
  return out;
}

export function _log(height) {
  const bark = ["NmmmNmmmmmNmmN", "NmmmNmmmmmNmmN", "NmNmmmmNmmmmmN", "NmNmmmmNmmmNmN", "NmmmmNmmmmmNmN"];
  const body = range(0, height - 4).map((r) => bark[mod(r, 5)]);
  return ["..NNNNNNNNNN..", ".NnnnnnnnnnnN.", "NnnnNNNNNNnnnN", "NNnnnnnnnnnnNN", ...body];
}
export const PROPS = {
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
