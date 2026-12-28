'use strict';
// Desktop pet on / off (tvdi-system spec §5.6, approved Amir 2026-12-23) - decoration only, reads no device or signal data.
// desktop-pet.js = third-party (louzinio/desktop-pet-skill, MIT: desktop-pet.LICENSE.txt), copied unchanged from
// .claude/skills/desktop-pet/assets/js - never edit it here. It is loaded at the first switch-on (page load).
(() => {
const PET_SRC	= 'desktop-pet.js';
const CHECK_MS	= 500;		// record view / LOC user check while on
const NO_PERCH	= '.pet-none';	// matches nothing: the pet stays on the window floor, never on cards or buttons
const SKIN		= 'astronaut';	// default costume, keys: skill desktop-pet §3 (Amir 2026-12-23)
const FALL_G		= 2200;		// [px/s^2] GRAVITY of desktop-pet.js
const FLIPS		= [[5, 0.85, 0.68], [4, 0.6, 0.55], [3, 0.4, 0.45], [2, 0.2, 0.32], [1, 0, 0.25]];	// [flips, from this part of the window height, at least this fall time [s]] (Amir 2026-12-27); none fits: all fours only
const RIGHT_U	= 0.96;		// [part of the fall time] upright again: about 8 % of the height over the floor (Amir 2026-12-27: lower, was 0.86 = 26 %)
const REST_S		= 0.45;		// [s] one flip in a longer fall: rests on its back half way
const SPIN_MAX		= 3200;		// [deg/s] per flip
const CEIL_PX		= 40;		// [px] highest point below the window top, keepInside of desktop-pet.js
const PAWS_S		= 0.7;		// [s] on all fours after the landing
const MARK		= '.gnss-now';	// the airborne arrow on the Experiment map (exp.js map); drawn only with a GNSS position
const NEEDLES	= '.compass .needle:not(.na), .compass .dial-needle:not(.na):not(.mem), .cdi-needle:not(.na)';	// compass / DME range dial / CDI needles of app.js; na = no valid value, mem = held range (Memory)
const SWITCH_S	= 10;		// [s] two needles with a value (TACAN: bearing + range): jumps to the other one this often (Amir 2026-12-28)
const SCALE		= 0.6;		// one size everywhere: floor, map, needle (Amir 2026-12-27)
const GRIP		= 74;		// [px] its paws over its feet when it hangs, HANG_DROP of desktop-pet.js
const HAND_IN	= 14;		// [svg] its paws on the compass hand, this far inside the tip
const LOC_Y	= 118;		// [svg] its paws on the LOC needle: under the centre mark and the dots
const SWAY		= [2.4, 1.2, 2.2];	// [rad/s, 2 px, 2 px] little swing when it hangs: speed, body, legs more than the body
const LEASH		= [38, 52];	// [px] marker to the middle of the cat: closer = steps away (never on the marker), farther = follows
const FOLLOW_V	= [70, 260];	// [px/s] walking speed on the map, slowest / fastest
const FOLLOW_S	= 0.8;		// [s] marker / needle shown this long -> jumps up; gone this long -> drops to the floor
const S			= { on: false, pet: null, timer: null };

// ---------- # page state
const roots		= () => [document, ...[...document.body.children].map(e => e.shadowRoot).filter(Boolean)];	// Beacon / Calibration / Experiment = shadow roots
const buttons	= () => roots().flatMap(r => [...r.querySelectorAll('.pet-btn')]);
const loc_user	= () => document.body.classList.contains('ui-loc');		// LOC user screen (spec §5.7): no pet
const in_record	= () => roots().some(r => { const s = r.querySelector('#scrub-r'); return s && !s.disabled && s.offsetParent !== null; });	// a loaded record: its scroll bar is in use, at the floor

// ---------- # pet
function load() {
	if (window.DesktopPet) return Promise.resolve();
	return new Promise((res, rej) => {
		const s = document.createElement('script');
		s.src				= PET_SRC;
		s.dataset.manual	= '';	// do not start by itself
		s.onload			= res;
		s.onerror			= () => { s.remove(); rej(new Error(`${PET_SRC} not loaded`)); };
		document.head.append(s);
	});
}
// A thrown cat lands on its feet: turns onto its back, rights itself in the air, comes down on all fours (Amir 2026-12-23).
// Number of flips (FLIPS) by the height of the highest point of the fall (Amir 2026-12-27).
// Done from outside on this one pet; the canvas is turned by CSS, the poses go into its puppet (Latex OG has none: it only turns).
function cat_fall(pet) {
	const core	= pet.core;
	const step	= core.step, thrown = core.throw, grab = core.grab;
	const F		= { on: false, spin: false, flips: 1, t0: 0, u: 0, deg: 0, dir: 1, paws: 0 };
	const ramp	= (u, a, b) => { const k = Math.max(0, Math.min(1, (u - a) / (b - a))); return k * k * (3 - 2 * k); };
	const top_h	= () => {		// height of the highest point of the throw over the floor [px]
		const h = Math.max(0, window.innerHeight - core.y), up = Math.max(0, -core.vy);
		return Math.max(h, Math.min(h + up * up / (2 * FALL_G), window.innerHeight - CEIL_PX));
	};
	const left	= () => {		// time to the floor [s]
		const h = Math.max(0, window.innerHeight - core.y), up = Math.max(0, -core.vy), top = top_h();
		if (!up) return (Math.sqrt(core.vy * core.vy + 2 * FALL_G * h) - core.vy) / FALL_G;
		const rise = (up - Math.sqrt(Math.max(0, up * up - 2 * FALL_G * (top - h)))) / FALL_G;	// the ceiling stops it early
		return rise + Math.sqrt(2 * top / FALL_G);
	};
	const turn	= () => {
		pet.canvas.style.transformOrigin	= `${core.x}px ${core.y - core.skin.height / 2}px`;
		pet.canvas.style.rotate				= F.deg ? `${F.deg * F.dir}deg` : '';
	};
	const poses	= rig => {		// all fours: shoulders ahead of the hips, both hands down at the floor
		const air = rig._airborne, landed = rig._landed;
		rig._airborne = function (p) {
			if (!F.on) return air.call(this, p);
			const back = F.spin && F.u < 0.75, kick = back ? 2 * Math.sin(this.clock * 26) : 0;
			this.pace		= 24;
			this.look.eyes	= 'wide';
			this.look.mouth	= back ? 'o' : 'grin';
			return this._pose({ turn: 1, hip: 7, bx: -5, lean: 9, hx: 3, hy: -2, ax: 1 + kick, ay: 11, fx: 2 - kick, fy: 11, lx: -13 - kick, ly: 0, rx: -4 + kick, ry: 0, ta: 35, tc: 6, tw: 14 });
		};
		rig._landed = function (p) {
			if (F.on) { p.dizzy = 0; F.paws = PAWS_S; }		// the first frame on the floor
			if (F.paws <= 0) return landed.call(this, p);
			const dip = ramp(F.paws, PAWS_S - 0.3, PAWS_S);	// knees and elbows take the hit, then he rises
			this.pace		= 34;
			this.look.eyes	= dip > 0.5 ? 'half' : 'open';
			return this._pose({ turn: 1, hip: 7 - 3 * dip, bx: -5, lean: 9, hx: 3, hy: -2 + 2 * dip, ax: 1, ay: 11 - 3 * dip, fx: 2, fy: 11 - 3 * dip, lx: -13, rx: -4, ta: 45, tc: 8, tw: 10 });
		};
		rig.cat_fall = true;
	};
	core.throw = function (vx, vy) {
		thrown.call(this, vx, vy);
		if (Math.abs(this.vx) > 30) this.facing = Math.sign(this.vx);
		Object.assign(F, { on: true, t0: left(), u: 0, deg: 0, dir: this.facing, paws: 0 });
		const h	= top_h() / window.innerHeight;
		F.flips	= FLIPS.find(([, part, t]) => h >= part && F.t0 >= t)?.[0] ?? 0;
		F.spin	= F.flips > 0;
	};
	core.grab = function () {
		Object.assign(F, { on: false, deg: 0, paws: 0 });
		grab.call(this);
		turn();
	};
	core.step = function (dt, ...rest) {
		const rig = this.rig;
		if (rig && !rig.cat_fall) poses(rig);
		F.paws = Math.max(0, F.paws - dt);
		step.call(this, dt, ...rest);
		if (F.on && this.mood === 'air') {
			F.u = Math.max(F.u, 1 - left() / F.t0);
			const one	= 180 * ramp(F.u, 0, 0.35) + 180 * ramp(F.u, 0.55, RIGHT_U);	// rests on its back, then rights itself
			const want	= !F.spin ? 0 : F.flips > 1 || F.t0 < REST_S ? 360 * F.flips * ramp(F.u, 0, RIGHT_U) : one;
			F.deg = Math.min(want, F.deg + SPIN_MAX * F.flips * dt);
		}
		else if (F.on) {
			if (this.mood === 'land') { this.dizzy = 0; this.timer = F.paws = PAWS_S; }	// on its feet: never dizzy
			Object.assign(F, { on: false, deg: 0 });
		}
		turn();
	};
}
// Experiment map: follows the airborne marker; compass / range dial / CDI: hangs from the needle by both paws, the same grip at every angle, legs straight down with a little swing (Amir 2026-12-28). Only while there is a value; else it lives on the window floor as before.
// Reads the drawn arrow / needle only, no device or signal data. Wraps cat_fall: value gone or thrown off = it falls to the floor with its flips.
function map_follow(pet) {
	const core	= pet.core;
	const step	= core.step, decide = core.decide, set_out = core.setOut, perform = core.perform;
	const G		= { at: 'floor', to: 'map', y: 0, seen: 0, gone: 0, low: 1, svg: null, t: 0, other: 0 };	// svg = the indicator it holds, t = time since the jump to it, other = time a second one has a value; at: floor / up (jumping to it) / map / hang; to = map or hang; y = its feet there; low = 1: feet on the floor, 0: middle in its place (map, needle)
	const half	= () => core.skin.height / 2;
	const clamp	= (v, a, b) => Math.max(a, Math.min(b, v));
	const marker = () => {		// {x, y, box} of the arrow [px], null = not available
		for (const r of roots()) {
			const m = r.querySelector(MARK), b = m?.closest('#map-box') ?? r.querySelector('#map-box');
			if (!m || !b || !m.getClientRects().length) continue;
			if (r.querySelector('[data-f="g.lat"]')?.classList.contains('na')) continue;	// no GNSS position: the map keeps the last arrow
			if (/^(No backend|Disconnected|Not found)$/.test(r.querySelector('#gnss-stat')?.textContent) || r.querySelector('#usrp-stat')?.textContent === 'No backend') continue;	// server or receiver gone
			const q = m.getBoundingClientRect(), box = b.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2;
			if (x > box.left && x < box.right && y > box.top && y < box.bottom) return { kind: 'map', x, y, box };
		}
		return null;
	};
	const needles = () => {		// [{x, y}] where its paws hold each needle with a value [px]
		const all = [];
		if (document.querySelector('#usrp-stat')?.textContent !== 'Connected') return all;	// USRP or server gone
		for (const n of document.querySelectorAll(NEEDLES)) {
			if (!n.getClientRects().length) continue;
			const v = a => n[a].baseVal.value, ctm = n.getScreenCTM(), svg = n.ownerSVGElement;
			const at = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; return p.matrixTransform(ctm); };
			const arrow = n.tagName === 'path', loc = !arrow && v('x1') === v('x2');
			let q = arrow ? n.getPointAtLength(0) : null;
			if (arrow) q = at(q.x, q.y + HAND_IN);		// compass, range dial: just inside the tip
			else q = loc ? at(v('x1'), LOC_Y) : at(150, v('y1'));		// LOC: under the centre mark and the dots; GS: right of the dots
			let box = n.ownerSVGElement.parentElement;
			while (box && box.scrollHeight <= box.clientHeight + 1) box = box.parentElement;
			const b = box?.getBoundingClientRect();
			if (b && (q.y < b.top || q.y > Math.min(b.bottom, window.innerHeight))) continue;	// scrolled out of view
			all.push({ kind: 'hang', svg, x: q.x, y: q.y });
		}
		return all;
	};
	const spot	= m => [m.x, m.y + SCALE * (GRIP - half()) + half()];		// [x, feet] with its paws on the needle, drawn at SCALE
	const inside = (m, x, y) => {	// the middle of the cat stays in the map
		const e = SCALE * half() + 4;
		return [clamp(x, m.box.left + e, m.box.right - e), clamp(y, m.box.top + e, m.box.bottom - e)];
	};
	const beside = (m, x, y, d) => {	// the point d from the marker towards x, y; at the map edge: towards the map centre
		let a = Math.atan2(y - m.y, x - m.x);
		let p = inside(m, m.x + d * Math.cos(a), m.y + d * Math.sin(a));
		if (Math.hypot(p[0] - m.x, p[1] - m.y) < LEASH[0] - 1) {
			a = Math.atan2(m.box.top + m.box.height / 2 - m.y, m.box.left + m.box.width / 2 - m.x);
			p = inside(m, m.x + d * Math.cos(a), m.y + d * Math.sin(a));
		}
		return p;
	};
	const ledge	= () => [{ left: 0, right: window.innerWidth, y: G.y, key: null, holds: () => true }];
	const jump	= m => {
		const [x, y] = m.kind === 'hang' ? [spot(m)[0], spot(m)[1] - half()] : beside(m, core.x, core.y - half(), LEASH[1]);
		G.to	= m.kind;
		G.svg	= m.svg ?? null;
		G.t		= 0;
		G.y		= y + half();
		const apex = Math.min(core.y, G.y) - 40, up = Math.sqrt(2 * FALL_G * (core.y - apex));
		const t = up / FALL_G + Math.sqrt(2 * (G.y - apex) / FALL_G);
		core.facing = x >= core.x ? 1 : -1;
		core.squash = -0.2;
		core.act = core.edge = core.errand = null;
		core.pouncing = false;
		core.leave((x - core.x) / t, -up);
		G.at = 'up';
	};
	const hang	= (m, dt) => {
		const k = Math.min(1, 15 * dt);		// a jump of the needle: swings over, not at once
		const [x, y] = spot(m);
		core.x += (x - core.x) * k;
		G.y += (y - G.y) * k;
		core.facing	= 1;
		core.y		= G.y;
		core.ledge	= ledge()[0];
		core.mood	= 'idle';
		core.quiet	= 0;	// never falls asleep there
		core.timer	= 1;
	};
	const pose	= rig => {
		const stand = rig._standing;
		rig._standing = function (p) {
			if (G.at !== 'hang') return stand.call(this, p);
			const s = Math.sin(this.clock * SWAY[0]), body = SWAY[1] * s, leg = body + SWAY[2] * s;
			this.pace		= 34;
			this.look.mouth	= 'smile';
			const out = this._pose({ turn: -0.25, hip: 6, bx: body, lean: -0.5 * body, lx: -3 + leg, ly: 0, rx: 3 + leg, ry: 0, ta: -22, tc: 17, tw: 10 });
			this._at(out, 'a', 1, -GRIP / 2);		// both paws stay on the needle, only the body swings
			this._at(out, 'f', 5, -GRIP / 2);
			return out;
		};
		rig.follow = true;
	};
	const walk	= (m, dt) => {
		const x = core.x, y = core.y - half(), d = Math.hypot(x - m.x, y - m.y);
		const far = d > LEASH[1] + ({ walk: 0, act: 40 }[core.mood] ?? 6), near = d < LEASH[0];
		const [cx, cy] = inside(m, x, y), out = Math.hypot(cx - x, cy - y) > 0.5;	// the window or the map changed its size
		if (!far && !near && !out) {
			if (core.mood === 'walk') { core.mood = 'idle'; core.timer = 1.5; core.facing = m.x >= x ? 1 : -1; }
			return;
		}
		const [tx, ty] = out && !far && !near ? [cx, cy] : beside(m, x, y, (LEASH[0] + LEASH[1]) / 2);
		const l = Math.hypot(tx - x, ty - y);
		if (l < 0.5) return;
		const s = Math.min(l, clamp(3 * l, ...FOLLOW_V) * dt);
		core.act	= null;
		core.mood	= 'walk';
		core.timer	= 1;
		core.quiet	= 0;	// a moving marker keeps it awake
		if (Math.abs(tx - x) > 2) core.facing = Math.sign(tx - x);
		core.x += (tx - x) / l * s;
		G.y += (ty - y) / l * s;
		core.y = G.y;
		core.ledge = ledge()[0];	// its ground moves with it, else it falls
	};
	core.decide = function (...a) {		// on the map: acts only, no wandering or jumps of its own
		decide.apply(this, a);
		if (G.at === 'map' && (this.mood === 'walk' || this.mood === 'crouch')) { this.mood = 'idle'; this.pouncing = false; }
	};
	core.setOut = function (act) { return G.at === 'map' ? false : set_out.call(this, act); };
	core.perform = function (act) { return G.at === 'hang' ? false : perform.call(this, act); };
	core.step = function (dt, ledges, ...rest) {
		if (this.rig && !this.rig.follow) pose(this.rig);
		const all = needles(), other = all.find(n => n.svg !== G.svg);
		const seen = marker() ?? (G.at === 'floor' ? all[0] : all.find(n => n.svg === G.svg)), m = G.at === 'floor' || seen?.kind === G.to ? seen : null;	// another view: first down, then up again
		G.seen = m ? G.seen + dt : 0;
		G.gone = m ? 0 : G.gone + dt;
		G.t += dt;
		G.other = other ? G.other + dt : 0;
		if (this.mood === 'held') G.at = 'floor';
		if (G.at === 'floor' && G.seen >= FOLLOW_S && ['idle', 'walk', 'sleep', 'act', 'crouch'].includes(this.mood)) jump(m);	// an act on the floor is dropped, never waited for (Amir 2026-12-28)
		else if ((G.at === 'map' || G.at === 'hang') && G.gone >= FOLLOW_S) { G.at = 'floor'; this.ledge = null; this.throw(0, 0); }
		else if (G.at === 'hang' && m && other && G.t >= SWITCH_S && G.other >= FOLLOW_S) jump(other);
		const x = this.x;
		step.call(this, dt, G.at === 'floor' ? ledges : ledge(), ...rest);
		if (G.at === 'up' && this.mood === 'land') G.at = G.to;
		if (G.at === 'map' && ['idle', 'walk', 'act', 'sleep'].includes(this.mood)) {
			if (this.mood === 'walk') this.x = x;		// its own step replaced by walk()
			if (m) walk(m, dt);
			else if (this.mood === 'walk') this.mood = 'idle';
		}
		if (G.at === 'hang' && m && ['idle', 'walk', 'act', 'sleep', 'land'].includes(this.mood)) hang(m, dt);
		G.low += clamp((G.at === 'floor' ? 1 : 0) - G.low, -4 * dt, 4 * dt);
		for (const el of [pet.canvas, pet.hit]) {
			el.style.transformOrigin	= `${this.x}px ${this.y - half()}px`;
			el.style.scale				= SCALE;
			el.style.translate			= `0 ${(G.low * (1 - SCALE) * half()).toFixed(1)}px`;	// drawn smaller around its middle: down to the floor
		}
	};
	pet.follow = G;
}
function start() {
	const pet = window.DesktopPet.attachPet({ skin: SKIN, perches: NO_PERCH, remember: true });	// remember = the costume (right click), wins over SKIN; no "gnss" skits - they draw jam / spoof / 1PPS labels that look like status
	const core = pet.core, aim = core.aim;
	core.aim = function (target, pounce = false) {	// never jumps on the mouse pointer (it would ride on it): walks instead
		if (pounce) this.mood = 'walk';
		else aim.call(this, target, pounce);
	};
	cat_fall(pet);
	map_follow(pet);
	pet.setDark(document.documentElement.dataset.theme !== 'light');
	return pet;
}
function update() {
	const show = S.on && !!window.DesktopPet && !loc_user() && !in_record();
	if (show && !S.pet) S.pet = start();
	else if (!show && S.pet) { S.pet.stop(); S.pet = null; }
	buttons().forEach(b => { b.classList.toggle('on', S.on); b.setAttribute('aria-pressed', String(S.on)); });
}
async function toggle() {
	S.on = !S.on;
	clearInterval(S.timer);
	S.timer = S.on ? setInterval(update, CHECK_MS) : null;
	if (S.on) await load().catch(e => { console.error('pet:', e.message); clearInterval(S.timer); S.on = false; });
	update();
}

// ---------- # events (on at every page load, Amir 2026-12-28; the LOC user screen has no pet)
buttons().forEach(b => b.addEventListener('click', toggle));
if (new URLSearchParams(location.search).get('ui') !== 'loc') toggle();
new MutationObserver(() => S.pet?.setDark(document.documentElement.dataset.theme !== 'light')).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
