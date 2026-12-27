// Generated from ../../python/desktop_pet/amir/stage.py by scripts/rig_to_js.py: edit that.
// How Amir Latex is drawn: a small pixel puppet, with no GUI dependency.
//
// The head, torso and hands are drawn by hand, as rows of palette letters; the limbs and the tail
// from their joints, on the pixel grid. `compose` turns a pose (joints, in cells) and a `Look` into
// rows to draw. See references/drawing.md for how to change him or draw someone else this way.
//
// Everything is drawn facing right, then mirrored: x grows forwards from the middle of the body,
// y grows downwards and the ground is 0, so the lowest row of cells is y = -1.

import { mod, flipped, repeated, range, zipped, same, radians } from "./helpers.js";
import { COSTUME_COLOURS, PIECES } from "./costumes.js";
import { PROPS, PROP_COLOURS, turned } from "./props.js";

export const [COLUMNS, ROWS] = [80, 60];
export const FRAME_S = 1 / 20;
// He is redrawn this often: crisp steps on the grid, not a shimmer of half moves.
export const PALETTE = {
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
export const SPARKLE = "x";
export const ANGRY = { S: "T", s: "M" };
export const RIM = { u: "E", W: "K" };
// White would melt into a white window, so where it meets the outside it gets an edge.

// To the nearest cell. The hair on top settles a joint that eases onto a half cell from
// below, so every language rounds it the same way.
export function nearest(value) {
  return Math.floor(value + 0.5 + 1e-06);
}
export const EARS = {
  up: ["K.....", "KK....", "KHK...", "KHHK..", "KKHHKK"],
  back: ["......", "......", "KK....", "KHKK..", "KKHHKK"],
  droop: ["......", "......", "......", "KKK...", "KHHKKK"],
  twitch: ["......", "K.....", "KKK...", "KHHK..", "KKHHKK"],
};
export const SKULL = [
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
export const FACE = [
  ".ssssssssssssssss.",
  "sSSSSSSSSSSSSSSSSs",
  "SSSSSSSSSSSSSSSSSS",
  "SSSSSSSSSSSSSSSSSS",
  ".SSSSSSSSSSSSSSSS.",
  "..sSSSSSSSSSSSSs..",
];
// What the cowl leaves bare: cheeks, mouth and chin.
export const MOUTHS = {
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
export const EYES = {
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
export const SHADES = [
  "zzzzzzzzzzzzzzzzzzzzzzzz",
  "zDLLDDDDDDz..zDLLDDDDDDz",
  "zDLDDDDDDDz..zDLDDDDDDDz",
  ".zDDDDDDDz....zDDDDDDDz.",
  "..zzzzzzz......zzzzzzz..",
];
export const TORSO = [
  "..KKKKKKKKKKKK..",
  ".KKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKK.",
  "..KKKKKKKKKKKK..",
  "..KKKKKKKKKKKK..",
];
export const ZIP = [
  "ZZ",
  "zZ",
  "ZZ",
  "Zz",
  "ZZ",
  "zZ",
];
export const BOXERS = [
  ".BBBBBBBBBB.",
  "BBhBhBBhBhBB",
  "BBhhhBBhhhBB",
  ".BBhBBBBhBB.",
];
// Through the tear in the seat of the suit: pink, with hearts.
export const CLOTH = ["WWwWW.", "WwWWWw", ".WWwW."];
export const BALL = [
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
export const HEAD_ROWS = 18;
export const TAIL_BONES = 12;
export const TAIL_STEP = 2.2;

// The grid, always drawn facing right. ``flip`` says it will be mirrored, so the sheen can
// be put on the side that ends up on the left: the light never moves.
export class Canvas {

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
export function _along(points) {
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
export const STAND = {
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
export class Look {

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
export function compose(pose, look, tail, breath = 0, flip = false) {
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

export function _drawBody(c, p, look, tail) {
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

export function _drawTail(c, root, bones) {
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

export function _drawArm(c, shoulder, hand, bend, rim, cloth) {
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

export function _drawLeg(c, hip, foot, turn, which, cloth) {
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

export function _drawTorso(c, hipX, hipY, neckX, turn, look) {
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
export function _drawCloth(c, costume, x, y, r, narrow, slide, away) {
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
export function _drawHat(c, left, top, slide, look, hatsOnly = false) {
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
export function _drawBubble(c, x, y) {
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

export function _drawCollar(c, x, y) {
  for (let i = 0; i < 20; i += 1) {
    c.put(x - 10 + i, y + 11, "U");
    c.put(x - 10 + i, y + 10, "E");
  }
}

export function _drawHead(c, x, bottom, turn, look) {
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
export function _drawBall(c, p, look, breath) {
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

export function _drawProps(c, look, layer) {
  for (const [name, x, y, where, quarter] of look.props) {
    if (!same(where, layer)) {
      continue;
    }
    const rows = quarter < 0 ? PROPS[name] : turned(PROPS[name], quarter);
    const top = quarter < 0 ? nearest(y) - rows.length : nearest(y - rows.length / 2);
    c.sprite(nearest(x - rows[0].length / 2), top, rows);
  }
}

export function _drawTool(c, name, x, y, quarter) {
  const rows = turned(PROPS[name], quarter);
  if (mod(quarter, 2) === 0) {
    c.sprite(nearest(x) - Math.floor(rows[0].length / 2), nearest(y) + 2 - rows.length, rows);
  } else {
    c.sprite(nearest(x) - 2, nearest(y) - Math.floor(rows.length / 2), rows);
  }
}

// Round his head: a ninja's red band, or the tape measure that got him.
export function _drawBand(c, left, top, kind) {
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
export function _drawCape(c, p, t, wind) {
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
export function _drawLog(c, p, look) {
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

export function _drawGhost(c, p, look, tail) {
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

export function _drawBalloon(c, balloon, lift) {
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
export function _drawBox(c, p, look, tail) {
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
export function _tumble(c, quarter, middle) {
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
export function _spin(c, degrees, middle) {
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
export function _settle(c) {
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
export function _drawLights(c, t) {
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

export function _drawRim(c) {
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
export function _drawSmoke(c, size, x) {
  const beat = mod(nearest(size * 1000.0), 7);
  for (let i = 0; i < 11; i += 1) {
    const angle = i * 2.4 + beat;
    const [across, up] = [13.0 * Math.cos(angle), 10.0 * Math.sin(angle * 1.7)];
    _disc(c, x + across * size, -14.0 + up * size, (8.0 + mod(i + beat, 3)) * size, mod(i, 3) === 0);
  }
}

export function _disc(c, x, y, radius, dark) {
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

export function _sparkle(c, x, y, size) {
  for (let i = -size; i < size + 1; i += 1) {
    c.put(x + i, y, "x");
    c.put(x, y + i, "x");
  }
  c.put(x, y, "W");
}

// The angle each bone of the tail rests at, in radians: straight out of the hips for a
// stretch, then curling up.
export function tailShape(pose) {
  return range(0, TAIL_BONES).map((i) => radians(Math.min(pose.tu, pose.ta + pose.tc * Math.max(0, i - 3)) + pose.tt * Math.max(0, i - 8)));
}

// 0 before ``start``, 1 after ``end``, smoothly up in between.
export function between(t, start, end) {
  const u = Math.max(0.0, Math.min(1.0, (t - start) / (end - start)));
  return u * u * (3.0 - 2.0 * u);
}

// A slow drift between about -1 and 1 that never quite repeats.
export function wander(t, seed) {
  return (Math.sin(t * 0.73 + seed) + 0.6 * Math.sin(t * 1.37 + 2.1 * seed) + 0.35 * Math.sin(t * 2.9 + 0.7 * seed)) / 1.6;
}

// A number below ``count`` for each stretch of time: scattered, but always the same.
export function pick(slot, count) {
  return mod(Math.floor(mod((slot * 7919 + 13) * 104729, 2147483647) / 1009), count);
}

// Where a walking foot is: planted and passing back for half the cycle, then swung forward.
export function footAt(phase, stride, height) {
  const u = phase - Math.floor(phase);
  if (u < 0.5) {
    return [stride * (1.0 - 4.0 * u), 0.0];
  }
  const v = (u - 0.5) * 2.0;
  return [stride * (2.0 * v - 1.0), height * Math.sin(Math.PI * v)];
}
