// Generated from ../../python/desktop_pet/amir/rig.py by scripts/rig_to_js.py: edit that.
// The puppet itself: it is stepped along with the pet, eases a pose towards what the pet's mood
// or act calls for, and redraws. Here is the everyday business of being a cat; acts.py has the shows.

import { mod, same, radians, capital } from "./helpers.js";
import { HANG_FROM, HANG_UNTIL, MUG_PUSHES, mugAt } from "./acts.js";
import { FRAME_S, Look, STAND, TAIL_BONES, between, compose, footAt, nearest, pick, tailShape, wander } from "./stage.js";
import { Stunts } from "./stunts.js";

export const SPIN_MIN_S = 0.45;
// A shorter fall has no time for a turn: he only gets his feet under him.
export const SPIN_ROOM = 14.0;
// How far up the picture he is drawn while he turns, so that nothing of him leaves it.

// The puppet's state between frames. `step` it once per `Pet.step`; `rows` is what to draw.
export class Rig extends Stunts {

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
