import type { KnowledgeNoteInput } from "./types";
import { enrichNote } from "./enrich";

const knowledgeNotesRaw: KnowledgeNoteInput[] = [
  {
    id: "kn-rendering-pipeline",
    folder: "Rendering",
    title: "Rendering Pipeline",
    beginner: `Imagine turning a 3D Lego set + stickers + lights into a finished photo — that’s the **rendering pipeline**. CPU prepares draw commands → GPU transforms vertices → rasterizes triangles → shades pixels → framebuffer.

**Why TAs care.** Two clocks matter: CPU prep time and GPU execute time. Slow either one and FPS dies.

In games you care about two clocks: **CPU time** preparing work, and **GPU time** executing it. A Technical Artist learns the pipeline so they can predict why something is slow, broken, or visually wrong. Holistic describes the engine’s Graphics manager spinning inside a main loop with physics/input siblings *(Holistic Game Development with Unity, 3rd ed., pp. 17–18)*.`,
    intermediate: `Modern engines split work into stages: **culling**, **shadow maps**, **opaque G-buffer or forward shading**, **transparent sorting**, **post-process**. URP typically uses a **forward(+)** path; HDRP leans **deferred** for opaque.

Key TA levers: reduce **draw calls** (batching/instancing/SRP Batcher), reduce **overdraw** (especially transparent VFX), reduce **shader ALU / texture samples**, and keep **bandwidth** sane (format, resolution, MSAA). Optimization cousins in Holistic include poly reduction, backface culling, and LODs *(Holistic Game Development with Unity, 3rd ed., pp. 137–140)*.`,
    advanced: `Know your target's **RB** / Render Graph (Unity) or RDG (Unreal): passes declare resources, the graph culls unused work. Custom passes insert before/after opaque or post. Parallelism matters: Async Compute can overlap with graphics on consoles; watch resource hazards.

When debugging: Frame Debugger / RenderDoc / PIX / NSight — identify unexpected passes, redundant resolves, and bandwidth spikes from large RTs.`,
    diagram: `CPU Submit → Cull → Shadows → Opaque → Sky → Transparent → Post → Present`,
    interviewQuestions: [
      "Explain forward vs deferred shading and when each wins.",
      "What is overdraw and how do you measure it?",
      "How does a Render Graph help with pass culling?",
    ],
    examples: [
      "Transparent particle fullscreen quads spike fill-rate on mobile.",
      "MSAA resolves are expensive; sometimes FXAA/TAA is cheaper.",
    ],
    tags: ["rendering", "gpu", "pipeline", "fundamentals"],
  },
  {
    id: "kn-gpu",
    folder: "Hardware",
    title: "GPU",
    beginner: `The **GPU** is a massively parallel processor optimized for the same operation on many pixels/vertices. It likes wide SIMD work and hates divergent branches and tiny draw calls that underfill warps/wavefronts.`,
    intermediate: `Think in **ALU** (math), **texture units**, **ROP/blend**, and **memory bandwidth**. Bottleneck can be any of these. Occupancy drops if you use too many registers or shared memory. Branching within a warp causes **divergence** — both sides may execute.`,
    advanced: `Platform nuance: mobile tilers (TBDR) vs desktop Immediate Mode. On tilers, resolve/bandwidth to system memory is critical; large G-buffers hurt. Console GPUs expose async compute queues — schedule carefully to avoid starving graphics.`,
    diagram: `Vertex Shader → Rasterizer → Pixel/Fragment Shader → ROP → Memory`,
    interviewQuestions: [
      "What is wavefront/warp divergence?",
      "Why can more shader ALU still be fine if you are bandwidth-bound?",
    ],
    examples: [
      "A huge unbatched UI mesh: GPU idle waiting on CPU submit.",
      "4K fullscreen blur: bandwidth bound more than ALU.",
    ],
    tags: ["gpu", "hardware", "performance"],
  },
  {
    id: "kn-cpu",
    folder: "Hardware",
    title: "CPU",
    beginner: `The **CPU** orchestrates the game: gameplay, animation, physics, culling, and building GPU command buffers. If the CPU is busy, the GPU may wait — resulting in low GPU utilization but still low FPS.`,
    intermediate: `Unity: main thread + jobs. Costly TA-related CPU work includes Mesh.Combine, MaterialPropertyBlock misuse, Animator overhead, and per-object SetPass breaks. Unreal: Game Thread vs Render Thread vs RHI Thread — stalls show as bubbles in Unreal Insights.`,
    advanced: `Aim for **multithreading** of cull/skin/particle simulate where APIs allow. Prefer Burst/Jobs (Unity) or parallel for/ tasks (UE). Avoid sync readbacks (\`GetPixels\`, \`AsyncGPUReadback\` wait) on the hot path.`,
    diagram: `Game Thread → Render Thread → RHI / Gfx Device → GPU`,
    interviewQuestions: [
      "How do you tell CPU-bound vs GPU-bound from a profiler?",
      "What is a render thread stall?",
    ],
    examples: [
      "10k individual MeshRenderers without batching → CPU bound.",
      "Forced pixel readback for gameplay → multi-frame stall.",
    ],
    tags: ["cpu", "profiling", "threads"],
  },
  {
    id: "kn-draw-calls",
    folder: "Optimization",
    title: "Draw Calls",
    beginner: `Imagine a passport stamp line. A **draw call** is one “please draw this mesh with this state” request. Too many unique stamps (materials) and the line (CPU/driver) dies — even if triangles are cheap.

Same mesh+material repeated is cheaper if batched or instanced. Artists often create unique materials without realizing they bought a new stamp each time.`,
    intermediate: `State changes (material, shader pass, textures) cause **SetPass** costs. Unity: Static Batching, Dynamic Batching (limited), GPU Instancing, SRP Batcher. Unreal: ISMs/HISMs, merge actors carefully, auto-instancing.

Atlases and shared textures are content-side batching helpers *(Holistic Game Development with Unity, 3rd ed., pp. 153–157)*. Scripting Rule #1 from Roda applies: if you fix the same unique-material mess twice, automate the audit *(Essential Programming for the Technical Artist, p. 5)*.`,
    advanced: `Measure **batches** vs raw draw calls. SRP Batcher cares about compatible shader variants and CBUFFER layouts. Breaking batching via unique materials per object is a classic art-pipeline failure.`,
    diagram: `Many unique materials → many SetPass → high CPU cost`,
    interviewQuestions: [
      "Difference between draw call and batch?",
      "How does GPU instancing reduce CPU cost?",
    ],
    examples: [
      "100 rocks each with unique material instance params that break SRP Batcher.",
      "Foliage with GPU instancing: one draw for thousands of instances.",
    ],
    tags: ["drawcalls", "batching", "optimization"],
  },
  {
    id: "kn-batching",
    folder: "Optimization",
    title: "Batching",
    beginner: `**Batching** combines compatible draws so the CPU submits less work. Static batching merges static meshes; instancing draws many copies with one call; SRP Batcher reduces setpass cost without merging meshes.`,
    intermediate: `Rules of thumb: shared materials, same shader keywords, avoid unique Material instances when a MaterialPropertyBlock or instanced properties suffice. Lightmap UVs / static flags affect static batching eligibility.`,
    advanced: `Know failure modes: negative scale, different lightmap indexes, multi-pass shaders, and GPU instancing disabled. Always validate with Frame Debugger — theory ≠ reality.`,
    diagram: `Same Material + Compatible Shader → SRP Batcher / Instancing wins`,
    interviewQuestions: [
      "When would you prefer instancing over static batching?",
      "What breaks the SRP Batcher?",
    ],
    examples: [
      "Tree forest: ISM/HISM in UE vs GPU instancing in Unity.",
      "UI canvas batches ruined by interleaving different materials.",
    ],
    tags: ["batching", "srp-batcher", "instancing"],
  },
  {
    id: "kn-meshes",
    folder: "Assets",
    title: "Meshes",
    beginner: `Imagine wire LEGO instructions: a **mesh** stores vertices (position, normal, UV, color, bone weights) and triangle indices. LODs are simpler brick versions swapped by distance.

**Why TAs care.** Wrong pivots break sockets; overlapping UV1 burns lightmaps; hard edges split verts and inflate counts. Holistic defines mesh polycount as a real cost knob *(Holistic Game Development with Unity, 3rd ed., ~Ch. 1–2; polygons/normals pp. 91–94)*.`,
    intermediate: `Author clean topology for deformation; reserve UV1 for lightmaps (no overlaps, good packing). Soft vs hard edges split vertices (normal seams). Skinned meshes cost extra CPU/GPU skinning. UV mapping sticks images onto corners *(Holistic Game Development with Unity, 3rd ed., pp. 13–14)*. LOD swaps are a classic optimize-game-space lever *(pp. 138–140)*.`,
    advanced: `Vertex compression, meshlets/Nanite (UE5), and impostors. Nanite changes the LOD conversation for static geo; still avoid over-triangulating animated characters. Watch 16-bit vs 32-bit index buffers.`,
    diagram: `Vertex Buffer + Index Buffer → Input Assembler`,
    interviewQuestions: [
      "Why do hard edges increase vertex count?",
      "What is UV1 used for in lightmapped workflows?",
    ],
    examples: [
      "Character with 8 UV seams doubles some edge vertices.",
      "LOD group: 10k → 4k → 1k tris with careful silhouette preserve.",
    ],
    tags: ["meshes", "lod", "assets"],
  },
  {
    id: "kn-materials",
    folder: "Assets",
    title: "Materials",
    beginner: `A **material** binds a shader to textures and parameters (albedo, roughness, normal). Artists tweak material instances; TAs design masters so instances stay cheap and consistent.`,
    intermediate: `PBR metal/rough or specular workflows. Pack maps (ORM). Prefer **instances** over duplicated masters. Static switches (UE) or shader keywords (Unity) strip unused features but explode variants if overused.`,
    advanced: `Shader permutation budgets, material layering (layered materials / UDIM carefully), substrate (UE5 experimental paths), and sorting translucent materials. Always expose only artist-safe parameters.`,
    diagram: `Master Material → Material Instance → Drawn Mesh`,
    interviewQuestions: [
      "Why avoid unique materials per prop?",
      "What is an ORM/MAOS packed texture?",
    ],
    examples: [
      "One master wood material, 20 instances with color/roughness tweaks.",
      "Keyword spam creating hundreds of URP shader variants.",
    ],
    tags: ["materials", "pbr", "shaders"],
  },
  {
    id: "kn-lighting",
    folder: "Rendering",
    title: "Lighting",
    beginner: `**Lighting** computes how surfaces respond to lights. Direct lights (directional, point, spot) plus ambient/GI. Good lighting sells mood more than raw polycount.`,
    intermediate: `Realtime vs baked. Lightmaps store bounced lighting on static geo; light probes / Adaptive Probe Volumes (Unity) / Lumen (UE) transfer IR onto dynamics. Exposure/tonemapping affect perceived intensity.`,
    advanced: `Physical units (HDRP/UE), IES profiles, light layers/channels, mixed lighting modes, and specular occlusion. Budget shadow-casting lights tightly — each cascades or atlas cost is real.`,
    diagram: `Direct + Indirect (GI) → Shading → Tonemap → Display`,
    interviewQuestions: [
      "Baked vs realtime GI tradeoffs?",
      "What are light probes for?",
    ],
    examples: [
      "Horror corridor: single practical key + small fill + volumetric fog.",
      "Outdoor: directional + baked skylight + reflection probes.",
    ],
    tags: ["lighting", "gi", "mood"],
  },
  {
    id: "kn-shadows",
    folder: "Rendering",
    title: "Shadows",
    beginner: `**Shadows** are often rendered by drawing scene depth from the light's view into a **shadow map**, then comparing depths when shading the main view.`,
    intermediate: `Cascaded Shadow Maps (CSM) for directional lights. Resolution, cascade count, and bias (depth/normal) trade quality vs acne/peter-panning. Spot/point lights use other atlas layouts.`,
    advanced: `Contact shadows, virtual shadow maps (UE5), cache cascades for statics, and screen-space shadows. Filter quality (PCF/PCSS) costs ALU. Transparent receivers often special-case.`,
    diagram: `Light View Depth → Shadow Map → Compare in Main Pass`,
    interviewQuestions: [
      "What causes shadow acne and how do you mitigate it?",
      "Why do cascaded shadows exist?",
    ],
    examples: [
      "Acne on stairs fixed with depth bias + slope-scale bias.",
      "Mobile: single cascade + lower res atlas.",
    ],
    tags: ["shadows", "csm", "rendering"],
  },
  {
    id: "kn-texture-compression",
    folder: "Assets",
    title: "Texture Compression",
    beginner: `Textures are **compressed** on GPU formats (DXT/BC, ASTC, ETC2) to reduce memory and bandwidth. Always generate **mipmaps** unless you have a specific reason not to.`,
    intermediate: `Choose format by channel needs: BC7 high quality color, BC5 normals, ASTC on mobile with block size tradeoffs. Crunch/OTC reduces download size but not runtime GPU memory the same way.`,
    advanced: `Platform overrides in Unity/Unreal importers. Watch sRGB vs linear on data maps. Virtual texturing / sparse textures for huge worlds. Streaming mip budgets prevent VRAM spikes.`,
    diagram: `Source PNG → Platform Compress → GPU Memory + Mips`,
    interviewQuestions: [
      "Does crunch compression reduce VRAM?",
      "Which format for normal maps on PC?",
    ],
    examples: [
      "Albedo BC7 sRGB; Mask BC7 or BC4/5 linear.",
      "ASTC 6x6 vs 4x4 on Android quality/memory trade.",
    ],
    tags: ["textures", "compression", "memory"],
  },
  {
    id: "kn-memory",
    folder: "Optimization",
    title: "Memory",
    beginner: `Games have **RAM** (CPU) and **VRAM** (GPU). Textures and render targets dominate GPU memory. Spikes cause hitching, stutters, or crashes on consoles/mobile.`,
    intermediate: `Track texture residency, mesh memory, audio, and GC allocations (C#). Unity Memory Profiler / Unreal MemReport. Stream mips and unload Addressables/bundles carefully.`,
    advanced: `Fragmentation, residency graphs, budget tables per platform (e.g., 512MB texture budget). Avoid duplicate imported assets and unused shader variants bloating player builds.`,
    diagram: `CPU RAM ↔ Streaming ↔ GPU VRAM (Textures, RTs, Buffers)`,
    interviewQuestions: [
      "How do you find a texture memory leak?",
      "What is mipmap streaming?",
    ],
    examples: [
      "UI atlas left uncompressed at 4K → VRAM spike.",
      "Addressables not released after level unload.",
    ],
    tags: ["memory", "vram", "profiling"],
  },
  {
    id: "kn-shader-graph",
    folder: "Shaders",
    title: "Shader Graph",
    beginner: `**Shader Graph** (Unity) is a node-based way to author shaders without writing full HLSL. Great for look-dev speed and artist collaboration.`,
    intermediate: `Master **subgraphs**, Blackboard properties, keywords, and Stack Lit / Lit targets for URP/HDRP. Prefer subgraphs for fresnel, dissolve, wind. Know precision (half/float) and platform caps.`,
    advanced: `Custom Function nodes call HLSL includes. Watch generated variant count. Production graphs need naming, comments, and exposed ranges. Complex graphs can be harder to optimize than hand-written HLSL.`,
    diagram: `Properties → Nodes → Master Stack → Passes`,
    interviewQuestions: [
      "When do you drop from Shader Graph to HLSL?",
      "What is a subgraph good for?",
    ],
    examples: [
      "Shared Fresnel subgraph reused by 12 materials.",
      "Custom Function sampling a curated noise include.",
    ],
    tags: ["shader-graph", "unity", "lookdev"],
  },
  {
    id: "kn-hlsl",
    folder: "Shaders",
    title: "HLSL",
    beginner: `**HLSL** (High Level Shading Language) is the shading language used by Unity (with platform translation) and DirectX. You write vertex and fragment (pixel) functions that run on the GPU.`,
    intermediate: `Structures for attributes/varyings, texture sampling, lighting includes (URP \`Lighting.hlsl\`), and multi_compile keywords. Understand clip space, NDC, and tangent space normals.`,
    advanced: `UBOs/CBUFFERs layout, SRP Batcher compatibility, derivative instructions (ddx/ddy), wave intrinsics, and numerical stability. Write includes that Graph Custom Functions can call.`,
    diagram: `appdata → vert → v2f → frag → SV_Target`,
    interviewQuestions: [
      "What does TRANSFORM_TEX do?",
      "Why can ddx/ddy break inside dynamic branches?",
    ],
    examples: [
      "Dissolve by clipping noise in fragment with edge color lerp.",
      "Outline inverted hull in a separate LightMode pass.",
    ],
    tags: ["hlsl", "shaders", "unity"],
  },
  {
    id: "kn-compute-shader",
    folder: "Shaders",
    title: "Compute Shader",
    beginner: `A **compute shader** runs general-purpose GPU programs in thread groups — not tied to triangles. Useful for particle sims, blurs, culling, and tools.`,
    intermediate: `Declare \`RWTexture2D\` / \`RWStructuredBuffer\`, set \`numthreads\`, dispatch from C#/\`CommandBuffer\`. Synchronize with barriers; never race writes. Prefer power-of-two friendly sizes.`,
    advanced: `Groupshared memory for tiled algorithms, indirect dispatch, async compute queues, and packing structs for alignment. Debug with RenderDoc UAV inspection.`,
    diagram: `Dispatch(X,Y,Z) → Thread Groups → Threads read/write buffers`,
    interviewQuestions: [
      "When is compute better than a full-screen pixel shader?",
      "What is groupshared memory for?",
    ],
    examples: [
      "Mip generation / downsample chain.",
      "GPU particle update into AppendStructuredBuffer.",
    ],
    tags: ["compute", "gpu", "tools"],
  },
  {
    id: "kn-render-texture",
    folder: "Rendering",
    title: "Render Texture",
    beginner: `A **Render Texture (RT)** is an image the GPU can render into, then sample later — mirrors, minimaps, water refraction buffers, shadow maps.`,
    intermediate: `Match format/resolution to need (HDR vs LDR, depth). Temporary RTs (\`RenderTexture.GetTemporary\` / Render Graph handles) reduce spikes. Always release or let the graph manage lifetime.`,
    advanced: `MSAA resolves, UAV-capable formats for compute, persistent RTs for feedback effects, and bandwidth cost of ping-pong blurs. Mobile: prefer smaller RTs and fewer resolves.`,
    diagram: `Camera/Pass → RenderTexture → Sample as Texture later`,
    interviewQuestions: [
      "Why are fullscreen RTs expensive on mobile?",
      "How do you avoid RT leaks in Unity?",
    ],
    examples: [
      "Planar reflection RT at half res.",
      "Ripple simulation ping-pong RTs.",
    ],
    tags: ["render-texture", "post", "bandwidth"],
  },
  {
    id: "kn-urp",
    folder: "Unity",
    title: "URP",
    beginner: `**URP** (Universal Render Pipeline) is Unity's scalable SRP for mobile to console/PC. Most indie and many mid-core games use it.`,
    intermediate: `Renderer Features inject passes. Quality tiers via URP Asset. Forward Renderer defaults; Deferred optional. Shader Graph targets Universal. 2D Renderer exists for lights/sprites.`,
    advanced: `Render Graph adoption, Native Render Pass on TBDR, intermediate texture settings, and custom Lighting/Decal paths. Keep shader variant stripping aggressive in builds.`,
    diagram: `URP Asset → Renderer → Renderer Features → Camera Stack`,
    interviewQuestions: [
      "URP vs Built-in vs HDRP — how do you choose?",
      "What is a Renderer Feature?",
    ],
    examples: [
      "Outline Renderer Feature after opaques.",
      "Camera stacking for FPS weapon FOV.",
    ],
    tags: ["urp", "unity", "srp"],
  },
  {
    id: "kn-hdrp",
    folder: "Unity",
    title: "HDRP",
    beginner: `**HDRP** is Unity's high-fidelity pipeline for high-end PC/console — physical lighting units, volumetrics, advanced materials.`,
    intermediate: `Frame Settings per camera, Diffusion profiles for SSS, StackLit/Hair/Eye, Volumetric Fog/Clouds, Decals. Requires stricter content discipline (units in meters, lux).`,
    advanced: `Custom Passes, Ray Tracing / Path Tracing for offline looks, Water system, and GPU residency. Heavier defaults — always profile; HDRP is not free visually or computationally.`,
    diagram: `HDRP Asset → Frame Settings → Deferred Opaque → Post`,
    interviewQuestions: [
      "When is HDRP the wrong choice?",
      "What are physical light units for?",
    ],
    examples: [
      "Archviz with lux-accurate interior probes.",
      "Custom Pass distortion after transparent.",
    ],
    tags: ["hdrp", "unity", "high-end"],
  },
  {
    id: "kn-unity-6",
    folder: "Unity",
    title: "Unity 6",
    beginner: `**Unity 6** continues URP/HDRP evolution with tooling, production readiness focus, and ongoing Render Graph / graphics modernization. Always verify APIs against your installed docs — they move.`,
    intermediate: `Expect stronger Render Graph defaults, package versioning discipline, and improved 2D/3D production features. Formation of project templates for production scale matters as much as new toys.`,
    advanced: `Validate third-party asset compatibility, shader compile times, and platform graphics jobs. Treat major engine upgrades like migrations: branch, diff shaders, run automated player builds.`,
    diagram: `Project Upgrade → Fix Packages → Rebake Lights → Validate Shaders`,
    interviewQuestions: [
      "How do you approach an engine version upgrade?",
      "What risks do graphics package upgrades introduce?",
    ],
    examples: [
      "SRP Batcher regressions after package bump.",
      "Shader Graph master stack API tweaks.",
    ],
    tags: ["unity6", "unity", "migration"],
  },
  {
    id: "kn-unreal-5",
    folder: "Unreal",
    title: "Unreal 5",
    beginner: `**Unreal Engine 5** is a high-end engine famous for Nanite, Lumen, World Partition, and strong cinematic tooling. TAs bridge art, materials, Niagara, and performance.`,
    intermediate: `Nanite for dense static mesh; Lumen for dynamic GI; virtual shadow maps; Control Rig / Sequencer. Content must respect streaming and world partition grids for open worlds.`,
    advanced: `Insights profiling, RHI threads, PSO caching (critical for hitch-free play), Substrate materials, and custom mesh passes. Nanite is not magic for skinned/transparent/deforming cases.`,
    diagram: `Game Thread → Rendering → RHI → GPU (Nanite/Lumen passes)`,
    interviewQuestions: [
      "When should you not use Nanite?",
      "What is a PSO hitch?",
    ],
    examples: [
      "Hero sculpture Nanite on; foliage often still traditional ISM.",
      "PSO precache for first fight arena.",
    ],
    tags: ["unreal5", "nanite", "lumen"],
  },
  {
    id: "kn-niagara",
    folder: "Unreal",
    title: "Niagara",
    beginner: `**Niagara** is Unreal's VFX system — emitters, modules, and systems compose particle/GPU effects for spells, smoke, debris.`,
    intermediate: `User Parameters expose designer knobs. GPU sims scale large counts; CPU sims for complex collision/script logic. Use Event Handlers and Data Interfaces (audio, mesh sampling).`,
    advanced: `Custom HLSL modules, significance management, pooling, and budget with Niagara debugger. Prefer reusable Module Scripts over one-off monsters.`,
    diagram: `System → Emitter → Modules (Spawn/Update) → Renderer`,
    interviewQuestions: [
      "CPU vs GPU Niagara simulation tradeoffs?",
      "How do you expose parameters safely to designers?",
    ],
    examples: [
      "Spell charge → projectile → impact as stages.",
      "Ribbon renderer for slash trails.",
    ],
    tags: ["niagara", "vfx", "unreal"],
  },
  {
    id: "kn-pcg",
    folder: "Unreal",
    title: "PCG",
    beginner: `**PCG** (Procedural Content Generation framework in UE5) builds graphs that sample landscapes, filter points, and spawn meshes — forests, clutter, props — procedurally.`,
    intermediate: `Point data flows through nodes: Density filters, transforms, difference volumes near paths. Hierarchical generation helps large worlds. Seedability is mandatory for QA.`,
    advanced: `Custom PCG nodes/C++, GPU sampling, and integrating with World Partition. Watch determinism and artist override workflows (paint exclusion / hand-placed anchors).`,
    diagram: `Surface Sample → Filter → Transform → Spawn Actor/Mesh`,
    interviewQuestions: [
      "How do you keep PCG results deterministic?",
      "How do exclusion volumes prevent path blocking?",
    ],
    examples: [
      "Slope filter avoids trees on cliffs.",
      "Density mask from landscape layer forest.",
    ],
    tags: ["pcg", "procedural", "unreal"],
  },
  {
    id: "kn-houdini",
    folder: "Procedural",
    title: "Houdini",
    beginner: `**Houdini** is SideFX's procedural DCC — networks of SOPs generate geometry. Game teams use HDAs (tools) for rocks, cities, destruction, scattering.`,
    intermediate: `HDA parameters expose artist controls. Labs tools / GameDev tools help FBX/ROP exports, LOD, and UV. Keep attributes (uv, N, Cd, shop_materialpath) engine-friendly.`,
    advanced: `PDG for farm cooks, heightfields, and engine integrations (Houdini Engine in UE/Unity). Design tools that fail loudly with readable warnings for artists.`,
    diagram: `SOPs → HDA Interface → ROP/FBX Export → Engine`,
    interviewQuestions: [
      "What makes a good HDA for a game team?",
      "How do you manage LODs from Houdini?",
    ],
    examples: [
      "Procedural rock HDA with seed + erosion amount.",
      "City block kit exported as modular FBX.",
    ],
    tags: ["houdini", "procedural", "pipeline"],
  },
  {
    id: "kn-python",
    folder: "Pipeline",
    title: "Python",
    beginner: `Imagine Lego instructions that auto-sort your bricks. **Python** is the language of DCC pipelines (Maya, Blender, Houdini, Substance). TAs automate exports, validate assets, and generate reports.

Roda teaches Python as the artist-friendly production language and frames TA coding as guerrilla MVP vs tools-team craft *(Essential Programming for the Technical Artist, pp. 5–7, 19)*.`,
    intermediate: `Write CLI tools with argparse, JSON reports, and exit codes for CI. Prefer clear logs over clever one-liners. File/JSON processing is pipeline oxygen *(Essential Programming for the Technical Artist, pp. 303–311)*. Regex saves naming chaos *(pp. 464–482)*. Virtualenvs / uv / pip lockfiles matter on shared machines.`,
    advanced: `Qt UIs for artists, farm submission, USD stage ops, and unittesting validators. Keep tools idempotent and path-agnostic.`,
    diagram: `DCC Scene → Python Validator → JSON Report → CI / Importer`,
    interviewQuestions: [
      "Describe a tool you built that saved artist time.",
      "How do you roll out a pipeline script to a team?",
    ],
    examples: [
      "FBX naming validator blocking bad publishing.",
      "Batch convert PNG → TGA with size checks.",
    ],
    tags: ["python", "pipeline", "automation"],
  },
  {
    id: "kn-csharp",
    folder: "Pipeline",
    title: "C#",
    beginner: `Imagine remote controls for Unity’s kitchen. **C#** drives Unity gameplay and Editor tools. TAs write EditorWindows, AssetPostprocessors, and small runtime helpers (VFX spawners, material controllers).

Holistic’s scripting primer (logic, functions, variables, objects) is the on-ramp *(Holistic Game Development with Unity, 3rd ed., pp. 27–57)*. Roda lists C# beside Python and HLSL as part of the TA language map *(Essential Programming for the Technical Artist, pp. 18–21)*.`,
    intermediate: `Know MonoBehaviour lifecycle, ScriptableObjects for data, \`AssetDatabase\` APIs, and \`SerializedObject\` for undo-safe inspectors. Prefer Editor folders for editor-only code. Ask what/who/where/when before shipping any artist-facing tool *(Essential Programming for the Technical Artist, pp. 5–6)*.`,
    advanced: `Burst/Jobs for heavy processing, incremental importers, Source Generators rarely, and test EditMode. Avoid Editor code in players — use asmdef boundaries.`,
    diagram: `Editor Script → AssetDatabase → Import / Rename / Report`,
    interviewQuestions: [
      "AssetDatabase.RenameAsset vs File.Move?",
      "What is a ScriptableObject good for?",
    ],
    examples: [
      "Batch renamer wizard with dry-run.",
      "OnPreprocessTexture setting mobile max size.",
    ],
    tags: ["csharp", "unity", "editor"],
  },
];

export const knowledgeNotes = knowledgeNotesRaw.map(enrichNote);
