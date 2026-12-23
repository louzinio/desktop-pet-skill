// Generated from ../../python/desktop_pet/amir/costumes.py by scripts/rig_to_js.py: edit that.
// His wardrobe. Everything goes on over the cat suit: the ears come through the hat, the gloves,
// the feet and the tail stay latex, and he moves in it exactly as he does without.
//
// A costume is a few small drawings and three colours. To add one, copy the closest `Costume`, and
// give it a key: it becomes a skin by itself, in Python and (after scripts/rig_to_js.py) in JS.

export const COSTUME_COLOURS = {
  P: "#6B45B8",
  O: "#F2873A",
  A: "#2C4C9C",
  Y: "#C8922A",
  J: "#2F7D4B",
  v: "#20222C",
};
// P robe purple, O high-vis orange, A navy, Y old gold, J deep green, v near-black that still
// shows on latex. The letters of props.py are here to use too: u U white, r R red, y gold, n m N...
export const PIECES = {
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
export class Costume {
  constructor(name, head = [], torso = [], cloth = "", sleeves = "", legs = "", earsThrough = false, bubble = false, cape = false, pack = false, pencil = false, mask = false, loves = []) {
    Object.assign(this, { name, head, torso, cloth, sleeves, legs, earsThrough, bubble, cape, pack, pencil, mask, loves });
  }

  // How many rows his hat adds above his head.
  get crown() {
    const tall = this.head.filter(([name, _x, y, _slides]) => y < 0).map(([name, _x, y, _slides]) => PIECES[name].length - 3 - y);
    return Math.max(0, ...tall);
  }
}
export const COSTUMES = {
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
