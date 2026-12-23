"""Amir Latex: a finely drawn, fully animated pixel puppet, his acts and his wardrobe."""

from .acts import (
    ACTS,
    COSTUME_ACTS,
    CUES,
    HANG_DROP,
    HANG_OUT,
    HANG_UNTIL,
    LOVES,
    MUG_PUSHES,
    ROLLS,
    mug_at,
)
from .costumes import COSTUMES, Costume
from .rig import Rig
from .stage import ANGRY, COLUMNS, PALETTE, ROWS, SPARKLE, between

__all__ = [
    "ACTS", "ANGRY", "COLUMNS", "COSTUMES", "COSTUME_ACTS", "CUES", "HANG_DROP", "HANG_OUT", "HANG_UNTIL", "LOVES",
    "MUG_PUSHES", "PALETTE", "ROLLS", "ROWS", "SPARKLE", "Costume", "Rig", "between", "mug_at",
]
