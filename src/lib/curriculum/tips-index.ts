import type { Reference, TipTrick } from "./types";

/** Curated cross-topic tips & tricks with public industry references. */
export const tipsCatalog: (TipTrick & { id: string; topics: string[] })[] = [
  {
    id: "tip-draw-calls",
    topics: ["rendering", "optimization", "unity", "draw", "batching", "fundamentals"],
    tip: "Treat draw calls as orders to the GPU kitchen — batch before you micro-optimize ALU.",
    why: "CPU set-pass cost often dominates before fragment math on mid-range titles.",
    references: [
      {
        title: "Unity Manual — Draw call batching",
        url: "https://docs.unity3d.com/Manual/DrawCallBatching.html",
        type: "docs",
      },
      {
        title: "LearnOpenGL — Hello Triangle (pipeline basics)",
        url: "https://learnopengl.com/Getting-started/Hello-Triangle",
        type: "article",
        author: "Joey de Vries",
      },
    ],
  },
  {
    id: "tip-srp-batcher",
    topics: ["unity", "urp", "shaders", "batching", "optimization"],
    tip: "Keep shader CBUFFER / UnityPerMaterial layouts compatible so SRP Batcher stays eligible.",
    why: "One incompatible variant silently returns you to expensive set-pass storms.",
    references: [
      {
        title: "Unity Manual — SRP Batcher",
        url: "https://docs.unity3d.com/Manual/SRPBatcher.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-mpb",
    topics: ["unity", "materials", "csharp", "batching"],
    tip: "Prefer MaterialPropertyBlock over Renderer.material for per-instance tint/params.",
    why: "`.material` instantiates unique materials, kills batching, and leaks instances.",
    references: [
      {
        title: "Unity Scripting API — MaterialPropertyBlock",
        url: "https://docs.unity3d.com/ScriptReference/MaterialPropertyBlock.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-albedo",
    topics: ["materials", "shaders", "texturing", "pbr"],
    tip: "Albedo must stay lighting-free — no baked AO, no specular baked into base color.",
    why: "Lit pipelines re-light the surface; baked lighting doubles and looks wrong under dynamic lights.",
    references: [
      {
        title: "Unity Manual — Metallic vs Specular workflows",
        url: "https://docs.unity3d.com/Manual/StandardShaderMaterialCharts.html",
        type: "docs",
      },
      {
        title: "Google Filament — Material model",
        url: "https://google.github.io/filament/Materials.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-frame-debugger",
    topics: ["profiling", "unity", "optimization", "rendering"],
    tip: "Open Frame Debugger before guessing — confirm the actual draw that breaks batching.",
    why: "Profilers show cost; frame tools show *why* a batch split happened.",
    references: [
      {
        title: "Unity Manual — Frame Debugger",
        url: "https://docs.unity3d.com/Manual/FrameDebugger.html",
        type: "docs",
      },
      {
        title: "RenderDoc",
        url: "https://renderdoc.org/",
        type: "tool",
      },
    ],
  },
  {
    id: "tip-overdraw",
    topics: ["vfx", "particles", "optimization", "lighting", "mobile"],
    tip: "VFX overdraw is a fill-rate tax — shrink sprites, harden edges, and kill soft fullscreen sheets early.",
    why: "Transparent particles are sorted and blended; overdraw destroys mobile/console GPU time.",
    references: [
      {
        title: "Unity Manual — Particle System optimization",
        url: "https://docs.unity3d.com/Manual/PartSysUsage.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-shader-graph-subgraph",
    topics: ["shader graph", "shaders", "unity", "materials"],
    tip: "Package Fresnel/dissolve/wind into subgraphs with documented inputs.",
    why: "Artists reuse graphs safely; you fix bugs once instead of hunting duplicates.",
    references: [
      {
        title: "Unity Manual — Shader Graph",
        url: "https://docs.unity3d.com/Packages/com.unity.shadergraph@latest",
        type: "docs",
      },
      {
        title: "Catlike Coding — Rendering series",
        url: "https://catlikecoding.com/unity/tutorials/rendering/",
        type: "article",
        author: "Jasper Flick",
      },
    ],
  },
  {
    id: "tip-hlsl-precision",
    topics: ["hlsl", "shaders", "mobile", "optimization"],
    tip: "Use half where platforms allow; keep world-space math in float when precision artifacts appear.",
    why: "Mobile thrives on half, but large-world positions and deep shadows need float.",
    references: [
      {
        title: "Microsoft — HLSL data types",
        url: "https://learn.microsoft.com/en-us/windows/win32/direct3dhlsl/dx-graphics-hlsl-data-types",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-lightmap-uv",
    topics: ["lighting", "meshes", "asset pipeline", "unity", "unreal"],
    tip: "Non-overlapping UV1 with consistent texel density beats heroic unique lighting hacks.",
    why: "Bad lightmap UVs waste atlas space and bake blotches forever.",
    references: [
      {
        title: "Unity Manual — Lighting UVs",
        url: "https://docs.unity3d.com/Manual/LightingGiUvs.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-texture-compression",
    topics: ["textures", "memory", "optimization", "asset pipeline"],
    tip: "Pick ASTC/BC formats per platform; never ship uncompressed UI atlases to devices.",
    why: "Texture memory and bandwidth dominate before vertex counts on many SKUs.",
    references: [
      {
        title: "Unity Manual — Texture compression formats",
        url: "https://docs.unity3d.com/Manual/class-TextureImporterOverride.html",
        type: "docs",
      },
      {
        title: "ARM — ASTC overview",
        url: "https://developer.arm.com/documentation/102202/0100",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-vfx-graph",
    topics: ["vfx graph", "particles", "unity", "vfx"],
    tip: "Prefer GPU events and strips thoughtfully; profile spawn rates against a hard ms budget.",
    why: "VFX Graph scales when you stay conscious of capacity and overdraw.",
    references: [
      {
        title: "Unity Manual — Visual Effect Graph",
        url: "https://docs.unity3d.com/Packages/com.unity.visualeffectgraph@latest",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-niagara",
    topics: ["niagara", "unreal", "vfx", "particles"],
    tip: "Expose user parameters early; keep systems modular so designers tune intensity without forking assets.",
    why: "Production VFX dies when every shot needs an engineer for a scalar.",
    references: [
      {
        title: "Unreal Docs — Niagara Overview",
        url: "https://dev.epicgames.com/documentation/unreal-engine/niagara-overview",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-pcg",
    topics: ["pcg", "unreal", "procgen", "procedural"],
    tip: "PCG graphs need deterministic seeds and budgeted densify/prune — pretty ≠ shippable density.",
    why: "Procedural systems secretly explode instance counts and streaming cost.",
    references: [
      {
        title: "Unreal Docs — Procedural Content Generation Overview",
        url: "https://dev.epicgames.com/documentation/unreal-engine/procedural-content-generation-overview",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-houdini",
    topics: ["houdini", "procgen", "python", "asset pipeline"],
    tip: "Ship HDAs with clear inputs, units, and export SOP presets — engineers shouldn’t open the network.",
    why: "Procedural value is reuse; opaque graphs become single-artist traps.",
    references: [
      {
        title: "SideFX — Houdini for Games",
        url: "https://www.sidefx.com/docs/houdini/games/index.html",
        type: "docs",
      },
      {
        title: "SideFX — PDG",
        url: "https://www.sidefx.com/docs/houdini/tops/index.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-editor-scripting",
    topics: ["editor scripting", "csharp", "unity", "tooling"],
    tip: "Put editor tools behind asmdefs and menu items; never ship `#if UNITY_EDITOR` soup into player assemblies carelessly.",
    why: "Clean assembly boundaries keep player builds lean and tools discoverable.",
    references: [
      {
        title: "Unity Manual — Editor Scripting",
        url: "https://docs.unity3d.com/Manual/ExtendingTheEditor.html",
        type: "docs",
      },
      {
        title: "Unity Manual — Assembly definitions",
        url: "https://docs.unity3d.com/Manual/ScriptCompilationAssemblyDefinitionFiles.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-python-dcc",
    topics: ["python", "maya", "houdini", "pipeline"],
    tip: "Automate rename/export/validate first — boring scripts save more art hours than clever one-offs.",
    why: "Pipeline ROI is measured in prevented human error at scale.",
    references: [
      {
        title: "Autodesk Maya Python API 2.0",
        url: "https://help.autodesk.com/view/MAYAUL/2024/ENU/?guid=Maya_SDK_MERGED_py_html_Python_API_2_0_html",
        type: "docs",
      },
      {
        title: "SideFX — Python in Houdini",
        url: "https://www.sidefx.com/docs/houdini/hom/index.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-git-lfs",
    topics: ["git", "pipeline", "asset pipeline", "build"],
    tip: "Track large binaries with Git LFS and ignore Library/Temp/Intermediate engine folders.",
    why: "Repo bloat and merge hell kill TA velocity more than missing features.",
    references: [
      {
        title: "Git LFS",
        url: "https://git-lfs.com/",
        type: "docs",
      },
      {
        title: "Unity Manual — using external version control",
        url: "https://docs.unity3d.com/Manual/ExternalVersionControlSystemSupport.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-addressables",
    topics: ["build pipeline", "unity", "asset pipeline"],
    tip: "Group Addressables by update cadence (core vs cosmetics) and profile remote load costs.",
    why: "Bad groups ship giant patches or hitch on first play.",
    references: [
      {
        title: "Unity Manual — Addressables",
        url: "https://docs.unity3d.com/Packages/com.unity.addressables@latest",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-unreal-materials",
    topics: ["unreal", "materials", "shaders"],
    tip: "Prefer Material Instances + Material Parameter Collections over duplicated master graphs.",
    why: "Permutation explosion and impossible fixes are classic UE production failures.",
    references: [
      {
        title: "Unreal Docs — Materials",
        url: "https://dev.epicgames.com/documentation/unreal-engine/materials",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-nanite-virtual-shadow",
    topics: ["unreal", "optimization", "lighting", "meshes"],
    tip: "Nanite helps geo, not magic — still budget overdraw, WPO, and translucent lit particles.",
    why: "Teams assume Nanite fixes all GPU pain and then ship fill-rate disasters.",
    references: [
      {
        title: "Unreal Docs — Nanite Virtualized Geometry",
        url: "https://dev.epicgames.com/documentation/unreal-engine/nanite-virtualized-geometry-in-unreal-engine",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-gpu-gems-particles",
    topics: ["particles", "vfx", "gpu", "compute"],
    tip: "Study classic GPU particle chapters, then constrain with modern platform budgets.",
    why: "Great papers teach algorithms; production teaches when *not* to use them.",
    references: [
      {
        title: "GPU Gems — Ch. 6: Fire in Real Time",
        url: "https://developer.nvidia.com/gpugems/gpugems/part-ii-lighting-and-shadows/chapter-6-fire-real-time-vironment",
        type: "book",
        author: "NVIDIA",
      },
      {
        title: "LearnOpenGL — Particles",
        url: "https://learnopengl.com/In-Practice/2D-Game/Particles",
        type: "article",
      },
    ],
  },
  {
    id: "tip-compute-shader",
    topics: ["compute", "hlsl", "gpu", "optimization"],
    tip: "Use compute for large parallel transforms; avoid tiny dispatches that underfill the GPU.",
    why: "Dispatch overhead can erase algorithmic wins on small problem sizes.",
    references: [
      {
        title: "Unity Manual — Compute shaders",
        url: "https://docs.unity3d.com/Manual/class-ComputeShader.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-urp-vs-hdrp",
    topics: ["urp", "hdrp", "unity", "rendering", "lighting"],
    tip: "Pick URP for multi-platform budgets; HDRP only when the whole pipeline can pay fidelity cost.",
    why: "Wrong pipeline choice forces endless art/tech rework mid-project.",
    references: [
      {
        title: "Unity Manual — Universal Render Pipeline",
        url: "https://docs.unity3d.com/Packages/com.unity.render-pipelines.universal@latest",
        type: "docs",
      },
      {
        title: "Unity Manual — High Definition Render Pipeline",
        url: "https://docs.unity3d.com/Packages/com.unity.render-pipelines.high-definition@latest",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-portfolio",
    topics: ["portfolio", "interview", "career"],
    tip: "Show process — budgets, before/after captures, subgraph inputs — not only beauty stills.",
    why: "Hiring TAs hire judgment; pretty alone looks junior.",
    references: [
      {
        title: "GDC Vault (search Technical Artist)",
        url: "https://www.gdcvault.com/",
        type: "video",
      },
    ],
  },
  {
    id: "tip-interview-star",
    topics: ["interview", "behavioral", "hr"],
    tip: "Answer with Situation → Task → Action → Result, then add the metric you measured.",
    why: "TA interviews reward evidence of shipping under constraints.",
    references: [
      {
        title: "Amazon — Behavioral interviews (STAR)",
        url: "https://www.amazon.jobs/content/en/how-we-hire/interviewing-at-amazon",
        type: "article",
      },
    ],
  },
  {
    id: "tip-profiling-loop",
    topics: ["profiling", "optimization", "unity", "unreal"],
    tip: "Baseline → hypothesize → change one variable → remeasure → document.",
    why: "Shotgun optimization creates folklore and regressions.",
    references: [
      {
        title: "Unity Manual — Profiler",
        url: "https://docs.unity3d.com/Manual/Profiler.html",
        type: "docs",
      },
      {
        title: "Unreal Insights",
        url: "https://dev.epicgames.com/documentation/unreal-engine/unreal-insights",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-shadows",
    topics: ["lighting", "shadows", "optimization"],
    tip: "Shadow maps are cascades of bandwidth — tighten distances, bias carefully, cull casters.",
    why: "Shadows often cost more than the lights that need them.",
    references: [
      {
        title: "LearnOpenGL — Shadow Mapping",
        url: "https://learnopengl.com/Advanced-Lighting/Shadows/Shadow-Mapping",
        type: "article",
      },
      {
        title: "Unity Manual — Shadows",
        url: "https://docs.unity3d.com/Manual/Shadows.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-render-texture",
    topics: ["render texture", "unity", "urp", "shaders"],
    tip: "Size RTs to need, reuse them, and watch MSAA/resolve costs on mobile.",
    why: "Offscreen buffers quietly steal bandwidth every frame.",
    references: [
      {
        title: "Unity Manual — Render Texture",
        url: "https://docs.unity3d.com/Manual/class-RenderTexture.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-dungeon-raider",
    topics: ["dungeon", "2d", "project", "beginner", "portfolio"],
    tip: "For Dungeon Raider, ship readable silhouettes and juice before raw content volume.",
    why: "A short polished loop beats a sprawling unfinished dungeon in portfolios.",
    references: [
      {
        title: "Unity Learn — 2D Game Development",
        url: "https://learn.unity.com/",
        type: "docs",
      },
      {
        title: "Unity Manual — Tilemap",
        url: "https://docs.unity3d.com/Manual/class-Tilemap.html",
        type: "docs",
      },
    ],
  },
  {
    id: "tip-ta-rule-one",
    topics: ["python", "csharp", "editor", "automation", "pipeline", "tools"],
    tip: "TA Rule #1: if a task repeats more than twice, script it — after checking time ROI.",
    why: "Guerrilla MVP scripts beat heroic manual labor; avoid gold-plating one-offs.",
    references: [
      {
        title: "Essential Programming for the Technical Artist — Rule #1 & MVP (pp. 5–6)",
        type: "book",
        author: "Chris Roda",
      },
    ],
  },
  {
    id: "tip-meaningful-play-vfx",
    topics: ["vfx", "design", "systems", "portfolio", "juice"],
    tip: "Make action→outcome discernable: VFX/UI should answer ‘did that work?’ in one glance.",
    why: "Meaningful play needs clear outcomes players can integrate into strategy.",
    references: [
      {
        title: "Rules of Play — Meaningful Play (pp. 33–39)",
        type: "book",
        author: "Katie Salen & Eric Zimmerman",
      },
    ],
  },
  {
    id: "tip-power-of-two",
    topics: ["texture", "mip", "assets", "mobile", "memory"],
    tip: "Default textures to power-of-two with mips unless you have a deliberate exception.",
    why: "GPU mip chains and many mobile paths stay friendlier on PoT sizes.",
    references: [
      {
        title: "Holistic Game Development with Unity, 3rd ed. — Power of Two (p. 63)",
        type: "book",
        author: "Penny de Byl",
      },
    ],
  },
  {
    id: "tip-simplicity-systems",
    topics: ["procgen", "houdini", "pcg", "design", "tools"],
    tip: "Prefer a few elegant procgen knobs over a 40-slider punishment panel.",
    why: "Simple rules can still birth deep possibility — complexity should be earned.",
    references: [
      {
        title: "The Game Designer’s Playlist — From Simplicity, The Universe (pp. 1–11)",
        type: "book",
        author: "Zack Hiwiller",
      },
      {
        title: "Rules of Play — Games as Emergent Systems",
        type: "book",
        author: "Katie Salen & Eric Zimmerman",
      },
    ],
  },
  {
    id: "tip-look-dev-rig",
    topics: ["lookdev", "look-dev", "lighting", "materials", "pbr"],
    tip: "Lock look-dev under a neutral grey-ball rig + gameplay post chain before approving hero materials.",
    why: "Materials approved only under a beauty spotlight lie in actual levels — neutral rigs catch energy and roughness mistakes early.",
    references: [
      {
        title: "Essential Programming for the Technical Artist — Look-dev & lighting expectations (pp. 12–13)",
        type: "book",
        author: "Chris Roda",
      },
      {
        title: "Holistic Game Development with Unity, 3rd ed. — Shaders & surface response (pp. 13–16)",
        type: "book",
        author: "Penny de Byl",
      },
    ],
  },
  {
    id: "tip-book-of-shaders",
    topics: ["shaders", "hlsl", "shader-graph", "glsl", "fragment", "noise", "fundamentals"],
    tip: "Before hunting URP include stacks, spend evenings in The Book of Shaders — then rebuild the idea live in Practice Labs → Shader Lab (and pair Python drills in Python Lab).",
    why: "Fragment math becomes muscle memory; Graph/HLSL stop feeling like black boxes when interviews ask ‘explain a dissolve’.",
    references: [
      {
        title: "The Book of Shaders — Home",
        url: "https://thebookofshaders.com/",
        type: "book",
        author: "Patricio Gonzalez Vivo & Jen Lowe",
      },
      {
        title: "The Book of Shaders — Algorithmic drawing (ch. 05)",
        url: "https://thebookofshaders.com/05/",
        type: "book",
        author: "Patricio Gonzalez Vivo & Jen Lowe",
      },
      {
        title: "The Book of Shaders — Noise (ch. 11)",
        url: "https://thebookofshaders.com/11/",
        type: "book",
        author: "Patricio Gonzalez Vivo & Jen Lowe",
      },
    ],
  },
];

export const canonicalReferences: Reference[] = [
  {
    title: "Unity Manual",
    url: "https://docs.unity3d.com/Manual/index.html",
    type: "docs",
  },
  {
    title: "Unreal Engine Documentation",
    url: "https://dev.epicgames.com/documentation/unreal-engine/",
    type: "docs",
  },
  {
    title: "Catlike Coding — Unity Tutorials",
    url: "https://catlikecoding.com/unity/tutorials/",
    author: "Jasper Flick",
    type: "article",
  },
  {
    title: "LearnOpenGL",
    url: "https://learnopengl.com/",
    author: "Joey de Vries",
    type: "article",
  },
  {
    title: "The Book of Shaders",
    url: "https://thebookofshaders.com/",
    author: "Patricio Gonzalez Vivo & Jen Lowe",
    type: "book",
  },
  {
    title: "GPU Gems (NVIDIA)",
    url: "https://developer.nvidia.com/gpugems/gpugems/contributors",
    type: "book",
  },
  {
    title: "Essential Programming for the Technical Artist — Chris Roda (2024)",
    type: "book",
    author: "Chris Roda",
  },
  {
    title: "Holistic Game Development with Unity (3rd ed.) — Penny de Byl",
    type: "book",
    author: "Penny de Byl",
  },
  {
    title: "Rules of Play — Katie Salen & Eric Zimmerman",
    type: "book",
    author: "Katie Salen & Eric Zimmerman",
  },
  {
    title: "The Game Designer’s Playlist — Zack Hiwiller",
    type: "book",
    author: "Zack Hiwiller",
  },
  {
    title: "RenderDoc",
    url: "https://renderdoc.org/",
    type: "tool",
  },
  {
    title: "SideFX Houdini Docs",
    url: "https://www.sidefx.com/docs/houdini/",
    type: "docs",
  },
];

export function tipsForTopics(...topicParts: string[]): TipTrick[] {
  const hay = topicParts.join(" ").toLowerCase();
  const matched = tipsCatalog.filter((entry) =>
    entry.topics.some((topic) => hay.includes(topic.toLowerCase())),
  );
  const picked = (matched.length > 0 ? matched : tipsCatalog.slice(0, 3)).slice(0, 4);
  return picked.map(({ tip, why, references }) => ({ tip, why, references }));
}

export function refsForTopics(...topicParts: string[]): Reference[] {
  const tips = tipsForTopics(...topicParts);
  const map = new Map<string, Reference>();
  for (const tip of tips) {
    for (const ref of tip.references) {
      map.set(ref.url ?? ref.title, ref);
    }
  }
  if (map.size < 2) {
    for (const ref of canonicalReferences.slice(0, 3)) {
      map.set(ref.url ?? ref.title, ref);
    }
  }
  return [...map.values()].slice(0, 6);
}
