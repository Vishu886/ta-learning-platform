import type { FlashItem } from "./types";
import { studyBack } from "./flashcard-format";

/**
 * Textbook-aligned flashcards (teen-clear front ? TA-depth back).
 * Citations paraphrase shelf books; page refs are study guides, not copies.
 */
export const flashcards: FlashItem[] = [
  // ?? Technical Artist / Foundations ???????????????????????????????????????
  {
    id: "fc-ta-01",
    deck: "Technical Artist",
    front: "What is a Technical Artist?",
    back: studyBack(
      "A hybrid role between artists and engineers. You build pipelines, shaders, tools, and budgets so art content actually ships in-game.",
      "Studios hire TAs to remove friction ? fewer broken imports, clearer tools, measured performance.",
      { bookId: "epta", page: 5, pageEnd: 14 },
    ),
    tags: ["role", "foundations", "m1"],
  },
  {
    id: "fc-ta-02",
    deck: "Technical Artist",
    front: "Guerrilla tool vs tools-team craft?",
    back: studyBack(
      "Guerrilla tools are quick scripts that unblock one task today. Tools-team craft builds shared, tested, documented systems for the whole team.",
      "Know when a sticky-note script is enough vs when the pipeline needs a real product.",
      { bookId: "epta", page: 7, pageEnd: 13 },
    ),
    tags: ["tools", "foundations", "m1"],
  },
  {
    id: "fc-ta-03",
    deck: "Technical Artist",
    front: "What is a content budget?",
    back: studyBack(
      "Agreed limits for triangles, draw calls/batches, texture MB, lights, overdraw, and frame milliseconds per platform.",
      "Without budgets, art can look great in isolation and destroy framerate in the build.",
    ),
    tags: ["budgets", "production", "m1"],
  },
  {
    id: "fc-ta-04",
    deck: "Technical Artist",
    front: "What does 'authorable' mean?",
    back: studyBack(
      "Artists can drive the look with sliders/UI without editing code or inventing unsafe settings.",
      "If only the TA who wrote it can use it, it is not production-ready.",
      { bookId: "epta", page: 5, pageEnd: 10 },
    ),
    tags: ["tools", "authoring", "m1"],
  },
  {
    id: "fc-ta-05",
    deck: "Technical Artist",
    front: "Name three classic FBX handoff bugs.",
    back: studyBack(
      "Wrong scale/axis, missing or overlapping UV1 (lightmap), unique materials exploding draws, broken pivots, no LODs.",
      "Validation gates catch these before they clog builds and QA.",
    ),
    tags: ["pipeline", "meshes", "m2"],
  },
  {
    id: "fc-ta-06",
    deck: "Technical Artist",
    front: "Vertical slice ? what is it?",
    back: studyBack(
      "A small but complete playable chunk at near-final quality across art, tech, and gameplay.",
      "It proves the team can ship the bar ? not just pretty stills.",
    ),
    tags: ["production", "portfolio", "m11"],
  },
  {
    id: "fc-ta-07",
    deck: "Technical Artist",
    front: "Hard skills vs soft skills for a TA?",
    back: studyBack(
      "Hard: shaders, pipelines, profiling, scripting. Soft: clear docs, demos, negotiation, saying no with data.",
      "Tools die without trust; trust comes from communication.",
      { bookId: "epta", page: 5, pageEnd: 14 },
    ),
    tags: ["career", "soft-skills", "m12"],
  },
  {
    id: "fc-ta-08",
    deck: "Technical Artist",
    front: "Programming Rule #1 mindset (Roda)?",
    back: studyBack(
      "Break tasks into tiny, testable steps ? identify one goal, write a little, verify, then continue.",
      "Stops overwhelm and 'rewrite everything' trap when debugging pipelines.",
      { bookId: "epta", page: 15, pageEnd: 17 },
    ),
    tags: ["programming", "foundations", "m1"],
  },
  {
    id: "fc-ta-09",
    deck: "Technical Artist",
    front: "Languages TAs commonly touch?",
    back: studyBack(
      "Python (DCC/pipeline), HLSL/GLSL (shaders), C# (Unity tools/runtime), often some Blueprint/MaxScript/etc.",
      "You do not need to be a gameplay engineer ? you need the right language for the problem.",
      { bookId: "epta", page: 18, pageEnd: 23 },
    ),
    tags: ["programming", "m3", "m7"],
  },
  {
    id: "fc-ta-10",
    deck: "Technical Artist",
    front: "Why document material parameters?",
    back: studyBack(
      "Artists need predictable knobs with ranges and intent. Undocumented floats become production landmines.",
      "A one-line README or tool tip saves weeks of Slack archaeology.",
    ),
    tags: ["docs", "materials", "m3"],
  },
  {
    id: "fc-ta-11",
    deck: "Technical Artist",
    front: "Tooling ROI heuristic?",
    back: studyBack(
      "If multiple artists repeat a >15-minute task weekly, automate or template it.",
      "Ship small wins early; trust builds from weekly unblocks.",
    ),
    tags: ["tools", "m7"],
  },
  {
    id: "fc-ta-12",
    deck: "Technical Artist",
    front: "What makes a portfolio case study strong?",
    back: studyBack(
      "Constraints, approach, before/after metrics, visuals, and what you learned ? not only pretty finals.",
      "Hiring managers trust measured impact.",
    ),
    tags: ["portfolio", "m11"],
  },

  // ?? Meshes, UVs, normals, textures ???????????????????????????????????????
  {
    id: "fc-mesh-01",
    deck: "Meshes & Texturing",
    front: "What is a normal on a mesh?",
    back: studyBack(
      "A direction sticking out from a surface ? the GPU uses it to figure out how light hits the triangle.",
      "Bad normals = lighting that looks broken even if textures are fine.",
      { bookId: "hgd3", page: 91, pageEnd: 94 },
    ),
    tags: ["meshes", "normals", "m2"],
  },
  {
    id: "fc-mesh-02",
    deck: "Meshes & Texturing",
    front: "What is UV mapping?",
    back: studyBack(
      "Flattening a 3D surface onto a 2D square so a texture can stick to it like wrapping paper.",
      "Seams, overlaps, and density mistakes show up immediately in-engine.",
      { bookId: "hgd3", page: 13, pageEnd: 16 },
    ),
    tags: ["uv", "texturing", "m2"],
  },
  {
    id: "fc-mesh-03",
    deck: "Meshes & Texturing",
    front: "UV0 vs UV1 in games?",
    back: studyBack(
      "UV0 is usually the tiling/albedo unwrap. UV1 is often a unique (non-overlapping) unwrap for lightmaps.",
      "Missing UV1 breaks baked lighting; overlapping UV1 causes lightmap bleeding.",
    ),
    tags: ["uv", "lighting", "m2"],
  },
  {
    id: "fc-mesh-04",
    deck: "Meshes & Texturing",
    front: "Why power-of-two textures?",
    back: studyBack(
      "GPUs and mipmaps love sizes like 256, 512, 1024? Non-POT can waste memory or limit features on some platforms.",
      "Importers and atlases assume POT habits in most pipelines.",
      { bookId: "hgd3", page: 62, pageEnd: 72 },
    ),
    tags: ["textures", "memory", "m2"],
  },
  {
    id: "fc-mesh-05",
    deck: "Meshes & Texturing",
    front: "What is texel density?",
    back: studyBack(
      "How many texture pixels cover one world unit. Keep it consistent so props don't mix blurry and sharp in one shot.",
      "Modular kits fall apart visually without density rules.",
    ),
    tags: ["texturing", "quality", "m2"],
  },
  {
    id: "fc-mesh-06",
    deck: "Meshes & Texturing",
    front: "What is an ORM / packed map?",
    back: studyBack(
      "One texture with Occlusion, Roughness, Metallic (etc.) in different color channels ? fewer samplers, less memory.",
      "Standard PBR channel packing keeps masters consistent for artists.",
    ),
    tags: ["pbr", "textures", "m3"],
  },
  {
    id: "fc-mesh-07",
    deck: "Meshes & Texturing",
    front: "Albedo hygiene rule?",
    back: studyBack(
      "Put surface color only in albedo ? no baked lighting, AO shadows, or specular baked in.",
      "The lit pipeline lights again; baked lighting double-darkens the look.",
    ),
    tags: ["pbr", "texturing", "m3"],
  },
  {
    id: "fc-mesh-08",
    deck: "Meshes & Texturing",
    front: "sRGB color maps vs linear data maps?",
    back: studyBack(
      "Color/albedo often sample as sRGB. Masks, roughness, and packed data stay linear so values stay mathematically correct.",
      "Wrong flags make metals look muddy or roughness feel wrong.",
    ),
    tags: ["color-space", "import", "m2"],
  },
  {
    id: "fc-mesh-09",
    deck: "Meshes & Texturing",
    front: "LOD in one sentence?",
    back: studyBack(
      "Swap in a simpler mesh (and sometimes materials) as the camera gets farther to save cost while keeping the silhouette.",
      "Open worlds and foliage live or die on LODs and impostors.",
      { bookId: "hgd3", page: 137, pageEnd: 146 },
    ),
    tags: ["lod", "optimization", "m5"],
  },
  {
    id: "fc-mesh-10",
    deck: "Meshes & Texturing",
    front: "Impostor / billboard when?",
    back: studyBack(
      "Replace distant complex objects with textured cards ? huge win for forests when viewing angles stay limited.",
      "Cheaper than high LOD meshes at extreme distance.",
      { bookId: "hgd3", page: 137, pageEnd: 146 },
    ),
    tags: ["lod", "optimization", "m5"],
  },
  {
    id: "fc-mesh-11",
    deck: "Meshes & Texturing",
    front: "What is a texture atlas?",
    back: studyBack(
      "Many small textures packed into one sheet so many meshes can share a material and batch better.",
      "Cousins of sprite sheets ? fewer draw calls when used wisely.",
      { bookId: "hgd3", page: 153, pageEnd: 157 },
    ),
    tags: ["batching", "textures", "m6"],
  },
  {
    id: "fc-mesh-12",
    deck: "Meshes & Texturing",
    front: "Vertex colors ? TA use?",
    back: studyBack(
      "Store masks on vertices for blending layers, wind strength, dirt, or edge wear without extra textures.",
      "Artists paint control directly on the mesh.",
    ),
    tags: ["meshes", "authoring", "m3"],
  },

  // ?? Unity ????????????????????????????????????????????????????????????????
  {
    id: "fc-un-01",
    deck: "Unity",
    front: "What is an SRP?",
    back: studyBack(
      "Scriptable Render Pipeline ? Unity lets you program rendering (URP/HDRP) instead of one fixed Built-in path.",
      "Choosing URP vs HDRP locks content and shader targets.",
    ),
    tags: ["urp", "hdrp", "m2"],
  },
  {
    id: "fc-un-02",
    deck: "Unity",
    front: "URP vs HDRP pick?",
    back: studyBack(
      "URP scales across mobile/console/PC. HDRP aims at high-end fidelity with heavier defaults.",
      "Wrong pick = wasted art time on incompatible materials.",
    ),
    tags: ["pipelines", "m2"],
  },
  {
    id: "fc-un-03",
    deck: "Unity",
    front: "What does the SRP Batcher save?",
    back: studyBack(
      "CPU set-pass cost when materials share compatible shader CBUFFER layouts.",
      "Unique keywords and broken layouts quietly eject you from the fast path.",
    ),
    tags: ["batching", "srp-batcher", "m6"],
  },
  {
    id: "fc-un-04",
    deck: "Unity",
    front: "Renderer.material vs MaterialPropertyBlock?",
    back: studyBack(
      ".material creates a unique instance (breaks batching). Prefer MaterialPropertyBlock or shared instances for per-object tweaks.",
      "One wrong API call multiplies materials at runtime.",
    ),
    tags: ["materials", "api", "m2"],
  },
  {
    id: "fc-un-05",
    deck: "Unity",
    front: "What is an AssetPostprocessor for?",
    back: studyBack(
      "Runs when assets import ? enforce scale, normals, compression, max size, naming rules automatically.",
      "Pipeline discipline without nagging every artist.",
    ),
    tags: ["pipeline", "editor", "m8"],
  },
  {
    id: "fc-un-06",
    deck: "Unity",
    front: "ScriptableObject ? TA use?",
    back: studyBack(
      "Data assets (budgets, catalogs, VFX profiles) editable without putting configs in a scene MonoBehaviour.",
      "Shared configs stay versionable and searchable.",
    ),
    tags: ["csharp", "data", "m7"],
  },
  {
    id: "fc-un-07",
    deck: "Unity",
    front: "Addressables in one sentence?",
    back: studyBack(
      "Content packing/loading with addresses and labels so you can stream or remote-update assets without one giant player bake.",
      "Live-ops skins and levels need a delivery system ? Addressables is Unity's.",
    ),
    tags: ["addressables", "pipeline", "m8"],
  },
  {
    id: "fc-un-08",
    deck: "Unity",
    front: "URP Renderer Feature use case?",
    back: studyBack(
      "Inject a custom pass (outline, blit, fullscreen FX) without forking the whole URP package.",
      "Keeps pipeline upgrades safer.",
    ),
    tags: ["urp", "m4"],
  },
  {
    id: "fc-un-09",
    deck: "Unity",
    front: "What does Frame Debugger show?",
    back: studyBack(
      "Each draw/event in the frame ? meshes, shaders, textures, state ? so you can hunt batching fails and surprise passes.",
      "First stop when 'it looks fine but costs too much.'",
    ),
    tags: ["profiling", "m6"],
  },
  {
    id: "fc-un-10",
    deck: "Unity",
    front: "Static batching vs GPU instancing?",
    back: studyBack(
      "Static batching merges static meshes offline. GPU instancing draws many copies of one mesh/material with per-instance data.",
      "Choose based on whether meshes are identical and dynamic.",
    ),
    tags: ["batching", "m6"],
  },
  {
    id: "fc-un-11",
    deck: "Unity",
    front: "Read/Write Enabled cost?",
    back: studyBack(
      "Keeps a CPU-readable copy of mesh/texture in memory. Disable unless runtime scripts need that access.",
      "Silent VRAM/RAM tax across an entire catalog.",
    ),
    tags: ["memory", "import", "m2"],
  },
  {
    id: "fc-un-12",
    deck: "Unity",
    front: "Prefab Variant purpose?",
    back: studyBack(
      "Inherit a base prefab and override specifics for kit variants without full duplicates.",
      "Keeps modular environment kits maintainable.",
    ),
    tags: ["prefabs", "m2"],
  },
  {
    id: "fc-un-13",
    deck: "Unity",
    front: "Engine main loop (mental model)?",
    back: studyBack(
      "Each frame: gather input, update systems (physics/scripts), then render. Content costs stack every tick.",
      "Helps you place work wisely ? update vs render vs load time.",
      { bookId: "hgd3", page: 17, pageEnd: 26 },
    ),
    tags: ["foundations", "m1"],
  },
  {
    id: "fc-un-14",
    deck: "Unity",
    front: "VFX Graph vs Particle System?",
    back: studyBack(
      "VFX Graph is GPU-oriented node authoring for large effects. Shuriken Particle System is the classic CPU-friendly path with different limits.",
      "Pick by particle count, platform, and who will author.",
    ),
    tags: ["vfx", "m5"],
  },
  {
    id: "fc-un-15",
    deck: "Unity",
    front: "Mipmap streaming benefit?",
    back: studyBack(
      "Loads only needed mip levels based on distance/budget to shrink VRAM.",
      "Open worlds with huge texture catalogs rely on it.",
    ),
    tags: ["memory", "textures", "m6"],
  },
  {
    id: "fc-un-16",
    deck: "Unity",
    front: "Shader variants ? why care?",
    back: studyBack(
      "Each keyword/multi_compile permutation compiles a shader. Too many explode build time and memory.",
      "Strip unused keywords; document which features are real product needs.",
    ),
    tags: ["shaders", "build", "m3"],
  },

  // ?? Shaders ??????????????????????????????????????????????????????????????
  {
    id: "fc-sh-01",
    deck: "Shaders",
    front: "Vertex vs fragment shader?",
    back: studyBack(
      "Vertex stage transforms points and passes data along. Fragment stage decides each pixel's color (and depth/clip).",
      "Cost lives in both ? heavy vertex deform + heavy pixels stack.",
      { bookId: "hgd3", page: 13, pageEnd: 16 },
    ),
    tags: ["hlsl", "basics", "m3"],
  },
  {
    id: "fc-sh-02",
    deck: "Shaders",
    front: "Metallic workflow basics?",
    back: studyBack(
      "Metals tint specular with albedo and kill diffuse. Dielectrics keep diffuse albedo; roughness controls highlight size on both.",
      "Wrong metal/rough maps make plastic look like chrome.",
    ),
    tags: ["pbr", "m3"],
  },
  {
    id: "fc-sh-03",
    deck: "Shaders",
    front: "What is Fresnel (intuition)?",
    back: studyBack(
      "Surfaces often reflect more at glancing angles ? useful for rims and edge reflections.",
      "Cheap look-dev trick that reads as 'real materials.'",
    ),
    tags: ["lighting", "lookdev", "m4"],
  },
  {
    id: "fc-sh-04",
    deck: "Shaders",
    front: "Why normalize interpolated normals?",
    back: studyBack(
      "Normals stretched across a triangle can lose length after interpolation ? normalize before lighting for correct N.L.",
      "Skips this and you get soft/wrong shading on curved meshes.",
    ),
    tags: ["math", "hlsl", "m4"],
  },
  {
    id: "fc-sh-05",
    deck: "Shaders",
    front: "Alpha clip vs transparent?",
    back: studyBack(
      "Clip/cutout discards pixels (sharp edges). Transparent blends and sorts ? usually more fill-rate and sorting pain.",
      "Prefer clip when the look allows; save soft alpha for when you need it.",
    ),
    tags: ["transparency", "perf", "m3"],
  },
  {
    id: "fc-sh-06",
    deck: "Shaders",
    front: "Shader Graph vs handwritten HLSL?",
    back: studyBack(
      "Graph = fast artist iteration and subgraphs. HLSL = loops, custom lighting, precise perf control.",
      "Know the escape hatch (Custom Function) when Graph is the wrong tool.",
    ),
    tags: ["workflow", "m3"],
  },
  {
    id: "fc-sh-07",
    deck: "Shaders",
    front: "What is a subgraph?",
    back: studyBack(
      "A reusable Shader Graph chunk (rim, dissolve, wind) with defined inputs/outputs.",
      "Consistency across masters beats copy-paste node nests.",
    ),
    tags: ["shader-graph", "m3"],
  },
  {
    id: "fc-sh-08",
    deck: "Shaders",
    front: "Energy conservation in PBR?",
    back: studyBack(
      "A surface should not bounce more light than it receives ? metal/rough models aim for plausible response.",
      "Stops 'glowing plastic' materials that break the lighting look.",
    ),
    tags: ["pbr", "m3"],
  },
  {
    id: "fc-sh-09",
    deck: "Shaders",
    front: "Shadow bias purpose?",
    back: studyBack(
      "Offsets depth tests to reduce shadow acne. Too much bias causes peter-panning (shadows float).",
      "Artists blame materials; often it's shadow settings.",
    ),
    tags: ["shadows", "m4"],
  },
  {
    id: "fc-sh-10",
    deck: "Shaders",
    front: "Why are transparent shaders costly?",
    back: studyBack(
      "They blend over previous pixels (overdraw), often lose early-z benefits, and need sorting.",
      "VFX and glass stacks are classic budget killers.",
    ),
    tags: ["transparency", "vfx", "m5"],
  },
  {
    id: "fc-sh-11",
    deck: "Shaders",
    front: "Tangent-space normal maps need what?",
    back: studyBack(
      "Correct mesh tangents and an UnpackNormal-style decode so the bumps orient with the surface.",
      "Mirrored UVs and broken tangents = lighting seams.",
    ),
    tags: ["normals", "m3"],
  },
  {
    id: "fc-sh-12",
    deck: "Shaders",
    front: "Half vs float on mobile?",
    back: studyBack(
      "Half can be cheaper on mobile GPUs but risks banding. Keep float for positions and sensitive math.",
      "Precision bugs look like 'shader is broken' to artists.",
    ),
    tags: ["mobile", "precision", "m4"],
  },
  {
    id: "fc-sh-13",
    deck: "Shaders",
    front: "saturate() and lerp() ? memory aids?",
    back: studyBack(
      "saturate clamps to 0?1. lerp(a,b,t) blends a toward b by t. Everyday lighting/mask math.",
      "Reading HLSL snippets becomes much less scary.",
    ),
    tags: ["hlsl", "m4"],
  },
  {
    id: "fc-sh-14",
    deck: "Shaders",
    front: "Inverted hull outline idea?",
    back: studyBack(
      "Draw an extruded backface behind the main mesh in outline color ? classic toon outline trick.",
      "Cheap stylized look; watch extrude distance and sorting.",
    ),
    tags: ["toon", "m4"],
  },
  {
    id: "fc-sh-15",
    deck: "Shaders",
    front: "What is a compute shader dispatch?",
    back: studyBack(
      "Launch of GPU thread groups for a compute kernel ? useful for sims, cull, or texture processing beyond normal fragment shading.",
      "Advanced TA path when particles/fields need GPU scale.",
    ),
    tags: ["compute", "m5"],
  },
  {
    id: "fc-sh-16",
    deck: "Shaders",
    front: "Stencil buffer ? TA uses?",
    back: studyBack(
      "Store refs per pixel to mask later passes ? outlines, x-ray, portals, UI underlays.",
      "Often cleaner than packing hacks into albedo.",
    ),
    tags: ["passes", "m4"],
  },

  // ?? Lighting & look-dev ??????????????????????????????????????????????????
  {
    id: "fc-light-01",
    deck: "Lighting & Look-dev",
    front: "Forward vs deferred shading?",
    back: studyBack(
      "Forward lights objects as they draw. Deferred writes G-buffer properties then lights in screen space ? great for many lights, hungrier on bandwidth/MSAA.",
      "Pipeline choice changes what content is cheap.",
    ),
    tags: ["rendering", "m4"],
  },
  {
    id: "fc-light-02",
    deck: "Lighting & Look-dev",
    front: "What is look-dev?",
    back: studyBack(
      "Finding the visual language for materials/lighting before locking production content.",
      "Early look-dev prevents repainting a thousand assets later.",
      { bookId: "epta", page: 7, pageEnd: 13 },
    ),
    tags: ["lookdev", "m4"],
  },
  {
    id: "fc-light-03",
    deck: "Lighting & Look-dev",
    front: "Shadow cost drivers?",
    back: studyBack(
      "Cascade count/resolution, number of shadow-casting lights, caster complexity, and update frequency.",
      "Often cheaper to cut casters than rewrite the leaf shader.",
    ),
    tags: ["shadows", "m6"],
  },
  {
    id: "fc-light-04",
    deck: "Lighting & Look-dev",
    front: "Baked vs realtime lights?",
    back: studyBack(
      "Baked stores lighting in lightmaps/probes for static scenery. Realtime updates every frame for moving lights/characters.",
      "Mix wrong and you pay twice ? or get flat characters.",
    ),
    tags: ["lighting", "m4"],
  },
  {
    id: "fc-light-05",
    deck: "Lighting & Look-dev",
    front: "Light probes / reflection probes role?",
    back: studyBack(
      "Probes sample baked environmental lighting/reflections for dynamic objects so they fit the scene.",
      "Characters pop into dark rooms without them.",
    ),
    tags: ["lighting", "m4"],
  },
  {
    id: "fc-light-06",
    deck: "Lighting & Look-dev",
    front: "Post effects Volume framework (URP)?",
    back: studyBack(
      "Priority volumes override bloom, color grading, fog, etc. per camera region.",
      "Look without forking materials ? but don't hide mesh bugs with bloom.",
    ),
    tags: ["post", "m4"],
  },
  {
    id: "fc-light-07",
    deck: "Lighting & Look-dev",
    front: "MSAA vs TAA tradeoff?",
    back: studyBack(
      "MSAA costs more on deferred/bandwidth. TAA is cheaper temporally but can soften/ghost.",
      "Per-platform AA is a budget + art-direction call.",
    ),
    tags: ["aa", "m6"],
  },
  {
    id: "fc-light-08",
    deck: "Lighting & Look-dev",
    front: "Meaningful play (design literacy)?",
    back: studyBack(
      "Players should discern what their actions did and how that mattered to the larger game.",
      "TA feedback (hit VFX, UI) must make outcomes readable.",
      { bookId: "rop", page: 33, pageEnd: 39 },
    ),
    tags: ["design", "m4"],
  },

  // ?? VFX ??????????????????????????????????????????????????????????????????
  {
    id: "fc-vfx-01",
    deck: "VFX",
    front: "What is overdraw?",
    back: studyBack(
      "Writing the same screen pixel many times ? transparent particles and UI are usual suspects.",
      "Fill-rate platforms (mobile) punish layered soft particles hard.",
    ),
    tags: ["overdraw", "perf", "m5"],
  },
  {
    id: "fc-vfx-02",
    deck: "VFX",
    front: "How to cut VFX overdraw?",
    back: studyBack(
      "Smaller quads, harder alphas, fewer layers, cull distant FX, bake sequences, LOD particle counts per platform.",
      "Prettier FX can still lose if fill-rate tanks the frame.",
    ),
    tags: ["vfx", "optimization", "m5"],
  },
  {
    id: "fc-vfx-03",
    deck: "VFX",
    front: "Soft particles tradeoff?",
    back: studyBack(
      "Soft edge intersection with depth looks nicer but costs extra samples and can amplify overdraw.",
      "Use where it sells; disable on low SKUs.",
    ),
    tags: ["vfx", "m5"],
  },
  {
    id: "fc-vfx-04",
    deck: "VFX",
    front: "VFX as 'juice' / feedback?",
    back: studyBack(
      "Effects that make game outcomes felt and readable ? hits, charges, telegraphs.",
      "Systems literacy: juice supports meaningful play, not just sparkles.",
      { bookId: "gdp", page: 1, pageEnd: 11 },
    ),
    tags: ["design", "vfx", "m5"],
  },
  {
    id: "fc-vfx-05",
    deck: "VFX",
    front: "Premultiplied alpha ? why know it?",
    back: studyBack(
      "Alpha stored already multiplied into RGB ? blending math differs; mismatches cause dark fringes on particles.",
      "Import settings and shader blend modes must agree.",
    ),
    tags: ["vfx", "blending", "m5"],
  },
  {
    id: "fc-vfx-06",
    deck: "VFX",
    front: "Niagara System vs Emitter (Unreal)?",
    back: studyBack(
      "A System packages emitters. Each Emitter owns spawn/update + renderers for a particle population.",
      "Shared vocabulary for FX handoff with UE artists.",
    ),
    tags: ["niagara", "unreal", "m10"],
  },

  // ?? Optimization ?????????????????????????????????????????????????????????
  {
    id: "fc-op-01",
    deck: "Optimization",
    front: "First rule of optimization?",
    back: studyBack(
      "Measure first. Guessing wastes time and can ruin looks without proving a win.",
      "Baseline ? change one thing ? remeasure ? document.",
    ),
    tags: ["process", "m6"],
  },
  {
    id: "fc-op-02",
    deck: "Optimization",
    front: "CPU-bound vs GPU-bound quick check?",
    back: studyBack(
      "GPU idle while FPS is low ? often CPU/submit bound. GPU ~100% busy ? GPU bound. Confirm with a profiler.",
      "Wrong lever = weeks of wasted shader micro-edits.",
    ),
    tags: ["profiling", "m6"],
  },
  {
    id: "fc-op-03",
    deck: "Optimization",
    front: "Draw call reduction levers?",
    back: studyBack(
      "Batching, instancing, atlasing, fewer unique materials, SRP Batcher / instanced drawing.",
      "Content structure often beats micro-optimizing one shader.",
    ),
    tags: ["drawcalls", "m6"],
  },
  {
    id: "fc-op-04",
    deck: "Optimization",
    front: "Three texture memory reducers?",
    back: studyBack(
      "Lower max size, better compression (ASTC/BC), channel packing, mip streaming, fewer unique maps.",
      "VRAM budgets are TA-owned on many teams.",
    ),
    tags: ["memory", "m6"],
  },
  {
    id: "fc-op-05",
    deck: "Optimization",
    front: "Occlusion culling goal?",
    back: studyBack(
      "Skip drawing things completely hidden behind other geometry.",
      "Works best when worlds are authored with culling in mind.",
      { bookId: "hgd3", page: 138, pageEnd: 146 },
    ),
    tags: ["culling", "m6"],
  },
  {
    id: "fc-op-06",
    deck: "Optimization",
    front: "Why unique materials hurt?",
    back: studyBack(
      "They break batching/instancing and multiply set-pass / PSO variety ? more CPU and hitch risk.",
      "Material libraries > one-off heroes.",
    ),
    tags: ["materials", "m6"],
  },
  {
    id: "fc-op-07",
    deck: "Optimization",
    front: "Hitch vs low average FPS?",
    back: studyBack(
      "Hitch = spike (streaming, PSO, GC). Low FPS = sustained cost. Different fixes.",
      "Players feel spikes even when averages look 'ok.'",
    ),
    tags: ["profiling", "m6"],
  },
  {
    id: "fc-op-08",
    deck: "Optimization",
    front: "RenderDoc primary use?",
    back: studyBack(
      "Capture a frame and inspect draws, textures, shaders, and state at the graphics API level.",
      "Goes deeper than the engine profiler when something looks mysterious.",
    ),
    tags: ["tools", "m6"],
  },
  {
    id: "fc-op-09",
    deck: "Optimization",
    front: "Avoid GetPixels every frame ? why?",
    back: studyBack(
      "Forces GPU?CPU readback and can stall the pipeline. Prefer AsyncGPUReadback or avoid.",
      "Classic 'tool works in editor, tanks in play mode' trap.",
    ),
    tags: ["cpu", "sync", "m7"],
  },
  {
    id: "fc-op-10",
    deck: "Optimization",
    front: "ASTC on mobile ? why?",
    back: studyBack(
      "Flexible block texture compression common on mobile GPUs ? big memory wins with quality knobs.",
      "Platform texture formats are a pipeline setting, not an afterthought.",
    ),
    tags: ["mobile", "textures", "m6"],
  },
  {
    id: "fc-op-11",
    deck: "Optimization",
    front: "TBDR mobile tip?",
    back: studyBack(
      "Many mobiles are tile-based ? huge G-buffers and frequent resolves burn bandwidth.",
      "Forward+ and thrifty post matter more on phone SKUs.",
    ),
    tags: ["mobile", "m6"],
  },
  {
    id: "fc-op-12",
    deck: "Optimization",
    front: "Good optimization case study metrics?",
    back: studyBack(
      "Frame ms, CPU/GPU split, draws/batches, overdraw proxy, texture MB, before/after visuals.",
      "Portfolio gold when you show the capture, not just the conclusion.",
    ),
    tags: ["portfolio", "m11"],
  },

  // ?? Tools & Pipelines ????????????????????????????????????????????????????
  {
    id: "fc-tool-01",
    deck: "Tools & Pipelines",
    front: "Content validation gate?",
    back: studyBack(
      "Automated check (naming, tris, formats, UV rules) that fails import/CI before bad assets ship.",
      "Stops broken content from becoming everyone's weekend.",
    ),
    tags: ["pipeline", "m8"],
  },
  {
    id: "fc-tool-02",
    deck: "Tools & Pipelines",
    front: "Why naming conventions?",
    back: studyBack(
      "Consistent prefixes/tokens power search, automation, and handoffs (SM_, M_, T_, VFX_?).",
      "Humans and scripts both need predictable names.",
      { bookId: "epta", page: 5, pageEnd: 14 },
    ),
    tags: ["pipeline", "m8"],
  },
  {
    id: "fc-tool-03",
    deck: "Tools & Pipelines",
    front: "Regex ? why TAs learn it?",
    back: studyBack(
      "Match and rewrite batch names, validate patterns, scrape logs ? tiny patterns, huge time saves.",
      "Renaming 400 assets by hand is not a personality trait.",
      { bookId: "epta", page: 18, pageEnd: 23 },
    ),
    tags: ["python", "pipeline", "m7"],
  },
  {
    id: "fc-tool-04",
    deck: "Tools & Pipelines",
    front: "JSON / files ? TA mindset?",
    back: studyBack(
      "Configs, catalogs, and exporters often speak JSON/text. Treat files as contracts: validate, version, fail loudly.",
      "Fragile silent parsers create cursed pipeline bugs.",
      { bookId: "epta", page: 15, pageEnd: 23 },
    ),
    tags: ["pipeline", "data", "m7"],
  },
  {
    id: "fc-tool-05",
    deck: "Tools & Pipelines",
    front: "AssetDatabase.RenameAsset vs File.Move?",
    back: studyBack(
      "RenameAsset updates Unity meta GUIDs/references. Raw file moves can orphan .meta and break links.",
      "Editor tools should speak Unity's asset language.",
    ),
    tags: ["editor", "csharp", "m7"],
  },
  {
    id: "fc-tool-06",
    deck: "Tools & Pipelines",
    front: "Editor-only asmdef / folders rule?",
    back: studyBack(
      "Keep editor tools out of player builds with Editor folders and asmdefs.",
      "Shipping editor APIs into players causes broken builds.",
    ),
    tags: ["csharp", "build", "m7"],
  },
  {
    id: "fc-tool-07",
    deck: "Tools & Pipelines",
    front: "Git habit that saves TA weekends?",
    back: studyBack(
      "Small commits, clear messages, never commit Library/Temp, lock/force discussions on huge binary merges.",
      "Pipeline code needs history as much as art needs backups.",
    ),
    tags: ["git", "m8"],
  },
  {
    id: "fc-tool-08",
    deck: "Tools & Pipelines",
    front: "What is an HDA?",
    back: studyBack(
      "Houdini Digital Asset ? a packaged procedural tool artists can drop and drive with parameters.",
      "Repeatable content export beats heroic one-off models.",
    ),
    tags: ["houdini", "m9"],
  },
  {
    id: "fc-tool-09",
    deck: "Tools & Pipelines",
    front: "Build size levers TAs own?",
    back: studyBack(
      "Strip unused shader variants, compress textures, exclude editor assets, prune packages, remote Addressables content.",
      "Ship size is a content problem too.",
    ),
    tags: ["build", "m8"],
  },
  {
    id: "fc-tool-10",
    deck: "Tools & Pipelines",
    front: "Magic circle (design literacy for tools)?",
    back: studyBack(
      "Players step into a special play space with its own boundaries and meanings.",
      "TA tools frame what play is possible ? menus, VFX, levels define that space.",
      { bookId: "rop", page: 150, pageEnd: 155 },
    ),
    tags: ["design", "m6"],
  },

  // ?? Unreal ???????????????????????????????????????????????????????????????
  {
    id: "fc-ue-01",
    deck: "Unreal",
    front: "What is Nanite?",
    back: studyBack(
      "UE5 virtualized micropolygon system for dense rigid meshes ? streams triangle clusters efficiently.",
      "Not a free lunch for skinned/WPO/translucency cases ? check current limits.",
    ),
    tags: ["nanite", "m10"],
  },
  {
    id: "fc-ue-02",
    deck: "Unreal",
    front: "What is Lumen?",
    back: studyBack(
      "UE5 dynamic GI/reflections (software/hardware paths by platform).",
      "Content and budgets still matter ? it is not 'set and forget forever.'",
    ),
    tags: ["lumen", "m10"],
  },
  {
    id: "fc-ue-03",
    deck: "Unreal",
    front: "MIC vs MID?",
    back: studyBack(
      "Material Instance Constant: shared cooked params. Material Instance Dynamic: runtime-created for gameplay-driven changes.",
      "Wrong type wastes memory or blocks batching assumptions.",
    ),
    tags: ["materials", "m10"],
  },
  {
    id: "fc-ue-04",
    deck: "Unreal",
    front: "Static Switch Parameter benefit?",
    back: studyBack(
      "Compile-time feature toggle that strips unused paths ? cheaper than dynamic branches for shipping variants.",
      "Masters stay flexible without runtime cost of every feature.",
    ),
    tags: ["materials", "m10"],
  },
  {
    id: "fc-ue-05",
    deck: "Unreal",
    front: "ISM vs HISM?",
    back: studyBack(
      "Instanced Static Mesh vs Hierarchical ISM ? HISM adds LOD/cluster culling suited to huge foliage counts.",
      "Open-world density without unique draw spam.",
    ),
    tags: ["instancing", "m10"],
  },
  {
    id: "fc-ue-06",
    deck: "Unreal",
    front: "What is PCG in UE5?",
    back: studyBack(
      "Procedural Content Generation graphs that sample, filter, and spawn content (foliage, props, rules).",
      "Rules-driven assembly instead of hand-placing forests.",
    ),
    tags: ["pcg", "m11"],
  },
  {
    id: "fc-ue-07",
    deck: "Unreal",
    front: "PSO hitch?",
    back: studyBack(
      "Stall when a Pipeline State Object compiles on first use ? mitigate with precaching/PSO collections.",
      "Looks like random stutter until you capture the right traces.",
    ),
    tags: ["performance", "m10"],
  },
  {
    id: "fc-ue-08",
    deck: "Unreal",
    front: "Unreal Insights for?",
    back: studyBack(
      "Tracing CPU/GPU timings and hitch analysis across game/render threads.",
      "Same discipline as Unity Profiler ? measure before arguing.",
    ),
    tags: ["profiling", "m10"],
  },
  {
    id: "fc-ue-09",
    deck: "Unreal",
    front: "World Partition purpose?",
    back: studyBack(
      "Streams large worlds in cells so only nearby data loads.",
      "Open-world TA work includes streaming hygiene, not only materials.",
    ),
    tags: ["world", "m10"],
  },
  {
    id: "fc-ue-10",
    deck: "Unreal",
    front: "Material instruction count ? why care?",
    back: studyBack(
      "Proxy for shader cost; expensive materials on dense pixels (foliage/skin) burn the GPU budget.",
      "Masters need budgets, not just node spaghetti beauty.",
    ),
    tags: ["materials", "optimization", "m10"],
  },

  // ?? Design systems literacy ??????????????????????????????????????????????
  {
    id: "fc-des-01",
    deck: "Design Literacy",
    front: "Games as systems ? four ingredients?",
    back: studyBack(
      "Objects, attributes, relationships, and environment ? thinking in systems helps you design tools that change play.",
      "TA tools tweak attributes/relationships; designers own intent.",
      { bookId: "rop", page: 50, pageEnd: 55 },
    ),
    tags: ["design", "systems", "m1"],
  },
  {
    id: "fc-des-02",
    deck: "Design Literacy",
    front: "Emergence ? why TAs care?",
    back: studyBack(
      "Complex outcomes appear from simple interacting rules ? good for elegant tools, bad if unmanaged params explode chaos.",
      "Keep exposed knobs curated so emergent bugs stay rare.",
      { bookId: "rop", page: 50, pageEnd: 55 },
    ),
    tags: ["design", "tools", "m1"],
  },
  {
    id: "fc-des-03",
    deck: "Design Literacy",
    front: "Simplicity birthing complexity (Playlist)?",
    back: studyBack(
      "Simple elegant rules can create deep play (classic Go lesson) ? prefer clean systems over feature piles.",
      "Apply to authoring tools: fewer, better parameters.",
      { bookId: "gdp", page: 1, pageEnd: 11 },
    ),
    tags: ["design", "tools", "m4"],
  },
  {
    id: "fc-des-04",
    deck: "Design Literacy",
    front: "Fairness of randomness ? TA angle?",
    back: studyBack(
      "Players judge whether chance feels fair. Procedural tools and VFX must not feel broken or cheating.",
      "Seedable random, readable telegraphs, and tuning ranges matter.",
      { bookId: "gdp", page: 1, pageEnd: 11 },
    ),
    tags: ["design", "procedural", "m9"],
  },
  {
    id: "fc-des-05",
    deck: "Design Literacy",
    front: "Mechanics-as-message?",
    back: studyBack(
      "How a system plays communicates meaning ? juice, timing, and feedback are part of that message.",
      "TAs who get design literacy ship clearer player-facing FX and UI helpers.",
      { bookId: "gdp", page: 1, pageEnd: 11 },
    ),
    tags: ["design", "vfx", "m5"],
  },

  // ?? Tips / interview-ready ???????????????????????????????????????????????
  {
    id: "fc-tip-01",
    deck: "Technical Artist",
    front: "How do you argue for a technical change?",
    back: studyBack(
      "Bring a profiler baseline, one hypothesized change, and a remeasured delta ? data beats taste wars.",
      "Production respects evidence more than volume.",
    ),
    tags: ["tips", "culture", "m12"],
  },
  {
    id: "fc-tip-02",
    deck: "Optimization",
    front: "Golden optimization loop?",
    back: studyBack(
      "Baseline ? hypothesize ? change one variable ? remeasure ? document. Never shotgun optimize.",
      "Protects art quality while cutting real cost.",
    ),
    tags: ["tips", "profiling", "m6"],
  },
  {
    id: "fc-tip-03",
    deck: "Unity",
    front: "First place to check when Shader Graph looks wrong in URP?",
    back: studyBack(
      "Confirm active render pipeline asset, shader target/keywords, then Frame Debugger for the actual pass.",
      "Half of 'broken shaders' are wrong pipeline context.",
    ),
    tags: ["tips", "shader-graph", "m3"],
  },
  {
    id: "fc-tip-04",
    deck: "Meshes & Texturing",
    front: "DCC ? engine handoff checklist?",
    back: studyBack(
      "Scale, axis, naming, UV sets, collision, LODs, materials, and a short note for the importer.",
      "Checklists beat memory on shipping titles.",
      { bookId: "hgd3", page: 62, pageEnd: 72 },
    ),
    tags: ["tips", "pipeline", "m2"],
  },
  {
    id: "fc-tip-05",
    deck: "Unreal",
    front: "Does Nanite fix all GPU cost?",
    back: studyBack(
      "No ? still budget overdraw, WPO, translucency, shadows, and VFX fill rate.",
      "Interview myth-busting question.",
    ),
    tags: ["tips", "nanite", "m10"],
  },
  {
    id: "fc-tip-06",
    deck: "Design Literacy",
    front: "Why should a TA read design books?",
    back: studyBack(
      "You build tools and feedback that shape play. Literacy in systems, meaningful play, and fairness makes those tools smarter.",
      "Bridges conversations with designers without inventing jargon.",
      { bookId: "rop", page: 33, pageEnd: 39 },
    ),
    tags: ["tips", "design", "m1"],
  },
];
