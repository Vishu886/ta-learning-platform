/**
 * Textbook primers keyed by topic families.
 * Matched against week topic strings to assemble readable book chapters.
 */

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
    reading: `A Technical Artist (TA) is the production specialist who keeps art ships *feasible*. You are not “almost an artist” and not “almost an engineer.” You own the seams: how content is authored, validated, imported, rendered, profiled, and revised under budget.

In practice that means three concurrent jobs. First, **systems craft** — shaders, VFX graphs, material masters, LODs, impostors, lighting setups that artists can drive without breaking the frame. Second, **pipeline craft** — exporters, naming, import processors, validators, automations that convert tribal knowledge into repeatable process. Third, **communication craft** — translating art language into engine constraints and engineering language into art-safe dials.

Studying TA work is studying *failure modes*. Scale mismatches, unique materials exploding draw calls, transparent overdraw, shader variants multiplying load times, missing lightmap UVs — each is a predictable defect if you understand the pipeline. Your value is catching those defects early and designing tools so the team cannot silently ship them.`,
    analogy:
      "Think of a TA as both pit-crew chief and toolmaker: you tune the car, but you also redesign the garage so twenty cars can race every week.",
    workedExample:
      "A foliage set looks beautiful in a hero shot but tanks 40 FPS in open world. The TA doesn’t “optimize vaguely.” They capture Frame Debugger + Profiler, prove CPU batch cost from unique leaf materials, ship an instanced master + wind parameters, and document the budget (e.g. ≤120 batches in Mid quality for biome kit).",
    checkQuestions: [
      {
        q: "What three crafts does a TA typically combine?",
        a: "Systems (shaders/VFX/materials), pipeline (import/validate/tools), and communication (budgets & authoring).",
      },
      {
        q: "Why is ‘pretty hero shot’ insufficient proof of production readiness?",
        a: "Hero shots hide density, LOD transitions, overdraw, and CPU submit costs that appear only in real gameplay loads.",
      },
    ],
  },
  {
    keys: ["game pipelines", "pipelines overview", "asset-pipeline", "content browser"],
    title: "Content Pipelines End-to-End",
    reading: `A game content pipeline is the path from creative intent to pixels in a player’s frame. Sketch a pipeline as stages with contracts: DCC authoring → export (FBX/USD/glTF) → engine import → validation → packing/Addressables → runtime systems → player build.

Each stage has a **contract**. Example: “FBX must be Y-up, meters, apply transform, one mesh per renderable, materials mapped by name, UV0 non-overlapping for baking.” When a contract is informal, defects become opinions. When it is written and auto-checked, defects become compile-like errors.

TAs design the contracts, teach them, and often automate enforcement (AssetPostprocessor, Python validators, CI). Pipelines also include *people*: who publishes, who merges LFS, who owns master materials, what “ready for lighting” means. Treat rituals as part of the pipeline — a Friday art commit with a checklist is a process feature.`,
    analogy:
      "A pipeline is a kitchen pass: if tickets (assets) arrive missing allergens (LOD/UVs), service (the frame) collapses regardless of how talented the chef is.",
    workedExample:
      "Prop kit imports tiny or rotated. You add an Editor import post-process that enforces scale=1, rotates to engine-forward, renames SM_/M_, and writes a Markdown report of failures. Artists get a menu ‘Validate Selection’ before publishing.",
    checkQuestions: [
      {
        q: "What is a pipeline contract?",
        a: "An explicit rule between stages (e.g. scale, naming, UV rules) that can be validated automatically.",
      },
      {
        q: "Where should defects be caught ideally?",
        a: "As early as possible — at export/import time — not in final player profiling week.",
      },
    ],
  },
  {
    keys: ["engines map", "engine", "unity↔ue", "when to use"],
    title: "Engines as Production Platforms",
    reading: `An engine is not just a renderer; it is a content OS: assets, scenes, packaging, scripting, profiling, and platform backends. As a TA you must map which engine subsystem owns which cost: Prefabs vs Blueprints, Addressables vs Primary Asset labels, URP vs HDRP vs Deferred paths in UE, Niagara vs VFX Graph, PCG vs Houdini.

Choosing tools is a portfolio of constraints: team skills, target platforms, licensing, animation tech, networking, and hireability. Dual-engine literacy (Unity + Unreal) helps you interview and transfer ideas, but production work is usually deep in *one* engine’s package versions and gotchas.

Map concepts across engines without assuming 1:1 APIs: “Material Property Block” ≈ dynamic material instances with care; “SRP Batcher” ≈ shader compatibility + platform instancing; “Renderer Feature” ≈ custom pass injection. The skill is recognizing *cost centers*, not memorizing menu names.`,
    analogy:
      "Engines are different kitchens with different knives — omelettes (content) transfer as *ideas*, not as identical muscle memory.",
    workedExample:
      "You document a one-pager: URP mobile vs HDRP PC features your team will touch, packages pinned, forbidden APIs (\`renderer.material\`), and the Frame Debugger path for both engines.",
    checkQuestions: [
      {
        q: "Why isn’t engine literacy just learning menus?",
        a: "Because TA decisions hinge on cost centers and package/platform constraints that survive UI renames.",
      },
    ],
  },
  {
    keys: ["meshes", "pivots", "uvs", "normals", "lod", "fbx", "fbx scale"],
    title: "3D Asset Literacy for Games",
    reading: `Game meshes are runtime data structures, not sculptures. What the GPU sees is indices + attributes: positions, normals, tangents, vertex colors, UV sets. Art beauty can hide technical debt — n-gons that triangulate poorly, UV islands that explode lightmaps, mirrored UVs breaking tangent space, pivots at world origin making instancing and sockets painful, scale baked wrong so 1 unit ≠ 1 meter.

Normals define shading; tangents define normal-map orientation. Soft/hard edges alter vertex splits and thus vertex count. UV0 is typically your texture set; UV1 often lightmaps — overlapping UV1 is a classic baking defect. Pivots and orientation conventions differ by DCC and engine; pick one project-wide.

LODs reduce vertex/pixel cost with distance. Hand-authored or automated LODs must preserve silhouette and keep materials compatible with batching. Always inspect imports in-engine: read vertex counts, UV layouts, and whether materials became unique instances.`,
    analogy:
      "A mesh is a machine part: if the bolt holes (UVs/pivots) are wrong, the painted finish (textures) cannot save the assembly.",
    workedExample:
      "Critique a marketplace prop: 40k tris for a bottle, unique materials per label sticker, pivots at scene origin, UV1 broken. Write a report with pass/fail and import settings to fix.",
    checkQuestions: [
      {
        q: "Why do hard edges increase vertex count?",
        a: "They split vertices so different normals can exist at the same position.",
      },
      {
        q: "What typically lives in UV1 for baked GI workflows?",
        a: "Non-overlapping lightmap UVs with adequate padding.",
      },
    ],
  },
  {
    keys: ["albedo", "roughness", "metal", "pbr", "texture", "atlas", "mip", "astc", "bc"],
    title: "Texturing & PBR Authorship",
    reading: `Physically Based Rendering (PBR) separates *stuff properties* from *lighting*. Albedo/base color should contain no baked shadows or specular highlights. Metallic marks conductors vs dielectrics. Roughness controls microfacet spread — the dominant artistic dial after albedo. Ambient occlusion and height/displacement support contact and detail; normal maps encode surface slope in tangent space.

Authoring mistakes are visual *and* technical: albedo too dark forces giant lights; roughness inverted; metallic painted on dielectrics; normal maps in wrong space or with broken tangents; giant 4K textures on tiny props; missing mipmaps shimmering; wrong compression (DXT1 on alpha cutout edges; ignoring ASTC block size on mobile).

Texture memory is often the silent budget killer. Prefer atlases for atlasing-safe content, shared trim sheets, streaming/mip bias, and compression settings per platform. Document a naming + packing convention (ORM channels) so Shader Graph and UE materials stay consistent.`,
    analogy:
      "PBR maps are the ingredients label, not a photo of a finished meal under restaurant lighting.",
    workedExample:
      "Build a metal/paint prop set: albedo free of lighting, ORM packed, normal consistent with MikkTSpace, mobile ASTC 6×6 vs PC BC7 sizes documented in a table.",
    checkQuestions: [
      {
        q: "What should albedo not contain?",
        a: "Baked lighting, shadows, or specular highlights.",
      },
      {
        q: "Why pack ORM?",
        a: "Saves texture samples/slots and keeps occlusion, roughness, metal coherent across materials.",
      },
    ],
  },
  {
    keys: ["materials", "naming", "prefabs", "variants", "master", "parameters", "properties"],
    title: "Materials, Prefabs & Naming Discipline",
    reading: `Materials are GPU shader + parameter bindings. Unique material instances explode SetPass cost and break batching. Production style prefers **master materials / Shader Graph subgraphs** with curated parameters (ranges, enums, keywords used sparingly). Prefabs encapsulate reusable hierarchies; variants express controlled differences without forking everything.

Naming is automation fuel. Prefixes (\`SM_\`, \`M_\`, \`T_\`, \`VFX_\`, \`P_\`) let tools select, validate, and report. Inconsistent names make AssetDatabase scripts brittle and reviews slow. Treat naming as an API between humans and tools.

Expose artist parameters with intent: a “wear” 0–1 slider that drives multiple underlying maps beats twenty unbounded floats. Keywords/shader variants are expensive — every keyword can multiply compiled permutations. Prefer material property blocks or instance params that don’t break SRP Batcher compatibility.`,
    analogy:
      "Masters are recipes; instances are plated dishes — don’t invent a new kitchen for every plate.",
    workedExample:
      "Create a master surface with BaseColor, Roughness, Metallic, Normal, Wear, Detail intensity. Ship three instances and a Prefab variant kit that shares the master.",
    checkQuestions: [
      {
        q: "How do unique materials hurt runtime?",
        a: "They increase SetPass/batch breaks and memory, especially at scale.",
      },
    ],
  },
  {
    keys: ["draw", "batch", "gpu instancing", "srp batcher", "setpass"],
    title: "Draw Calls, Batches & Instancing",
    reading: `A draw call asks the GPU to draw a mesh with a given state. The expensive part is often **CPU/driver work** establishing that state — shader bind, constant buffers, textures — not the triangles alone. Engines report *batches* after combining eligible draws.

Static batching merges static geometry (memory tradeoff). Dynamic batching is limited and often a false friend. GPU instancing draws many copies sharing mesh/material with per-instance data. Unity’s SRP Batcher reduces SetPass cost when shaders share compatible CBUFFER layouts and materials aren’t breaking compatibility via unique keywords or incompatible properties.

Artists break batching by loving unique material instances, per-object textures, realtime toggles, and tiny non-instanced props. Measure with Frame Debugger / RenderDoc: look for same shader thrashing across hundreds of events. Fix content structure first; micro-optimizing a shader after 8k unique materials is rearranging deck chairs.`,
    analogy:
      "Each unique material is a different stamp at the passport counter — instancing is one stamp for a whole tour group.",
    workedExample:
      "Duplicate 500 rocks: unique materials → wall of draw events. Switch to GPU instancing + shared material → dramatic CPU frame win, verified in Profiler markers.",
    checkQuestions: [
      {
        q: "Is triangle count always the first bottleneck?",
        a: "No — CPU submit/batching often dominates before vertex/pixel limits.",
      },
    ],
  },
  {
    keys: ["forward", "deferred", "passes", "renderer", "urp asset", "renderer features"],
    title: "Forward, Deferred & Render Passes",
    reading: `Forward rendering shades objects while drawing geometry, often looping lights or using clustered/forward+ techniques. Deferred rendering writes opaque data into G-buffer textures, then lights in screen space. Deferred shines with many lights on opaque surfaces but struggles with MSAA and certain material diversity; bandwidth of G-buffers can hurt mobile/TBDR GPUs.

Know your pipeline asset: URP Renderer Features inject passes (outlines, custom post, blit). HDRP uses a Render Graph mindset — declare resources, let the graph cull unused passes. Transparent objects usually stay forward-ish and sorted; they blow fill-rate when full-screen.

As a TA you predict which features allocate RTs, whether they resolve every frame, and whether artists enabled expensive options globally. Always ask: “What textures exist mid-frame?” Frame Debugger answers that.`,
    analogy:
      "Forward cooks each plate as orders arrive; deferred prep mise-en-place (G-buffer) then sauces many lights at once — more prep space (bandwidth), faster when guests (lights) arrive in crowds.",
    workedExample:
      "Toggle a custom Renderer Feature outline; capture before/after memory and pass list. Document when the feature must be off on Mid mobile quality.",
    checkQuestions: [
      {
        q: "Name one deferred downside on mobile.",
        a: "G-buffer bandwidth / memory pressure on tile-based GPUs.",
      },
    ],
  },
  {
    keys: ["shader", "hlsl", "vert/frag", "cbuffer", "includes", "shader graph", "subgraph", "toon", "rims"],
    title: "Shaders: Graph, HLSL & Variants",
    reading: `Shaders are GPU programs. Vertex shaders transform and prepare interpolators; fragment shaders compute color and may discard pixels. Blend/ZWrite/Cull states define how results composite — many “shader bugs” are state bugs.

Shader Graph accelerates authoring with visual nodes and can export maintainable subgraphs for team reuse. HLSL (or USL/Custom Function nodes) unlocks loops, bit packing, and precise control. Constant buffers (CBUFFER) group properties; layout and instancing compatibility matter for SRP Batcher.

Look-dev often wants rims, toon steps, dissolve, distortion. Production wants those effects as *controlled* masters with keywords limited and fallbacks defined. Profile pixel cost: branching, texture samples, discard overdraw, and full-screen effects. Keep artist-facing knobs small and documented.`,
    analogy:
      "Shader Graph is a sous-vide machine — fast and safe; HLSL is a chef’s knife — sharper but you can cut yourself (and the frame budget).",
    workedExample:
      "Build a dissolve subgraph: noise sample, threshold, rim color, emissive edge. Expose Threshold/EdgeWidth only. Capture overdraw with and without discard-heavy settings.",
    checkQuestions: [
      {
        q: "Why limit shader keywords?",
        a: "Each keyword multiplies compiled variants and load time/memory.",
      },
    ],
  },
  {
    keys: ["vfx", "particle", "trail", "overdraw", "spawn", "emitter", "soft particles", "distortion", "niagara", "pooling"],
    title: "Real-time VFX Systems",
    reading: `VFX systems spawn particles, simulate attributes (age, velocity, color), and render usually as camera-facing quads or meshes. Cost piles up via particle count, simulation frequency, sort, and especially **overdraw** — transparent layers painted atop each other.

Soft particles fade near opaque depth; distortion often needs a grabbed scene color RT — both have budgets. Trails and ribbons shred batching if every shot is unique. Pool/reuse systems; prefer GPU events (VFX Graph / Niagara) when CPU particle management chokes.

TA craft is authorable libraries: shared flipbooks, consistent sorting priority layers, documented max particles per mid-tier GPU, and capture-based reviews. “Looks cool in isolation” is not a ship gate — full-scene overdraw heatmaps are.`,
    analogy:
      "Particles are confetti cannons: gorgeous until the venue’s HVAC (fill-rate) gives out.",
    workedExample:
      "Rebuild a muzzle flash: cut particle count 60%, atlas the flipbook, clamp sorting, measure overdraw heatmap before/after in a combat scenario.",
    checkQuestions: [
      {
        q: "What usually kills VFX frame time on mobile?",
        a: "Transparent overdraw / fill-rate, not clever spawn math alone.",
      },
    ],
  },
  {
    keys: ["light", "shadow", "probe", "exposure", "csm", "reflection", "direct/indirect", "color temp", "gi"],
    title: "Lighting & Shadows in Games",
    reading: `Direct lights shade what they hit; shadows via shadow maps cost extra draws and bandwidth. Cascaded shadow maps (CSM) split distance ranges — beautiful near detail, expensive far cascades. Indirect light approximates bounce (probes, lightmaps, Lumen/SSGI variants). Reflection probes capture environment for shiny materials — update modes matter online.

Exposure and color temperature shape mood but can hide albedo mistakes. Probe volumes / lightmaps require UV literacy and baking discipline. Artists adding “just one more realtime light” can thrash mobile.

TA lighting work is budgets: max realtime lights affecting a player, shadow resolution tiers, probe density rules, and when to bake vs realtime. Always validate Mid and Low quality, not only Ultra hero shots.`,
    analogy:
      "Lighting is a music mix: more tracks (lights) aren’t better if the speakers (GPU bandwidth) clip.",
    workedExample:
      "Capture a night alley with 12 local lights vs a baked+probe setup matching mood. Compare ms and document the recommended art workflow.",
    checkQuestions: [
      {
        q: "What does an extra cascade typically cost?",
        a: "Additional shadow map rendering and memory/bandwidth for that split.",
      },
    ],
  },
  {
    keys: ["profil", "frame debugger", "budget", "cpu/gpu", "markers", "insights", "hypotheses"],
    title: "Profiling & Performance Thinking",
    reading: `Profiling is a scientific loop: form a hypothesis, capture evidence, change one variable, verify. CPU-bound frames show game/render thread busy while GPU waits. GPU-bound frames show high GPU time with CPU idle bubbles. Fill-rate, bandwidth, vertex, and ALU bottlenecks need different fixes.

Tools: Unity Profiler + Frame Debugger, RenderDoc, PIX, NSight, Unreal Insights. Markers make captures readable — instrument TA tools and runtime systems. Budgets are platform contracts (e.g. 16.6 ms for 60 FPS): allocate slices to opaque, shadows, VFX, UI, post.

Never optimize without a baseline capture saved in your learning journal. “Feels faster” lies; milliseconds don’t.`,
    analogy:
      "Profiling is medicine — symptoms (low FPS) are not diagnoses; labs (captures) before surgery (content changes).",
    workedExample:
      "Scene at 32 ms GPU. Hypothesis: transparent VFX. Overdraw view confirms. Reduce particles and clamp soft-particle feature → 19 ms. Attach before/after captures to portfolio notes.",
    checkQuestions: [
      {
        q: "How do you distinguish CPU vs GPU bound?",
        a: "Compare thread timelines — which side has idle wait vs solid busy work.",
      },
    ],
  },
  {
    keys: ["editor", "assetdatabase", "editorwindow", "python", "csharp", "cli", "validators", "automation", "json"],
    title: "Tooling, Scripting & Validation",
    reading: `TA leverage often looks like boring tools: batch renamers, texture size enforcers, FBX validators, material cleanups, Markdown reports. In Unity, Editor scripting (\`MenuItem\`, \`EditorWindow\`, \`AssetDatabase\`, \`SerializedObject\`) keeps changes undo-safe. Python (DCC, Houdini, build scripts) glues filesystems and exporters. CI headless runs catch drift.

Good tools have dry-run modes, clear errors, and don’t require reading source to use. Emit reports humans can paste into PRs. Prefer data-driven rules (JSON/YAML configs) over hardcoded paths.

Never ship Editor code into players — asmdefs and folders enforce boundaries. Measure whether a tool saved hours; if artists bypass it, UX failed.`,
    analogy:
      "Validators are spellcheckers for assets — creativity stays, avoidable typos die.",
    workedExample:
      "Write a validator that fails Prefabs with \`renderer.material\` usage, unique missing GPU instancing flags, and textures >2K on \`UI_\` prefixes. Output Markdown; wire into CI.",
    checkQuestions: [
      {
        q: "Why dry-run before applying renames?",
        a: "Prevents mass-breakage and builds artist trust.",
      },
    ],
  },
  {
    keys: ["addressable", "catalog", "lfs", "git", "ci", "packages", "build", "headless", "pso"],
    title: "Packaging, Version Control & Builds",
    reading: `Games are huge binaries. Git LFS stores large assets; locking policies prevent merge hell. Addressables / asset bundles / primary assets define load graphs and memory residency. Catalogs and labels are packaging APIs shared with gameplay.

CI builds catch import errors and shader compilation issues when headless editors run. PSO/shader warming reduces hitching on first draws. Package Manager pinning prevents “works on my machine” package graph rot.

TAs coordinate .gitattributes, max texture sizes in import, and which folder is addressable. A broken Addressables label is a runtime bug reported as a mysterious unload.`,
    analogy:
      "Packaging is logistics: the best prop in the wrong crate never reaches the stage.",
    workedExample:
      "Move a weapon skin kit into an Addressables group, build content update, prove remote load in a stripped player, document label conventions.",
    checkQuestions: [
      {
        q: "Why pin package versions?",
        a: "To keep SRP/tool APIs stable across the team and CI.",
      },
    ],
  },
  {
    keys: ["houdini", "hda", "sops", "pcg", "procgen", "grammars", "dungeon", "tilemaps", "seeds"],
    title: "Procedural Content & Houdini/PCG",
    reading: `Procedural tools generate variation under constraints: tile grammars, dungeon graphs, foliage scattering, ruin kits. Houdini HDAs encapsulate SOP networks as artist tools; Unreal PCG graphs bring scattering and rules into engine. Seeds and parameters must be deterministic for bug repro.

Production proceduralism is not infinite chaos — it is controlled randomness with validation gates (navmesh clearance, budget polycounts, no intersecting colliders). Export pipelines to engine must still honor naming and LODs.

Portfolio-worthy procgen shows constraints, before/after budgets, and artist UX of the tool — not only a cool gif.`,
    analogy:
      "Procgen is a bakery robot: adjustable recipes, not a blizzard of random dough.",
    workedExample:
      "HDA or PCG graph that scatters rubble with density, slope filter, and max instance budget; export/report counts into engine.",
    checkQuestions: [
      {
        q: "Why care about seeds?",
        a: "Determinism lets you reproduce bugs and art reviews.",
      },
    ],
  },
  {
    keys: ["unreal", "niagara", "blueprints", "data layers", "world"],
    title: "Unreal Engine Production Mentality",
    reading: `Unreal separates Game Thread, Render Thread, and RHI concerns. Nanite/Lumen change LOD and GI assumptions — know when Nanite isn’t free (VFX meshes, world position offsets). Niagara is the VFX powerhouse; materials use a node graph with instances and layers. World Partition / Data Layers manage large worlds.

Content Browser hygiene, redirectors, and validation play the same role as Addressables discipline in Unity. Profile with Unreal Insights and GPU visualizers. Port ideas, not assumptions, from Unity experience.`,
    analogy:
      "UE is a skyscraper: floors (threads/systems) exist even if you only decorate one lobby (your material).",
    workedExample:
      "Rebuild a Unity VFX lesson in Niagara; compare particle budgets and document feature parity notes.",
    checkQuestions: [
      {
        q: "Name one Nanite caveat for TAs.",
        a: "Not all meshes/effects are ideal Nanite candidates; WPO/VFX need careful evaluation.",
      },
    ],
  },
  {
    keys: ["portfolio", "case studies", "reel", "resume", "story", "star", "interview", "applications", "demo"],
    title: "Portfolio, Storytelling & Interviews",
    reading: `Hiring managers skim. Your portfolio must open with clarity: role, problem, constraints, your actions, measurable results, and visuals (captures, gif, diagrams). STAR stories (Situation, Task, Action, Result) train interview answers. Case studies beat orphan screenshots.

Show TA taste: budgets, Frame Debugger excerpts, tool UIs, before/after. A shader without constraints reads as student work; a shader with Mid-tier mobile targets and artist parameters reads as production.

Interview prep is deliberate practice: speak aloud, whiteboard pipelines, critique meshes, reason about overdraw. Keep a brag document of shipped fixes with numbers.`,
    analogy:
      "Portfolio is a trailer + director commentary — beauty frames get attention; commentary gets you hired.",
    workedExample:
      "Write a one-page case study for one mini-project this month with problem → capture → fix → ms saved → artist workflow.",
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
    reading: `Quality gates are explicit checks before content advances (naming OK, LODs present, memory under X, no console errors). Docs and sample scenes teach artists faster than meetings. Living sample content — “the golden Prefab” — prevents inverted teaching.

Write docs with screenshots of *correct* and *incorrect*. Keep samples under version control and CI. When a bug escapes, add a gate or a sample regression.`,
    analogy:
      "Gates are airport security for assets — annoying until you remember the alternative.",
    workedExample:
      "Create a ‘Golden Prop’ sample: LODs, materials, colliders, naming — and a checklist that mirrors CI validators.",
    checkQuestions: [
      {
        q: "What makes a sample ‘golden’?",
        a: "It demonstrates the project standard end-to-end and is used as a teaching/reference asset.",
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
    reading: `This chapter focuses on **${topic}** in the context of “${weekTitle}.”

As a Technical Artist, treat ${topic} as both a *craft skill* and a *production risk*. Start by defining what “correct” looks like on your target platform and quality tier. Then identify the common defect modes: wrong authoring assumptions, missing validation, silent performance cost, and handoff gaps between art and engineering.

Study ${topic} in three passes. Pass 1 — vocabulary: name the data, nodes, or settings involved. Pass 2 — causality: what breaks when ${topic} is wrong (visuals, CPU, GPU, memory, workflow)? Pass 3 — leverage: what tool, master asset, or checklist would prevent the defect team-wide?

Keep evidence: Frame Debugger / profiler captures, import settings screenshots, and a short journal note of what surprised you. That evidence becomes portfolio material and interview answers.`,
    analogy: `${topic} is like a single instrument in an orchestra — isolated practice matters, but only ensemble constraints (budgets, pipelines) prove you’re ready for a concert (ship).`,
    workedExample: `Pick one small scene. Intentionally break ${topic}, capture the failure, repair it with a documented checklist, and write five flashcards from the mistakes.`,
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
