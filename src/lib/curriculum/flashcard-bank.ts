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
  {
    id: "fc-x-33",
    deck: "Tools & Pipelines",
    front: "Asset pipeline — teen version?",
    back: studyBack(
      "Like a factory line: make → export → import → check → play → ship. A broken early step ruins later ones.",
      "TAs design the checks so artists don't ship silent bugs.",
      { bookId: "epta", page: 5, pageEnd: 14 },
    ),
    tags: ["pipeline", "m8"],
  },
  {
    id: "fc-x-34",
    deck: "Tools & Pipelines",
    front: "Why Git matters for TAs?",
    back: studyBack(
      "It is a time machine + safety net for binary art and scripts — branches, reviews, blame, and rollback.",
      "Production teams cannot rely on Dropbox copies named final_FINAL.",
    ),
    tags: ["git", "m8"],
  },
  {
    id: "fc-x-35",
    deck: "Tools & Pipelines",
    front: "Editor scripting vs runtime scripts?",
    back: studyBack(
      "Editor scripts help authors in the Unity Editor; runtime scripts run in the game. Mixing them can break player builds.",
      "Keep editor APIs in Editor folders or Editor asmdefs.",
      { bookId: "hgd3", page: 27, pageEnd: 46 },
    ),
    tags: ["csharp", "editor", "m8"],
  },
  {
    id: "fc-x-36",
    deck: "Optimization",
    front: "Profiling golden rule?",
    back: studyBack(
      "Measure first. One change at a time. Capture before/after with the same scene and device.",
      "Guessing 'just lower shadows' without evidence wastes weeks.",
    ),
    tags: ["profiler", "m6"],
  },
  {
    id: "fc-x-37",
    deck: "Optimization",
    front: "CPU-bound vs GPU-bound — quick tell?",
    back: studyBack(
      "CPU-bound: waits on scripting/draw submission. GPU-bound: waits on vertex/pixel/bandwidth. Profiler + GPU capture name which.",
      "Wrong fix applied to the wrong bottleneck is still slow.",
    ),
    tags: ["profiler", "m6"],
  },
  {
    id: "fc-x-38",
    deck: "Tools & Pipelines",
    front: "Build pipeline for TAs?",
    back: studyBack(
      "Automate validate → bake → package → upload so ships are repeatable. Humans should not be the only QA gate for imports.",
      "CI for art tools is as real as CI for gameplay code.",
      { bookId: "epta", page: 7, pageEnd: 13 },
    ),
    tags: ["ci", "m9"],
  },
  {
    id: "fc-x-39",
    deck: "Unreal",
    front: "PCG vs hand-placed art?",
    back: studyBack(
      "PCG scatters/rules biomes at scale; hand placement for hero beats. Mix them — pure PCG often looks noisy.",
      "TAs own the rules, budgets, and soft selection tools.",
    ),
    tags: ["pcg", "m10"],
  },
  {
    id: "fc-x-40",
    deck: "Lighting & Look-dev",
    front: "Look-dev means what?",
    back: studyBack(
      "Getting materials + lights + exposure to read the director's intent under game constraints — not just pretty offline renders.",
      "Calibrate on known grey spheres and reference boards.",
    ),
    tags: ["look-dev", "m5"],
  },
  {
    id: "fc-x-41",
    deck: "VFX",
    front: "VFX Graph vs Particle System — pick when?",
    back: studyBack(
      "VFX Graph for GPU-heavy scalable effects; classic Particle System for simpler or CPU-driven cases. Profile overdraw either way.",
      "Spectacle without fill-rate honesty drops FPS.",
    ),
    tags: ["vfx-graph", "m5"],
  },
  {
    id: "fc-x-42",
    deck: "Lighting & Look-dev",
    front: "Post-processing danger for TAs?",
    back: studyBack(
      "Bloom/DOF/tonemap can hide material bugs or inflate GPU cost. Tune with a 'neutral' profile and a show profile.",
      "Art direction owns taste; TAs own budgets and authored volumes.",
    ),
    tags: ["post", "m5"],
  },
  {
    id: "fc-x-43",
    deck: "Design Literacy",
    front: "Meaningful play in one line?",
    back: studyBack(
      "Players' actions create outcomes they can sense and care about — feedback loops that teach the system.",
      "TA juice (hit flash, sound, camera) makes meaningful play readable.",
      { bookId: "rop", page: 33, pageEnd: 39 },
    ),
    tags: ["design", "m1"],
  },
  {
    id: "fc-x-44",
    deck: "Design Literacy",
    front: "Simplicity vs complexity for tools?",
    back: studyBack(
      "Start simple so artists ship; add depth as nested advanced folds. Complexity without clarity is noise.",
      "Playlist thinking: mechanics (and tools) should communicate.",
      { bookId: "gdp", page: 1, pageEnd: 11 },
    ),
    tags: ["design", "tools", "m7"],
  },
  {
    id: "fc-x-45",
    deck: "Technical Artist",
    front: "Portfolio craft — what interviewers want?",
    back: studyBack(
      "Problem → constraint → approach → proof (metrics/GIF) → what you learned. Not only pretty stills.",
      "Lead TAs hire people who show debugging and collaboration literacy.",
    ),
    tags: ["portfolio", "m12"],
  },
  {
    id: "fc-x-46",
    deck: "Unreal",
    front: "Niagara vs Cascade mindset?",
    back: studyBack(
      "Niagara is modular/data-oriented with better scaling; Cascade is legacy. Prefer Niagara for new spell FX.",
      "Still respect overdraw and pooling in either stack.",
    ),
    tags: ["niagara", "m7"],
  },
  {
    id: "fc-x-47",
    deck: "Tools & Pipelines",
    front: "Procedural generation TA angle?",
    back: studyBack(
      "Rules + seeds + art kits + validation. Random alone is not craft — budgets and art direction still apply.",
      "Dungeon Raider-style proc rooms teach this early.",
      { bookId: "rop", page: 50, pageEnd: 55 },
    ),
    tags: ["procgen", "m10"],
  },
  {
    id: "fc-x-48",
    deck: "Shaders",
    front: "Post vs material shader ownership?",
    back: studyBack(
      "Materials describe surfaces; post reshapes the whole frame. Mixing them casually breaks look-dev and profiling.",
      "Decide which layer owns the 'hero look'.",
    ),
    tags: ["post", "materials", "m4"],
  },
  {
    id: "fc-x-49",
    deck: "Shaders",
    front: "What is The Book of Shaders for?",
    back: studyBack(
      "A gentle, interactive fragment-shader course (GLSL) teaching uniforms, shaping, colors, shapes, patterns, and noise before engine includes overwhelm you.",
      "Best pre-game for Shader Graph + HLSL interviews.",
      { bookId: "bos", page: 0 },
    ),
    tags: ["book-of-shaders", "fundamentals", "m3"],
  },
  {
    id: "fc-x-50",
    deck: "Shaders",
    front: "Book of Shaders — shaping functions teach?",
    back: studyBack(
      "How to bend 0–1 values into curves (smoothstep cousins) so edges, pulses, and ramps feel designed — not linear hacks.",
      "Maps straight onto Graph Smoothstep / Remap nodes.",
      { bookId: "bos", page: 5 },
    ),
    tags: ["book-of-shaders", "shader-graph", "m3"],
  },
  {
    id: "fc-x-51",
    deck: "Shaders",
    front: "Book of Shaders noise chapter → game use?",
    back: studyBack(
      "Procedural breakup for dissolve, wind, camouflage, and cheap detail without giant unique textures.",
      "Always pair with budgets — noise math still costs ALU.",
      { bookId: "bos", page: 11 },
    ),
    tags: ["book-of-shaders", "noise", "m5"],
  },
  {
    id: "fc-x-52",
    deck: "Shaders",
    front: "Uniforms in Book of Shaders ≈ Unity?",
    back: studyBack(
      "Live values the CPU sends each frame (time, resolution, mouse) — same idea as material properties / global shader floats.",
      "If you can explain uniforms, Blackboard properties stop being mysterious.",
      { bookId: "bos", page: 3 },
    ),
    tags: ["book-of-shaders", "uniforms", "m3"],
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
