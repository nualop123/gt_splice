#!/usr/bin/env python3
"""Make js/icons.js from YOUR OWN Growtopia install, for personal use.

The icons are Growtopia's game art. js/icons.js is listed in .gitignore:
do not commit or publish it. Without it the site shows drawn seeds instead.

Usage (from the project root):
  python tools/make_icons.py --game "<Growtopia>/game" --items "<Growtopia>/cache/items.dat"

On Windows the folders are usually:
  %LOCALAPPDATA%\\Growtopia\\game          (the .rttex textures)
  %LOCALAPPDATA%\\Growtopia\\cache\\items.dat
Needs: Pillow (pip install pillow)
"""
import argparse
import base64
import io
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from items_dat import parse  # noqa: E402
from rttex import load_rttex  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
TILE = 32


def recipe_names():
    recipes = json.loads((ROOT / "data" / "recipes.json").read_text(encoding="utf-8"))
    return sorted({n for r in recipes for n in (r["result"], r["a"], r["b"])}, key=str.lower)


def find_item(name, by_name):
    """Exact name first; otherwise the game's variant name (e.g. 'Card Block - Spade', 'Wizard Hat')."""
    if name in by_name:
        return by_name[name]
    cands = [k for k in by_name
             if (k.startswith(name + " ") or k.startswith(name + "-") or k == name.rstrip("s") or k == "Red " + name)
             and not k.endswith(" Seed")]
    cands.sort(key=lambda k: by_name[k]["id"])
    return by_name[cands[0]] if cands else None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--game", required=True, help="folder with the .rttex texture files")
    ap.add_argument("--items", required=True, help="path to items.dat")
    ap.add_argument("--out", default=str(ROOT / "js" / "icons.js"))
    args = ap.parse_args()

    _ver, items = parse(args.items)
    by_name = {}
    for it in items:
        by_name.setdefault(it["name"], it)
    textures = {f.lower(): os.path.join(d, f) for d, _, fs in os.walk(args.game) for f in fs if f.lower().endswith(".rttex")}

    sheets, icons, missing = {}, {}, []
    for name in recipe_names():
        it = find_item(name, by_name)
        path = it and textures.get(it["texture"].lower())
        if not path:
            missing.append(name)
            continue
        if path not in sheets:
            sheets[path] = load_rttex(path).convert("RGBA")
        sheet = sheets[path]
        x, y = it["x"] * TILE, it["y"] * TILE
        if x + TILE > sheet.width or y + TILE > sheet.height:
            missing.append(name)
            continue
        tile = sheet.crop((x, y, x + TILE, y + TILE))
        if tile.getchannel("A").getbbox() is None:
            missing.append(name)
            continue
        buf = io.BytesIO()
        tile.save(buf, "PNG", optimize=True)
        icons[name] = "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()

    js = "/* Personal icons made by tools/make_icons.py from your own game files. Do not publish. */\n"
    js += "window.GS_ICONS=" + json.dumps(icons, separators=(",", ":")) + ";\n"
    Path(args.out).write_text(js, encoding="utf-8")
    print(f"{len(icons)} icons -> {args.out}")
    if missing:
        print(f"{len(missing)} items use the drawn seed instead:", ", ".join(missing))


if __name__ == "__main__":
    main()
