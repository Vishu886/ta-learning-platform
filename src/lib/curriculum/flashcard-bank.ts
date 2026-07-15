import type { FlashItem } from "./types";
import { flashcards as curatedFlashcards } from "./flashcards";
import { studyBack } from "./flashcard-format";

/** Extra topic drills — unique cards only (no “drill N” padding). */
const EXTRA: FlashItem[] = [
  {
    id: "fc-x-01",
    deck: "Meshes & Texturing",
    front: "Polygons — what do TAs track?",
    back: studyBack(
      "Triangle/vertex counts, silhouette, LODs, and whether the mesh earns its cost at screen size.",
      "Budgets are about readable silhouettes, not raw polyflexing.",
      { bookId: "hgd3", page: 91, pageEnd: 94 },
    ),
    tags: ["meshes", "budgets", "m2"],
  },
  {
    id: "fc-x-02",
    deck: "Meshes & Texturing",
    front: "Specular vs roughness — teen version?",
    back: studyBack(
      "Specular/metal tells how mirror-like; roughness tells how blurry that reflection is.",
      "PBR maps need correct channel intent or materials look wet/plastic wrongly.",
      { bookId: "hgd3", page: 13, pageEnd: 16 },
    ),
    tags: ["pbr", "m3"],
  },
  {
    id: "fc-x-03",
    deck: "Unity",
    front: "Quality Settings role?",
    back: studyBack(
      "Per-platform toggles for shadows, MSAA, LOD bias, and which pipeline assets run.",
      "Ship different SKUs without forking the whole project.",
    ),
    tags: ["platforms", "m2"],
  },
  {
    id: "fc-x-04",
    deck: "Unity",
    front: "OnPreprocessTexture common TA use?",
    back: studyBack(
      "Auto-apply max size, compression, sRGB flags, and naming-derived import rules on drop.",
      "Consistency without relying on every artist remembering settings.",
    ),
    tags: ["pipeline", "m8"],
  },
  {
    id: "fc-x-05",
    deck: "Unity",
    front: "Camera stacking purpose (URP)?",
    back: studyBack(
      "Render multiple cameras into one output — e.g. FPS weapon at different FOV/clear flags.",
      "Gameplay presentation trick that still costs fill/passes.",
    ),
    tags: ["urp", "camera", "m4"],
  },
  {
    id: "fc-x-06",
    deck: "Shaders",
    front: "ddx/ddy derivatives used for?",
    back: studyBack(
      "Screen-space rate of change — mip selection, screen-door effects, AA tricks. Unreliable inside divergent dynamic branches.",
      "Advanced Graph/HLSL problems often hide here.",
    ),
    tags: ["hlsl", "advanced", "m4"],
  },
  {
    id: "fc-x-07",
    deck: "Shaders",
    front: "Custom Function node purpose?",
    back: studyBack(
      "Shader Graph escape hatch that calls HLSL from an include for math Graph cannot express cleanly.",
      "Keep libraries small and documented for the team.",
    ),
    tags: ["shader-graph", "m3"],
  },
  {
    id: "fc-x-08",
    deck: "Lighting & Look-dev",
    front: "Overlapping lights cost?",
    back: studyBack(
      "Multiple realtime lights affecting the same pixels stack GPU work (especially forward).",
      "Lighting artists and TAs share a budget sheet for a reason.",
    ),
    tags: ["lighting", "m4"],
  },
  {
    id: "fc-x-09",
    deck: "VFX",
    front: "Particle LOD / max counts?",
    back: studyBack(
      "Cap particle counts and layers per quality tier so FX scale from mobile to PC.",
      "Without caps, one hero explosion tanks lower SKUs.",
    ),
    tags: ["vfx", "platforms", "m5"],
  },
  {
    id: "fc-x-10",
    deck: "VFX",
    front: "Atlas sheets for particles?",
    back: studyBack(
      "Flipbook/atlas textures let many particle looks share one material and reduce draw cost.",
      "Same batching idea as environment atlases.",
      { bookId: "hgd3", page: 153, pageEnd: 157 },
    ),
    tags: ["vfx", "batching", "m5"],
  },
  {
    id: "fc-x-11",
    deck: "Optimization",
    front: "Draw call vs triangle bottleneck?",
    back: studyBack(
      "Many tiny meshes → often CPU/draw bound. Few huge meshes → GPU vertex/pixel bound. Profiles decide.",
      "Merging everything is not always the answer.",
    ),
    tags: ["cpu", "gpu", "m6"],
  },
  {
    id: "fc-x-12",
    deck: "Optimization",
    front: "LOD Bias effect?",
    back: studyBack(
      "Shifts when LODs switch — useful to tighten quality per platform tier.",
      "A soft slider studios use for last-mile budgets.",
      { bookId: "hgd3", page: 138, pageEnd: 146 },
    ),
    tags: ["lod", "platforms", "m6"],
  },
  {
    id: "fc-x-13",
    deck: "Tools & Pipelines",
    front: "Python for DCC — what for?",
    back: studyBack(
      "Batch rename, export, validate meshes, generate reports — glue between Blender/Maya/Houdini and the engine.",
      "TA programming often starts as helpful automation.",
      { bookId: "epta", page: 18, pageEnd: 23 },
    ),
    tags: ["python", "m7"],
  },
  {
    id: "fc-x-14",
    deck: "Tools & Pipelines",
    front: "C# editor menu — typical TA tool?",
    back: studyBack(
      "Select materials missing instancing, bake naming reports, flip import flags, open Frame Debugger workflows.",
      "Make the right action one click away.",
      { bookId: "epta", page: 20, pageEnd: 21 },
    ),
    tags: ["csharp", "editor", "m7"],
  },
  {
    id: "fc-x-15",
    deck: "Tools & Pipelines",
    front: "What should a good HDA expose?",
    back: studyBack(
      "A small set of artist-safe params, sensible defaults, clear errors, LOD/export options, stable outputs for the engine.",
      "Authorability + predictable data contracts.",
    ),
    tags: ["houdini", "m9"],
  },
  {
    id: "fc-x-16",
    deck: "Tools & Pipelines",
    front: "PDG / procedural graph mindset?",
    back: studyBack(
      "Chain cookable steps (generate → validate → export) so content rebuilds are repeatable.",
      "Farm-friendly pipelines beat remaking props by hand.",
    ),
    tags: ["houdini", "procedural", "m9"],
  },
  {
    id: "fc-x-17",
    deck: "Unreal",
    front: "Material Domain / Blend Mode importance?",
    back: studyBack(
      "Controls shading path and transparency behavior — wrong settings break sorting, lighting, or cost assumptions.",
      "Masters need intentional domain/blend defaults.",
    ),
    tags: ["materials", "m10"],
  },
  {
    id: "fc-x-18",
    deck: "Unreal",
    front: "World Position Offset cost?",
    back: studyBack(
      "Deforms vertices on GPU each frame — budget carefully and watch Nanite constraints.",
      "Wind and portals feel free until frame time says otherwise.",
    ),
    tags: ["materials", "m10"],
  },
  {
    id: "fc-x-19",
    deck: "Unreal",
    front: "Data Layer use?",
    back: studyBack(
      "World Partition feature to toggle/load logical actor layers (night set dressing, quest props).",
      "Streaming + content variants without duplicating whole maps.",
    ),
    tags: ["world", "m10"],
  },
  {
    id: "fc-x-20",
    deck: "Unreal",
    front: "Virtual Shadow Maps (VSM)?",
    back: studyBack(
      "UE5 shadow approach using virtualized pages — different cost profile than classic cascades.",
      "Know the shipping platform’s path before promising look.",
    ),
    tags: ["shadows", "m10"],
  },
  {
    id: "fc-x-21",
    deck: "Design Literacy",
    front: "Action → outcome must be discernable?",
    back: studyBack(
      "Players need to perceive what happened after they act — part of meaningful play.",
      "Hit flashes, camera punches, and clearer shaders serve literacy, not garnish.",
      { bookId: "rop", page: 33, pageEnd: 39 },
    ),
    tags: ["design", "m4"],
  },
  {
    id: "fc-x-22",
    deck: "Design Literacy",
    front: "Integrated outcomes mean?",
    back: studyBack(
      "Results of play should matter to the larger game system, not feel random side noise.",
      "Prototype toys and VFX should reinforce the real mechanic.",
      { bookId: "rop", page: 33, pageEnd: 39 },
    ),
    tags: ["design", "m4"],
  },
  {
    id: "fc-x-23",
    deck: "Technical Artist",
    front: "Profiler captures beat opinions — example?",
    back: studyBack(
      "Show Frame Debugger/RenderDoc before/after when arguing to cut shadow casters or merge materials.",
      "Soft skill: negotiate with evidence.",
      { bookId: "epta", page: 5, pageEnd: 14 },
    ),
    tags: ["career", "profiling", "m12"],
  },
  {
    id: "fc-x-24",
    deck: "Technical Artist",
    front: "Interview: production-ready asset means?",
    back: studyBack(
      "Correct scale/pivots, LODs, naming, materials/instances, budgets met, documented caveats, imports cleanly.",
      "Pretty alone is not production-ready.",
    ),
    tags: ["interview", "m12"],
  },
  {
    id: "fc-x-25",
    deck: "Lighting & Look-dev",
    front: "Fog / distance tricks for budget?",
    back: studyBack(
      "Fog, fade, and bias tricks hide far detail so LODs and low res textures hurt less.",
      "Classic holistic optimization for game space.",
      { bookId: "hgd3", page: 138, pageEnd: 146 },
    ),
    tags: ["optimization", "lighting", "m6"],
  },
  {
    id: "fc-x-26",
    deck: "Meshes & Texturing",
    front: "Modular kitbashing — TA role?",
    back: studyBack(
      "Define trim sheets, texel density, naming, and collision rules so modular pieces assemble cleanly.",
      "Environment speed is a pipeline, not only modeling skill.",
      { bookId: "hgd3", page: 62, pageEnd: 68 },
    ),
    tags: ["pipeline", "environments", "m2"],
  },
  {
    id: "fc-x-27",
    deck: "Shaders",
    front: "Shaders as surface programs?",
    back: studyBack(
      "A shader decides how a surface responds to light using textures like color, UV, specular/roughness.",
      "Teen-clear bridge: textures feed programs, programs paint pixels.",
      { bookId: "hgd3", page: 13, pageEnd: 16 },
    ),
    tags: ["fundamentals", "m3"],
  },
  {
    id: "fc-x-28",
    deck: "Tools & Pipelines",
    front: "Scripting primer mindset for Unity TAs?",
    back: studyBack(
      "Logic, functions, and variables let tools react — not only play game code.",
      "Enough scripting literacy to glue editor workflows.",
      { bookId: "hgd3", page: 27, pageEnd: 46 },
    ),
    tags: ["csharp", "foundations", "m3"],
  },
  {
    id: "fc-x-29",
    deck: "VFX",
    front: "Pipeline / look-dev / VFX discipline?",
    back: studyBack(
      "VFX lives inside the same production constraints as meshes — naming, budgets, authorable params, capture proof.",
      "Spectacle without discipline becomes a ship blocker.",
      { bookId: "epta", page: 7, pageEnd: 13 },
    ),
    tags: ["vfx", "production", "m5"],
  },
  {
    id: "fc-x-30",
    deck: "Optimization",
    front: "Billboards for game-space optimization?",
    back: studyBack(
      "Camera-facing cards replace distant complex props/trees at extreme range.",
      "Pair with LODs for graduated cost.",
      { bookId: "hgd3", page: 137, pageEnd: 146 },
    ),
    tags: ["lod", "m5"],
  },
  {
    id: "fc-x-31",
    deck: "Unity",
    front: "GPU Resident Drawer (concept)?",
    back: studyBack(
      "Modern Unity path reducing CPU draw submission for many instances (version-dependent features).",
      "Know it exists; verify against your Unity version docs.",
    ),
    tags: ["batching", "m6"],
  },
  {
    id: "fc-x-32",
    deck: "Technical Artist",
    front: "Best early portfolio signal?",
    back: studyBack(
      "A short vertical slice with documented pipeline choices and before/after captures.",
      "Beats a folder of unconnected experiments.",
    ),
    tags: ["portfolio", "m11"],
  },
];

/** Curated textbook cards + unique topic extras (no redundant drill pads). */
export function buildFlashcardBank(): FlashItem[] {
  const byId = new Map<string, FlashItem>();
  for (const card of [...curatedFlashcards, ...EXTRA]) {
    byId.set(card.id, card);
  }
  return [...byId.values()];
}
