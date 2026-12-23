// Generated from ../../python/desktop_pet/amir/stunts.py by scripts/rig_to_js.py: edit that.
// More of his acts: the second helping of nonsense, and the one thing each costume is for.

import { mod } from "./helpers.js";
import { Shows } from "./acts.js";
import { between, nearest } from "./stage.js";


// Acts, written like the ones in acts.py.
export class Stunts extends Shows {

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
