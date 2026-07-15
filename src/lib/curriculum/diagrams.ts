/** Curriculum reference figures living in /public/curriculum */

export type CurriculumFigure = {
  id: string;
  src: string;
  title: string;
  caption: string;
};

export const curriculumFigures: Record<string, CurriculumFigure> = {
  pipeline: {
    id: "pipeline",
    src: "/curriculum/pipeline.svg",
    title: "Rendering Pipeline",
    caption:
      "Figure: High-level real-time pipeline from scene submission through opaque, transparent, post-process, and present.",
  },
  "pbr-maps": {
    id: "pbr-maps",
    src: "/curriculum/pbr-maps.svg",
    title: "PBR Texture Set",
    caption:
      "Figure: Canonical PBR map roles — albedo carries color without lighting baked in; roughness/metal drive microfacet response.",
  },
  "draw-calls": {
    id: "draw-calls",
    src: "/curriculum/draw-calls.svg",
    title: "Draw Calls vs Batches",
    caption:
      "Figure: Content structure (meshes + materials) drives SetPass changes; batching/instancing collapse CPU work before the GPU runs.",
  },
  "forward-deferred": {
    id: "forward-deferred",
    src: "/curriculum/forward-deferred.svg",
    title: "Forward vs Deferred",
    caption:
      "Figure: Forward shades during geometry; deferred writes a G-buffer then lights in screen-space — different bandwidth and light-count tradeoffs.",
  },
  "shader-stages": {
    id: "shader-stages",
    src: "/curriculum/shader-stages.svg",
    title: "Shader Stages",
    caption:
      "Figure: Programmable GPU stages most TAs touch — vertex and fragment daily; compute and optional tessellation/geometry as needed.",
  },
  lighting: {
    id: "lighting",
    src: "/curriculum/lighting.svg",
    title: "Real-time Lighting",
    caption:
      "Figure: Direct lights, indirect/GI, reflections, emissive, and atmospheric contribution compose the final image.",
  },
  batching: {
    id: "batching",
    src: "/curriculum/batching.svg",
    title: "Batching Strategies",
    caption:
      "Figure: Static batching, dynamic batching, GPU instancing, and SRP Batcher solve different CPU/GPU submit patterns.",
  },
  memory: {
    id: "memory",
    src: "/curriculum/memory.svg",
    title: "Memory Hierarchy",
    caption:
      "Figure: Texture VRAM, render-target bandwidth, CPU uploads, and streaming compete — format and resolution are TA levers.",
  },
  "urp-hdrp": {
    id: "urp-hdrp",
    src: "/curriculum/urp-hdrp.svg",
    title: "URP vs HDRP",
    caption:
      "Figure: Choose pipelines by platform fidelity budget; content and shaders are not freely portable without intentional design.",
  },
  "vfx-graph": {
    id: "vfx-graph",
    src: "/curriculum/vfx-graph.svg",
    title: "VFX System Flow",
    caption:
      "Figure: Spawn → simulate → render → sort, with overdraw as the usual fill-rate villain on particle-heavy shots.",
  },
  "asset-pipeline": {
    id: "asset-pipeline",
    src: "/curriculum/asset-pipeline.svg",
    title: "Content Pipeline",
    caption:
      "Figure: DCC → export → import → validate → runtime → build. Defects introduced early compound until ship.",
  },
  "normals-uvs": {
    id: "normals-uvs",
    src: "/curriculum/normals-uvs.svg",
    title: "Mesh Literacy",
    caption:
      "Figure: Positions, normals, tangents, UV channels, and pivots must be game-ready before art polish hides the bugs.",
  },
  lods: {
    id: "lods",
    src: "/curriculum/lods.svg",
    title: "LOD & Culling",
    caption:
      "Figure: Distance LODs plus frustum/occlusion culling keep vertex and pixel work off-screen objects from billing the frame.",
  },
  profiler: {
    id: "profiler",
    src: "/curriculum/profiler.svg",
    title: "Profiling Loop",
    caption:
      "Figure: Baseline → capture → name the bottleneck → fix one variable → verify. Skip any step and you ship cargo-cult settings.",
  },
  tools: {
    id: "tools",
    src: "/curriculum/tools.svg",
    title: "TA Tooling Loop",
    caption:
      "Figure: Author, validate, report, iterate — tools exist so artists ship safely without filing the same bug twice.",
  },
};

/** Map free-text topics / titles to figure ids. */
export function figuresForTopics(topics: string[]): CurriculumFigure[] {
  const hay = topics.join(" ").toLowerCase();
  const picks: string[] = [];
  const add = (id: string) => {
    if (!picks.includes(id) && curriculumFigures[id]) picks.push(id);
  };

  if (/pipeline|render|opaque|transparent|cull/.test(hay)) add("pipeline");
  if (/forward|deferred|g-buffer|gbuffer/.test(hay)) add("forward-deferred");
  if (/pbr|albedo|rough|metal|texture|normal/.test(hay)) add("pbr-maps");
  if (/mesh|uv|pivot|tangent|normal/.test(hay)) add("normals-uvs");
  if (/draw|batch|instancing|setpass|srp/.test(hay)) {
    add("draw-calls");
    add("batching");
  }
  if (/shader|hlsl|vert|frag|cbuffer|graph/.test(hay)) add("shader-stages");
  if (/light|shadow|probe|exposure|gi|indirect/.test(hay)) add("lighting");
  if (/memory|mip|compress|astc|atlas|streaming/.test(hay)) add("memory");
  if (/urp|hdrp|renderer feature/.test(hay)) add("urp-hdrp");
  if (/vfx|particle|trail|overdraw|spawn|emitter|niagara/.test(hay)) add("vfx-graph");
  if (/import|fbx|pipeline|asset|naming|validate|houdini|hda/.test(hay)) add("asset-pipeline");
  if (/lod|cull|occlusion/.test(hay)) add("lods");
  if (/profil|frame debugger|budget|cpu|gpu bound|marker/.test(hay)) add("profiler");
  if (/editor|tool|assetdatabase|python|csharp|automat/.test(hay)) add("tools");

  if (picks.length === 0) add("pipeline");
  return picks.slice(0, 3).map((id) => curriculumFigures[id]!);
}

export function figureForNoteId(noteId: string): CurriculumFigure | undefined {
  const map: Record<string, string> = {
    "kn-rendering-pipeline": "pipeline",
    "kn-gpu": "shader-stages",
    "kn-cpu": "profiler",
    "kn-draw-calls": "draw-calls",
    "kn-batching": "batching",
    "kn-meshes": "normals-uvs",
    "kn-materials": "pbr-maps",
    "kn-lighting": "lighting",
    "kn-shadows": "lighting",
    "kn-texture-compression": "memory",
    "kn-memory": "memory",
    "kn-shader-graph": "shader-stages",
    "kn-hlsl": "shader-stages",
    "kn-compute-shader": "shader-stages",
    "kn-render-texture": "pipeline",
    "kn-urp": "urp-hdrp",
    "kn-hdrp": "urp-hdrp",
    "kn-unity-6": "urp-hdrp",
    "kn-unreal-5": "asset-pipeline",
    "kn-niagara": "vfx-graph",
    "kn-pcg": "tools",
    "kn-houdini": "asset-pipeline",
    "kn-python": "tools",
    "kn-csharp": "tools",
    "kn-asset-pipeline": "asset-pipeline",
    "kn-git-ta": "tools",
    "kn-editor-scripting": "tools",
    "kn-profiling": "profiler",
    "kn-build-pipeline": "asset-pipeline",
    "kn-procedural-generation": "tools",
    "kn-portfolio": "tools",
    "kn-look-dev": "lighting",
    "kn-vfx-graph": "vfx-graph",
    "kn-post-processing": "lighting",
  };
  const id = map[noteId];
  return id ? curriculumFigures[id] : undefined;
}
