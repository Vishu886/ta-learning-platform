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

Key TA levers: reduce **draw calls** (batching/instancing/SRP Batcher), reduce **overdraw** (especially transparent VFX), reduce **shader ALU / texture samples**, and keep **bandwidth** sane (format, resolution, MSAA). Optimization cousins in Holistic include poly reduction, backface culling, and LODs *(Holistic Game Development with Unity, 3rd ed., pp. 137–146)*.

**Common mistakes:**
- Optimizing triangle count while 200 unique materials murder CPU submit.
- Adding post passes without Frame Debugger verification.
- Ignoring transparent sort order on hair/ glass stacks.`,
    advanced: `Know your target's **Render Graph** (Unity) or **RDG** (Unreal): passes declare resources, the graph culls unused work. Custom passes insert before/after opaque or post. **Async Compute** overlaps sim with graphics on consoles — watch resource hazards.

When debugging: Frame Debugger / RenderDoc / PIX / NSight — identify unexpected passes, redundant resolves, and bandwidth spikes from large RTs.

**Game example:** Stylized mobile titles often cut deferred entirely — forward + baked GI keeps bandwidth predictable.`,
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
    beginner: `**Visual analogy:** Picture a stadium of 10,000 people asked to paint one pixel each at the same time — that is a **GPU**. Everyone does the *same instruction* on *different data*. One person painting a whole mural alone is a CPU.

The **GPU** is a massively parallel processor built for vertices and pixels. It loves wide SIMD work and hates **divergent branches** (half the stadium pauses while the other half finishes an \`if\`) and tiny draw calls that leave warps/wavefronts half-empty.

**Why TAs care.** When artists add another noise layer or a bigger shadow map, you need to know whether you are buying ALU, bandwidth, or fill-rate — not just “it looks cool.” Holistic’s graphics manager sits in the engine main loop feeding this beast every frame *(Holistic Game Development with Unity, 3rd ed., pp. 17–18)*.

**Game example:** *Genshin Impact* on mobile leans on aggressive LOD, baked lighting, and compressed textures because the GPU budget is tiny compared to a desktop RTX card.`,
    intermediate: `Think in four buckets: **ALU** (shader math), **texture units** (samples/sec), **ROP/blend** (pixels written), and **memory bandwidth** (bytes moved). Your bottleneck can be any of these — profiling tells you which.

**Occupancy** drops when shaders use too many registers or too much groupshared memory — fewer threads run in parallel. **Warp/wavefront divergence** happens when threads in the same group take different branches; GPUs often execute *both* paths and mask results, wasting cycles.

**Common mistakes:**
- Assuming low GPU % in a profiler means “GPU is fine” while CPU can’t submit fast enough.
- Adding fullscreen passes without measuring bandwidth cost on mobile TBDR GPUs.
- Ignoring overdraw from stacked transparent VFX sheets.`,
    advanced: `**Platform nuance:** Mobile **TBDR** (tile-based deferred rendering) GPUs keep work on-chip until a tile resolves — huge G-buffers and frequent resolves to system memory hurt badly. Desktop **immediate-mode** GPUs tolerate more intermediate targets but still bandwidth-limit on 4K post stacks.

**Async compute** queues on consoles can overlap particle sim or culling with graphics — schedule with barriers and watch hazards on shared textures. **Wave intrinsics** (\`WaveActiveSum\`, etc.) help reductions when your target API supports them.

**Game example:** Console ports of open-world titles often cut shadow cascade count and RT resolution before touching triangle count — bandwidth was the real enemy.`,
    diagram: `Thousands of threads → Same instruction → Different pixels (stadium painters)`,
    interviewQuestions: [
      "What is wavefront/warp divergence?",
      "Why can more shader ALU still be fine if you are bandwidth-bound?",
      "How does TBDR change your optimization strategy on mobile?",
      "Name four independent GPU bottleneck categories.",
    ],
    examples: [
      "Unbatched UI mesh: GPU idle waiting on CPU submit — looks like a GPU problem, is a CPU problem.",
      "4K fullscreen blur: bandwidth-bound more than ALU.",
      "Mobile: ASTC textures + half-res bloom vs desktop BC7 + full-res.",
    ],
    tags: ["gpu", "hardware", "performance"],
  },
  {
    id: "kn-cpu",
    folder: "Hardware",
    title: "CPU",
    beginner: `**Visual analogy:** The **CPU** is the film director on set — one brain coordinating actors (gameplay), props (assets), lighting cues (render commands), and the camera crew (GPU). If the director is overwhelmed, the whole shoot waits even when the camera sits idle.

The CPU orchestrates gameplay, animation, physics, culling, and building GPU command buffers. If the CPU is busy, the GPU may starve — you see **low GPU utilization** but still **low FPS**. That mismatch confuses beginners.

**Why TAs care.** Unique materials, per-frame \`Material\` access, and import-time mesh combines are TA-adjacent CPU traps. Holistic frames the engine as managers (physics, graphics, input) in a main loop — your scripts and tools plug into that loop *(Holistic Game Development with Unity, 3rd ed., pp. 17–18)*.`,
    intermediate: `**Unity:** Main thread + Job System/Burst workers. TA hotspots: \`Mesh.Combine\` at runtime, \`renderer.material\` (instantiates!), Animator skinning, and SetPass storms from material variants.

**Unreal:** Game Thread vs Render Thread vs RHI Thread. Unreal Insights shows bubbles when render waits on game or RHI backs up.

**Common mistakes:**
- Using \`.material\` instead of \`sharedMaterial\` / MaterialPropertyBlock.
- Running heavy validation on every Editor selection changed event.
- Synchronous \`GetPixels\` / blocking GPU readback in gameplay code.`,
    advanced: `Push work off the hot path: **Burst/Jobs** (Unity) for mesh processing, parallel \`for\` with tasks (UE), incremental importers instead of blocking reimport-all.

**Multithreading** culling, skinning, and particle simulate where APIs allow — but respect main-thread-only Editor APIs. Profile with **Timeline markers** so optimization stories survive code review.

**Game example:** Battle royale titles with 100 players often CPU-limit on animation and visibility before GPU — instancing and significance systems are CPU fixes first.`,
    diagram: `Director (CPU) → Call sheets (commands) → Camera crew (GPU)`,
    interviewQuestions: [
      "How do you tell CPU-bound vs GPU-bound from a profiler?",
      "What is a render thread stall?",
      "Why does low GPU usage not always mean the GPU is the bottleneck?",
      "What is wrong with Renderer.material in a loop?",
    ],
    examples: [
      "10k MeshRenderers without batching → CPU bound, GPU bored.",
      "Forced pixel readback for minimap → multi-frame stall.",
      "Addressables catalog build on main thread during play mode test.",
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
    advanced: `Measure **batches** vs raw draw calls. SRP Batcher cares about compatible shader variants and CBUFFER layouts. Breaking batching via unique materials per object is a classic art-pipeline failure.

**Game example:** *Diablo IV*–style isometric views still batch ground tiles via atlases — top-down doesn't forgive 500 draws if the camera shows the whole map.`,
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
    beginner: `**Visual analogy:** Batching is putting groceries in one bag instead of twelve plastic sacks — same food, one trip to the car. **Batching** merges compatible GPU draws so the CPU/driver makes fewer trips.

Three big strategies: **static batching** (merge static meshes at build), **GPU instancing** (one draw, many transforms), and **SRP Batcher** (share shader setup across draws without merging geometry).

**Why TAs care.** Artists duplicate materials for a tint tweak and accidentally buy a new “plastic sack” per rock. Your job is master materials + instancing + audits.

**Game example:** *The Legend of Zelda: Breath of the Wild* grass fields rely on instancing — thousands of blades, few draw calls.`,
    intermediate: `**Rules of thumb:**
- One master material, many **instances** or **MaterialPropertyBlock** per-object tints.
- Same shader **keywords** across a batch family.
- Atlases merge texture slots so materials share one shader state *(Holistic Game Development with Unity, 3rd ed., pp. 153–157)*.

**Static batching** needs static flags + compatible lightmaps. **Instancing** needs \`UNITY_INSTANCING\` / per-instance buffers. **SRP Batcher** needs compatible CBUFFER layouts in HLSL.

**Common mistakes:**
- Unique Material instances from \`.material\` accessor.
- Mixing keyword sets on copies of the “same” shader.
- Expecting static batching on moving foliage.`,
    advanced: `**Failure modes:** negative scale breaks some batch paths; different lightmap indexes split static batches; multi-pass shaders multiply cost; instancing disabled on a material silently kills forests.

Always validate in **Frame Debugger** — green theory, red reality. If you fix the same batching fire twice, automate the audit *(Essential Programming for the Technical Artist, p. 5)*.

**Game example:** UE open worlds use **HISM** (hierarchical instanced static meshes) for trees; Unity biomes use GPU instancing + wind in the vertex shader.`,
    diagram: `One grocery bag (batch) vs twelve sacks (unique materials)`,
    interviewQuestions: [
      "When would you prefer instancing over static batching?",
      "What breaks the SRP Batcher?",
      "Difference between static batching and dynamic batching?",
      "How do texture atlases help batching?",
    ],
    examples: [
      "Tree forest: HISM in UE vs GPU instancing in Unity.",
      "UI Canvas batches ruined by interleaving different materials.",
      "100 rocks with unique Material instances → 100 SetPass calls.",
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
    beginner: `**Visual analogy:** A **material** is a recipe card — the **shader** is the cooking method, textures are ingredients, and float sliders are “salt to taste.” Artists should tweak instances, not fork the master recipe every lunch.

A material binds shader + textures + parameters (albedo, roughness, normal, emissive). TAs design **master materials** with safe, named parameters so instances stay cheap and on-brand.

**Why TAs care.** One rogue unique material per prop is a batching tax. Holistic treats shaders as programs that paint surface color and specular response *(Holistic Game Development with Unity, 3rd ed., pp. 13–16)*.

**Game example:** *Fortnite* skin variants reuse master character shaders with instance-driven color masks — not 500 separate shader files.`,
    intermediate: `**PBR workflows:** Metallic/Roughness (UE default) or Specular/Gloss (legacy). Pack channels into **ORM** (Occlusion/Roughness/Metallic) or **MAOS** to cut texture samples.

Prefer **Material Instances** (UE) or instance materials (Unity) over duplicated masters. **Static switches** (UE) and **shader keywords** (Unity) strip unused features — but keyword spam explodes **shader variant** count and build size.

Roda expects TA programmers to understand material properties artists touch daily *(Essential Programming for the Technical Artist, pp. 12–13)*.

**Common mistakes:**
- Baking lighting into albedo (breaks under dynamic lights).
- Unique materials for per-prop tint instead of instances/MPB.
- Exposing raw UV scale without clamping — artists break tiling.`,
    advanced: `**Permutation budgets:** track variant count in builds; use **shader_feature** over **multi_compile** when possible. **Layered materials** and **Substrate** (UE5) add flexibility with sorting and compile cost.

Translucent materials need **sorting** discipline — per-mesh order, not per-triangle perfection. Expose only **artist-safe** parameters with tooltips and soft ranges.

**Game example:** Hero weapon “element swap” via material instance dynamic parameters at runtime — no shader recompile.`,
    diagram: `Master Recipe → Instance tweaks → One draw family`,
    interviewQuestions: [
      "Why avoid unique materials per prop?",
      "What is an ORM/MAOS packed texture?",
      "How do shader keywords affect build size?",
      "Metallic/Roughness vs Specular workflow — when does each appear?",
    ],
    examples: [
      "One master wood material, 20 instances with color/roughness tweaks.",
      "Keyword spam creating hundreds of URP shader variants.",
      "Skin master with subsurface toggle via static switch.",
    ],
    tags: ["materials", "pbr", "shaders"],
  },
  {
    id: "kn-lighting",
    folder: "Rendering",
    title: "Lighting",
    beginner: `**Visual analogy:** **Lighting** is stage design for a play — you don't just flood the set with stadium lights. Key, fill, rim, and bounce tell the audience where to look and how to feel.

Direct lights (directional sun, point bulbs, spot practicals) plus **indirect** bounced light (GI) shape readability. A greybox with great light beats a hero asset in flat white.

**Why TAs care.** You choose baked vs realtime, probe density, and shadow casters — art direction meets milliseconds.

Holistic ties shaders and surface response to how lighting reads in-engine *(Holistic Game Development with Unity, 3rd ed., pp. 13–16)*.`,
    intermediate: `**Realtime** lights move but cost per frame. **Baked** lightmaps store static bounce on UV1 — cheap at runtime, rigid to changes. **Light probes** / **APV** (Unity) / **Lumen** (UE) carry indirect onto moving characters.

**Exposure** and **tonemapping** change perceived contrast — lock look-dev with the same post chain gameplay uses.

Roda groups lighting with look-dev programming expectations *(Essential Programming for the Technical Artist, pp. 12–13)*.

**Common mistakes:**
- 12 shadow-casting point lights in a corridor.
- Characters walking through black probe deserts outdoors.
- Reference photos ignored — skin reads radioactive.`,
    advanced: `**Physical units** (lux, nits) in HDRP/UE for HDR pipelines. **IES profiles** shape spotlights realistically. **Light layers/channels** isolate characters from messy environment casts.

**Mixed lighting** modes (baked indirect + realtime direct) need discipline. **Specular occlusion** stops interiors from looking metallic-wet everywhere.

**Game example:** *Resident Evil 2 Remake* police station — tight pools of warm practicals against cold fill; readability is lighting, not polycount.`,
    diagram: `Stage lights: Key + Fill + Bounce → Mood + Readability`,
    interviewQuestions: [
      "Baked vs realtime GI tradeoffs?",
      "What are light probes for?",
      "How does exposure affect material approval?",
      "When do you mix baked and realtime lighting?",
    ],
    examples: [
      "Horror corridor: single practical key + volumetric fog shaft.",
      "Outdoor: directional + light probes + reflection probes on characters.",
      "APV volume densified around player path in open hub.",
    ],
    tags: ["lighting", "gi", "mood"],
  },
  {
    id: "kn-shadows",
    folder: "Rendering",
    title: "Shadows",
    beginner: `**Visual analogy:** Shadows are a **security camera** mounted on each light — it records depth (how far surfaces are from the light), then the main camera checks “is this pixel farther than the camera saw?” If yes, it's in shadow.

**Shadow maps** are that depth video. Low resolution looks blocky; bad bias looks like acne or floating shadows.

**Why TAs care.** Shadow cost scales with resolution, cascade count, and how many lights cast. One extra real-time shadow light can tank mobile FPS.

**Game example:** *DOOM (2016)* uses careful shadow cascade tuning and aggressive LOD on shadow casters — mood stays gritty without infinite shadow pixels.`,
    intermediate: `**Directional lights** use **Cascaded Shadow Maps (CSM)** — multiple frustum slices so near shadows stay sharp while far cascades cover the horizon cheaply.

Tune **resolution**, **cascade count**, **split distances**, and **bias** (constant + slope-scale). Too little bias → **shadow acne** (striping on flat surfaces). Too much → **peter-panning** (shadows detach from feet).

Spot/point lights land in **shadow atlases** — packing matters for many local lights.

Holistic’s optimization chapter pairs culling and LOD with lighting discipline *(Holistic Game Development with Unity, 3rd ed., pp. 137–146)*.

**Common mistakes:**
- Every fill light casting shadows “because it looks better.”
- 4K shadow maps on mobile without measuring.
- Ignoring normal bias on curved surfaces (stairs, rocks).`,
    advanced: `**UE5 Virtual Shadow Maps** cache and clip shadow work for Nanite-heavy scenes — still budget lights. **Contact shadows** (screen-space) patch thin gaps CSM misses. **Cached cascades** for static geometry reduce redraw.

Filter quality (**PCF**, **PCSS**) costs ALU. **Transparent shadow receivers** often need special passes or faked darkness.

Profile shadow passes in RenderDoc — you'd be surprised how often an extra cascade duplicate appears.

**Game example:** Open-world day/night cycles often bake distant static shadowing and reserve real-time CSM for hero near-camera moments.`,
    diagram: `Light camera films depth → Main view compares → Shadow or lit`,
    interviewQuestions: [
      "What causes shadow acne and how do you mitigate it?",
      "Why do cascaded shadows exist?",
      "What is peter-panning?",
      "How do virtual shadow maps change the budgeting conversation?",
    ],
    examples: [
      "Acne on stairs fixed with depth bias + slope-scale bias.",
      "Mobile: single cascade + 1024 atlas vs PC triple cascade.",
      "Boss arena: disable shadow cast on background kit geo.",
    ],
    tags: ["shadows", "csm", "rendering"],
  },
  {
    id: "kn-texture-compression",
    folder: "Assets",
    title: "Texture Compression",
    beginner: `**Visual analogy:** Texture compression is **JPEG for GPUs** — blocky magic that throws away detail humans barely notice so VRAM and bandwidth breathe. Uncompressed 4K RGBA is a luxury sedan parked in a bike lane on mobile.

GPU formats include **BC/DXT** (PC/console), **ASTC** (mobile), **ETC2** (older Android). Always ship **mipmaps** unless you have a documented exception (UI crispness, special math data).

**Why TAs care.** Wrong format = pink textures, banding normals, or 2× memory for zero visual win. Holistic stresses power-of-two sizing and art asset conditioning in-engine *(Holistic Game Development with Unity, 3rd ed., pp. 62–68)*.`,
    intermediate: `**Format picks:**
- **BC7** — high-quality color (albedo) on PC/console.
- **BC5** — two-channel normals (DXT5nm legacy still appears in older content).
- **ASTC 6×6 vs 4×4** — quality/memory knob on mobile.

**Crunch/OTC** shrinks *download* size; runtime GPU memory still follows the platform format you actually load. **sRGB** on color maps; **linear** on data maps (roughness, masks).

**Common mistakes:**
- Leaving UI atlases uncompressed “for sharpness.”
- sRGB on normal maps (broken lighting).
- Disabling mips on 3D surfaces (shimmering + cache thrash).`,
    advanced: `Set **per-platform overrides** in Unity TextureImporter / UE Texture settings. **Virtual texturing** (UE) and **streaming mips** manage huge worlds — budget residency tables per SKU.

Watch **alpha** needs: BC7 vs separate mask channel packing. **Channel packing** ORM saves samples in shader.

Audit with Memory Profiler / RenderDoc texture view — artists often duplicate 2K sources three times via instances.

**Game example:** Switch ports routinely downsample character albedos to 1K BC7 while keeping 2K on PS5 — same asset, different import rules.`,
    diagram: `PNG source → Platform block compress → GPU VRAM + mip chain`,
    interviewQuestions: [
      "Does crunch compression reduce VRAM?",
      "Which format for normal maps on PC?",
      "Why use mipmaps on 3D textures?",
      "sRGB vs linear — which maps get which?",
    ],
    examples: [
      "Albedo BC7 sRGB; normal BC5 linear; ORM packed BC7 linear.",
      "ASTC 6×6 vs 4×4 on Android — A/B on hero prop.",
      "4K UI atlas uncompressed → 64MB VRAM surprise.",
    ],
    tags: ["textures", "compression", "memory"],
  },
  {
    id: "kn-memory",
    folder: "Optimization",
    title: "Memory",
    beginner: `**Visual analogy:** Game memory is two backpacks — **RAM** (CPU: logic, audio, meshes in system memory) and **VRAM** (GPU: textures, render targets, buffers). Overpack either bag and you hitch, stutter, or crash — especially on consoles and phones with hard caps.

Textures and RTs usually dominate VRAM. **Mipmaps** and compression are not optional polish; they are survival.

**Why TAs care.** You are often the first person asked “why did we OOM on Switch?” after a texture drop.

**Game example:** *Hogwarts Legacy* on last-gen consoles needed aggressive texture streaming and mip budgets — open worlds amplify memory mistakes.`,
    intermediate: `Track **texture residency**, mesh memory, audio banks, and **GC allocations** (C# boxing, LINQ in hot paths). Tools: Unity **Memory Profiler**, Unreal **memreport**, platform GPU capture tools.

**Addressables / pak chunks:** load on demand, **release** on unload. Streaming mips pull only needed resolutions. Duplicate imports (same PNG under two paths) silently double memory.

Roda’s file/JSON chapters matter when pipelines write manifests of what loaded *(Essential Programming for the Technical Artist, pp. 303–311)*.

**Common mistakes:**
- Never releasing Addressables handles after level transition.
- Importing 4K sources when max in-game size is 1K.
- Shader variant collections missing → runtime compile + memory spike.`,
    advanced: `Build **budget tables** per platform (e.g., 512MB textures, 128MB RTs). Watch **fragmentation** on long play sessions. **Residency graphs** on modern APIs show what actually lives on GPU.

Strip unused **shader variants** from builds. Audit **RenderTexture** leaks with frame debugger + memory diff.

**Game example:** Live-service titles patch via content catalogs — memory regressions in a seasonal bundle can brick low-end devices.`,
    diagram: `CPU backpack (RAM) ↔ PCIe bus ↔ GPU backpack (VRAM)`,
    interviewQuestions: [
      "How do you find a texture memory leak?",
      "What is mipmap streaming?",
      "RAM vs VRAM — what lives where?",
      "Why do duplicate import paths waste memory?",
    ],
    examples: [
      "UI atlas left uncompressed at 4K → VRAM spike.",
      "Addressables not released after level unload.",
      "Two copies of hero albedo via naming drift in Perforce.",
    ],
    tags: ["memory", "vram", "profiling"],
  },
  {
    id: "kn-shader-graph",
    folder: "Shaders",
    title: "Shader Graph",
    beginner: `**Visual analogy:** **Shader Graph** is a subway map for GPU math — nodes are stations, wires are tracks, and the **Master Stack** is the terminal where lit/unlit/shadow passes board.

Artists and TAs collaborate without writing full HLSL files — fast look-dev iteration.

**Why TAs care.** You productize subgraphs (fresnel, dissolve, wind) so artists stay inside guardrails.

Holistic frames shaders as programs painting surface color and specular *(Holistic Game Development with Unity, 3rd ed., pp. 13–16)*.

Before Graph feels like magic, practice fragment thinking in *The Book of Shaders* — hello world *(The Book of Shaders, ch. 02)*, uniforms *(The Book of Shaders, ch. 03)*, shaping *(The Book of Shaders, ch. 05)*. Live interactive chapters: https://thebookofshaders.com/`,
    intermediate: `Master **subgraphs** for reusable chunks. **Blackboard** properties become material sliders. **Keywords** toggle features — mind variant explosion.

Targets: **URP Lit**, **HDRP StackLit**, **Unlit** for VFX. Use **half** precision on mobile where safe.

Roda lists HLSL/GLSL beside Graph as TA shading paths *(Essential Programming for the Technical Artist, pp. 20–21)*.

Book of Shaders **patterns** and **noise** chapters map almost 1:1 to Graph tiling/dissolve nodes *(The Book of Shaders, ch. 09–11)*.

**Common mistakes:**
- 200-node monolith nobody can debug.
- Keywords on everything → build size nightmare.
- Custom lighting without understanding URP includes.`,
    advanced: `**Custom Function** nodes call curated HLSL includes — keep logic centralized. Production graphs need naming, comments, min/max on properties.

Sometimes hand-written HLSL wins for tight SRP Batcher layouts or exotic passes — Graph is a tool, not a religion.

**Game example:** Shared **Fresnel Rim** subgraph used by characters, weapons, and VFX cards — one fix updates the whole game read.`,
    diagram: `Subway map: Property stations → Node tracks → Master Stack terminal`,
    interviewQuestions: [
      "When do you drop from Shader Graph to HLSL?",
      "What is a subgraph good for?",
      "How do keywords affect build size?",
      "Precision half vs float — when does it matter?",
    ],
    examples: [
      "Shared Fresnel subgraph reused by 12 materials.",
      "Custom Function sampling curated noise include.",
      "Dissolve subgraph with edge color driven by gameplay damage.",
    ],
    tags: ["shader-graph", "unity", "lookdev"],
  },
  {
    id: "kn-hlsl",
    folder: "Shaders",
    title: "HLSL",
    beginner: `**Visual analogy:** If Shader Graph is dragging LEGO bricks, **HLSL** is writing the brick mold. Unity (via DirectX / platform translation) runs your **vertex** (move points) and **fragment** (paint pixels) functions on the GPU.

Teen path: treat *The Book of Shaders* as the GLSL playground that teaches the same ideas you will later type in HLSL — hello fragment *(The Book of Shaders, ch. 02)*, uniforms as live knobs *(The Book of Shaders, ch. 03)*, colors *(The Book of Shaders, ch. 06)*. Site: https://thebookofshaders.com/

Roda names HLSL/GLSL as core TA languages beside Python and C# *(Essential Programming for the Technical Artist, pp. 20–21)*.`,
    intermediate: `Structures for attributes/varyings, texture sampling, lighting includes (URP \`Lighting.hlsl\`), and multi_compile keywords. Understand clip space, NDC, and tangent space normals.

Book of Shaders **matrices** and **patterns** chapters build UV-space intuition before Unity's TRANSFORM_TEX macros *(The Book of Shaders, ch. 08–09)*.`,
    advanced: `UBOs/CBUFFERs layout, SRP Batcher compatibility, derivative instructions (ddx/ddy), wave intrinsics, and numerical stability. Write includes that Graph Custom Functions can call.

Noise literacy from Book of Shaders cellular / FBM chapters makes dissolve, wind, and camouflage includes less mysterious *(The Book of Shaders, ch. 11–12)*.`,
    diagram: `appdata → vert → v2f → frag → SV_Target`,
    interviewQuestions: [
      "What does TRANSFORM_TEX do?",
      "Why can ddx/ddy break inside dynamic branches?",
      "How would you teach fragment shaders using The Book of Shaders before handing someone URP includes?",
    ],
    examples: [
      "Dissolve by clipping noise in fragment with edge color lerp.",
      "Outline inverted hull in a separate LightMode pass.",
      "Recreate a Book of Shaders shaping function as an HLSL include used by Shader Graph Custom Function.",
    ],
    tags: ["hlsl", "shaders", "unity", "book-of-shaders"],
  },
  {
    id: "kn-compute-shader",
    folder: "Shaders",
    title: "Compute Shader",
    beginner: `**Visual analogy:** A normal pixel shader is a painter assigned one wall. A **compute shader** is a warehouse crew with a clipboard — threads cooperate on arbitrary data (buffers, textures) with no triangle homework.

Compute runs **general GPU programs** in 3D grids of thread groups. Great for particle sim, blur chains, culling, skinning, and editor tools that need GPU speed.

**Why TAs care.** When CPU particle counts choke, compute dispatch is often the fix — if you respect barriers and memory layout.

**Game example:** GPU-driven foliage wind and particle updates in modern engines — thousands of agents updated in one dispatch instead of 10k CPU loops.`,
    intermediate: `Declare \`RWTexture2D\`, \`RWStructuredBuffer\`, or \`AppendStructuredBuffer\`. Set \`[numthreads(8,8,1)]\` sensibly — multiples of warp size (32/64) help occupancy.

Dispatch from C# via \`ComputeShader.Dispatch\` or \`CommandBuffer.DispatchCompute\`. **Synchronize** with UAV barriers — racing writes corrupt sims silently.

Roda groups HLSL with other TA-facing languages — compute is where HLSL leaves the triangle pipeline *(Essential Programming for the Technical Artist, pp. 20–21)*.

**Common mistakes:**
- Dispatch size off-by-one (half the buffer never updates).
- Reading GPU results back to CPU every frame (stall).
- Forgetting to bind all UAVs/samplers before dispatch.`,
    advanced: `**Groupshared memory** tiles data for fast reductions (blur, scan). **Indirect dispatch** drives GPU-driven culling from append buffers. **Async compute** queues overlap sim with graphics on consoles — profile hazards.

Pack structs to **16-byte alignment**. Debug with RenderDoc UAV inspection — watch for NaNs in sim buffers.

**Game example:** Grass interaction: player position buffer written on CPU once, compute pushes blade offsets, vertex shader reads result — no CPU touch per blade.`,
    diagram: `Clipboard crew (thread groups) → Read/write warehouse shelves (buffers)`,
    interviewQuestions: [
      "When is compute better than a full-screen pixel shader?",
      "What is groupshared memory for?",
      "Why must you barrier between dependent dispatches?",
      "What is indirect dispatch used for?",
    ],
    examples: [
      "Mip generation / downsample chain on GPU.",
      "GPU particle update into AppendStructuredBuffer.",
      "Compute culling: append visible instance IDs, indirect draw.",
    ],
    tags: ["compute", "gpu", "tools"],
  },
  {
    id: "kn-render-texture",
    folder: "Rendering",
    title: "Render Texture",
    beginner: `**Visual analogy:** A **Render Texture (RT)** is a whiteboard the GPU draws on, then photographs later. Shadow maps, mirrors, minimaps, and water ripples all “draw now, sample later.”

Without RTs, everything would have to hit the screen immediately — no reflections, no post chains, no thief vision through security monitors.

**Why TAs care.** Fullscreen RTs at native res are bandwidth bombs, especially on mobile TBDR GPUs.

**Game example:** *Portal*’s portal views are classic recursive RT camera renders — clever, expensive, unforgettable.`,
    intermediate: `Match **format** (HDR vs LDR, sRGB), **depth** needs, and **resolution** to purpose — half-res mirrors often fool the eye.

Unity: \`RenderTexture.GetTemporary\` / Release; URP/HDRP **Render Graph** auto-lifetimes. Unreal: **Render Targets** in materials and post.

**Ping-pong** two RTs for feedback sims (fluid, ripples). Always release temporaries or let the graph own lifetime.

**Common mistakes:**
- Creating RTs in \`Update\` without releasing (VRAM leak).
- 4K HDR RT for a tiny UI security monitor.
- MSAA RT without planning resolve cost.`,
    advanced: `**MSAA resolves**, **UAV-capable** formats for compute write-then-sample, **persistent RTs** for temporal effects (accumulation, TAA history — mind ghosting).

Bandwidth math: width × height × bytes-per-pixel × passes-per-frame × FPS = reality check.

Mobile: quarter-res blur chains, single-sample formats, fewer ping-pong frames.

**Game example:** Racing games render rear-view mirror at 512² while main view runs 1440p — players rarely notice.`,
    diagram: `Draw to whiteboard (RT) → Snapshot → Sample in later pass`,
    interviewQuestions: [
      "Why are fullscreen RTs expensive on mobile?",
      "How do you avoid RT leaks in Unity?",
      "When is half-resolution acceptable for an effect?",
      "What is ping-ponging render textures?",
    ],
    examples: [
      "Planar reflection RT at half res with clip plane.",
      "Ripple simulation ping-pong RTs updated by compute.",
      "Minimap camera rendering to 256² RT each frame.",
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
    beginner: `**Visual analogy:** **Unity 6** is renovating a busy restaurant while customers still order — new kitchen layout (Render Graph), updated menus (packages), but the same chefs (your team) must not burn dinner.

Unity 6 continues **URP/HDRP** evolution with production readiness, tooling, and graphics modernization. APIs move — always check docs for *your* installed version, not a blog from last year.

**Why TAs care.** You own shader compatibility, package pins, and “why did lighting break after upgrade?”

Holistic’s engine loop mental model still applies — managers, game objects, frame ticks *(Holistic Game Development with Unity, 3rd ed., pp. 17–26)*.`,
    intermediate: `Expect stronger **Render Graph** defaults in SRP, stricter **package versioning**, and improved 2D/3D production features. Project templates and **Quality** tiers matter as much as headline features.

Migration checklist: branch → upgrade → fix packages → rebake lighting → run **player builds** on target SKUs → diff shader compile logs.

**Common mistakes:**
- Upgrading mid-milestone without a rollback branch.
- Assuming Asset Store plugins support Unity 6 day one.
- Skipping automated graphics tests after URP package bump.`,
    advanced: `Validate **third-party shader** compatibility, **SRP Batcher** regressions, and **graphics jobs** settings per platform. Major upgrades are migrations, not button clicks.

Track **Shader Graph** master stack API changes. CI should build **headless players** and capture first-frame screenshots for diff.

Roda’s Rule #1: if you fix the same post-upgrade shader twice, script the diff *(Essential Programming for the Technical Artist, p. 5)*.

**Game example:** Teams shipping on URP 17+ pair Unity 6 with locked \`manifest.json\` — graphics packages pinned like gameplay code.`,
    diagram: `Branch → Upgrade → Fix packages → Rebake → Validate shaders → Ship`,
    interviewQuestions: [
      "How do you approach an engine version upgrade?",
      "What risks do graphics package upgrades introduce?",
      "Why pin render pipeline package versions?",
      "What should CI catch after a Unity upgrade?",
    ],
    examples: [
      "SRP Batcher regressions after URP package bump — incompatible CBUFFER.",
      "Shader Graph master stack API tweaks break 40 materials.",
      "Adaptive Probe Volumes rebake required after lighting package change.",
    ],
    tags: ["unity6", "unity", "migration"],
  },
  {
    id: "kn-unreal-5",
    folder: "Unreal",
    title: "Unreal 5",
    beginner: `**Visual analogy:** **Unreal Engine 5** is a film studio backlot — **Nanite** is infinite set dressing, **Lumen** is adaptive stage lighting, **World Partition** is city blocks on rolling carts so you only build the street you film today.

UE5 targets high-end visuals with Nanite, Lumen, World Partition, Niagara, and Sequencer. TAs translate art ambition into budgets that actually ship.

**Why TAs care.** Nanite/Lumen are not free — they change what “optimization” means.

**Game example:** *Fortnite* adopted UE5 features incrementally — production scale forced careful rollout, not checkbox everything day one.`,
    intermediate: `**Nanite** — micro-polygon static meshes with automatic LOD; skip for most skinned, translucent, and WPO-heavy assets. **Lumen** — dynamic GI/reflections; costs scale with surface cache and tracing settings. **Virtual Shadow Maps** pair with Nanite scenes.

**World Partition** streams cells; content must respect grid and data layers. **Control Rig** + **Sequencer** for cinematics.

**Common mistakes:**
- Nanite on foliage cards that need wind WPO.
- Ignoring PSO precache before ship milestone.
- Open world without streaming volumes tested on min-spec.`,
    advanced: `Profile with **Unreal Insights** — Game Thread, GPU, RHI stalls. **PSO caching** prevents first-combat hitches. **Substrate** materials evolve shading — track project adoption.

Custom mesh passes and **RDG** literacy help when features fight (translucent + Lumen quirks).

Salen & Zimmerman’s systems lens helps you explain emergent proc worlds to design partners *(Rules of Play, pp. 156–165)*.

**Game example:** *Matrix Awakens* demo showcased Nanite city + Lumen — also a profiling case study, not a default shipping preset.`,
    diagram: `Film backlot: Nanite sets + Lumen lights + streamed city blocks`,
    interviewQuestions: [
      "When should you not use Nanite?",
      "What is a PSO hitch?",
      "How does World Partition affect content authoring?",
      "Lumen vs baked lighting — tradeoffs?",
    ],
    examples: [
      "Hero sculpture Nanite on; skinned characters traditional LOD.",
      "PSO precache pass for first combat arena load.",
      "Foliage ISM with traditional LOD — not Nanite cards.",
    ],
    tags: ["unreal5", "nanite", "lumen"],
  },
  {
    id: "kn-niagara",
    folder: "Unreal",
    title: "Niagara",
    beginner: `**Visual analogy:** **Niagara** is a DJ mixer for VFX — **emitters** are tracks, **modules** are knobs (spawn rate, velocity, color), and the **system** is the full song hitting the speakers.

Niagara replaced Cascade as Unreal's VFX stack — GPU sims scale to huge counts; CPU sims handle gnarly collision and Blueprint hooks.

**Why TAs care.** Spell effects win reviews and melt GPUs. You own budgets, pooling, and “designer-safe” parameters.

**Game example:** *Fortnite* elimination effects and seasonal skills lean on Niagara systems with tight mobile LOD and significance rules.`,
    intermediate: `Hierarchy: **System** → **Emitter** → **Modules** (Spawn, Update, Render). Expose **User Parameters** with sane ranges and tooltips — designers will max every slider.

**GPU sim** for ribbons, meshes, large particle counts. **CPU sim** for complex collision, sub-emitters tied to gameplay events. **Event Handlers** chain burst → trail → impact.

**Data Interfaces** sample audio, skeletal meshes, distance fields.

**Common mistakes:**
- One mega-system instead of reusable module scripts.
- Full-screen additive sheets stacking overdraw.
- No significance / LOD — distant fights still sim 10k particles.`,
    advanced: `Author **Custom HLSL** modules sparingly — document assumptions. **Niagara Debugger** captures GPU/CPU time per system. **Pooling** reusable systems for gunfire loops.

**Module Scripts** are your subgraph equivalent — standardize spawn shapes, drag, color over life.

Hiwiller’s randomness/fairness chapter helps when designers want “10% crit sparkle” without breaking readability *(The Game Designer's Playlist, pp. 13–28)*.

**Game example:** Ability pipeline: Charge (CPU event) → Projectile (GPU ribbon) → Impact (burst + decal spawn via event).`,
    diagram: `DJ mixer: System → Emitter tracks → Module knobs → Speakers (renderer)`,
    interviewQuestions: [
      "CPU vs GPU Niagara simulation tradeoffs?",
      "How do you expose parameters safely to designers?",
      "What is Niagara significance management?",
      "How do Event Handlers chain gameplay to VFX?",
    ],
    examples: [
      "Spell charge → projectile → impact as staged systems.",
      "Ribbon renderer for slash trails with mesh alignment.",
      "GPU mesh particles sampling skeletal mesh sockets.",
    ],
    tags: ["niagara", "vfx", "unreal"],
  },
  {
    id: "kn-pcg",
    folder: "Unreal",
    title: "PCG",
    beginner: `**Visual analogy:** **PCG** in UE5 is a garden robot — it walks the landscape, drops seeds where rules allow, and skips the footpath. Artists still paint “no trees here” exclusion zones like human gardeners.

The **Procedural Content Generation** framework graphs nodes that sample surfaces, filter points, transform them, and spawn meshes or actors — forests, rocks, clutter.

**Why TAs care.** Open worlds need scale; hand-placing 50k props is not a milestone plan.

**Game example:** Large UE5 open worlds use PCG layers for ground clutter while hero landmarks stay hand-authored anchors.`,
    intermediate: `Data flows as **points** with attributes (position, normal, seed). Nodes: **Surface Sampler**, **Density Filter**, **Transform**, **Static Mesh Spawner**.

**Hierarchical generation** builds regions at different granularities. **Seeds** must be deterministic for QA repro — same seed → same forest.

Integrate with **Landscape** layers and splines. **Difference** volumes carve roads and building pads.

**Common mistakes:**
- Non-deterministic nodes breaking QA repro.
- PCG blocking player paths — no exclusion splines.
- Spawning full actors when ISM instances suffice.`,
    advanced: `Write **custom PCG nodes** in C++ when Blueprint graphs choke. **GPU sampling** for huge counts. Respect **World Partition** cells — generate per cell, not whole planet at once.

Artist override workflow: hand-placed **anchors**, paint exclusion, regenerate without nuking manual set dressing.

Roda lists procedural world-building among TA programming expectations *(Essential Programming for the Technical Artist, pp. 10–11)*. Holistic notes procedural generation as runtime art manipulation *(Holistic Game Development with Unity, 3rd ed., pp. 25–26)*.

**Game example:** Slope + height filters keep trees off cliffs; path spline difference volumes clear 3m either side of roads.`,
    diagram: `Robot gardener: Sample ground → Filter rules → Plant meshes`,
    interviewQuestions: [
      "How do you keep PCG results deterministic?",
      "How do exclusion volumes prevent path blocking?",
      "Points vs spawning actors — when to choose each?",
      "How does PCG interact with World Partition?",
    ],
    examples: [
      "Slope filter avoids trees on cliffs > 45°.",
      "Density mask from landscape layer Forest.",
      "Seed 42 baseline for QA screenshot comparisons.",
    ],
    tags: ["pcg", "procedural", "unreal"],
  },
  {
    id: "kn-houdini",
    folder: "Procedural",
    title: "Houdini",
    beginner: `**Visual analogy:** **Houdini** is LEGO with a **recipe book** — you don't place one brick; you write instructions (node networks) that build cities, rocks, or explosions when parameters change.

SideFX Houdini uses **SOPs** (geometry nodes) in networks. Game teams wrap tools as **HDAs** (Houdini Digital Assets) — artist-friendly sliders on top of procedural guts.

**Why TAs care.** One good rock HDA beats fifty hand-sculpted variants — if exports are engine-clean.

**Game example:** *Horizon Forbidden West* and many AAA pipelines use Houdini for terrain, vegetation scattering, and destruction prep — scale through recipes.`,
    intermediate: `**HDA parameters** expose seed, density, erosion, scale variance with clamped ranges. **Labs / GameDev** tools help LOD generation, UV transfer, and FBX ROP exports.

Preserve attributes engines need: \`uv\`, \`N\`, \`Cd\`, \`shop_materialpath\`, vertex colors for blending.

**PDG** batches cooks across wedges for overnight variation grids.

**Common mistakes:**
- Million-poly exports without LODs.
- Random scales that break physics/collision in engine.
- HDAs with 40 unlabeled sliders — artists fear the tool.`,
    advanced: `**Houdini Engine** loads HDAs live in UE/Unity for round-trip iteration — mind license and cook times. **Heightfields** for terrains; **Vellum/ RBD** for destruction prep (usually offline).

Design tools that **fail loudly** — readable warnings, not silent empty outputs. Python drives pipeline glue alongside HDAs *(Essential Programming for the Technical Artist, pp. 18–21)*.

GDP’s simplicity→complexity idea applies: small rule sets (grammar + scatter) can generate vast kits *(The Game Designer's Playlist, pp. 1–11)*.

**Game example:** Procedural rock HDA: seed + erosion + output LOD0–2 FBX with collision proxy toggle.`,
    diagram: `Recipe book (node graph) → HDA sliders → Engine-ready exports`,
    interviewQuestions: [
      "What makes a good HDA for a game team?",
      "How do you manage LODs from Houdini?",
      "Houdini Engine vs batch export — tradeoffs?",
      "Which attributes must survive to Unreal/Unity?",
    ],
    examples: [
      "Procedural rock HDA with seed + erosion amount.",
      "City block kit exported as modular FBX with pivots at corners.",
      "PDG wedge 24 material variants overnight for art pick.",
    ],
    tags: ["houdini", "procedural", "pipeline"],
  },
  {
    id: "kn-python",
    folder: "Pipeline",
    title: "Python",
    beginner: `Imagine Lego instructions that **auto-sort** your bricks and yell if a red 2×4 is missing. **Python** is the duct tape of DCC pipelines — Maya, Blender, Houdini, Substance, and farm schedulers all speak it.

TAs automate exports, validate naming, batch-convert textures, and publish JSON reports CI can fail on.

Roda teaches Python as the artist-friendly production language and frames TA coding as **guerrilla MVP** vs **tools-team craft** *(Essential Programming for the Technical Artist, pp. 5–7)*. Python sits in the TA language map beside C# and HLSL *(pp. 18–21)*.

**Game example:** Naughty Dog–style pipelines (industry-wide pattern) use Python validators before assets ever hit Perforce — fail fast at the artist desk.`,
    intermediate: `Structure CLI tools: \`argparse\`, meaningful **exit codes**, logs humans can grep. **JSON** manifests bridge DCC → engine → CI *(Essential Programming for the Technical Artist, pp. 303–311)*.

**Regex** enforces \`SM_\`, \`T_\`, \`MI_\` naming *(pp. 464–482)*. **PEP 8** and team style guides are contracts *(pp. 445–456)*.

Virtualenvs / **uv** / lockfiles keep studio machines reproducible.

**Common mistakes:**
- Hard-coded \`C:\\Users\\bob\` paths — breaks on day two.
- Scripts with no \`--dry-run\` mode (artists fear running them).
- Swallowing exceptions — silent partial exports are worse than loud failures.`,
    advanced: `**Qt/PySide** UIs when CLI isn't enough — ask who/what/where/when before building *(Essential Programming for the Technical Artist, pp. 350–358)*. Farm submission wrappers, **USD** stage ops, **unittest** validators in CI.

Keep tools **idempotent** — running twice shouldn't double-export. Path-agnostic via environment variables.

**Game example:** Maya publish script: validate UVs → check tri count → export FBX → write \`manifest.json\` → exit 1 on any failure for Jenkins.`,
    diagram: `DCC scene → Python validator → JSON report → CI gate → Engine import`,
    interviewQuestions: [
      "Describe a tool you built that saved artist time.",
      "How do you roll out a pipeline script to a team?",
      "Why use exit codes in CLI tools?",
      "How do regex validators help asset naming?",
    ],
    examples: [
      "FBX naming validator blocking bad publishes before Perforce.",
      "Batch PNG → TGA with power-of-two and max-size checks.",
      "Blender headless batch export glTF for prop kit.",
    ],
    tags: ["python", "pipeline", "automation"],
  },
  {
    id: "kn-csharp",
    folder: "Pipeline",
    title: "C#",
    beginner: `Imagine **remote controls** for Unity's kitchen — oven timers, fridge labels, auto-restocker. **C#** drives Unity gameplay *and* Editor tools. TAs live in EditorWindows, AssetPostprocessors, and custom inspectors.

Without C#, you click the same 200 import fixes manually while the milestone clock laughs.

Holistic's scripting primer (logic, functions, variables, objects) is the on-ramp *(Holistic Game Development with Unity, 3rd ed., pp. 27–57)*. Roda lists C# beside Python and HLSL in the TA language map *(Essential Programming for the Technical Artist, pp. 18–21)*.

**Game example:** Unity teams ship **AssetPostprocessor** rules so every texture import sets max size, compression, and platform overrides — artists drag-drop, pipeline enforces.`,
    intermediate: `**MonoBehaviour** lifecycle for runtime helpers (VFX drivers, material controllers). **ScriptableObjects** for data: loot tables, biome configs, validation profiles.

Editor APIs: \`AssetDatabase\`, \`SerializedObject\` (undo-safe), \`EditorGUILayout\`, \`AssetPostprocessor\`. Code in **Editor/** folders + **asmdef** so players never ship Editor assemblies.

Ask what/who/where/when before artist-facing tools *(Essential Programming for the Technical Artist, pp. 5–6)*. GUI mindset for real rollout *(pp. 350–358)*.

**Common mistakes:**
- \`File.Move\` instead of \`AssetDatabase.MoveAsset\` (breaks meta GUIDs).
- Editor scripts in runtime assemblies (build failures / bloat).
- Tools without Undo support — artists hate irreversible batch ops.`,
    advanced: `**Burst/Jobs** for mesh analysis, UV packing helpers, bulk validation. **Incremental importers** for huge projects. **EditMode tests** for tools you actually trust.

**Source Generators** rarely — prefer clarity. Profile Editor tools on big selections (10k assets).

Roda's Rule #1: automate the second manual fix *(Essential Programming for the Technical Artist, p. 5)*.

**Game example:** OnPreprocessTexture sets ASTC on mobile for anything in \`/Mobile/\` folder — zero artist menu diving.`,
    diagram: `Remote (Editor script) → AssetDatabase → Import rules / Reports`,
    interviewQuestions: [
      "AssetDatabase.RenameAsset vs File.Move?",
      "What is a ScriptableObject good for?",
      "How do asmdefs keep Editor code out of players?",
      "Why use SerializedObject in custom inspectors?",
    ],
    examples: [
      "Batch renamer wizard with dry-run preview.",
      "OnPreprocessTexture setting mobile max size by folder.",
      "EditorWindow LOD audit listing offenders over tri budget.",
    ],
    tags: ["csharp", "unity", "editor"],
  },
  {
    id: "kn-asset-pipeline",
    folder: "Pipeline",
    title: "Asset Pipeline",
    beginner: `**Visual analogy:** An **asset pipeline** is an airport baggage system — suitcases (meshes, textures, audio) get tagged, scanned, routed to the right gate (engine folder), and rejected if they carry banned items (wrong scale, no LODs).

DCC → export → import → validate → in-engine prefab/material → build. TAs own the scanners and routing rules.

**Why TAs care.** Pretty art with wrong pivots, naming, or UVs is production debt with a cool screenshot.

Roda lists **pipeline** as a core TA discipline — moving and conditioning assets reliably *(Essential Programming for the Technical Artist, p. 7)*. Holistic treats engine import as how art feeds the graphics manager *(Holistic Game Development with Unity, 3rd ed., pp. 62–68)*.`,
    intermediate: `Write **contracts**: Y-up vs Z-up, meters, apply transform, triangle budgets, UV0/UV1 rules, naming (\`SM_\`, \`T_\`, \`MI_\`). Contracts should be **machine-checked** — JSON reports, exit codes, CI gates.

Stages: modeling → texturing → export preset → **AssetPostprocessor** / UE import data → validation UI → Addressables/pak assignment.

Regex naming hygiene saves weeks *(Essential Programming for the Technical Artist, pp. 464–482)*.

**Common mistakes:**
- Tribal knowledge instead of documented contracts.
- Letting artists manually fix import settings per file.
- Validating only at ship week.`,
    advanced: `**Incremental importers**, **Addressables** groups, **LOD groups** auto-setup, **Substance** linkage, **Perforce** lock rules for binary merges. Integrate Python DCC export + C#/Editor import + CI manifest diff.

Fail **early** — red errors at export beat pink materials in a boss fight.

**Game example:** Hero prop publish blocked until validator passes: tris < 8k, LODs present, pivot at base, two UV sets, power-of-two textures.`,
    diagram: `Suitcase (asset) → Scanner (validator) → Correct gate (engine) → Flight (build)`,
    interviewQuestions: [
      "What belongs in a pipeline contract?",
      "Where should validation run — DCC, import, or CI?",
      "How do AssetPostprocessors enforce rules?",
      "Why is naming convention a performance issue?",
    ],
    examples: [
      "FBX export preset enforces scale 1.0 and tri cap.",
      "Import processor assigns ASTC to /Mobile/ textures automatically.",
      "CI fails if manifest lists assets over memory budget.",
    ],
    tags: ["asset-pipeline", "pipeline", "validation"],
  },
  {
    id: "kn-git-ta",
    folder: "Pipeline",
    title: "Git for TAs",
    beginner: `**Visual analogy:** **Git** is a time machine for your project folder — branches are parallel timelines, commits are save points, merge is weaving timelines back together.

TAs touch Git for tools, shaders, ScriptableObjects, and small text assets. Binary art (FBX, PNG) needs **Git LFS** or you clone a museum, not a repo.

**Why TAs care.** You will merge shader branches, resolve \`.meta\` conflicts, and explain why force-pushing \`main\` is a fireable offense.

Pipeline discipline includes shipping hygiene expectations *(Essential Programming for the Technical Artist, pp. 7–10)*.`,
    intermediate: `Workflow: **feature branch** per tool/shader task → PR → review → merge. Learn \`status\`, \`diff\`, \`log\`, \`stash\`, \`rebase\` vs merge tradeoffs.

**Unity:** never ignore \`.meta\` files — GUID chaos breaks references. **LFS** for large binaries; lock files for unmergeable assets where studio supports it.

**Common mistakes:**
- Committing \`Library/\` or \`DerivedDataCache/\`.
- Binary merge conflict “resolved” by picking random bytes.
- Giant texture commits without LFS — repo becomes unusable.`,
    advanced: `**CI** on tools: run validators on PR. **Cherry-pick** hotfixes across release branches. **Bisect** when shader regression landed Tuesday.

Document **branch naming** and **commit message** conventions *(Essential Programming for the Technical Artist, pp. 445–456)*. Pair Git literacy with Perforce if studio uses P4 for art — know both doors.

**Game example:** Shader feature branch rebased onto \`main\` weekly — long-lived branches diverge \`.meta\` hell.`,
    diagram: `Time machine: Branch timelines → Commits → Merge back to main`,
    interviewQuestions: [
      "Why are Unity .meta files sacred?",
      "Git LFS — what problem does it solve?",
      "Rebase vs merge — when do you use each?",
      "What should never be committed in a Unity repo?",
    ],
    examples: [
      "PR triggers Python validator on changed FBX paths.",
      "LFS track \`*.psd\` and \`*.fbx\` — plain Git for \`.cs\` tools.",
      "Bisect finds commit that broke SRP Batcher compatibility.",
    ],
    tags: ["git", "pipeline", "version-control"],
  },
  {
    id: "kn-editor-scripting",
    folder: "Pipeline",
    title: "Editor Scripting",
    beginner: `**Visual analogy:** **Editor scripting** is building custom buttons on Unity's dashboard — wizards, validators, batch fixers — so artists don't fly blind through nested menus.

\`EditorWindow\`, \`CustomEditor\`, \`PropertyDrawer\`, \`AssetPostprocessor\` — these are how TAs productize fixes.

**Why TAs care.** If you fixed the same import mess twice, you owe the team a button *(Essential Programming for the Technical Artist, p. 5)*.

Holistic's scripting primer supports the logic you wire into tools *(Holistic Game Development with Unity, 3rd ed., pp. 27–46)*.`,
    intermediate: `Use \`SerializedObject\` + \`SerializedProperty\` for **Undo** support. \`EditorGUILayout\` for quick UIs; **UI Toolkit** for richer panels.

\`AssetPostprocessor\` hooks: \`OnPreprocessTexture\`, \`OnPostprocessModel\`. \`MenuItem\` and \`[InitializeOnLoad]\` for startup audits.

Ask **who/what/where/when** before shipping artist tools *(Essential Programming for the Technical Artist, pp. 350–358)*.

**Common mistakes:**
- Destructive batch ops without preview/dry-run.
- Editor code in runtime assemblies.
- Blocking modal dialogs on every import (slows entire team).`,
    advanced: `**Scene management** tools: prefab variant audits, LOD group setup, material keyword reports. **Progress bars** for long ops (\`EditorUtility.DisplayProgressBar\`).

Profile on 5k asset selections. Ship **EditMode tests** for critical tools. asmdef boundaries: \`Editor.MyTools\` never referenced by \`Runtime\`.

**Game example:** “Validate Selection” window runs tri/UV/material checks, exports CSV for producers, respects Undo.`,
    diagram: `Custom dashboard buttons → AssetDatabase surgery → Artists smile`,
    interviewQuestions: [
      "Why use SerializedObject in inspectors?",
      "AssetPostprocessor vs manual import settings?",
      "How do asmdefs separate Editor code?",
      "What makes a tool 'production ready' for artists?",
    ],
    examples: [
      "Wizard: assign LODGroup + collision from naming convention.",
      "Drawer that clamps roughness 0–1 with tooltip art direction note.",
      "InitializeOnLoad report listing materials breaking SRP Batcher.",
    ],
    tags: ["editor-scripting", "csharp", "unity", "tooling"],
  },
  {
    id: "kn-profiling",
    folder: "Optimization",
    title: "Profiling",
    beginner: `**Visual analogy:** **Profiling** is a doctor's checkup for your game — not guessing “maybe it's shadows,” but measuring heart rate (CPU), lung capacity (GPU), and allergies (GC spikes).

Never optimize without a **baseline**. Change one knob, measure again.

**Why TAs care.** Artists ask you to “make it faster” while adding three post effects. Data ends arguments.

Holistic pairs optimization with measurable game-space tricks — LOD, culling *(Holistic Game Development with Unity, 3rd ed., pp. 137–146)*.`,
    intermediate: `Tools: Unity **Profiler** + **Frame Debugger**, Unreal **Insights** + **GPU Profiler**, **RenderDoc** for GPU truth.

Classify **CPU-bound** vs **GPU-bound**: if GPU idle and frame slow → CPU. If GPU maxed → graphics budget.

Use **markers** (\`ProfilerMarker\`, \`SCOPE_CYCLE_COUNTER\`) so your tools show up by name.

**Common mistakes:**
- Profiling in Editor only (skewed vs player build).
- Optimizing cold paths because they looked red once.
- Ignoring loading spikes / PSO compile hitches.`,
    advanced: `**Capture workflows:** repro scene, fixed camera, automation \`n\` frames, compare CSV. **Memory Profiler** diff sessions. **Stat commands** in packaged builds.

Form **hypotheses** → test → keep wins. Document budgets per platform (e.g., 16ms frame, 8ms render).

Roda's MVP mindset: profile before building elaborate tools *(Essential Programming for the Technical Artist, pp. 5–7)*.

**Game example:** Boss fight repro: Insights shows Niagara GPU cost 4ms — LOD significance cuts to 1.2ms without visual loss at camera distance.`,
    diagram: `Checkup: Measure → Hypothesis → Change one thing → Measure again`,
    interviewQuestions: [
      "CPU-bound vs GPU-bound — how do you tell?",
      "Frame Debugger vs Profiler — different questions?",
      "Why profile player builds?",
      "What is a marker and why add them to tools?",
    ],
    examples: [
      "Frame Debugger reveals mystery transparent pass after post.",
      "Profiler: GC.Alloc spike from LINQ in Update — fixed with cache.",
      "RenderDoc: shadow pass rendering twice due to misconfigured camera.",
    ],
    tags: ["profiling", "optimization", "debugging"],
  },
  {
    id: "kn-build-pipeline",
    folder: "Pipeline",
    title: "Build Pipeline",
    beginner: `**Visual analogy:** A **build pipeline** is a factory assembly line — raw assets and code enter, QA checkpoints run, and a shippable **player** exits the loading dock.

CI builds headless players, runs smoke tests, maybe uploads to Steam/internal CDN. TAs care because shader variants and Addressables catalogs land here.

**Why TAs care.** “Works in Editor” is not a ship candidate. Builds expose stripping, lighting, and graphics settings truth.

Pipeline shipping hygiene is a TA programming expectation *(Essential Programming for the Technical Artist, pp. 7–10)*.`,
    intermediate: `Unity: **Build Profiles**, **Scriptable Build Pipeline**, **Addressables** content builds, **shader variant** collection. Unreal: **Cook**, **Pak**, **Chunk** assignment, **PSO precache** containers.

Automate: version bump → compile → run validator scene → archive symbols.

**Common mistakes:**
- Missing shader variants → pink materials in player only.
- Addressables catalog not rebuilt before milestone.
- Development-only defines left enabled in Release.`,
    advanced: `**Headless CI** on GPU agents for graphics captures. **Incremental GC** / **IL2CPP** settings per platform. **Content updates** without full redeploy (Addressables / IoStore patches).

Track build times — shader compile storms block entire team.

**Game example:** Nightly PC build uploads to Slack with frame time screenshot of benchmark scene — regression visible morning standup.`,
    diagram: `Factory line: Source → Compile → Bake content → Player package`,
    interviewQuestions: [
      "Why do shader variants break only in builds?",
      "What is Addressables content build vs player build?",
      "PSO precache — when does it matter?",
      "What should CI catch for graphics?",
    ],
    examples: [
      "ShaderVariantCollection stripped fog keyword — fog dead in QA build.",
      "Forgot to cook content for PS5 chunk — missing textures.",
      "CI fails if benchmark scene exceeds 18ms GPU.",
    ],
    tags: ["build-pipeline", "ci", "shipping"],
  },
  {
    id: "kn-procedural-generation",
    folder: "Procedural",
    title: "Procedural Generation",
    beginner: `**Visual analogy:** **Procedural generation** is a dungeon master rolling dice behind a screen — rules + random **seeds** create worlds, loot, or layouts that feel fresh but obey constraints.

Not just landscapes — tiles, missions, weapon mods, and VFX noise all qualify.

**Why TAs care.** You build the dice (tools) and the rulebook (graphs, grammars, PCG/Houdini networks).

Holistic mentions procedural generation as manipulating art at runtime *(Holistic Game Development with Unity, 3rd ed., pp. 25–26)*. Roda flags procedural worlds as TA territory *(Essential Programming for the Technical Artist, pp. 10–11)*.`,
    intermediate: `Core ideas: **seeded RNG**, **constraints** (connectivity, biome rules), **evaluation** (playable? pretty?), **artist overrides** (hand anchors).

Unity: tilemaps, \`Random.InitState\`, noise functions, VFX attributes. UE: **PCG**, Blueprint spawners. DCC: **Houdini** HDAs.

Salen & Zimmerman warn emergent systems can surprise designers — communicate bounds *(Rules of Play, pp. 156–165)*.

**Common mistakes:**
- Pure random without solvability checks.
- Non-reproducible seeds breaking QA.
- Proc replacing all hand craft — worlds feel mushy.`,
    advanced: `**Wave Function Collapse**, graph grammars, **PDG** wedge pipelines, runtime **mesh combining** for proc chunks. Budget: CPU generation spikes vs baked offline.

Hiwiller: simple rules birthing complexity — design elegant generators *(The Game Designer's Playlist, pp. 1–11)*.

**Game example:** Roguelike rooms: seed → grammar picks template set → connectivity validator → spawn enemies from table — same seed for speedrun community.`,
    diagram: `Dice (seed) + Rulebook (graph) → Unique but fair dungeon`,
    interviewQuestions: [
      "Why are seeds important in proc gen?",
      "Hand-authored vs procedural — how do you balance?",
      "What is an emergent failure mode in proc systems?",
      "Offline bake vs runtime generation tradeoffs?",
    ],
    examples: [
      "Seeded loot table respects rarity tiers + no-duplicate rule.",
      "Houdini city blocks + hand-placed plaza anchor.",
      "PCG forest with spline exclusion for main quest path.",
    ],
    tags: ["procedural", "procgen", "design"],
  },
  {
    id: "kn-portfolio",
    folder: "Career",
    title: "Portfolio Craft",
    beginner: `**Visual analogy:** Your **portfolio** is a food truck menu, not a warehouse inventory — three amazing dishes beat fifty mediocre ingredients listed.

Show **case studies**: problem → your tool/shader/pipeline → measurable result → pretty reel shot.

**Why TAs care.** Hiring managers skim in minutes. Clarity beats hype.

Mechanics-as-message thinking helps reels show *values* — did you optimize, empower artists, ship? *(The Game Designer's Playlist, pp. 67–82)*.`,
    intermediate: `Structure: **STAR** stories in captions (Situation, Task, Action, Result). Lead with **before/after** (draw calls, memory, hours saved). Embed **tool UI** screenshots, not only beauty frames.

Discernable outcomes matter — reviewers must see what you changed *(Rules of Play, pp. 33–39)*.

**Common mistakes:**
- Beauty shots with zero explanation of your contribution.
- NDA word soup with no anonymized breakdown.
- 12-minute unedited flythrough — nobody watches minute 9.`,
    advanced: `Tailor reels per studio (stylized vs realistic, Unity vs UE). Link **GitHub** for tools with README quickstart. **PDF breakdown** one-pagers for recruiters.

Network with **gamedev communities**, conference lightning talks, and mentor feedback loops.

**Game example:** 90-second reel: 20s tool demo saving LOD setup, 40s shader breakdown with graph, 30s shipped scene with metrics overlay (240→80 batches).`,
    diagram: `Menu (curated cases) not warehouse (everything you ever made)`,
    interviewQuestions: [
      "Walk me through one portfolio piece — what was the problem?",
      "How do you show TA impact without breaking NDA?",
      "What belongs in a technical art reel vs environment art reel?",
      "How long should a student TA reel be?",
    ],
    examples: [
      "Case study: batching audit tool — 3 min read + 30s capture.",
      "Shader Graph dissolve with parameter docs for artists.",
      "Anonymized 'Action RPG' foliage instancing metrics slide.",
    ],
    tags: ["portfolio", "career", "interview"],
  },
  {
    id: "kn-look-dev",
    folder: "Rendering",
    title: "Look Development",
    beginner: `**Visual analogy:** **Look-dev** is tuning a film grade before shooting scenes — you lock how metal reads, how skin scatters, how fog eats distance, *then* artists paint worlds inside that lens.

It's where shaders, lighting rigs, reference photography, and post meet — usually in a neutral **grey/ball grid** or hero asset turntable.

**Why TAs care.** You own master materials and the lighting template others clone.

Roda ties **look-dev programming** to lighting/rendering TA expectations *(Essential Programming for the Technical Artist, pp. 12–13)*. Holistic links shaders to surface color and specular response *(Holistic Game Development with Unity, 3rd ed., pp. 13–16)*.`,
    intermediate: `Workflow: reference boards → neutral rig (3-point + HDRI) → iterate master materials → sign-off **LUT/exposure** → distribute **lighting scenario** prefab.

PBR checks: metal **no albedo tint**, roughness floor for skin, normal strength sane in meters.

**Common mistakes:**
- Look-dev only under one heroic spotlight — fails in gameplay lighting.
- Baking exposure into albedo.
- Approving materials without camera-post chain used in game.`,
    advanced: `**Subsurface** profiles (HDRP/UE), **fabric** sheen models, **clear coat** layering, **decal** blending tests. Document **parameter ranges** and forbidden combos.

Pair with **Shader Graph** subgraphs for approved FX (fresnel rim, dust overlay). Version look-dev scenes in repo for regression screenshots.

**Game example:** *The Last of Us Part II* material readability — look-dev under harsh outdoor + interior fluorescent before environment pass.`,
    diagram: `Film grade lens: Reference → Neutral rig → Signed-off masters → Production`,
    interviewQuestions: [
      "What is in a standard look-dev lighting rig?",
      "Why test materials under multiple lighting scenarios?",
      "How do you hand off look-dev to environment artists?",
      "Albedo energy conservation — what do you check?",
    ],
    examples: [
      "Grey ball + chrome ball + color checker every look-dev session.",
      "Master skin material approved under 3 lighting prefabs.",
      "LUT + exposure volume packaged as Lighting Scenario asset.",
    ],
    tags: ["lookdev", "lighting", "materials", "pbr"],
  },
  {
    id: "kn-vfx-graph",
    folder: "Unity",
    title: "VFX Graph",
    beginner: `**Visual analogy:** **VFX Graph** is Niagara's Unity cousin — a node graph where **spawn**, **update**, and **output** blocks simulate millions of particles on GPU instead of choking the CPU.

Used for spells, explosions, magic trails, and cinematic dust in HDRP/URP projects that enable the package.

**Why TAs care.** CPU Shuriken particles die at scale; VFX Graph is the answer when counts hit six figures.

**Game example:** *Unity's Megacity demo* and many HDRP samples showcase GPU event-driven particles — city-scale counts impossible on legacy particles.`,
    intermediate: `Graph anatomy: **Spawn** context → **Update** (forces, collisions via SD fields) → **Output** (Quad/Mesh/Line). **Exposed properties** map to gameplay scripts.

Use **Shader Graph** integration for particle shading. **Systems** can spawn child systems via GPU events.

Compare overdraw vs **HDRP** transparency cost — still budget fill-rate.

**Common mistakes:**
- Treating VFX Graph like Shuriken (CPU assumptions).
- No LOD/disable beyond distance.
- Massive texture sheets without atlasing discipline.`,
    advanced: `**SDF collisions**, **flipbook** blending, **spawn loops** tied to Timeline. Custom **HLSL** blocks via Shader Graph outputs. Pooling via VisualEffect component enable/disable.

Profile with **VFX Profiler** and Frame Debugger — confirm sim lives on GPU.

Hiwiller's feedback clarity idea applies — VFX must read under chaos *(The Game Designer's Playlist, pp. 101–115)*.

**Game example:** Footstep dust: spawn burst on animation event, velocity from bone matrix, kill beyond 30m via camera distance block.`,
    diagram: `GPU fountain: Spawn → Update blocks → Output renderer`,
    interviewQuestions: [
      "VFX Graph vs Shuriken — when to choose each?",
      "How do exposed properties connect to gameplay?",
      "What causes VFX Graph overdraw issues?",
      "How do GPU events chain effects?",
    ],
    examples: [
      "Explosion: core flash → debris mesh output → smoke flipbook.",
      "Magic ribbon following SkinnedMeshRenderer attachment.",
      "Distance cull block disables sim beyond 50m.",
    ],
    tags: ["vfx-graph", "unity", "vfx", "particles"],
  },
  {
    id: "kn-post-processing",
    folder: "Rendering",
    title: "Post Processing",
    beginner: `**Visual analogy:** **Post-processing** is Instagram filters at the end of the photo pipeline — bloom, color grade, depth of field, vignette — applied after the 3D world renders to screen.

It sells mood cheaply but stacks **fullscreen passes** that hurt bandwidth.

**Why TAs care.** Artists crank bloom; you measure milliseconds and banding.

Holistic optimization mindset applies — fog and fullscreen tricks are budget items *(Holistic Game Development with Unity, 3rd ed., pp. 138–146)*.`,
    intermediate: `URP: **Volume** stack (global/local), overrides per biome. HDRP: **Volume Framework** with priority blending. UE: **Post Process Volume**.

Order matters: tonemap before UI? DoF after transparents? Know your pipeline's contract.

**Common mistakes:**
- Bloom on everything — mushy HDR.
- Color grading twice (camera + user LUT + UI filter).
- Mobile post chain copied from PC preset.`,
    advanced: `**TAA** history buffers, **dynamic resolution** scaling, **uber post** vs scattered passes on TBDR. Author **LUTs** in ACES-aware workflows where applicable.

Strip unused volumes from low spec via quality tiers.

**Game example:** *INSIDE*'s color grade is the game — post is authorship, not garnish — still built with pass discipline.`,
    diagram: `3D render → Filter stack (bloom/grade/DOF) → Screen`,
    interviewQuestions: [
      "Why is bloom expensive on mobile?",
      "Global vs local volumes — use cases?",
      "Where does tonemapping happen in URP/HDRP?",
      "How do quality tiers strip post effects?",
    ],
    examples: [
      "Biome swamp: local volume raises fog + desaturate — leave town clears.",
      "Dynamic res drops before removing bloom on PS5 perf mode.",
      "HDRP film grain + chromatic aberration toggled per camera for cinematics only.",
    ],
    tags: ["post-processing", "rendering", "lookdev"],
  },
];

export const knowledgeNotes = knowledgeNotesRaw.map(enrichNote);
