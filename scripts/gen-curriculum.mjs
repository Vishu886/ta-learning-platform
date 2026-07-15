/**
 * Generates year-roadmap.ts, lessons.ts, interview-bank.ts, index.ts
 * Run: node scripts/gen-curriculum.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "src", "lib", "curriculum");

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

// ---- YEAR ROADMAP (52 weeks) ----
const weekThemes = [
  // Month 1 – Foundations
  ["Game TA Foundations", ["Role of TA", "Game pipelines overview", "Engines map"], "beginner", "Explain the TA role and end-to-end content flow"],
  ["3D Asset Literacy", ["Meshes", "Normals", "UVs", "Pivots"], "beginner", "Critique a mesh for game readiness"],
  ["Texturing & PBR Basics", ["Albedo", "Roughness", "Metal", "Normals"], "beginner", "Author a correct PBR material set"],
  ["Engine Import Discipline", ["FBX scale", "Materials", "Naming"], "beginner", "Import a prop kit cleanly into Unity"],
  // Month 2 – Unity fundamentals
  ["Unity Editor Mastery", ["Hierarchy", "Prefabs", "Packages"], "beginner", "Build a tidy sample scene architecture"],
  ["Scenes, Prefabs, Addressables Intro", ["Prefabs", "Variants", "Addressables basics"], "beginner", "Create nested prefabs with variants"],
  ["URP Setup & Quality Tiers", ["URP Asset", "Renderer", "Quality"], "beginner", "Configure Low/Med/High URP tiers"],
  ["2D Pipeline Slice (Dungeon Raider)", ["Tilemaps", "Sprites", "Sorting"], "beginner", "Playable Dungeon Raider room slice"],
  // Month 3 – Rendering & lighting
  ["Rendering Pipeline Deep Dive", ["Forward/Deferred", "Passes", "Frame Debugger"], "intermediate", "Trace one frame in Frame Debugger"],
  ["Lighting Theory for Games", ["Direct/Indirect", "Color temp", "Exposure"], "intermediate", "Light a mood interior A/B"],
  ["Shadows & Cascades", ["CSM", "Bias", "Atlas"], "intermediate", "Tune shadows without acne/peter-pan"],
  ["Reflection & Probes", ["Reflection probes", "Probe volumes"], "intermediate", "Place probes for a glossy corridor"],
  // Month 4 – Shaders
  ["Shader Graph Fundamentals", ["Properties", "Samples", "Master stack"], "intermediate", "Ship fresnel + dissolve materials"],
  ["Look-dev Library", ["Subgraphs", "Rims", "Toon"], "intermediate", "Gallery scene with 3 subgraphs"],
  ["HLSL Literacy", ["vert/frag", "CBUFFER", "Includes"], "intermediate", "Write a simple unlit HLSL shader"],
  ["Custom Passes & Outlines", ["Multi-pass", "Renderer Features"], "intermediate", "Toon outline on skinned mesh"],
  // Month 5 – VFX
  ["Particles / Shuriken", ["Modules", "Curves", "Soft particles"], "intermediate", "Hit-react particle pack"],
  ["VFX Graph Foundations", ["Contexts", "Events", "GPU"], "intermediate", "Magic burst in VFX Graph"],
  ["Trails, Ribbons, Distortion", ["Trails", "Distortion RT"], "intermediate", "Slash trail + screen distortion"],
  ["VFX Budgeting", ["Overdraw", "LOD", "Pooling"], "intermediate", "Cut overdraw 30%+ on combat FX"],
  // Month 6 – Optimization
  ["Profiling Methodology", ["CPU/GPU bound", "Markers"], "intermediate", "Baseline metrics doc for a scene"],
  ["Batching & Instancing", ["SRP Batcher", "GPU Instancing"], "intermediate", "Prove batching wins via Frame Debugger"],
  ["Texture Memory & Streaming", ["ASTC/BC", "Mip streaming"], "intermediate", "Memory Profiler before/after"],
  ["Optimization Case Study", ["Hypotheses", "Fixes", "Results"], "advanced", "Published optimization write-up"],
  // Month 7 – Tools & scripting
  ["C# for TAs", ["SO", "Editors", "Lifecycle"], "intermediate", "Material controller ScriptableObject"],
  ["Editor Scripting", ["EditorWindow", "AssetDatabase"], "intermediate", "Batch renamer with dry-run"],
  ["Asset Postprocessors", ["Model", "Texture hooks"], "intermediate", "Auto-enforce import settings"],
  ["Python DCC Automation", ["Validators", "CLI", "JSON"], "intermediate", "FBX validator + report"],
  // Month 8 – Procedural
  ["Procedural Thinking", ["Seeds", "Modules", "Grammars"], "intermediate", "Deterministic layout generator design"],
  ["Runtime Proc Gen (Unity)", ["Dungeon modules", "Sockets"], "advanced", "Seeded dungeon graph"],
  ["Houdini Foundations", ["SOPs", "Attributes", "HDA"], "advanced", "First rock HDA export"],
  ["Houdini Game Export", ["LOD", "FBX", "Engine"], "advanced", "LOD rocks in engine scene"],
  // Month 9 – Unreal
  ["Unreal 5 Orientation", ["Editor", "Content Browser", "World"], "intermediate", "Portable prop kit in UE5"],
  ["UE Materials & Instances", ["Master", "MIC", "Switches"], "intermediate", "Master material with 8 MIs"],
  ["Nanite & Lumen Practical", ["When to use", "Limits"], "advanced", "Comparison scene Nanite on/off"],
  ["Niagara Spell System", ["Emitters", "Parameters", "Pool"], "advanced", "Charge/projectile/impact spell"],
  // Month 10 – PCG & advanced UE
  ["PCG Scatter Graphs", ["Sample", "Filter", "Spawn"], "advanced", "Biome scatter with exclusions"],
  ["World Partition & Streaming", ["Cells", "Data Layers"], "advanced", "Streaming demo level"],
  ["UE Profiling & PSOs", ["Insights", "PSO cache"], "advanced", "Reduce hitch via PSO notes"],
  ["Cross-Engine Material Port", ["Unity↔UE ideas"], "advanced", "Document mapping of a master material"],
  // Month 11 – Pipeline & builds
  ["Git for Game Teams", ["LFS", "Locking", "PRs"], "intermediate", "Team branching convention doc"],
  ["Build Pipeline", ["CI", "Headless", "Artifacts"], "advanced", "Scripted player build"],
  ["Addressables / Content Update", ["Groups", "Catalogs"], "advanced", "Remote content update demo"],
  ["Asset Pipeline Spec", ["Naming", "Gates", "QA"], "advanced", "Studio TA pipeline PDF"],
  // Month 12 – Portfolio & career
  ["Portfolio Architecture", ["Case studies", "Reel structure"], "advanced", "Case study template filled ×2"],
  ["Showreel Editing", ["Story", "Pacing", "Captions"], "advanced", "60–90s reel cut"],
  ["Interview Technical Drills", ["Whiteboards", "Live debug"], "advanced", "Mock interview recording"],
  ["Behavioral & HR Prep", ["STAR stories", "Conflict"], "advanced", "6 STAR stories written"],
  ["Shader & TA Interview Bank", ["Shaders", "Budgets"], "expert", "Score 80%+ on bank quizzes"],
  ["Capstone Polish Week", ["Demo", "Docs", "Site"], "expert", "Live portfolio site + reel host"],
  ["Networking & Applications", ["Resume", "Applications"], "expert", "Apply to 5 targeted roles"],
  ["Year Retrospective", ["Gaps", "Next year plan"], "expert", "Personal Year-2 roadmap"],
];

function resourcesFor(week) {
  const base = [
    { title: "Official Engine Docs", type: "docs" },
    { title: "Frame capture practice (RenderDoc)", type: "tool" },
  ];
  if (week <= 8) base.push({ title: "Unity Learn pathway", type: "course" });
  if (week >= 13 && week <= 20) base.push({ title: "Catlike Coding / Shader refs", type: "article" });
  if (week >= 33) base.push({ title: "Unreal Learning Portal", type: "course" });
  if (week >= 41) base.push({ title: "Git LFS best practices", type: "article" });
  return base;
}

function buildRoadmap() {
  const items = weekThemes.map((t, i) => {
    const week = i + 1;
    const monthExact = Math.ceil(week / (52 / 12));
    const m = Math.min(12, monthExact);
    const [title, topics, difficulty, outcome] = t;
    const hours = difficulty === "beginner" ? 15 : difficulty === "intermediate" ? 18 : difficulty === "advanced" ? 20 : 21;
    return `  {
    id: "week-${String(week).padStart(2, "0")}",
    month: ${m},
    week: ${week},
    title: ${JSON.stringify(title)},
    objectives: [
      ${JSON.stringify(`Complete core study for: ${topics.join(", ")}`)},
      ${JSON.stringify(`Ship weekly artifact toward: ${outcome}`)},
      "Log profiler or process notes in learning journal"
    ],
    topics: ${JSON.stringify(topics)},
    resources: ${JSON.stringify(resourcesFor(week))},
    exercises: [
      ${JSON.stringify(`Hands-on lab covering ${topics[0]}`)},
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: ${JSON.stringify(`Mini: ${outcome}`)},
    portfolioPiece: ${JSON.stringify(week % 4 === 0 ? `Milestone screenshot/GIF + notes for ${title}` : `WIP note + one annotated screenshot for ${title}`)},
    estimatedHours: ${hours},
    revisionDay: ${JSON.stringify(`Week ${week} Friday: spaced review of weeks ${Math.max(1, week - 3)}–${week}`)},
    interviewQuestions: [
      ${JSON.stringify(`Explain ${topics[0]} to a non-technical producer.`)},
      ${JSON.stringify(`What can go wrong with ${topics[topics.length - 1]} in production?`)},
      ${JSON.stringify(`How would you measure success for this week's outcome: ${outcome}?`)}
    ],
    difficulty: ${JSON.stringify(difficulty)},
    expectedOutcome: ${JSON.stringify(outcome)}
  }`;
  });
  return `import type { WeekPlan } from "./types";

/** 52-week Technical Artist year plan (~3h/day focus → estimatedHours 15–21). */
export const yearRoadmap: WeekPlan[] = [
${items.join(",\n")}
];
`;
}

function quiz(qs) {
  return qs
    .map(
      (x) => `      {
        q: ${JSON.stringify(x.q)},
        options: ${JSON.stringify(x.options)},
        answer: ${JSON.stringify(x.answer)},
        explain: ${JSON.stringify(x.explain)},
      }`,
    )
    .join(",\n");
}

const lessonsData = [
  {
    id: "lesson-fundamentals",
    title: "Technical Artist Fundamentals",
    order: 1,
    topicPath: "Fundamentals/Role",
    minutes: 75,
    explanation: `## What a TA actually does
A **Technical Artist** sits between art and engineering. You translate art direction into systems that are **authorable**, **repeatable**, and **within budget**. That means shaders and VFX, but also naming conventions, importers, LODs, material masters, validation tools, and profiling.

## Mental model
Think in **pipelines**: idea → DCC → export → engine import → runtime systems → build. Every stage can inject defects (scale wrong, missing UV1, unique materials exploding draw calls). Your job is to remove friction and guardrails.

## Collaboration
You write docs humans read, demo tools in standup, and negotiate budgets with engineering. Soft skill: explain tradeoffs without jargon assaults.`,
    analogy: "A TA is like a pit-crew chief + toolmaker for the art team: you do not only drive the car (make a shader), you design the garage so twenty cars can race every week.",
    gameExample: "In a live service title, the TA ships a foliage wind shader AND an HDA that generates LODs so environment artists can place biome content without filing engine bugs.",
    miniProject: "Write a one-page 'TA pipeline map' for a small game: boxes for Maya/Blender → FBX → Unity URP → Addressables → Player build. Annotate three failure points you will prevent.",
    homework: [
      "Interview one online GDC talk on the TA role; list 5 responsibilities.",
      "Audit any Unity sample scene: count unique materials and estimate batch risk.",
      "Draft a naming convention table (SM_/M_/T_/P_/VFX_).",
    ],
    interviewQs: [
      "How do you prioritize tool work vs content firefighting?",
      "Describe a time art and engineering wanted opposite things — what did you do?",
      "What does 'production ready' mean for an asset?",
    ],
    mistakes: [
      "Making flashy personal shaders that no artist can control.",
      "Skipping documentation because 'it's obvious'.",
      "Optimizing without a measured baseline.",
    ],
    tips: [
      "Ship small tools early; trust builds from weekly wins.",
      "Keep a personal wiki of engine gotchas.",
      "Learn to say no with data (profiler capture > opinion).",
    ],
    quizzes: [
      { q: "Primary TA mission?", options: ["Only paint textures", "Bridge art and tech so content ships in budget", "Only write gameplay AI", "Only manage producers"], answer: "Bridge art and tech so content ships in budget", explain: "TA is a hybrid production role, not a single craft silo." },
      { q: "Which is a pipeline concern?", options: ["FBX scale mismatches", "Soundtrack key", "Marketing blurb", "Voice casting"], answer: "FBX scale mismatches", explain: "Import scale bugs are classic pipeline defects TAs prevent." },
      { q: "Best budget negotiation tool?", options: ["Loud opinions", "Profiler captures and targets", "Ignoring platforms", "More bloom"], answer: "Profiler captures and targets", explain: "Data beats taste arguments in production." },
      { q: "Why naming conventions matter?", options: ["They look pretty", "They enable automation, search, and handoff", "Engines require emojis", "They replace LODs"], answer: "They enable automation, search, and handoff", explain: "Tools and humans rely on consistent prefixes/tokens." },
      { q: "Vertical slice means?", options: ["Only UI", "A small complete quality bar across disciplines", "Delete all LODs", "Offline render"], answer: "A small complete quality bar across disciplines", explain: "Slices prove the team can ship end-to-end quality." },
    ],
  },
  {
    id: "lesson-unity",
    title: "Unity for Technical Artists",
    order: 2,
    topicPath: "Unity/Engine",
    minutes: 90,
    explanation: `## Unity as a content OS
You must know **Prefabs**, **ScriptableObjects**, **URP/HDRP assets**, **Quality settings**, **Addressables**, and **Frame Debugger**. Scene hierarchy hygiene matters.

## Packages & SRP
Production Unity = Package Manager discipline. Pin versions. URP Renderer Features are your friend for custom passes without forking packages.

## TA scripting surface
Editor folders + asmdefs keep tools out of players. AssetPostprocessor enforces import rules. Prefer AssetDatabase APIs over raw file IO.`,
    analogy: "Unity is a factory floor: Prefabs are jigs, ScriptableObjects are recipe cards, Addressables are the warehouse labels.",
    gameExample: "FPS game uses Addressable weapon skins remote-updated without reshipping the whole player binary.",
    miniProject: "Create a URP scene with a Prefab variant prop kit, one Addressable group, and an Editor menu that selects all materials missing GPU instancing.",
    homework: ["Diff Built-in vs URP docs for lighting differences.", "Break and fix a prefab override intentionally.", "Capture Frame Debugger of 50 duplicate meshes."],
    interviewQs: ["SRP Batcher requirements?", "When Addressables over Resources?", "How do you strip shader variants?"],
    mistakes: ["Editing package cache files.", "Unique material per instance via .material accessor.", "Leaving unused packages bloating builds."],
    tips: ["Use MaterialPropertyBlock for per-renderer tweaks.", "Quality tiers mirror platform SKUs.", "CI headless builds catch import errors early."],
    quizzes: [
      { q: "URP stands for?", options: ["Ultra Red Pipeline", "Universal Render Pipeline", "Unreal Render Path", "Unified Raster Program"], answer: "Universal Render Pipeline", explain: "URP is Unity's scalable SRP." },
      { q: "Danger of renderer.material?", options: ["It is faster", "It instantiates a unique material and can break batching", "It deletes meshes", "It disables lights"], answer: "It instantiates a unique material and can break batching", explain: "Creates unique instances; prefer MPB/shared." },
      { q: "AssetDatabase used for?", options: ["Runtime physics", "Editor asset create/rename/load operations", "Audio DSP", "Networking"], answer: "Editor asset create/rename/load operations", explain: "Editor-only asset pipeline API." },
      { q: "Frame Debugger helps with?", options: ["Audio latency", "Inspecting draw events and batching", "Localization", "Input lag only"], answer: "Inspecting draw events and batching", explain: "Per-draw inspection for CPU submit issues." },
      { q: "ScriptableObject good for?", options: ["Only scene transforms", "Shared data assets/configs", "Replacing the GPU", "Baking OS kernels"], answer: "Shared data assets/configs", explain: "Data containers reusable across content." },
    ],
  },
];

const lessonTopics = [
  ["lesson-rendering", "Rendering Systems", 3, "Rendering/Pipeline", "Passes, culling, forward/deferred, resource lifetimes"],
  ["lesson-shaders", "Shader Fundamentals", 4, "Shaders/Core", "Vertices, fragments, sampling, states"],
  ["lesson-shader-graph", "Shader Graph Production", 5, "Shader Graph/Production", "Subgraphs, keywords, artist params"],
  ["lesson-hlsl", "HLSL for Game TAs", 6, "HLSL/Authoring", "Includes, CBUFFERs, multi_compile, SRP"],
  ["lesson-vfx-graph", "VFX Graph", 7, "VFX Graph/GPU", "GPU events, capacity, sorting"],
  ["lesson-particles", "Particle Systems", 8, "Particles/Systems", "Modules, curves, soft particles, overdraw"],
  ["lesson-lighting", "Game Lighting", 9, "Lighting/Mood", "GI, probes, exposure, practicals"],
  ["lesson-optimization", "Content Optimization", 10, "Optimization/Budgets", "Budgets, batching, LODs, fill-rate"],
  ["lesson-profiling", "Profiling Practice", 11, "Profiling/Tools", "Unity Profiler, RenderDoc, Insights"],
  ["lesson-editor-scripting", "Unity Editor Scripting", 12, "Editor Scripting/Unity", "Windows, wizards, AssetDatabase"],
  ["lesson-python", "Python for Pipelines", 13, "Python/Pipeline", "Validators, CLIs, DCC automation"],
  ["lesson-csharp", "C# for Technical Artists", 14, "C#/Unity", "Runtime helpers, SOs, editor boundaries"],
  ["lesson-git", "Git & LFS for Games", 15, "Git/Workflow", "LFS, locks, binary hygiene, PRs"],
  ["lesson-build-pipeline", "Build Pipeline", 16, "Build Pipeline/CI", "CI, headless, artifacts, smoke tests"],
  ["lesson-asset-pipeline", "Asset Pipeline Design", 17, "Asset Pipeline/Gates", "Gates, naming, importers, QA"],
  ["lesson-procgen", "Procedural Generation", 18, "Procedural Generation/Runtime", "Seeds, modules, constraints"],
  ["lesson-houdini", "Houdini for Games", 19, "Houdini/HDA", "HDA design, LODs, export"],
  ["lesson-unreal", "Unreal Engine 5 for TAs", 20, "Unreal/UE5", "Materials, Nanite, Lumen, World Partition"],
  ["lesson-niagara", "Niagara VFX", 21, "Niagara/VFX", "Systems, params, pooling, GPU/CPU"],
  ["lesson-materials", "Material Systems", 22, "Materials/Masters", "Masters, instances, packing, switches"],
  ["lesson-pcg", "UE5 PCG Framework", 23, "PCG/Scatter", "Graphs, filters, hierarchical gen"],
  ["lesson-portfolio", "Portfolio & Case Studies", 24, "Portfolio/CaseStudies", "Reels, metrics, storytelling"],
  ["lesson-interview-prep", "Interview Preparation", 25, "Interview Preparation/Drills", "Technical, art-tech, behavioral"],
];

const lessonDeep = {
  Rendering: {
    explanation: `## Rendering for TAs
The engine turns submitted meshes into pixels via **culling → shadows → opaque → sky → transparent → post**. Know whether your target uses **forward** or **deferred**, and what intermediate textures are allocated.

### What you own
- Predict **draw call / setpass** cost from content structure
- Spot **overdraw** (especially VFX/UI)
- Read **Frame Debugger / RenderDoc** without fear

### Practical discipline
When something is expensive, ask: CPU submit? Vertex? Pixel fill? Bandwidth? Pick the lever that matches the bottleneck.`,
    analogy: "Rendering is an assembly line with stations; bottlenecks move — adding workers (GPU power) at the wrong station does nothing if boxes pile up at packaging (CPU submit).",
    gameExample: "An open-world map that is CPU-bound from 15k unique foliages is fixed with instancing/HISMs more than with a cheaper leaf shader.",
  },
  Shaders: {
    explanation: `## Shader fundamentals
Shaders are GPU programs: **vertex** transforms, **fragment** shades pixels. States (blend, ZWrite, cull) matter as much as math. PBR shading models define how albedo/metal/roughness respond to light.

### TA craft
Expose only safe parameters, keep variants under control, and document intended use (opaque cutout vs transparent).`,
    analogy: "A shader is a recipe card the GPU cooks millions of times per frame — messy recipes burned at scale.",
    gameExample: "Dissolve death effect clipping on noise with an edge color lerp — classic fragment discard + emissive rim.",
  },
  "Shader Graph": {
    explanation: `## Production Shader Graph
Use **subgraphs** for shared fresnel/wind/dissolve. Blackboard properties need ranges and categories. Prefer fewer keywords. Custom Function nodes call HLSL includes when nodes are not enough.

### Ship criteria
Another TA can open your graph and understand signal flow in under two minutes.`,
    analogy: "Shader Graph is LEGO; subgraphs are bagged subassemblies you reuse across sets.",
    gameExample: "A studio look-dev library: rim, snow cover, damage blend — three subgraphs composed into environment masters.",
  },
  HLSL: {
    explanation: `## HLSL literacy
Understand appdata/v2f, SV semantics, TRANSFORM_TEX, SAMPLE_TEXTURE2D, and URP lighting includes. CBUFFER layouts affect **SRP Batcher** compatibility. multi_compile creates variants — use sparingly.

### Debug skill
Know how to read compiled shader and confirm keywords active in Frame Debugger.`,
    analogy: "HLSL is the shop-floor CNC G-code behind the pretty Graph UI.",
    gameExample: "Inverted-hull outline pass in a second LightMode with extruded normals and front culling.",
  },
  "VFX Graph": {
    explanation: `## VFX Graph
GPU-oriented particle authoring with contexts (Initialize/Update/Output). Capacity, bounds, and sorting drive cost. Event systems chain impacts. Prefer reusable templates over one-off monsters.`,
    analogy: "VFX Graph is a particle factory with conveyor belts; capacity is how many units the line can hold.",
    gameExample: "Spell cast: spawn burst on charge complete, GPU simulate sparks, output distorted Distortion quads carefully budgeted.",
  },
  Particles: {
    explanation: `## Classic particles
Shuriken modules (emission, velocity, color over life, renderer) still dominate many Unity games. Soft particles fade against depth. Overdraw is the silent killer — shrink quads and reduce layered additive stacks.`,
    analogy: "Particles are confetti cannons; taste is aiming them; budgets are buying fewer cannons that still feel festive.",
    gameExample: "Melee hit: short-lived sparks + flash quad + optional decal — pooled and culled beyond 40m.",
  },
  Lighting: {
    explanation: `## Lighting for mood and cost
Mix realtime key lights with baked GI where appropriate. Control exposure/tonemap. Reflection probes and probe volumes lift dynamics. Shadow-casting lights are expensive — budget them like gold.`,
    analogy: "Lighting is cinematography with a frame-time invoice attached to every practical lamp.",
    gameExample: "Horror hallway: one practical, cool fill, fog density — same meshes as sterile hospital variant swapped only by lighting.",
  },
  Optimization: {
    explanation: `## Optimization loop
Measure → hypothesize → change one variable → remeasure → document. Own content levers: LODs, materials consolidation, texture sizes, occlusion, Impostors, overdraw cull distances.`,
    analogy: "Optimization is detective work with a stopwatch, not folklore.",
    gameExample: "Village scene: 2200 batches → 400 via atlasing/instancing; GPU ms barely moved because it was CPU submit bound.",
  },
  Profiling: {
    explanation: `## Profiling practice
Unity Profiler markers, Memory Profiler, Frame Debugger; RenderDoc/PIX for GPU; Unreal Insights for UE. Separate hitch spikes from sustained load. Never trust a single capture.`,
    analogy: "Profilers are MRI machines — still photos of a running athlete.",
    gameExample: "First-fight hitch traced to PSO compile; fix via warmup scene + cached collection.",
  },
  "Editor Scripting": {
    explanation: `## Editor tooling
EditorWindow, ScriptableWizard, MenuItem, AssetDatabase, SerializedObject for undo. Dry-run previews prevent artist fear. Emit Markdown reports.`,
    analogy: "Editor scripts are the jigs and calipers of the factory — invisible when perfect, hated when wrong.",
    gameExample: "Batch renamer dry-run lists 400 assets, Apply uses RenameAsset, report committed to repo.",
  },
  Python: {
    explanation: `## Python pipelines
Validators, publish tools, FBX checks, JSON reports, CI exit codes. Keep CLIs boring and logs loud. Path-agnostic and idempotent tools survive team growth.`,
    analogy: "Python is the clipboard and checklist runner for DCCs.",
    gameExample: "Pre-publish validator blocks non-manifold hero meshes and missing UV1 with a HTML report.",
  },
  "C#": {
    explanation: `## C# for TAs
Runtime: thin helpers (VFX spawn, material controllers). Editor: importers and windows. ScriptableObjects for catalogs. asmdef isolation. Avoid sync GPU readbacks on hot paths.`,
    analogy: "C# is the remote control — artists press buttons you wired safely.",
    gameExample: "VfxPlayer.Play(HitType) pools instances and applies Color via MPB.",
  },
  Git: {
    explanation: `## Git for games
LFS for binaries, lock where needed, small PRs, never commit Library/.meta pairing discipline. Bake/lightmap churn needs policy.`,
    analogy: "Git without LFS for FBX is like emailing zip files forever.",
    gameExample: "Texture renamed via git mv + meta follows; CI fails if meta missing.",
  },
  "Build Pipeline": {
    explanation: `## Builds & CI
Headless editor builds, artifact storage, smoke tests, Addressables content builds, versioned catalogs. Fail fast on import errors.`,
    analogy: "CI is the night watch that catches fires before players do.",
    gameExample: "PR builds WebGL sample + content catalog; smoke test loads boot scene via Addressables.",
  },
  "Asset Pipeline": {
    explanation: `## Asset pipeline design
Naming → validation → import presets → bake → cook → runtime loaders. Gates with severities. Docs artists actually open.`,
    analogy: "A pipeline is a kitchen pass: tickets (assets) leave only when plated correctly.",
    gameExample: "OnPreprocessTexture sets ASTC and max size from folder tokens /Characters/ vs /UI/.",
  },
  "Procedural Generation": {
    explanation: `## Proc gen for games
Seeds, modules, constraints, validation of reachability. Determinism for QA. Artist overrides and exclusion zones. Runtime vs offline cook tradeoffs.`,
    analogy: "Proc gen is a grammar that writes levels — editors still need red pens.",
    gameExample: "Dungeon sockets ensure door-to-door connectivity with seed replay for bug reports.",
  },
  Houdini: {
    explanation: `## Houdini game tools
SOPs → HDA parameters → clean attributes → LOD → FBX/ROP. Engine integrations optional. Design for non-TD artists with clear errors.`,
    analogy: "Houdini is a procedural machine shop — HDAs are the CNC programs artists operate.",
    gameExample: "Rock HDA outputs LOD0–2, UV0, Cd AO, exported to UE as Nanite-optional static mesh.",
  },
  Unreal: {
    explanation: `## UE5 TA essentials
Content Browser hygiene, master materials, Nanite/Lumen decisions, World Partition, Niagara, PCG, Insights. Respect PSO and streaming.`,
    analogy: "UE5 is a city; World Partition is zoning; Nanite is dense downtown architecture that still needs roads (streaming).",
    gameExample: "Landscape biome: Nanite cliffs, HISM foliage, Lumen GI, PCG scatter with path exclusions.",
  },
  Niagara: {
    explanation: `## Niagara production
Systems/emitters/modules, user parameters, GPU vs CPU, pooling, significance. Designer-safe interfaces beat clever graphs nobody understands.`,
    analogy: "Niagara is an orchestra score — emitters are sections, parameters are the conductor's baton.",
    gameExample: "Pooled impact system parameterized by element color/scale; designers never duplicate emitters.",
  },
  Materials: {
    explanation: `## Material systems
Masters + instances, channel packing, static switches/keywords, sorting for translucency, instruction counts. One master beating thirty forks.`,
    analogy: "A master material is a brand platform; instances are SKUs on the shelf.",
    gameExample: "Environment master with dirt layer + wetness switch; 80% of props as MIs.",
  },
  PCG: {
    explanation: `## PCG graphs
Sample → filter → transform → spawn. Density masks, slope, exclusion, hierarchical generation. Deterministic seeds for QA and multiplayer alignment when needed.`,
    analogy: "PCG is industrial farming of props — fences (exclusions) keep crops off the highway.",
    gameExample: "Forest density from landscape layer; roads carve exclusion; rocks on steep slopes only.",
  },
  Portfolio: {
    explanation: `## Portfolio craft
Problem → constraints → approach → metrics → visuals → learnings. Reel under 90s. Case studies with numbers. Host demos. Align resume verbs with artifacts.`,
    analogy: "Portfolio is a museum: fewer excellent rooms beat a warehouse of sketches.",
    gameExample: "Optimization case study with before/after table next to shader look-dev reel.",
  },
  "Interview Preparation": {
    explanation: `## Interview prep
Drill Unity/UE/TA/shader banks aloud. Prepare STAR stories. Whiteboard a pipeline. Live-debug a Frame Debugger capture. Ask smart questions about budgets and tools culture.`,
    analogy: "Interviews are co-op boss fights — practice rotations before raid night.",
    gameExample: "Mock: explain SRP Batcher failure, then walk through a dissolve graph, then a conflict STAR story.",
  },
};

function richLesson(meta) {
  const [id, title, order, topicPath, focus] = meta;
  const baseTopic = topicPath.split("/")[0];
  const deep = lessonDeep[baseTopic] || lessonDeep[topicPath] || {};
  const explanation =
    deep.explanation ||
    `## ${title}\nThis lesson focuses on **${focus}** for a working Technical Artist.\n\nConnect visual goals to engine systems and cost. Prefer authorable parameters. Document and measure.`;
  return {
    id,
    title,
    order,
    topicPath,
    minutes: 70 + (order % 5) * 5,
    explanation,
    analogy:
      deep.analogy ||
      `${title} is like learning the wiring diagram of a stage show: audiences see magic; you size cables (budgets).`,
    gameExample:
      deep.gameExample ||
      `Shipped games rely on solid ${baseTopic} work — materials, VFX, or tools used weekly by the art team.`,
    miniProject: `Build a small demo proving you understand ${focus}. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.`,
    homework: [
      `Read one official doc page related to ${baseTopic} and summarize in 5 bullets.`,
      `Create 5 flashcards from mistakes you make while practicing.`,
      `Answer two interview questions on ${baseTopic} aloud.`,
    ],
    interviewQs: [
      `Explain ${baseTopic} to a junior artist in plain language.`,
      `What metrics prove ${baseTopic} work is successful?`,
      `Describe a failure mode when ${baseTopic} is ignored.`,
    ],
    mistakes: [
      `Cargo-cult settings without measuring impact on ${baseTopic}.`,
      "Skipping platform-specific validation (mobile/console vs PC).",
      "Overexposing unsafe parameters to artists.",
    ],
    tips: [
      "Keep a before/after capture for every non-trivial change.",
      "Prefer shared masters/tools over one-off heroes.",
      "Write the README while you still remember why.",
    ],
    quizzes: [
      { q: `Primary goal when studying ${baseTopic}?`, options: ["Ignore cost", "Connect visuals, authoring, and performance", "Only memorize acronyms", "Delete documentation"], answer: "Connect visuals, authoring, and performance", explain: "TA work balances look, usability, and budget." },
      { q: "Best evidence in a review?", options: ["Feelings only", "Profiler/frame captures + targets", "Longer meetings", "More bloom always"], answer: "Profiler/frame captures + targets", explain: "Measured evidence drives production decisions." },
      { q: `A common ${baseTopic} failure mode?`, options: ["Clear naming", "Unvalidated assumptions shipping to players", "Documented budgets", "Shared materials"], answer: "Unvalidated assumptions shipping to players", explain: "Untested content/settings cause live issues." },
      { q: "Artist-facing params should be?", options: ["All possible floats unbounded", "Curated with ranges and safe defaults", "Hidden forever", "Randomized each frame"], answer: "Curated with ranges and safe defaults", explain: "Authorability with guardrails." },
      { q: "After a successful experiment you should?", options: ["Keep it tribal knowledge", "Document and productize (tool/subgraph/master)", "Delete the scene", "Disable version control"], answer: "Document and productize (tool/subgraph/master)", explain: "TAs turn experiments into team leverage." },
    ],
  };
}

function buildLessons() {
  const all = [...lessonsData, ...lessonTopics.map(richLesson)];
  const body = all
    .map((L) => {
      return `  {
    id: ${JSON.stringify(L.id)},
    title: ${JSON.stringify(L.title)},
    order: ${L.order},
    topicPath: ${JSON.stringify(L.topicPath)},
    explanation: \`${esc(L.explanation)}\`,
    analogy: ${JSON.stringify(L.analogy)},
    gameExample: ${JSON.stringify(L.gameExample)},
    miniProject: ${JSON.stringify(L.miniProject)},
    homework: ${JSON.stringify(L.homework)},
    quiz: [
${quiz(L.quizzes)}
    ],
    interviewQs: ${JSON.stringify(L.interviewQs)},
    commonMistakes: ${JSON.stringify(L.mistakes)},
    industryTips: ${JSON.stringify(L.tips)},
    estimatedMinutes: ${L.minutes},
  }`;
    })
    .join(",\n");
  return `import type { LessonBlock } from "./types";

export const lessons: LessonBlock[] = [
${body}
];
`;
}

const unityMakers = [
  (n, d) => ({
    prompt: `Unity Q${n}: Explain the difference between Renderer.material and Renderer.sharedMaterial.`,
    sampleAnswer:
      "`.material` returns an instanced copy unique to that renderer (can break batching and create leaks if overused). `.sharedMaterial` references the shared asset. Prefer MaterialPropertyBlock for per-object parameter tweaks when possible.",
    tags: ["unity", "materials", "batching"],
  }),
  (n, d) => ({
    prompt: `Unity Q${n}: How does the SRP Batcher reduce CPU cost?`,
    sampleAnswer:
      "It reduces set-pass overhead by batching draws that share compatible shader variants and CBUFFER layouts. Incompatible buffers, excess keywords, or certain material setups break eligibility.",
    tags: ["unity", "srp-batcher"],
  }),
  (n, d) => ({
    prompt: `Unity Q${n}: When would you choose URP over HDRP?`,
    sampleAnswer:
      "Choose URP for scalable multi-platform projects needing predictable cost. Choose HDRP for high-end PC/console fidelity with physical lighting and advanced effects when the team can afford content rigor and performance cost.",
    tags: ["unity", "urp", "hdrp"],
  }),
  (n, d) => ({
    prompt: `Unity Q${n}: What must be true for GPU Instancing to help?`,
    sampleAnswer:
      "Shared mesh/material, shader instancing support enabled, and preferably instanced properties instead of unique materials. Verify in Frame Debugger that instances actually batch.",
    tags: ["unity", "instancing"],
  }),
  (n, d) => ({
    prompt: `Unity Q${n}: How do Addressables enable content updates?`,
    sampleAnswer:
      "Assets are packed into addressable groups with catalogs so remote content can be updated and loaded by address/label without rebuilding the entire player binary. Dependencies and versioning must be managed carefully.",
    tags: ["unity", "addressables"],
  }),
  (n, d) => ({
    prompt: `Unity Q${n}: Describe a useful URP Renderer Feature.`,
    sampleAnswer:
      "A custom outline or blit feature injected after opaques: draw filtered objects with an outline material into the camera color/target. Avoids forking URP package code for common stylized needs.",
    tags: ["unity", "urp", "passes"],
  }),
  (n, d) => ({
    prompt: `Unity Q${n}: How do you diagnose broken batching?`,
    sampleAnswer:
      "Use Frame Debugger to inspect why draws split: unique materials, keywords, lightmap indices, negative scales, multi-pass shaders. Fix via material consolidation, instancing, or static batching eligibility.",
    tags: ["unity", "profiling", "batching"],
  }),
  (n, d) => ({
    prompt: `Unity Q${n}: What makes a good lightmap UV channel?`,
    sampleAnswer:
      "UV1 should be unique (non-overlapping), packed in 0-1 with padding, with enough texel density for bake resolution. Overlaps cause bleeding and lighting artifacts.",
    tags: ["unity", "lighting", "uv"],
  }),
  (n, d) => ({
    prompt: `Unity Q${n}: How should Editor-only code be isolated?`,
    sampleAnswer:
      "Place it under Editor folders or asmdefs with Editor platform includes so AssetDatabase and UnityEditor APIs never enter player builds.",
    tags: ["unity", "editor", "csharp"],
  }),
  (n, d) => ({
    prompt: `Unity Q${n}: Explain mipmap streaming tradeoffs.`,
    sampleAnswer:
      "Streaming keeps only needed mips resident to save VRAM. Too-low budgets look blurry; too-high budgets lose savings. Tune per quality tier and profile residency.",
    tags: ["unity", "memory", "textures"],
  }),
];

const unrealMakers = [
  (n, d) => ({
    prompt: `Unreal Q${n}: When should you avoid Nanite?`,
    sampleAnswer:
      "Avoid relying on Nanite for many skinned meshes and other unsupported or costly cases (verify current limitations). Always profile — Nanite is powerful but not universal.",
    tags: ["unreal", "nanite"],
  }),
  (n, d) => ({
    prompt: `Unreal Q${n}: What is a PSO hitch and how do you reduce it?`,
    sampleAnswer:
      "A hitch when pipeline states compile on first use. Mitigate with PSO caching/precaching and by reducing unique render states; collect PSOs from representative play.",
    tags: ["unreal", "pso", "hitch"],
  }),
  (n, d) => ({
    prompt: `Unreal Q${n}: Master material vs material instance?`,
    sampleAnswer:
      "The parent/master holds the graph and static switches; instances override parameters. This centralizes fixes and lets switches strip unused features per instance.",
    tags: ["unreal", "materials"],
  }),
  (n, d) => ({
    prompt: `Unreal Q${n}: ISM vs HISM for foliage?`,
    sampleAnswer:
      "HISM adds hierarchical clustering/LOD culling that scales better for huge foliage instance counts. ISM is simpler; HISM is preferred for dense worlds.",
    tags: ["unreal", "foliage", "instancing"],
  }),
  (n, d) => ({
    prompt: `Unreal Q${n}: How does Lumen change the lighting pipeline?`,
    sampleAnswer:
      "Lumen provides dynamic GI/reflections, reducing dependence on classic lightmaps in many scenarios, at a performance cost with scalability settings. Materials and exposure still matter.",
    tags: ["unreal", "lumen", "lighting"],
  }),
  (n, d) => ({
    prompt: `Unreal Q${n}: Niagara GPU vs CPU simulation?`,
    sampleAnswer:
      "GPU simulation scales to large counts with limited complex gameplay queries; CPU suits complex collisions/logic at lower counts. Choose based on interaction needs and platform.",
    tags: ["unreal", "niagara"],
  }),
  (n, d) => ({
    prompt: `Unreal Q${n}: What problem does World Partition solve?`,
    sampleAnswer:
      "It streams large worlds by spatial cells so only relevant data loads, enabling open-world authoring without monolithic persistent levels.",
    tags: ["unreal", "world-partition"],
  }),
  (n, d) => ({
    prompt: `Unreal Q${n}: How do you investigate a hitch with Insights?`,
    sampleAnswer:
      "Capture a trace, inspect Game/Render/RHI timelines for spikes, correlate with streaming, PSO, GC, or shader compiles, then reproduce with a controlled scenario.",
    tags: ["unreal", "profiling"],
  }),
  (n, d) => ({
    prompt: `Unreal Q${n}: Why use Static Switch Parameters?`,
    sampleAnswer:
      "They compile out unused features per instance, lowering instruction count versus dynamic branches and keeping masters flexible without paying for unused layers.",
    tags: ["unreal", "materials", "cost"],
  }),
  (n, d) => ({
    prompt: `Unreal Q${n}: How do PCG exclusion volumes help gameplay?`,
    sampleAnswer:
      "They remove generated points near paths, volumes, or authored spaces so scatter does not block traversal or break composition.",
    tags: ["unreal", "pcg"],
  }),
];

const taMakers = [
  (n, d) => ({
    prompt: `TA Q${n}: How do you set a texture memory budget?`,
    sampleAnswer:
      "Start from device VRAM and engine overhead, reserve RTs/meshes/audio, allocate remaining to textures by category, enforce with importer rules and Memory Profiler audits.",
    tags: ["ta", "budgets", "memory"],
  }),
  (n, d) => ({
    prompt: `TA Q${n}: Describe your asset validation philosophy.`,
    sampleAnswer:
      "Automate must-fix rules in DCC/CI, warn on soft guidelines, fail builds on hard errors, and give artists actionable reports with severity and fix hints.",
    tags: ["ta", "pipeline"],
  }),
  (n, d) => ({
    prompt: `TA Q${n}: How do you roll out a new master material?`,
    sampleAnswer:
      "Pilot with one owner, document params, migrate a content wing, compare cost/visuals, train artists, deprecate old masters with a clear timeline.",
    tags: ["ta", "materials", "change-management"],
  }),
  (n, d) => ({
    prompt: `TA Q${n}: LOD guidelines you enforce?`,
    sampleAnswer:
      "Preserve silhouette, remove inner detail first, keep pivots stable, tune screen-size thresholds, and validate popping in motion at target FOV.",
    tags: ["ta", "lod"],
  }),
  (n, d) => ({
    prompt: `TA Q${n}: Art wants unique materials; engineering wants batches. Resolve?`,
    sampleAnswer:
      "Measure with Frame Debugger, propose instances/MPB/atlasing, A/B visual impact, and agree a budgeted exception list for hero assets.",
    tags: ["ta", "collaboration"],
  }),
  (n, d) => ({
    prompt: `TA Q${n}: What belongs in a TA weekly report?`,
    sampleAnswer:
      "Tools shipped, content gated, budget deltas (MB/ms/drawcalls), risks, and asks — short and metric-oriented for leads.",
    tags: ["ta", "production"],
  }),
  (n, d) => ({
    prompt: `TA Q${n}: How do you maintain texel density?`,
    sampleAnswer:
      "Agree px/m targets by asset class, checker-verify in DCC, automate checks, and allow documented hero exceptions.",
    tags: ["ta", "texturing"],
  }),
  (n, d) => ({
    prompt: `TA Q${n}: How do you evaluate a store shader pack?`,
    sampleAnswer:
      "Verify pipeline support, variant count, mobile precision, authorable params, license/maintenance, and profile cost before adopting dependency risk.",
    tags: ["ta", "shaders", "risk"],
  }),
  (n, d) => ({
    prompt: `TA Q${n}: Principles of a good game HDA?`,
    sampleAnswer:
      "Few clear parameters, stable outputs, built-in LOD/export, defensive error messages, and versioning for reproducible cooks.",
    tags: ["ta", "houdini"],
  }),
  (n, d) => ({
    prompt: `TA Q${n}: How do you mentor performance culture?`,
    sampleAnswer:
      "Teach with visualizers, pair on a real fix, provide checklists, and celebrate measurable wins so performance feels like craft—not policing.",
    tags: ["ta", "mentoring"],
  }),
];

const hrMakers = [
  (n, d) => ({
    prompt: `HR Q${n}: Why do you want to be a Technical Artist?`,
    sampleAnswer:
      "I enjoy making art direction achievable at scale—crafting visuals while building tools and systems so teams ship consistently within budget.",
    tags: ["hr", "motivation"],
  }),
  (n, d) => ({
    prompt: `HR Q${n}: What are your strengths for this role?`,
    sampleAnswer:
      "Cross-discipline communication, profiler-driven problem solving, and empathy for artist workflows. I document as I build so knowledge scales.",
    tags: ["hr", "strengths"],
  }),
  (n, d) => ({
    prompt: `HR Q${n}: What is a weakness and how do you manage it?`,
    sampleAnswer:
      "I can over-polish tools. I timebox MVPs, ship dry-run modes first, and gather artist feedback within the first day of use.",
    tags: ["hr", "weakness"],
  }),
  (n, d) => ({
    prompt: `HR Q${n}: Why this studio?`,
    sampleAnswer:
      "I reference specific games, art direction, and tech stack (e.g., UE5/URP) and connect them to TA problems I can help solve—showing genuine research.",
    tags: ["hr", "company"],
  }),
  (n, d) => ({
    prompt: `HR Q${n}: Where do you see yourself in three years?`,
    sampleAnswer:
      "As a mid/senior TA owning a domain (shaders, VFX, or pipeline), mentoring others, and influencing budgets with trusted data while staying hands-on.",
    tags: ["hr", "career"],
  }),
];

const shaderMakers = [
  (n, d) => ({
    prompt: `Shader Q${n}: Explain Fresnel and give a game use case.`,
    sampleAnswer:
      "Fresnel increases reflectance at glancing angles. Games use it for rims, water edges, shields, and silhouette read without full reflection systems.",
    tags: ["shader", "fresnel"],
  }),
  (n, d) => ({
    prompt: `Shader Q${n}: Why can clip/discard hurt performance?`,
    sampleAnswer:
      "It can reduce early-Z effectiveness and create inefficient pixel work; heavy cutout foliage is a common offender. Use LODs and careful masks.",
    tags: ["shader", "performance"],
  }),
  (n, d) => ({
    prompt: `Shader Q${n}: Requirements for tangent-space normals?`,
    sampleAnswer:
      "Correct tangents on the mesh, consistent UVs, and proper unpacking in the shader. Mirrored UVs need careful tangent handling to avoid lighting flips.",
    tags: ["shader", "normals"],
  }),
  (n, d) => ({
    prompt: `Shader Q${n}: What is shader variant explosion?`,
    sampleAnswer:
      "Keyword combinations generate many compiled shaders, inflating build time, memory, and hitch risk. Minimize keywords and strip unused variants.",
    tags: ["shader", "variants"],
  }),
  (n, d) => ({
    prompt: `Shader Q${n}: Forward vs deferred implications for materials?`,
    sampleAnswer:
      "Deferred stores limited G-buffer material data then lights in screen space—great for many lights, weaker for custom opaque models/MSAA. Forward shades per object and is often friendlier for transparency.",
    tags: ["shader", "rendering"],
  }),
];

const behavioralMakers = [
  (n, d) => ({
    prompt: `Behavioral Q${n}: Describe a production crisis you helped resolve (STAR).`,
    sampleAnswer:
      "Situation: combat arena over GPU budget from VFX. Task: cut cost without killing readability. Action: overdraw view, shrink quads, pool, LOD. Result: ~35% GPU ms drop with art-approved A/B.",
    tags: ["behavioral", "star"],
  }),
  (n, d) => ({
    prompt: `Behavioral Q${n}: Tell me about a disagreement with art direction.`,
    sampleAnswer:
      "I proposed a cheaper stylization that preserved intent, showed side-by-sides with metrics, and reserved hero exceptions—keeping vision where it mattered most.",
    tags: ["behavioral", "conflict"],
  }),
  (n, d) => ({
    prompt: `Behavioral Q${n}: Talk about owning a mistake.`,
    sampleAnswer:
      "I shipped an importer that mis-tagged mask sRGB. I reverted, fixed assets, added a validator, and wrote a short postmortem so the gate remained.",
    tags: ["behavioral", "ownership"],
  }),
  (n, d) => ({
    prompt: `Behavioral Q${n}: Give a mentoring example.`,
    sampleAnswer:
      "I paired with a junior on MPB vs unique materials; we fixed a village draw-call spike together, and they later led a batching cleanup.",
    tags: ["behavioral", "mentoring"],
  }),
];

function variantPrompt(maker, n, d, categoryLabel) {
  const base = maker(n, d);
  const suffixes = [
    " Include a concrete metric you would capture.",
    " Mention a mobile or console constraint.",
    " Contrast a wrong approach teams often take.",
    " Tie your answer to artist workflow impact.",
    " Mention a tooling improvement you would add.",
    " Reference Frame Debugger or Insights explicitly.",
    " Give a one-week rollout sketch.",
    " Call out a regression risk to watch.",
  ];
  const suffix = suffixes[(n + d) % suffixes.length];
  return {
    prompt: base.prompt + suffix,
    sampleAnswer: base.sampleAnswer + " Additionally:" + suffix,
    tags: [...new Set([...base.tags, categoryLabel])],
  };
}

function buildInterviewBank() {
  const items = [];

  function add(category, count, makers) {
    for (let i = 0; i < count; i++) {
      const difficulty = Math.min(10, 1 + Math.floor((i / Math.max(1, count - 1)) * 9));
      const maker = makers[i % makers.length];
      const { prompt, sampleAnswer, tags } = variantPrompt(maker, i + 1, difficulty, category);
      items.push({
        id: `iv-${category}-${String(i + 1).padStart(3, "0")}`,
        category,
        difficulty,
        prompt,
        sampleAnswer,
        tags,
      });
    }
  }

  add("unity", 40, unityMakers);
  add("unreal", 40, unrealMakers);
  add("technical_artist", 40, taMakers);
  add("hr", 25, hrMakers);
  add("shader", 25, shaderMakers);
  add("behavioral", 20, behavioralMakers);
  add("technical", 10, [
    (n) => ({
      prompt: `Technical Q${n}: How do you diagnose CPU-bound vs GPU-bound frames?`,
      sampleAnswer:
        "Use platform profilers: if GPU is idle/waiting while FPS is low, suspect CPU/submit. If GPU units are saturated, suspect GPU. Confirm with Frame Debugger/RenderDoc and thread timelines.",
      tags: ["technical", "profiling"],
    }),
  ]);
  add("coding", 10, [
    (n) => ({
      prompt: `Coding Q${n}: Why prefer AssetDatabase.RenameAsset over File.Move for Unity assets?`,
      sampleAnswer:
        "RenameAsset updates metadata/GUID relationships correctly; raw File.Move can break .meta pairing and references across the project.",
      tags: ["coding", "unity", "editor"],
    }),
  ]);

  const body = items
    .map(
      (it) => `  {
    id: ${JSON.stringify(it.id)},
    category: ${JSON.stringify(it.category)},
    difficulty: ${it.difficulty},
    prompt: ${JSON.stringify(it.prompt)},
    sampleAnswer: ${JSON.stringify(it.sampleAnswer)},
    tags: ${JSON.stringify(it.tags)},
  }`,
    )
    .join(",\n");

  return `import type { InterviewItem } from "./types";

/** Interview bank: Unity 40, Unreal 40, TA 40, HR 25, Shader 25, Behavioral 20 (+ technical/coding extras). */
export const interviewBank: InterviewItem[] = [
${body}
];
`;
}

function buildIndex() {
  return `export type {
  LessonBlock,
  WeekPlan,
  KnowledgeNote,
  ProjectBrief,
  InterviewItem,
  FlashItem,
} from "./types";

export { lessons } from "./lessons";
export { yearRoadmap } from "./year-roadmap";
export { knowledgeNotes } from "./knowledge-notes";
export { projects } from "./projects";
export { interviewBank } from "./interview-bank";
export { flashcards } from "./flashcards";
`;
}

fs.writeFileSync(path.join(outDir, "year-roadmap.ts"), buildRoadmap(), "utf8");
fs.writeFileSync(path.join(outDir, "lessons.ts"), buildLessons(), "utf8");
fs.writeFileSync(path.join(outDir, "index.ts"), buildIndex(), "utf8");
// interview-bank.ts is generated by scripts/gen-interview-bank.mjs

console.log("Wrote year-roadmap, lessons, index");
console.log("Weeks:", weekThemes.length);
console.log("Lessons:", 2 + lessonTopics.length);
