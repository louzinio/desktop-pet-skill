"""Latex V2: the puppet, his acts and his wardrobe."""

import itertools

import pytest

from desktop_pet import amir
from desktop_pet.core import (
    AMIR,
    COSTUMES,
    EVERYDAY_ACTS,
    LANDINGS,
    SKINS,
    Bounds,
    Ledge,
    Mood,
    Mulberry32,
    Pet,
    frame,
)

BOUNDS = Bounds(0.0, 0.0, 1300.0, 900.0)
SHELF = Ledge(300.0, 1000.0, 600.0, "shelf")
FLOOR = Ledge(0.0, 1300.0, 900.0)
AWAY = (-5000.0, -5000.0)
ACTS = {**EVERYDAY_ACTS, **AMIR.acts}


def standing(skin=AMIR, x=650.0):
    pet = Pet(x, 600.0, rng=Mulberry32(1))
    pet.skin = skin
    pet.ledge, pet.mood, pet.timer = SHELF, Mood.IDLE, 1e9
    step(pet)
    return pet


def step(pet, times=1, ledges=(FLOOR, SHELF), cursor=AWAY):
    for _ in range(times):
        pet.step(1 / 60, list(ledges), cursor, BOUNDS)


def until(pet, act, seconds=12.0, **world):
    for _ in range(int(seconds * 60)):
        if pet.act == act:
            return
        step(pet, **world)
    raise AssertionError(f"never got to {act}")


def cells_of(rows):
    return {(r, c) for r, row in enumerate(rows) for c, letter in enumerate(row) if letter != "."}


def pieces(cells):
    left, out = set(cells), []
    while left:
        edge = [left.pop()]
        piece = set(edge)
        while edge:
            r, c = edge.pop()
            for near in itertools.product((r - 1, r, r + 1), (c - 1, c, c + 1)):
                if near in left:
                    left.remove(near)
                    piece.add(near)
                    edge.append(near)
        out.append(piece)
    return out


def test_every_drawing_is_even_and_in_known_colours():
    parts = {**amir.props.PROPS, **amir.costumes.PIECES}
    for name, rows in parts.items():
        assert len({len(row) for row in rows}) == 1, name
        assert set("".join(rows)) <= {*amir.PALETTE, "."}, name


def test_every_act_has_a_show_and_every_cue_an_act():
    assert all(hasattr(amir.Rig, f"_act_{act}") for act in ACTS)
    assert set(amir.CUES) <= set(ACTS) and set(AMIR.picks) <= set(ACTS)
    for costume in COSTUMES:
        assert set(costume.costume.loves) <= set(ACTS), costume.key


@pytest.mark.parametrize("act", ["idle", "walk", "land", "sleep"])
def test_he_is_in_one_piece_tail_and_all(act):
    pet = standing(x=350.0)
    if act == "walk":
        pet.mood = Mood.WALK
    elif act == "land":
        pet.mood, pet.timer = Mood.LAND, 0.3
    elif act == "sleep":
        pet.mood = Mood.SLEEP
    for i in range(240):
        step(pet)
        if i > 5:
            assert len(pieces(cells_of(frame(pet)))) == 1, f"{act}, step {i}"


def test_he_is_never_frozen_while_doing_nothing():
    pet = standing()
    pictures = []
    for _ in range(200):  # 20 seconds, looked at ten times each
        step(pet, 6)
        pictures.append(tuple(frame(pet)))
    still = longest = 0
    for before, now in itertools.pairwise(pictures):
        still = still + 1 if now == before else 0
        longest = max(longest, still)
    assert longest <= 4, "nothing moved for half a second"
    assert len(set(pictures)) > 100


def test_the_tail_moves_even_while_he_sleeps():
    pet = standing()
    for mood in (Mood.IDLE, Mood.SLEEP):
        pet.mood = mood
        step(pet, 60)
        bones = []
        for _ in range(20):
            step(pet, 12)
            bones.append(tuple(round(bone, 2) for bone in pet.rig.tail))
        assert len(set(bones)) > 10, mood


@pytest.mark.parametrize("skin", COSTUMES, ids=lambda skin: skin.key)
def test_nothing_he_wears_comes_off_him(skin):
    """Through everything he does, next to him undressed: what the costume adds stays on him."""
    odd = []
    for act in (*ACTS, "walk", "sleep", "held", "sad", "angry"):
        dressed, bare = standing(skin, 900.0), standing(AMIR, 900.0)
        for pet in (dressed, bare):
            step(pet, 60)  # past the puff of smoke
            if act in ACTS:
                assert pet.perform(act), act
            elif act == "walk":
                pet.mood, pet.facing = Mood.WALK, -1
            elif act == "sleep":
                pet.mood = Mood.SLEEP
            elif act == "held":
                pet.grab()
            else:
                pet.feel(act, 9.0)
        for i in range(min(40, int(ACTS.get(act, 3.0) * 6))):
            for pet in (dressed, bare):
                step(pet, 10)
            now, body = frame(dressed), cells_of(frame(bare))
            assert set("".join(now)) <= {*amir.PALETTE, "."}
            for piece in pieces(cells_of(now) - body):
                near = any((r + a, c + b) in body for r, c in piece for a in range(-6, 7) for b in range(-2, 3))
                if len(piece) > 2 and not near:
                    odd.append((act, i, len(piece)))
    # A pancake and a wood shaving fly higher over a hat, as they should.
    assert {act for act, *_ in odd} <= {"pancake", "plane"}, odd


def test_changing_clothes_in_the_middle_of_anything_is_fine():
    keys = itertools.cycle(SKINS)
    for act in ACTS:
        pet = standing(x=900.0)
        assert pet.perform(act), act
        for _ in range(12):
            pet.skin = SKINS[next(keys)]
            step(pet, 15)
            frame(pet)


def test_a_costume_goes_on_in_a_puff_of_smoke_and_keeps_his_place():
    pet = standing()
    step(pet, 60)
    rig = pet.rig
    pet.skin = SKINS["chef"]
    step(pet)
    assert pet.rig is rig and rig.look.smoke > 0.0
    step(pet, 60)
    assert rig.look.smoke == 0.0 and "u" in "".join(frame(pet))


def test_hanging_he_goes_over_the_edge_and_comes_back_up():
    pet = standing(x=900.0)
    assert pet.perform("hang")
    until(pet, "hang")
    lowest = 0.0
    while pet.act == "hang":
        step(pet)
        lowest = max(lowest, pet.y)
    assert lowest > SHELF.y + 20.0 and pet.y == SHELF.y and pet.ledge is SHELF


@pytest.mark.parametrize("act", ["hang", "mug"])
def test_the_shelf_goes_and_he_falls(act):
    pet = standing(x=900.0)
    pet.perform(act)
    until(pet, act)
    step(pet, 70)
    step(pet, 2, ledges=[FLOOR])
    assert pet.act is None and pet.mood is Mood.AIR
    step(pet, 180, ledges=[FLOOR])
    assert pet.y == FLOOR.y


@pytest.mark.parametrize("act", ["hang", "mug"])
def test_no_free_edge_no_act(act):
    pet = Pet(650.0, 900.0, rng=Mulberry32(1))
    pet.ledge, pet.mood, pet.timer = FLOOR, Mood.IDLE, 1e9  # from wall to wall
    step(pet)
    assert not pet.perform(act) and pet.mood is Mood.IDLE


@pytest.mark.parametrize("interrupt", ["grab", "feel"])
def test_interrupted_while_hanging_he_leaves_from_where_he_is(interrupt):
    pet = standing(x=900.0)
    pet.perform("hang")
    until(pet, "hang")
    step(pet, 90)
    where = pet.x, pet.y
    pet.grab() if interrupt == "grab" else pet.feel("angry", 2.0)
    step(pet)
    assert abs(pet.x - where[0]) < 12.0 and abs(pet.y - where[1]) < 12.0
    if interrupt == "grab":
        pet.throw(0.0, 0.0)
    step(pet, 240)
    assert pet.ledge is not None


def dropped(vx=0.0, vy=0.0, landing=None, skin=AMIR):
    """Thrown from high up, and just come down - one particular way, if asked."""
    pet = standing(skin)
    pet.grab()
    pet.drag_to(650.0, 150.0)
    step(pet, 20, ledges=[FLOOR])
    if landing is not None:
        pet.rng.choice = lambda options: landing if landing in options else options[0]
    pet.throw(vx, vy)
    looks = []
    while pet.mood is not Mood.LAND:
        step(pet, ledges=[FLOOR])
        if pet.mood is Mood.AIR:
            looks.append((pet.rig.look.spin, dict(pet.rig.pose), pet.rig.look.eyes))
        assert len(looks) < 600
    return pet, looks


@pytest.mark.parametrize("vx, vy", [(0.0, 0.0), (500.0, -300.0), (-900.0, -900.0), (300.0, 1400.0)])
def test_thrown_he_turns_onto_his_back_and_lands_on_all_fours(vx, vy):
    pet, looks = dropped(vx, vy, landing="paws")
    spins = [spin for spin, _, _ in looks]
    turning = [spin for spin in spins if spin > 0.0]
    if vy < 1400.0:
        assert turning == sorted(turning) and any(170.0 < spin < 190.0 for spin in turning)
    else:
        assert not turning, "down before there is time for a turn"
    assert spins[-1] == 0.0, "still turning as he came down"
    assert pet.y == FLOOR.y and pet.dizzy == 0.0 and pet.touchdown == "paws"
    step(pet, 12, ledges=[FLOOR])
    ground = [c for c, letter in enumerate(frame(pet)[-1]) if letter != "."]
    feet = [c for i, c in enumerate(ground) if i == 0 or c - ground[i - 1] > 1]
    assert len(feet) >= 4, "not on all fours"
    step(pet, 60, ledges=[FLOOR])
    assert pet.touchdown is None and pet.fall is None and pet.mood is not Mood.LAND


def test_he_is_never_frozen_while_he_turns():
    _, looks = dropped()
    turning = [look for look in looks if look[0] > 0.0]
    for (_, before, _), (_, after, _) in zip(turning, turning[6:]):
        moved = sum(abs(after[joint] - before[joint]) for joint in ("ax", "ay", "fx", "fy", "lx", "ly", "rx", "ry"))
        assert moved > 3.0, "his legs stand still in the air"
    assert len({eyes for _, _, eyes in turning}) >= 2


def test_he_lands_every_way_he_knows_and_never_the_same_twice_running():
    pet = standing()
    seen = []
    for _ in range(40):
        pet.grab()
        pet.drag_to(650.0, 300.0)
        pet.throw(100.0, 0.0)
        while pet.mood is not Mood.LAND:
            step(pet, ledges=[FLOOR])
        seen.append(pet.touchdown)
    assert set(seen) == set(LANDINGS)
    assert all(a != b for a, b in zip(seen, seen[1:]))


@pytest.mark.parametrize("skin", [AMIR, *COSTUMES], ids=lambda skin: skin.key)
@pytest.mark.parametrize("landing", LANDINGS)
def test_every_landing_is_on_the_ground_and_ends_on_his_feet(landing, skin):
    pet, _ = dropped(landing=landing, skin=skin)
    while pet.mood is Mood.LAND:
        rows = frame(pet)
        assert set(rows[-1]) != {"."}, "off the ground"
        assert all(row[0] == row[-1] == "." for row in rows), "out of the picture"
        step(pet, ledges=[FLOOR])
    assert pet.rig.look.spin == 0.0 and abs(pet.rig.pose["lift"]) < 0.5 and pet.dizzy == 0.0


def test_push_ups_go_down_and_up_three_times():
    pet, _ = dropped(landing="pushups")
    hips = []
    while pet.mood is Mood.LAND:
        step(pet, ledges=[FLOOR])
        hips.append(pet.rig.pose["hip"])
    lows = [i for i in range(1, len(hips) - 1) if hips[i] < 4.0 and hips[i - 1] >= 4.0]
    assert len(lows) == 3


@pytest.mark.parametrize("vx, vy", [(1700.0, -700.0), (-2600.0, -1200.0), (300.0, 2600.0)])
def test_thrown_hard_he_takes_a_beating(vx, vy):
    pet, looks = dropped(vx, vy)
    assert pet.touchdown == "crash" and pet.dizzy > 0.0 and pet.sore > 0.0
    step(pet, 12, ledges=[FLOOR])
    assert 175.0 < pet.rig.look.spin < 185.0, "not on his head"
    step(pet, 60, ledges=[FLOOR])
    assert pet.rig.look.spin == 270.0, "not flat out"
    assert pet.rig.look.eyes == "dizzy" and set(frame(pet)[-1]) != {"."}
    while pet.mood is Mood.LAND:
        step(pet, ledges=[FLOOR])
    assert pet.rig.look.spin == 0.0 and pet.dizzy > 0.0 and pet.rig.look.sore
    step(pet, 60 * 12, ledges=[FLOOR])
    assert pet.dizzy == 0.0 and not pet.rig.look.sore


@pytest.mark.parametrize("skin", [AMIR, *COSTUMES], ids=lambda skin: skin.key)
def test_nothing_of_him_leaves_the_picture_while_he_turns(skin):
    pet = standing(skin)
    step(pet, 60)
    pet.grab()
    pet.drag_to(650.0, 100.0)
    step(pet, 20, ledges=[FLOOR])
    pet.throw(200.0, 0.0)
    while pet.mood is not Mood.LAND:
        step(pet, ledges=[FLOOR])
        rows = frame(pet)
        if 20.0 < pet.rig.look.spin < 340.0:
            assert set(rows[0] + rows[-1]) == {"."}, pet.rig.look.spin
            assert all(row[0] == row[-1] == "." for row in rows), pet.rig.look.spin


def test_caught_in_the_middle_of_a_fall_he_hangs_the_right_way_up():
    pet = standing()
    pet.grab()
    pet.drag_to(650.0, 100.0)
    pet.throw(0.0, 0.0)
    while pet.rig.look.spin < 170.0:
        step(pet, ledges=[FLOOR])
    pet.grab()
    step(pet, 2)
    assert pet.fall is None and pet.rig.look.spin == 0.0
