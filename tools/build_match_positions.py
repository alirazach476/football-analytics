"""Per-match positions for line-up players that are not linked to a player record (mostly the Nations League Finals).

Source: the Wikipedia line-up tables already parsed by the ingest (data/processed/wikipedia/lineups_wikipedia.parquet,
CC BY-SA 4.0). Each starter keeps the position code written in that match's table (GK, RB, CB, CM, RW, CF ...).
Wikipedia lists a back four right-to-left (RB, CB, CB, LB), so when a code appears twice in one team the first one is
the right-sided player and the second the left-sided one; three of a kind are right, centre, left. Nothing is guessed
beyond that ordering; substitutes keep their general role (DF/MF/FW).

Output: src/fbplatform/api/match_positions.json  {match_id: {player_name_raw: position name}}
Run:    python tools/build_match_positions.py
"""
from __future__ import annotations

import json
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "data" / "processed" / "wikipedia" / "lineups_wikipedia.parquet"
OUT = ROOT / "src" / "fbplatform" / "api" / "match_positions.json"

SINGLE = {"GK": "Goalkeeper", "RB": "Right Back", "LB": "Left Back", "RWB": "Right Wing Back", "LWB": "Left Wing Back",
          "RM": "Right Midfield", "LM": "Left Midfield", "RW": "Right Wing", "LW": "Left Wing",
          "RF": "Right Center Forward", "LF": "Left Center Forward", "SS": "Secondary Striker",
          "DF": "Defender", "MF": "Midfielder", "FW": "Forward"}
# code -> (centre name, right name, left name)
PAIRED = {"CB": ("Center Back", "Right Center Back", "Left Center Back"), "SW": ("Center Back", "Right Center Back", "Left Center Back"),
          "DM": ("Center Defensive Midfield", "Right Defensive Midfield", "Left Defensive Midfield"),
          "CM": ("Center Midfield", "Right Center Midfield", "Left Center Midfield"),
          "AM": ("Center Attacking Midfield", "Right Attacking Midfield", "Left Attacking Midfield"),
          "CF": ("Center Forward", "Right Center Forward", "Left Center Forward"), "ST": ("Center Forward", "Right Center Forward", "Left Center Forward")}


def main() -> None:
    d = pd.read_parquet(SRC)
    d["code"] = d.positions.map(lambda s: (json.loads(s) or [{}])[0].get("position") if s else None)
    out: dict[str, dict[str, str]] = {}
    for (mid, _team), g in d.groupby(["match_id", "team_id"], sort=False):
        seen: dict[str, list[str]] = {}
        for r in g.itertuples():
            if r.code in PAIRED and r.is_starter:
                seen.setdefault(r.code, []).append(r.player_name_raw)
        m = out.setdefault(mid, {})
        for r in g.itertuples():
            if not r.code:
                continue
            if r.code in PAIRED and r.is_starter:
                centre, right, left = PAIRED[r.code]
                group = seen[r.code]; i = group.index(r.player_name_raw)
                name = centre if len(group) == 1 else (right if i == 0 else left if i == len(group) - 1 else centre)
            else:
                name = SINGLE.get(r.code) or PAIRED.get(r.code, (None,))[0]
            if name:
                m[r.player_name_raw] = name
    OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{OUT.relative_to(ROOT)}: {len(out)} matches, {sum(map(len, out.values()))} players")


if __name__ == "__main__":
    main()
