"""His wardrobe. Everything goes on over the cat suit: the ears come through the hat, the gloves,
the feet and the tail stay latex, and he moves in it exactly as he does without.

A costume is a few small drawings and three colours. To add one, copy the closest `Costume`, and
give it a key: it becomes a skin by itself, in Python and (after scripts/rig_to_js.py) in JS."""

from __future__ import annotations

from dataclasses import dataclass

COSTUME_COLOURS = {
    "P": "#6B45B8", "O": "#F2873A", "A": "#2C4C9C", "Y": "#C8922A", "J": "#2F7D4B", "v": "#20222C",
}
"""P robe purple, O high-vis orange, A navy, Y old gold, J deep green, v near-black that still
shows on latex. The letters of props.py are here to use too: u U white, r R red, y gold, n m N..."""

PIECES: dict[str, tuple[str, ...]] = {
    "beanie": (
        "......RR......", "....rrrrrr....", "..rrrRrrRrrr..", ".rrrrRrrRrrrr.", ".rrrrRrrRrrrr.", "RRRRRRRRRRRRRR", "RrRrRrRrRrRrRr",
    ),
    "toque": (
        "...uuuu.uuuu...", ".uuuuuuuuuuuuU.", "uuuuuuuuuuuuuuU", "uuuuUuuuuuUuuuU", "uuuuUuuuuuUuuuU", ".uuuUuuuuuUuuU.",
        "..uuUuuuuuUuU..", "..uuuuuuuuuuU..", "..uuuuuuuuuuU..", "..UUUUUUUUUUU..", "..uuuuuuuuuuU..",
    ),
    "hard_hat": (
        ".......yyyy.......", ".....yyyYYyyy.....", "...yyoyyYYyyyyy...", "..yyoyyyYYyyyyyy..", "..yyoyyyYYyyyyyY..",
        ".yyyyyyyYYyyyyyYY.", "YYYYYYYYYYYYYYYYYY",
    ),
    "wild_hair": (
        "..u....u....u...", "..uu..uuu..uu.u.", "u.uuu.uuuu.uuuu.", "uuuuUuuuuuuUuuuu", ".uuuUuuUuuuUuuu.", "..uuuuuUuuuuuu..",
    ),
    "goggles": ("..NNNNNNNNNNNNNNNNNNNN..", ".NEEEEEENNNNNNNNEEEEEEN.", "..EaaoaE........EaaoaE..", "..EaaaaE........EaaaaE..", "..EEEEEE........EEEEEE.."),
    "puff_left": (
        "...rrrr..", ".rrrrrrr.", "rrrRrrrrr", "OOOOOrOOO", "OOyOOOOOy", "yyyyyyyyy", "gygggyggg", "ggggggggg", ".aagaaaa.", "..aaaaa..", "...ppp...",
    ),
    "party_hat": (".....y.....", "....yoy....", ".....a.....", "....aaa....", "....ara....", "...aaaaa...", "...yaaaa...", "..aaaaaya..", "..aaraaaa.."),
    "nose": (".rr.", "rorr", "rrrR", ".RR."),
    "tricorne": (
        ".......vvvvvvvvvv.......", ".....vvvvvuuuvvvvvv.....", "...vvvvvvuXuXuvvvvvvv...", "..vvvvvvvuuuuuvvvvvvvv..",
        ".yvvvvvvvvuuuvvvvvvvvvy.", "yyyyvvvvuuvvvuuvvvvvyyyy", "..yyyyyyyyyyyyyyyyyyyy..",
    ),
    "patch": ("vvvvvvvv", ".vvvvvv.", ".vvvvvv.", "..vvvv.."),
    "wizard_hat": (
        "..........PPP...", ".........PPPPP..", "........PPPP.PP.", ".......PPPPP....", "......PPyPPP....", "......PyyyPP....",
        ".....PPPyPPPP...", ".....PPPPPPPP...", "....PPPPPPPyPP..", "....PPyPPPPPPP..", "...PPPPPPPPPPPP.", "...yyyyyyyyyyyy.",
        "PPPPPPPPPPPPPPPP",
    ),
    "beard": ("uuuuuuuuuuuu", "uuuUuuuuUuuu", ".uuuUuuUuuu.", "..uuuuuuuu..", "...uuUuuu...", "....uuuu....", ".....uu....."),
    "cowboy_hat": (
        ".......mmmm.mmmm.......", "......mnmmmmmmmmm......", ".....mnmmmmmmmmmmm.....", ".....mnmmmmmmmmmmm.....",
        ".....NNNNNNyNNNNNN.....", "mm..mmmmmmmmmmmmmmm..mm", ".mmmmmmmmmmmmmmmmmmmmm.", "...NNNNNNNNNNNNNNNNN...",
    ),
    "helm": (
        "........rrrr....", ".......rrrrrrr..", "......rrRRrrrrr.", ".....eeEErRRrrr.", "...eeeeEEeeERRrr", "..eoeeeEEeeeE.RR",
        "..eoeeeEEeeeEE..", ".eeeeeeEEeeeeEE.", ".EEEEEEyyEEEEEE.",
    ),
    "crown": ("y....yy....y", "yy..yyyy..yy", "yyyyyyyyyyyy", "yryyyayyyyry", "yyyyyyyyyyyY", "YYYYYYYYYYYY"),
    "santa_hat": (
        "......rrrrr......", "....rrrrrrrrr....", "...rrrrrrrrRrrr..", "..rrrrrrrrRR.rrr.", "..rrrrrrrrrR..rr.", ".rrrrrrrrrrr.uuu.",
        ".uuuuuuuuuuuuuuuu", ".uUuuUuuUuuUuuuu.",
    ),
    "fedora": (
        "......qqq.qqqq......", ".....qcqqqqqqqq.....", ".....qcqqqqqqqqq....", "....qqcqqqqqqqqq....", "....XXXXXXXXXXXX....",
        ".qqqqqqqqqqqqqqqqqq.", "..NNNNNNNNNNNNNNNN..",
    ),
    "mask": ("rrrrrrrrrrrrrrrrrrrrrrrr", "rrrrrrrrrrrrrrrrrrrrrrrr", "rrrrrrrrrrrrrrrrrrrrrrrr", ".RRRRRRRR......RRRRRRRR."),
    "pack": ("uuuuuuuU", "uUUUUUuU", "uuuuuuuU", "urruaauU", "uuuuuuuU", "UUUUUUUU", ".EE..EE."),
}


@dataclass(frozen=True)
class Costume:
    """``head``: pieces of PIECES on the head - name, column and row from the skull's top left
    corner, and whether it slides with the face as he turns. ``torso``: seven rows over his
    body from the front; from behind it is all in ``cloth``. ``sleeves`` and ``legs`` colour his
    limbs down to the gloves and the feet."""

    name: str
    head: tuple[tuple[str, int, int, bool], ...] = ()
    torso: tuple[str, ...] = ()
    cloth: str = ""
    sleeves: str = ""
    legs: str = ""
    ears_through: bool = False
    """The hat is wide enough to cover the ears, so they come up through it."""
    bubble: bool = False
    cape: bool = False
    pack: bool = False
    pencil: bool = False
    mask: bool = False
    loves: tuple[str, ...] = ()
    """What he does most, dressed like this."""

    @property
    def crown(self) -> int:
        """How many rows his hat adds above his head."""
        tall = [len(PIECES[name]) - 3 - y for name, _x, y, _slides in self.head if y < 0]
        return max(tall, default=0)


COSTUMES: dict[str, Costume] = {
    "carpenter": Costume(
        "Carpenter", (("beanie", 7, -1, False),),
        ("..rrRrrrrrrRrr..", ".rrrRmrrrrmRrrr.", ".RRRRmRRRRmRRRR.", ".rrrmmmmmmmmrrr.", ".rrrmmNNNNmmrrr.", "..RRmmNmmNmmRR..",
         "..rrmmmmmmmmrr.."),
        "r", "r", "", pencil=True, loves=("hammer", "plane", "carve", "build", "measure", "drill", "chop"),
    ),
    "astronaut": Costume(
        "Astronaut", (),
        ("..UUUUUUUUUUUU..", ".uuuuuuuuuuuuuU.", ".urruuEEEEuaauU.", ".uuuuErygEuuuuU.", ".uuuuEEEEEuuuuU.", "..UUUUUUUUUUUU..",
         "..uuuuuuuuuuuU.."),
        "u", "u", "u", bubble=True, pack=True, loves=("moon",),
    ),
    "clown": Costume(
        "Clown", (("puff_left", -4, 6, False), ("puff_left", 23, 6, False), ("party_hat", 9, -1, False), ("nose", 12, 9, True)),
        ("uUuuUuuUuuUuuUuu", ".uuUuuUuuUuuUuu.", ".yyyyyyyyyyyyyy.", ".yryyyayyyyryyy.", ".yyyyyyyygyyyay.", "..yyayyyyyyyyy..",
         "..yyyyyryyyayy.."),
        "y", "a", "r", loves=("balloon", "juggle"),
    ),
    "chef": Costume(
        "Chef", (("toque", 7, -1, False),),
        ("..rrrrrrrrrrrr..", ".uuuurrrruuuuuU.", ".uuuuurruuuuuuU.", ".uuXuuuuuuXuuuU.", ".uuuuuuuuuuuuuU.", "..uXuuuuuuXuuU..",
         "..uuuuuuuuuuuU.."),
        "u", "u", "", loves=("pancake", "coffee"),
    ),
    "technician": Costume(
        "Technician", (("hard_hat", 5, -1, False),),
        ("..OOoOKKKKOoOO..", ".OOOoOKKKKOoOOO.", ".OOOoOKKKKOoOOO.", ".ooooooKKoooooo.", ".OOOoOOKKOOoOOO.", "..ooooooooooOO..",
         "..OOOOOOOOOOOO.."),
        "O", "", "A", ears_through=True, loves=("zap", "drill", "measure"),
    ),
    "scientist": Costume(
        "Scientist", (("wild_hair", 6, 0, False), ("goggles", 2, 4, False)),
        ("..uuUaaaaaaUuu..", ".uuuuUaAAaUuuuU.", ".uuuuUaAAaUuuuU.", ".uuuuuUAAUuuruU.", ".uuuuuUAAUuuauU.", "..uuuuUAAUuuuU..",
         "..uuuuUAAUuuuU.."),
        "u", "u", "", loves=("potion",),
    ),
    "pirate": Costume(
        "Pirate", (("tricorne", 2, -1, False), ("patch", 17, 7, True)),
        ("..NNuuuuuuuuNN..", ".NNNrrrrrrrrNNN.", ".NNyuuuuuuuuyNN.", ".NNNrrrrrrrrNNN.", ".NNyuuuuuuuuyNN.", "..XXXXXyyXXXXX..",
         "..NNrrrrrrrrNN.."),
        "N", "u", "", ears_through=True, loves=("treasure",),
    ),
    "wizard": Costume(
        "Wizard", (("wizard_hat", 6, -1, False), ("beard", 8, 17, True)),
        ("..PPPPPPPPPPPP..", ".PPPPPPPPPPPPPP.", ".PPyPPPPPPPPyPP.", ".PPPPPPPPPPPPPP.", ".PPPPyPPPPPPPPP.", "..yyyyyyyyyyyy..",
         "..PPPPPPPyPPPP.."),
        "P", "P", "P", loves=("spell",),
    ),
    "cowboy": Costume(
        "Cowboy", (("cowboy_hat", 3, -1, False),),
        ("..rrrrrrrrrrrr..", ".mmmrrrrrrrrmmm.", ".mmmoorrrroommm.", ".mymooorrooommm.", ".mmmoooooooommm.", "..NNNNNyyNNNNN..",
         "..AAAAAAAAAAAA.."),
        "m", "o", "A", ears_through=True, loves=("lasso",),
    ),
    "knight": Costume(
        "Knight", (("helm", 6, -1, False),),
        ("..EEEEEEEEEEEE..", ".eeeeeeEEeeeeeE.", ".eoeeeeEEeeeeeE.", ".eoeerrrrrreeeE.", ".eeeeeerreeeeeE.", "..EEEEErrEEEEE..",
         "..eeeeeeeeeeeE.."),
        "e", "E", "E", loves=("polish", "duel"),
    ),
    "king": Costume(
        "King", (("crown", 8, -1, False),),
        ("uuXuuuXuuuXuuuXu", ".uuuuXuuyuuXuuu.", ".rrruuuyyyuurrr.", ".rrrrruuyuurrrr.", ".rrrrrruurrrrrr.", "..yyyyyyyyyyyy..",
         "..rrrrrruurrrr.."),
        "r", "r", "", cape=True, loves=("polish", "box"),
    ),
    "santa": Costume(
        "Santa", (("santa_hat", 6, -1, False),),
        ("..uuuuuuuuuuuu..", ".rrrrrruurrrrrr.", ".rrrrrruurrrrrr.", ".rrrrrruurrrrrr.", ".XXXXXyyyyXXXXX.", "..rrrryuuyrrrr..",
         "..uuuuuuuuuuuu.."),
        "r", "r", "r", loves=("gift",),
    ),
    "detective": Costume(
        "Detective", (("fedora", 4, -1, False),),
        ("..qqcooooooqqq..", ".qqccqorroqccqq.", ".qqqccqrrqccqqq.", ".qqqqcqrrqcqqqq.", ".qXqqqqqqqqqXqq.", "..NNNNNyyNNNNN..",
         "..qqqXqqqqqXqq.."),
        "q", "q", "", ears_through=True, loves=("search",),
    ),
    "hero": Costume(
        "Superhero", (),
        ("..KKKKKKKKKKKK..", ".KKKKyyyyyyKKKK.", ".KKKyyrrrryyKKK.", ".KKKKyyrryyKKKK.", ".KKKKKyyyyKKKKK.", "..KKKKKyyKKKKK..",
         "..rrrrryyrrrrr.."),
        "K", "", "", mask=True, cape=True, loves=("hero", "flip"),
    ),
}
