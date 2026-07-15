/**
 * Textbook primers keyed by topic families.
 * Voice: explain like a sharp 15-year-old first, then level-up for Technical Artists.
 * Citations: paraphrased concepts from local study books (never long verbatim dumps).
 */

import { cite } from "./book-library";

export type TopicPrimer = {
  /** Match if topic/haystack includes any of these (case-insensitive). */
  keys: string[];
  title: string;
  /** Dense teachable prose — multi-paragraph. */
  reading: string;
  analogy: string;
  workedExample: string;
  checkQuestions: { q: string; a: string }[];
};

export const topicPrimers: TopicPrimer[] = [
  {
    keys: ["role of ta", "ta role"],
    title: "The Technical Artist Role",
    reading: `Imagine a band where the guitarist paints posters, the drummer builds the stage lights, and nobody agrees what “loud enough” means. A **Technical Artist (TA)** is the person who keeps creative chaos shippable: art stays gorgeous, the engine stays stable, and the team still makes the milestone.

**Why TAs care.** Games are not just pretty pictures — they are *pipelines* of files, materials, shaders, and tools. If something breaks between Blender/Maya and Unity/Unreal, players feel it as hitching, pink materials, or a 20 FPS boss arena.

**Level up (production).** You combine three crafts: **systems** (shaders, VFX graphs, master materials, LODs), **pipeline** (exporters, naming, validators, import processors), and **communication** (budgets and authoring dials that artists trust). Chris Roda frames TA programming around helping artists ship without wrecking integrity or stability — including the “ugly but necessary” work like path updates and retargets ${cite("epta", 5)}. He also splits TA coding life into **guerrilla problem solver** (MVP, fire-now scripts) versus **tools team member** (robust, delightful tools) ${cite("epta", 6, 7)}.

Design partners speak in systems. Salen & Zimmerman describe games as systems with objects, attributes, relationships, and an environment ${cite("rop", 50, 55)}. Your materials and tools *are* objects in that system — tune them and the play experience shifts.`,
    analogy:
      "A TA is pit-crew chief *and* garage redesign: you fix this race, and you rebuild the garage so twenty cars can race every week.",
    workedExample:
      "Foliage looks heroic in a beauty shot but tanks open-world FPS. Capture Frame Debugger + Profiler, prove unique leaf materials exploding batches, ship an instanced master with wind params, and write a Mid-tier budget (e.g. ≤120 batches for the biome kit).",
    checkQuestions: [
      {
        q: "What three crafts does a TA typically combine?",
        a: "Systems (shaders/VFX/materials), pipeline (import/validate/tools), and communication (budgets & authoring).",
      },
      {
        q: "When should a TA write a quick MVP script vs a full tools-team product?",
        a: "Guerrilla MVP for one-off fires when ROI is clear; tools-team polish when many artists will reuse it daily (Essential Programming for the Technical Artist, pp. 5–7).",
      },
    ],
  },
  {
    keys: ["game pipelines", "pipelines overview", "asset-pipeline", "content browser"],
    title: "Content Pipelines End-to-End",
    reading: `Imagine a sandwich factory: bread (meshes), fillings (textures), sauce (materials), wrapping (import settings), truck (build/Addressables), and the customer (player GPU). If any station invents its own “secret recipe,” the lunch line collapses.

**Why TAs care.** Pipelines are the real game. Pretty assets with wrong scale, missing LODs, or unique material spam are production debt wearing a stylish jacket.

**Level up.** Sketch stages with **contracts**: DCC → export (FBX/USD/glTF) → engine import → validation → packing → runtime → player build. Example contract: “Y-up, meters, apply transform, UV0 ok, UV1 non-overlapping for bake.” Informal contracts become opinion fights; written + auto-checked contracts become compile-like errors.

Roda lists **pipeline** as a core discipline expectation for TA programmers — moving and conditioning assets reliably so artists can verify in-engine fast ${cite("epta", 7)}. Holistic Unity teaching treats the engine as the machine that owns physics, graphics, sound, and input so creators focus on high-level mechanics ${cite("hgd3", 17)} — your pipeline is how art *feeds* that machine cleanly.`,
    analogy:
      "A pipeline is a kitchen pass: tickets (assets) missing allergens (LOD/UVs) collapse service (the frame) no matter how talented the chef is.",
    workedExample:
      "Prop kit imports tiny/rotated. Add an Editor post-process: enforce scale=1, engine-forward rotate, SM_/M_ rename, Markdown failure report. Artists get Validate Selection before publish.",
    checkQuestions: [
      {
        q: "What is a pipeline contract?",
        a: "An explicit rule between stages (scale, naming, UV rules) that can be validated automatically.",
      },
      {
        q: "Where should defects be caught ideally?",
        a: "As early as possible — export/import time — not final profiling week.",
      },
    ],
  },
  {
    keys: ["engines map", "engine", "unity↔ue", "when to use", "hierarchy", "packages", "urp asset", "quality"],
    title: "Engines as Production Platforms",
    reading: `Imagine your phone’s OS: apps don’t reinvent touch input or Wi‑Fi every time. A **game engine** is that OS for games — graphics, physics, audio, assets, packaging, profiling.

**Why TAs care.** You live inside URP/HDRP/Deferred paths, Prefabs vs Blueprints, VFX Graph vs Niagara. Choosing the wrong “kitchen knives” wastes months.

**Level up.** Holistic describes a generic engine with managers (physics, sound, graphics, input) driving game objects each frame via a **main loop** ${cite("hgd3", 17, 18)}. That mental model helps you ask: which manager am I stressing — GPU submit, physics thrash, or asset I/O?

Map concepts across Unity ↔ Unreal without assuming 1:1 menus: MaterialPropertyBlock ≈ careful dynamic instances; SRP Batcher ≈ shader compatibility + instancing; Renderer Feature ≈ custom pass injection. Dual literacy helps interviews; production depth is usually one engine’s pinned packages.`,
    analogy:
      "Engines are different kitchens with different knives — omelettes (content) transfer as ideas, not identical muscle memory.",
    workedExample:
      "One-pager: URP mobile vs HDRP PC features you’ll touch, pinned packages, forbidden APIs (renderer.material), Frame Debugger path for your stack.",
    checkQuestions: [
      {
        q: "What does the engine main loop imply for art cost?",
        a: "Every enabled system pays every frame — unused lights, soft particles, and post can still run if quality tiers allow them (Holistic, pp. 17–18).",
      },
    ],
  },
  {
    keys: ["meshes", "pivots", "uvs", "normals", "lod", "fbx", "fbx scale", "polygons"],
    title: "3D Asset Literacy for Games",
    reading: `Imagine LEGO instructions: the cool spaceship picture lies if the bricks (vertices) are upside down or the stickers (UVs) overlap. A game **mesh** is runtime data — positions, normals, tangents, UVs, indices — not a sculpture file.

**Why TAs care.** Wrong pivots break sockets/instancing. Overlapping lightmap UVs bake pizza burn marks. Hard edges split verts and inflate counts.

**Level up.** Holistic defines a wireframe mesh and **polycount** as triangle budget that hits compute and fill cost ${cite("hgd3", 11, 13)}. Polygons and normals control how light “reads” the surface ${cite("hgd3", 91, 94)}. UV mapping sticks 2D images onto 3D corners ${cite("hgd3", 13, 14)}. Optimization chapters hammer using only needed polys, backface culling, and **LOD** swaps ${cite("hgd3", 138, 140)}.

Always inspect in-engine: vertex counts, UV layouts, unique materials created on import, FBX scale units.`,
    analogy:
      "A mesh is a machine part: if bolt holes (UVs/pivots) are wrong, the paint job (textures) cannot save the assembly.",
    workedExample:
      "Critique a marketplace bottle: 40k tris, sticker-per-material, pivot at world origin, broken UV1. Pass/fail report + import settings to fix.",
    checkQuestions: [
      {
        q: "Why do hard edges increase vertex count?",
        a: "They split vertices so different normals can exist at the same position.",
      },
      {
        q: "What typically lives in UV1 for baked GI?",
        a: "Non-overlapping lightmap UVs with padding.",
      },
    ],
  },
  {
    keys: ["albedo", "roughness", "metal", "pbr", "texture", "atlas", "mip", "astc", "bc", "power of two"],
    title: "Texturing & PBR Authorship",
    reading: `Imagine cooking labels vs Instagram food photos. **PBR maps** are the ingredient label (what the stuff *is*), not a photo of dinner under restaurant lights.

**Why TAs care.** Albedo with baked shadows fights the lighting team. 4K stickers on pebbles melt mobile memory. Wrong compression destroys normal maps.

**Level up.** Holistic ties texture and color theory to digital RGB/alpha, and shows color + normal maps changing perceived detail on a mesh ${cite("hgd3", 13, 15)}. Specular response and **shaders** (tiny programs on surfaces) extend that look ${cite("hgd3", 13)}. The **power-of-two** texture rule still matters for mip chains and GPU friendliness ${cite("hgd3", 63)}. Atlases help batch-friendly 2D/UI/VFX siblings ${cite("hgd3", 153, 157)}.

Author albedo free of lighting; metallic for conductors; roughness as the hero dial; pack ORM; generate mips; pick BC/ASTC by platform.`,
    analogy:
      "PBR maps are the ingredients label, not a photo of the finished meal under mood lighting.",
    workedExample:
      "Metal/paint prop: lighting-free albedo, ORM pack, MikkTSpace normals, document ASTC 6×6 vs BC7 memory table.",
    checkQuestions: [
      {
        q: "What should albedo not contain?",
        a: "Baked lighting, shadows, or specular highlights.",
      },
      {
        q: "Why prefer power-of-two textures for many pipelines?",
        a: "Mipmapping and GPU formats behave more predictably (Holistic, p. 63).",
      },
    ],
  },
  {
    keys: ["materials", "naming", "prefabs", "variants", "master", "parameters", "properties", "addressables"],
    title: "Materials, Prefabs & Naming Discipline",
    reading: `Imagine shared school uniforms vs every student inventing a couture outfit each day. **Master materials** are the uniform system; instances are name-tag variations. Unique full materials for every rock is couture chaos — and it murders batching.

**Why TAs care.** Naming is an API. Prefixes (SM_, M_, T_, VFX_) let validators and Addressables labels work. Prefab variants express controlled difference without forking the world.

**Level up.** Roda’s TA Rule #1: if a task repeats more than twice, script it — naming cleanups and material audits are perfect candidates once ROI clears ${cite("epta", 5)}. Regex later becomes the scalpel for path/name hygiene ${cite("epta", 464)}. Prefer curated artist dials (0–1 Wear) over twenty unbounded floats; limit keywords that explode shader variants.`,
    analogy:
      "Masters are recipes; instances are plated dishes — don’t invent a new kitchen for every plate.",
    workedExample:
      "Master surface with BaseColor, Roughness, Metallic, Normal, Wear, Detail. Three instances + Prefab variant kit sharing the master.",
    checkQuestions: [
      {
        q: "How do unique materials hurt runtime?",
        a: "They increase SetPass/batch breaks and memory at scale.",
      },
    ],
  },
  {
    keys: ["draw", "batch", "gpu instancing", "srp batcher", "setpass"],
    title: "Draw Calls, Batches & Instancing",
    reading: `Imagine a passport desk. Every unique stamp (material/shader state) slows the line. A **draw call** is “please draw this mesh with this state.” Engines try to **batch** compatible draws so the CPU isn’t stuck in queue management.

**Why TAs care.** Artists often break batching with unique instances, random textures, and tiny non-instanced clutter — long before triangle limits matter.

**Level up.** Static batching merges static geo (memory tradeoff). GPU instancing draws many copies with per-instance data. Unity’s SRP Batcher needs compatible CBUFFERs/keywords. Holistic’s optimization toolkit — reduce polys, LODs, billboards, shared textures/atlases — is the *content* side of the same war ${cite("hgd3", 137, 146)}. Measure with Frame Debugger/RenderDoc, fix content structure first.`,
    analogy:
      "Each unique material is a different stamp at the passport counter — instancing is one stamp for a whole tour group.",
    workedExample:
      "500 rocks with unique materials → draw storm. Shared material + GPU instancing → CPU frame win, verified in Profiler.",
    checkQuestions: [
      {
        q: "Is triangle count always the first bottleneck?",
        a: "No — CPU submit/batching often dominates first.",
      },
    ],
  },
  {
    keys: ["forward", "deferred", "passes", "renderer", "renderer features", "rendering pipeline"],
    title: "Forward, Deferred & Render Passes",
    reading: `Imagine a restaurant: **forward** cooks each plate when ordered; **deferred** preps ingredients on a big counter (G-buffer) then sauces many lights at once.

**Why TAs care.** Extra passes = extra mid-frame textures, bandwidth, and Mid-tier pain — especially on mobile tile GPUs.

**Level up.** URP Renderer Features inject passes (outlines, blits). Transparent work usually stays sorted/forward-ish and eats fill-rate. Ask “what textures exist mid-frame?” Frame Debugger answers. Holistic’s engine diagram reminds you the Graphics manager is only one subsystem paying rent every tick of the main loop ${cite("hgd3", 17, 18)}.`,
    analogy:
      "Forward cooks order-by-order; deferred does mise-en-place then lights many guests — more prep space (bandwidth), faster with light crowds.",
    workedExample:
      "Toggle a custom outline Renderer Feature; capture memory + pass list; document Mid mobile must-off rule.",
    checkQuestions: [
      {
        q: "Name one deferred downside on mobile.",
        a: "G-buffer bandwidth/memory pressure on tile-based GPUs.",
      },
    ],
  },
  {
    keys: ["shader", "hlsl", "vert/frag", "cbuffer", "includes", "shader graph", "subgraph", "toon", "rims"],
    title: "Shaders: Graph, HLSL & Variants",
    reading: `Imagine Chef Mode vs button blender. **Shader Graph** is the safe blender; **HLSL** is the chef’s knife. Both write GPU programs: vertex stage transforms; fragment stage colors (and maybe discards).

**Why TAs care.** Keywords multiply compiled variants (load time/memory). Discard-happy dissolves can overdraw themselves into death. Artist knobs must be few and named in human.

**Level up.** Holistic introduces shaders as small programs manipulating surface textures — from water to toon ${cite("hgd3", 13)}. Roda lists HLSL/GLSL beside Python and C# as languages in the TA orbit ${cite("epta", 20)}. Before you drown in engine includes, walk *The Book of Shaders* — uniforms ${cite("bos", 3)}, shaping functions ${cite("bos", 5)}, colors ${cite("bos", 6)}, shapes ${cite("bos", 7)}, patterns ${cite("bos", 9)}, then noise ${cite("bos", 11)}. Keep CBUFFER layouts SRP-Batcher friendly; ship look-dev as controlled masters with Mid-tier fallbacks.`,
    analogy:
      "Shader Graph is sous-vide — fast and safe; HLSL is a chef’s knife — sharper, easier to cut the frame budget. Book of Shaders is the cooking class before either.",
    workedExample:
      "Dissolve subgraph: noise, threshold, rim emissive. Expose Threshold/EdgeWidth only. Capture overdraw with/without heavy discard. Drill the same idea in Book of Shaders ch. 05–11 first if Graph feels magical.",
    checkQuestions: [
      {
        q: "Why limit shader keywords?",
        a: "Each keyword multiplies compiled variants and load/memory cost.",
      },
      {
        q: "Where should you learn fragment math gently before Unity includes?",
        a: "The Book of Shaders (ch. 00–07 drawing; 10–12 noise) — https://thebookofshaders.com/",
      },
    ],
  },
  {
    keys: ["vfx", "particle", "trail", "overdraw", "spawn", "emitter", "soft particles", "distortion", "niagara", "pooling", "shuriken"],
    title: "Real-time VFX Systems",
    reading: `Imagine confetti cannons in a school gym. Gorgeous — until the HVAC (fill-rate) screams. Particles spawn, simulate (age/velocity/color), and usually render as camera quads.

**Why TAs care.** Isolation beauty shots lie. Full-scene overdraw heatmaps tell the truth. Soft particles and distortion grab depth/scene color RTs — budget them.

**Level up.** Holistic’s sprite/atlas chapters are cousins of flipbook VFX discipline ${cite("hgd3", 153, 157)}. Designers care about **meaningful feedback**: Salen & Zimmerman’s meaningful play requires player actions map to discernable, integrated outcomes ${cite("rop", 33, 39)} — your hit sparks and telegraphs are part of that mapping. Hiwiller on randomness/fairness helps when noise and chance shape juice ${cite("gdp", 13, 28)}.`,
    analogy:
      "Particles are confetti cannons: gorgeous until the venue’s HVAC (fill-rate) gives out.",
    workedExample:
      "Muzzle flash: −60% particles, atlas flipbook, clamp sorting, overdraw heatmap in combat scene before/after.",
    checkQuestions: [
      {
        q: "What usually kills VFX frame time on mobile?",
        a: "Transparent overdraw/fill-rate, not spawn math alone.",
      },
    ],
  },
  {
    keys: ["light", "shadow", "probe", "exposure", "csm", "reflection", "direct/indirect", "color temp", "gi"],
    title: "Lighting & Shadows in Games",
    reading: `Imagine a music mix: more tracks (lights) are not better if the speakers (GPU) clip. Direct lights shade what they hit; shadows cost extra maps; probes/lightmaps fake bounce; reflection probes feed shiny materials.

**Why TAs care.** “One more realtime light” is a Mid-tier felony. Cascades buy near detail and spend far bandwidth.

**Level up.** Roda notes lighting/rendering/look-dev quickly become demanding coding environments for TAs ${cite("epta", 12)}. Holistic’s color chapter reminds emitted RGB/alpha is additive display light, not pigment ${cite("hgd3", 14, 16)} — useful when explaining HDR exposure to artists. Validate Low/Mid, not only Ultra heroes.`,
    analogy:
      "Lighting is a music mix: more tracks aren’t better if the speakers clip.",
    workedExample:
      "Night alley: 12 local lights vs baked+probe mood match. Compare ms; document recommended art workflow.",
    checkQuestions: [
      {
        q: "What does an extra shadow cascade typically cost?",
        a: "Additional shadow-map rendering plus memory/bandwidth for that split.",
      },
    ],
  },
  {
    keys: ["profil", "frame debugger", "budget", "cpu/gpu", "markers", "insights", "hypotheses", "optimization"],
    title: "Profiling & Performance Thinking",
    reading: `Imagine medicine: “I feel sick” is not a diagnosis. **Profiling** is labs before surgery. Form a hypothesis, capture evidence, change one variable, verify.

**Why TAs care.** “Feels faster” lies. Milliseconds and captures don’t.

**Level up.** Holistic’s optimization section lists concrete levers: fewer polys, backface culling, LOD, fog tricks, texture/billboard cheats ${cite("hgd3", 137, 146)}. CPU-bound = submit/threads busy; GPU-bound = fragment/bandwidth fire. Tools: Profiler, Frame Debugger, RenderDoc, PIX, Unreal Insights. Budgets are platform contracts (16.6 ms @ 60 FPS).`,
    analogy:
      "Profiling is medicine — symptoms aren’t diagnoses; labs before surgery.",
    workedExample:
      "32 ms GPU scene. Hypothesis: transparent VFX. Overdraw confirms. Cut particles + clamp soft particles → 19 ms. Attach captures to journal.",
    checkQuestions: [
      {
        q: "How do you tell CPU vs GPU bound?",
        a: "Compare thread timelines — who waits, who is solid busy.",
      },
    ],
  },
  {
    keys: ["editor", "assetdatabase", "editorwindow", "python", "csharp", "cli", "validators", "automation", "json", "c# for", "postprocessor"],
    title: "Tooling, Scripting & Validation",
    reading: `Imagine spellcheck that also refuses to let you email without a subject line. TA tools are spellcheck for assets: renamers, texture size enforcers, FBX validators, Markdown reports.

**Why TAs care.** Roda’s Rule #1 and MVP thinking stop you from gold-plating a one-off stadium crowd script ${cite("epta", 5, 6)}. Ask what/who/where/when before coding ${cite("epta", 5, 6)}.

**Level up.** Holistic’s scripting primer builds Unity fluency: logic, functions, variables, objects ${cite("hgd3", 27, 57)}. Roda maps languages (Python for DCC/glue, C# for Unity tools, HLSL for GPU) ${cite("epta", 18, 23)}. File + JSON skills are pipeline oxygen ${cite("epta", 303, 311)}. GUIs matter when other artists must feel accomplishment using your tool ${cite("epta", 350, 353)}. Regex saves naming chaos ${cite("epta", 464)}.

Never ship Editor code to players — asmdefs/folders enforce boundaries.`,
    analogy:
      "Validators are spellcheckers for assets — creativity stays, avoidable typos die.",
    workedExample:
      "Validator fails Prefabs using renderer.material, missing instancing flags, UI_ textures >2K. Markdown report + CI hook.",
    checkQuestions: [
      {
        q: "Why dry-run before mass renames?",
        a: "Prevents mass-breakage and builds artist trust.",
      },
      {
        q: "What is TA Programming Rule #1?",
        a: "If a task repeats more than twice, write a script (after checking time ROI) (Essential Programming for the Technical Artist, p. 5).",
      },
    ],
  },
  {
    keys: ["addressable", "catalog", "lfs", "git", "ci", "build", "headless", "pso", "content update"],
    title: "Packaging, Version Control & Builds",
    reading: `Imagine a theater where the best prop is locked in the wrong crate across town. **Git LFS**, Addressables/bundles, and CI are logistics so the right art reaches the right build.

**Why TAs care.** A wrong label is a “mysterious unload” bug. Unpinned packages are “works on my machine” disease.

**Level up.** Pipeline discipline from Roda’s role chapter applies here: path moves, versioned projects, and conditioning for verification ${cite("epta", 5, 7)}. Naming conventions (and PEP-style consistency habits) are social contracts that keep automation alive ${cite("epta", 445, 456)}. PSO/shader warming reduces first-draw hitching.`,
    analogy:
      "Packaging is logistics: the best prop in the wrong crate never reaches the stage.",
    workedExample:
      "Weapon skin kit → Addressables group → content update build → prove remote load in stripped player; document labels.",
    checkQuestions: [
      {
        q: "Why pin package versions?",
        a: "Keep SRP/tool APIs stable across team and CI.",
      },
    ],
  },
  {
    keys: ["houdini", "hda", "sops", "pcg", "procgen", "grammars", "dungeon", "tilemaps", "seeds", "procedural"],
    title: "Procedural Content & Houdini/PCG",
    reading: `Imagine a bakery robot with a recipe dial — not a flour tornado. **Procedural** tools generate variation under constraints: seeds, density, slope filters, nav clearance.

**Why TAs care.** Infinite chaos fails reviews. Deterministic seeds reproduce bugs. Export must still honor LODs and naming.

**Level up.** Roda calls out procedural world-building as a TA programming context ${cite("epta", 10)}. Holistic notes procedural generation can reshape assets even at runtime from player input ${cite("hgd3", 25, 26)}. Rules of Play’s emergence lens warns: simple rules can birth surprising (sometimes nasty) patterns ${cite("rop", 156, 165)}. Hiwiller celebrates elegant simplicity (Go) that still yields deep possibility ${cite("gdp", 1, 11)} — your HDA/PCG UX should feel that elegant, not like a 40-slider punishment.`,
    analogy:
      "Procgen is a bakery robot: adjustable recipes, not a blizzard of random dough.",
    workedExample:
      "HDA/PCG rubble scatter: density, slope filter, max instance budget; export counts into engine report.",
    checkQuestions: [
      {
        q: "Why care about seeds?",
        a: "Determinism reproduces bugs and art reviews.",
      },
    ],
  },
  {
    keys: ["unreal", "niagara", "blueprints", "data layers", "world", "nanite", "lumen"],
    title: "Unreal Engine Production Mentality",
    reading: `Imagine a skyscraper: even if you only decorate one lobby (your material), elevators and fire codes (Game/Render/RHI threads, Nanite/Lumen) still exist.

**Why TAs care.** Nanite isn’t free for every VFX mesh. Niagara is power with budgets. World Partition/Data Layers are streaming contracts.

**Level up.** Port *ideas* from Unity literacy (masters/instances, overdraw, validators), not menu muscle memory. Frame UE work with Rules of Play’s formal vs experiential systems: Content Browser hygiene is formal; artist feelings using your tool are experiential ${cite("rop", 50, 55)}.`,
    analogy:
      "UE is a skyscraper: floors (threads/systems) exist even if you only decorate one lobby.",
    workedExample:
      "Rebuild a Unity VFX lesson in Niagara; compare particle budgets; write parity notes.",
    checkQuestions: [
      {
        q: "Name one Nanite caveat for TAs.",
        a: "Not all meshes/effects are ideal Nanite candidates; WPO/VFX need careful evaluation.",
      },
    ],
  },
  {
    keys: ["portfolio", "case studies", "reel", "resume", "story", "star", "interview", "applications", "demo", "showreel", "networking"],
    title: "Portfolio, Storytelling & Interviews",
    reading: `Imagine a movie trailer plus director commentary. Beauty frames get attention; commentary gets you hired. TA portfolios must open with problem → constraints → actions → measurable results → captures.

**Why TAs care.** A dissolve shader without Mid-tier budgets reads student; the same dissolve with artist dials + ms saved reads production.

**Level up.** Meaningful play’s discernability/integration is a secret interview trick: show that your tool or VFX made action→outcome clearer ${cite("rop", 33, 39)}. Hiwiller’s “mechanics as message” reminds you your reel argues values — clarity, fairness, craft — not just fireworks ${cite("gdp", 67, 82)}. STAR stories train the mouth muscle.`,
    analogy:
      "Portfolio is trailer + director commentary — beauty gets views; commentary gets offers.",
    workedExample:
      "One-page case study: problem → capture → fix → ms saved → artist workflow for this month’s mini-project.",
    checkQuestions: [
      {
        q: "What should a TA case study include beyond pretty frames?",
        a: "Constraints, method, evidence (captures/numbers), and authoring impact.",
      },
    ],
  },
  {
    keys: ["qa", "docs", "samples", "gates", "quality", "caps", "results", "fixes"],
    title: "Quality Gates, Docs & Samples",
    reading: `Imagine airport security for assets — annoying until you remember the alternative. **Quality gates** are checks: naming, LODs, memory caps, no console errors. **Golden samples** teach faster than meetings.

**Why TAs care.** When a bug escapes, add a gate or a regression sample. Docs need correct *and* incorrect screenshots.

**Level up.** Tie gates to Roda’s pipeline expectations ${cite("epta", 7)}. Keep samples in VCS/CI like product code.`,
    analogy:
      "Gates are airport security for assets — friction that prevents disasters.",
    workedExample:
      "Golden Prop sample: LODs, materials, colliders, naming — checklist mirrors CI validators.",
    checkQuestions: [
      {
        q: "What makes a sample ‘golden’?",
        a: "It demonstrates the project standard end-to-end and is used as teaching/reference.",
      },
    ],
  },
  {
    keys: ["systems thinking", "meaningful play", "mechanics", "game design", "mda", "emergence", "magic circle", "randomness"],
    title: "Systems Thinking for TA ↔ Design Collaboration",
    reading: `Imagine tuning a pinball machine: change the flipper angle (your VFX/material/tool) and the *feeling* of the whole table shifts. That’s systems collaboration.

**Why TAs care.** You’re not “just making it pretty.” You author rules of sensation — juice, readability, fairness of noise, clarity of feedback.

**Level up.** **Meaningful play** needs action→outcome links that players can see and that matter to the larger game ${cite("rop", 33, 39)}. Frame work as systems: objects, attributes, relationships, environment ${cite("rop", 50, 55)}. The **magic circle** is the temporary “special space” of play ${cite("rop", 150, 155)} — UI/VFX wrongness pops players out of it. Emergence: simple interacting parts make surprising behavior ${cite("rop", 156, 165)}. Hiwiller on Go-like simplicity ${cite("gdp", 1, 11)} and fair randomness ${cite("gdp", 21, 28)} keeps prototyping tools honest.`,
    analogy:
      "You’re co-tuning a pinball table with design — one rubber hitch (shader/VFX) changes the whole ball language.",
    workedExample:
      "Sit with a designer: list three player actions this week’s VFX must make more discernable. Prototype, then playtest with one question: ‘Did you know that worked?’",
    checkQuestions: [
      {
        q: "What two qualities make play ‘meaningful’ in Salen & Zimmerman’s sense?",
        a: "Discernability (you can tell what happened) and integration (it matters to the larger game) (Rules of Play, pp. 33–39).",
      },
    ],
  },
];

/** Find the best matching primers for a list of topics. */
export function primersForTopics(topics: string[]): TopicPrimer[] {
  const hay = topics.map((t) => t.toLowerCase());
  const matched: TopicPrimer[] = [];
  for (const primer of topicPrimers) {
    const hit = primer.keys.some((key) =>
      hay.some((topic) => topic.includes(key) || key.includes(topic)),
    );
    if (hit) matched.push(primer);
  }
  return matched;
}

/** Fallback textbook section when no primer matches. */
export function synthesizeTopicReading(topic: string, weekTitle: string): TopicPrimer {
  return {
    keys: [topic.toLowerCase()],
    title: topic,
    reading: `Imagine you’re learning **${topic}** the way you’d learn a new sport drill for the team “${weekTitle}.” First you want the *feel* of the move — then the coaching language adults use on set.

**Why TAs care.** ${topic} sits at an art↔tech seam: visuals, authoring speed, and frame budgets share one bloodstream.

**Level up.** Study in three passes. Pass 1 — vocabulary: name the data, nodes, or settings. Pass 2 — causality: what breaks visually, on CPU/GPU, in memory, or in handoff when ${topic} is wrong? Pass 3 — leverage: what master, checklist, or validator prevents the defect team-wide?

Keep evidence: Frame Debugger / profiler captures, import screenshots, journal notes. Pair this chapter with the Syllabus “Further reading” shelf (Roda; de Byl Holistic 3rd ed.; Salen & Zimmerman; Hiwiller) for page-cited deep dives.`,
    analogy: `${topic} is like a single instrument in an orchestra — isolation practice matters, but only budgets and pipelines prove concert readiness.`,
    workedExample: `Intentionally break ${topic} in a tiny scene, capture the failure, repair with a checklist, and write five flashcards from surprises.`,
    checkQuestions: [
      {
        q: `What does ‘production-ready’ mean for ${topic}?`,
        a: "It meets visual intent within measured budgets and can be authored/validated repeatedly by the team.",
      },
      {
        q: `How would you teach ${topic} to a junior artist?`,
        a: "Show correct vs incorrect examples, the why (cost/quality), and a short checklist or tool.",
      },
    ],
  };
}
