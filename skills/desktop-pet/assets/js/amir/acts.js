// Generated from ../../python/desktop_pet/amir/acts.py by scripts/rig_to_js.py: edit that.
// His shows: the workshop he cannot stay out of, the showing off, the plain nonsense - and what
// each costume makes him do. An act is a method: seconds in, pose out, with props on the side.

import { mod } from "./helpers.js";
import { ROWS, STAND, between, footAt, nearest } from "./stage.js";

export const ACTS = {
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
export const COSTUME_ACTS = {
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
export const LOVES = [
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
export const ROLLS = { skate: [170.0, 0.3, 4.9] };
export const CUES = {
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
export const HAMMER_HITS = [0.9, 1.5, 2.1, 2.7];
// The last one is his thumb.
export const SKATE_HOPS = [1.5, 3.4];
export const [HANG_DROP, HANG_OUT] = [74.0, 20.0];
// How far below the edge, and beyond it, his feet are while he dangles (px).
export const [HANG_FROM, HANG_UNTIL] = [0.9, 3.9];
export const MUG_PUSHES = [1.5, 2.3, 3.0];
// When he nudges the mug; the last one sends it over.

// Where the mug of a "mug" act is, ``t`` seconds in: from his feet, the way he faces, and
// how solid. A nudge at a time, then over the edge.
export function mugAt(t) {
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
export class Shows {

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
