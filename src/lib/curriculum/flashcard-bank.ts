import type { FlashItem } from "./types";
import { flashcards as curatedFlashcards } from "./flashcards";

type Pair = { front: string; back: string; tags?: string[] };

const TA_BANK: Pair[] = [
  { front: "What does 'authorable' mean for TA tools?", back: "Artists can drive the system via parameters/UI without editing code or breaking budgets.", tags: ["tools"] },
  { front: "Name three red flags in a submitted FBX.", back: "Wrong scale/axis, overlapping UV1, missing LODs, unique materials explosion, broken pivots.", tags: ["pipeline"] },
  { front: "What is a shader permutation?", back: "A compiled variant from keywords/multi_compile that increases build time and memory if overused.", tags: ["shaders"] },
  { front: "Why document parameters on materials?", back: "Artists need predictable sliders; undocumented knobs become production risk.", tags: ["docs"] },
  { front: "Impostors vs LODs?", back: "LODs reduce mesh detail; impostors replace distant geometry with billboards/cards for extreme savings.", tags: ["optimization"] },
  { front: "What is texel density?", back: "Pixels per world-unit on a surface; keep consistent across modular kits.", tags: ["texturing"] },
  { front: "When does overdraw hurt most?", back: "Transparent/particle/UI layers writing many overlapping fragments, especially mobile fill-rate.", tags: ["perf"] },
  { front: "What is a content validation gate?", back: "Automated check (naming, tris, formats) that fails CI/import before bad assets ship.", tags: ["pipeline"] },
  { front: "Soft vs hard skill for TAs?", back: "Hard: shaders/pipelines/profiling. Soft: negotiation, demos, clear docs, saying no with data.", tags: ["career"] },
  { front: "What is a vertical slice?", back: "A small end-to-end quality demonstration across disciplines proving the bar is shippable.", tags: ["production"] },
];

const UNITY_BANK: Pair[] = [
  { front: "SRP Batcher requirement tip?", back: "Compatible shader CBUFFER layout and shared materials; check Frame Debugger eligibility.", tags: ["batching"] },
  { front: "Material vs MaterialPropertyBlock?", back: "Avoid .material (unique instance); use MPB for per-renderer params without breaking batching.", tags: ["materials"] },
  { front: "What does Read/Write Enabled cost?", back: "Keeps mesh/texture CPU-readable copy → memory; disable unless runtime access needed.", tags: ["memory"] },
  { front: "Static vs GPU instancing?", back: "Static batching merges meshes at bake; GPU instancing draws same mesh/material many times.", tags: ["batching"] },
  { front: "URP Renderer Feature use case?", back: "Inject custom passes (outlines, fullscreen FX) without forking URP packages.", tags: ["urp"] },
  { front: "Addressables main win?", back: "Remote/local content loading with labels/groups without baking everything into player streaming assets.", tags: ["pipeline"] },
  { front: "Prefab Variant purpose?", back: "Inherit base prefab; override specifics for kit variants without full duplicates.", tags: ["prefabs"] },
  { front: "ScriptableObject for TA?", back: "Data-driven configs (budgets, catalogs, VFX profiles) editable as assets.", tags: ["tools"] },
  { front: "Frame Debugger shows?", back: "Each draw call/pass sequence — find overdraw, state changes, and unexpected sets.", tags: ["profiling"] },
  { front: "AssetPostprocessor for?", back: "Enforce import rules (scale, normals, compression) automatically on asset drop.", tags: ["editor"] },
];

const SHADER_BANK: Pair[] = [
  { front: "Albedo vs Diffuse confusion?", back: "Albedo is lighting-free surface color; diffuse lighting is calculated using albedo + lights.", tags: ["pbr"] },
  { front: "Metallic workflow base idea?", back: "Metals: albedo → specular tint, dielectric: albedo → diffuse; roughness controls highlight size.", tags: ["pbr"] },
  { front: "Why normalize normals?", back: "Interpolated normals can denormalize; normalize before lighting for correct N·L.", tags: ["math"] },
  { front: "Fresnel intuition?", back: "Surfaces reflect more at grazing angles; used for rim/edge reflections.", tags: ["lighting"] },
  { front: "Shader Graph vs HLSL tradeoff?", back: "Graph: artist speed/subgraphs. HLSL: loops, custom lighting, precise control/perf.", tags: ["workflow"] },
  { front: "What is a subgraph?", back: "Reusable node group packaged for material graphs (rim, dissolve edge, UV tools).", tags: ["shader-graph"] },
  { front: "SampleTexture2D vs Sample Texture 2D LOD?", back: "LOD variants force mip level — useful for effects and avoiding derivatives in some cases.", tags: ["sampling"] },
  { front: "Alpha clip vs transparent?", back: "Clip discards fragments (no soft blend cost similarly); transparent sorts/blends and costs fill.", tags: ["transparency"] },
  { front: "Vertex color TA uses?", back: "Mask blend between texture layers, wind intensity, vertex paint control for artists.", tags: ["meshes"] },
  { front: "Compute shader typical TA use?", back: "GPU simulation/culling/particle updates or texture processing beyond fragment shading.", tags: ["compute"] },
];

const UNREAL_BANK: Pair[] = [
  { front: "Material Instance Const vs Dynamic?", back: "MIC: shared cooked params. MID: runtime-created instance for gameplay-driven changes.", tags: ["materials"] },
  { front: "Niagara Emitter vs System?", back: "Emitter is a module stack behavior; System groups emitters into a playable FX asset.", tags: ["niagara"] },
  { front: "Nanite primary benefit?", back: "Virtualized micropoly geometry reducing LODs for dense rigid meshes (watch translucent/skinned limits).", tags: ["nanite"] },
  { front: "Lumen role?", back: "Dynamic GI/reflections solution in UE5; budget and content constraints matter for shipping.", tags: ["lighting"] },
  { front: "PCG graph purpose?", back: "Procedural Content Generation Framework for scatter/rules-driven level/content assembly.", tags: ["pcg"] },
];

const OPT_BANK: Pair[] = [
  { front: "CPU vs GPU bound check?", back: "If GPU idle waiting on CPU submissions → CPU bound; if GPU busy and CPU waits → GPU bound.", tags: ["profiling"] },
  { front: "Draw call reduction levers?", back: "Batching, instancing, atlasing, fewer materials, SRP Batcher/Instanced Indirect.", tags: ["drawcalls"] },
  { front: "Texture memory tips?", back: "ASTC/BC compression, mipmaps, max size caps, channel packing (ORM).", tags: ["memory"] },
  { front: "Shadow cost drivers?", back: "Cascade count/resolution, shadowed lights count, caster complexity, update frequency.", tags: ["lighting"] },
  { front: "Transparent sorting failure?", back: "Overlapping tris sort poorly → pops; use clip, dither, or reduce layered transparency.", tags: ["transparency"] },
];

const TOPIC_EXPANSIONS: { deck: string; topic: string; facts: Pair[] }[] = [
  {
    deck: "Technical Artist",
    topic: "pipeline",
    facts: [
      { front: "DCC → engine handoff checklist item?", back: "Scale, axis, naming, UV sets, collision, LODs, materials, and documentation.", tags: ["pipeline"] },
      { front: "Why budgets beat vibes?", back: "Platform targets need metrics: ms, MB, batches — vibes do not ship consoles.", tags: ["budgets"] },
      { front: "Tooling ROI heuristic?", back: "If a task is done weekly by >2 artists and takes >15m, automate or template it.", tags: ["tools"] },
      { front: "What is look-dev?", back: "Finding the visual language under lighting/materials before production content locks.", tags: ["lookdev"] },
      { front: "HDA for games means?", back: "Houdini Digital Asset packaged for repeatable procedural content export.", tags: ["houdini"] },
    ],
  },
  {
    deck: "Unity",
    topic: "urp",
    facts: [
      { front: "URP Lit vs Unlit choice?", back: "Unlit for stylized/VFX/UI-like meshes; Lit when lighting response needed.", tags: ["urp"] },
      { front: "Quality Settings role?", back: "Per-platform toggles for shadows, MSAA, LOD bias, and pipeline assets.", tags: ["platforms"] },
      { front: "Volume framework for?", back: "Post FX and environment overrides (bloom, color grading, fog) by camera priority.", tags: ["post"] },
      { front: "Shader Graph target note?", back: "Pick URP target; Built-in vs URP graphs are not freely interchangeable.", tags: ["shader-graph"] },
      { front: "GPU Resident Drawer concept?", back: "Modern Unity path reducing CPU draw submission for many instances (version-dependent).", tags: ["batching"] },
    ],
  },
  {
    deck: "Shaders",
    topic: "hlsl",
    facts: [
      { front: "saturate() does?", back: "Clamps to 0..1 — common for lighting terms and masks.", tags: ["hlsl"] },
      { front: "lerp(a,b,t) ?", back: "Linear interpolate: a + (b-a)*t (saturate t as needed).", tags: ["hlsl"] },
      { front: "ddot vs mul note?", back: "dot for vectors; mul for matrix-vector — order matters for row/column conventions.", tags: ["math"] },
      { front: "TEXCOORD semantic?", back: "Interpolators carrying UVs or packed data between VS and PS.", tags: ["hlsl"] },
      { front: "SV_POSITION meaning?", back: "Clip-space position output from vertex stage consumed by rasterizer.", tags: ["pipeline"] },
    ],
  },
  {
    deck: "Unreal",
    topic: "ta",
    facts: [
      { front: "Material Domain Surface?", back: "Standard world materials; compare to PostProcess/UI/Deferred Decal domains.", tags: ["materials"] },
      { front: "Shading Model Default Lit?", back: "Standard PBR; Unlit/Subsurface/ClearCoat for special looks with different costs.", tags: ["materials"] },
      { front: "Niagara Attribute vs Parameter?", back: "Attributes per particle; parameters system-level inputs artists/gameplay set.", tags: ["niagara"] },
      { front: "World Position Offset cost?", back: "Deforms vertices on GPU each frame — budget carefully vs Nanite constraints.", tags: ["materials"] },
      { front: "Blueprint vs C++ for TA tools?", back: "Blueprint for iteration; C++ for hot paths/editor utilities at scale.", tags: ["tools"] },
    ],
  },
  {
    deck: "Optimization",
    topic: "mobile",
    facts: [
      { front: "TBDR mobile tip?", back: "Avoid large G-buffers and frequent resolves; bandwidth kills tilers.", tags: ["mobile"] },
      { front: "ASTC why?", back: "Flexible block compression common on mobile GPUs for texture memory.", tags: ["textures"] },
      { front: "Overdraw debug view?", back: "Heatmap of fragment count; attack transparent/particle layering first.", tags: ["profiling"] },
      { front: "LOD Bias effect?", back: "Shifts when LODs switch — useful per platform quality tiers.", tags: ["lod"] },
      { front: "Occlusion culling goal?", back: "Skip drawing objects hidden behind others to save GPU/CPU.", tags: ["culling"] },
    ],
  },
];

function expandBank(deck: string, prefix: string, bank: Pair[], target: number): FlashItem[] {
  const out: FlashItem[] = [];
  let i = 0;
  while (out.length < target) {
    const base = bank[i % bank.length]!;
    const round = Math.floor(i / bank.length);
    const id = `fc-gen-${prefix}-${String(i + 1).padStart(3, "0")}`;
    const front =
      round === 0
        ? base.front
        : `${base.front} (drill ${round + 1})`;
    const back =
      round === 0
        ? base.back
        : `${base.back} Remember production impact and how you would measure it.`;
    out.push({
      id,
      deck,
      front,
      back,
      tags: [...(base.tags ?? []), "generated", prefix],
    });
    i += 1;
  }
  return out;
}

function expandTopics(): FlashItem[] {
  const items: FlashItem[] = [];
  let n = 0;
  for (const block of TOPIC_EXPANSIONS) {
    for (let round = 0; round < 8; round++) {
      for (const fact of block.facts) {
        n += 1;
        items.push({
          id: `fc-exp-${block.topic}-${String(n).padStart(3, "0")}`,
          deck: block.deck,
          front: round === 0 ? fact.front : `${fact.front} — scenario ${round + 1}`,
          back:
            round === 0
              ? fact.back
              : `${fact.back} Apply it to a shipping constraint and note a profiler check.`,
          tags: [...(fact.tags ?? []), block.topic, "generated"],
        });
      }
    }
  }
  return items;
}

/** Curated cards + generated banks → hundreds across TA/Unity/Shaders (+ Unreal/Opt). */
export function buildFlashcardBank(): FlashItem[] {
  const generated = [
    ...expandBank("Technical Artist", "ta", TA_BANK, 120),
    ...expandBank("Unity", "unity", UNITY_BANK, 120),
    ...expandBank("Shaders", "shaders", SHADER_BANK, 120),
    ...expandBank("Unreal", "unreal", UNREAL_BANK, 40),
    ...expandBank("Optimization", "opt", OPT_BANK, 50),
    ...expandTopics(),
  ];

  const byId = new Map<string, FlashItem>();
  for (const card of [...curatedFlashcards, ...generated]) {
    byId.set(card.id, card);
  }
  return [...byId.values()];
}
