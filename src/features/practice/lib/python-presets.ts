/** Starter Python drills for Technical Artist pipeline practice. */

export type PythonPreset = {
  id: string;
  title: string;
  blurb: string;
  source: string;
};

export const DEFAULT_PYTHON_SOURCE = `# Technical Artist — Python practice
# Tip: run small scripts that rename, validate, or summarize asset lists.

assets = [
    "SM_Rock_01.fbx",
    "T_Rock_Albedo.png",
    "bad name.PNG",
    "M_Rock.mat",
]

def is_power_of_two(n: int) -> bool:
    return n > 0 and (n & (n - 1)) == 0

print("Asset list audit")
for name in assets:
    lower = name.lower()
    ok_prefix = name.startswith(("SM_", "T_", "M_"))
    print(f"- {name}: prefix_ok={ok_prefix} lower={lower}")

print("PoT checks:", [is_power_of_two(n) for n in (512, 513, 1024)])
`;

export const pythonPresets: PythonPreset[] = [
  {
    id: "naming",
    title: "01 · Naming audit",
    blurb: "Catch bad asset names before they hit the engine.",
    source: DEFAULT_PYTHON_SOURCE,
  },
  {
    id: "json-pipeline",
    title: "02 · JSON LOD report",
    blurb: "Read a tiny JSON payload like a pipeline tool would.",
    source: `import json

payload = """
{
  "asset": "SM_Crate_A",
  "lods": [
    {"name": "LOD0", "tris": 2400},
    {"name": "LOD1", "tris": 900},
    {"name": "LOD2", "tris": 220}
  ],
  "budget_tris": 1000
}
"""

data = json.loads(payload)
print("Asset:", data["asset"])
for lod in data["lods"]:
    status = "OK" if lod["tris"] <= data["budget_tris"] or lod["name"] == "LOD0" else "OVER"
    # Hero LOD can exceed mid budget; LOD1+ should respect it in this drill.
    if lod["name"] != "LOD0":
        status = "OK" if lod["tris"] <= data["budget_tris"] else "OVER"
    print(f"{lod['name']}: {lod['tris']} tris -> {status}")
`,
  },
  {
    id: "regex-paths",
    title: "03 · Regex path scrub",
    blurb: "Normalize messy export paths (TA glue work).",
    source: `import re

paths = [
    r"C:\\\\Art\\\\Props\\\\Rock 01.FBX",
    r"/Users/ta/work/hero hero.fbx",
    r"SM_Door_A.fbx",
]

pattern = re.compile(r"[^A-Za-z0-9_./\\\\-]+")

for path in paths:
    cleaned = pattern.sub("_", path)
    cleaned = cleaned.replace(" ", "_")
    print(path, "=>", cleaned)
`,
  },
  {
    id: "texture-budget",
    title: "04 · Texture memory guess",
    blurb: "Rough VRAM estimate — teen-clear, TA-useful.",
    source: `def texture_bytes(width: int, height: int, bpp: float, mips: bool = True) -> int:
    """bpp examples: RGBA8≈4, BC7≈1, ASTC rough≈1"""
    base = width * height * bpp
    if not mips:
        return int(base)
    # mip chain ≈ 1.333× for 2D
    return int(base * 1.333)


maps = [
    ("Albedo 2K RGBA8", 2048, 2048, 4),
    ("Normal 2K BC5-ish", 2048, 2048, 1),
    ("ORM 1K", 1024, 1024, 1),
]

total = 0
for label, w, h, bpp in maps:
    kb = texture_bytes(w, h, bpp) / 1024
    total += kb
    print(f"{label}: ~{kb:.0f} KB")

print(f"Total ~{total/1024:.2f} MB (rough)")
`,
  },
  {
    id: "batch-rename",
    title: "05 · Batch rename plan",
    blurb: "Print a rename plan — never surprise-delete in real pipelines.",
    source: `files = ["rock01.fbx", "rock01_LOD1.fbx", "rock01_albedo.png"]

def plan_rename(name: str) -> str:
    stem, _, ext = name.rpartition(".")
    stem = stem.replace("rock01", "SM_Rock_01")
    if "albedo" in stem.lower():
        stem = "T_Rock_01_Albedo"
    if "lod1" in stem.lower():
        stem = "SM_Rock_01_LOD1"
    return f"{stem}.{ext.lower()}"

print("Rename plan (dry-run):")
for f in files:
    print(f"  {f} -> {plan_rename(f)}")
`,
  },
];
