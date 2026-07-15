import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("public/curriculum");
fs.mkdirSync(outDir, { recursive: true });

const diagrams = {
  pipeline: {
    title: "Rendering Pipeline",
    boxes: ["Scene", "Cull", "Shadows", "Opaque", "Transparent", "Post", "Present"],
  },
  "pbr-maps": {
    title: "PBR Texture Set",
    boxes: ["Albedo", "Normal", "Metallic", "Roughness", "AO", "Height"],
  },
  "draw-calls": {
    title: "Draw Calls vs Batches",
    boxes: ["Meshes", "Materials", "SetPass", "Batches", "GPU"],
  },
  "forward-deferred": {
    title: "Forward vs Deferred",
    boxes: ["Forward shade", "G-buffer", "Lighting pass", "Combine"],
  },
  "shader-stages": {
    title: "Shader Stages",
    boxes: ["Vertex", "Tessellation", "Geometry", "Raster", "Fragment", "Compute"],
  },
  lighting: {
    title: "Real-time Lighting",
    boxes: ["Direct", "Indirect/GI", "Reflection", "Emissive", "Fog"],
  },
  batching: {
    title: "Batching Strategies",
    boxes: ["Static", "Dynamic", "GPU Instancing", "SRP Batcher"],
  },
  memory: {
    title: "Memory Hierarchy",
    boxes: ["VRAM textures", "RT bandwidth", "CPU upload", "Streaming"],
  },
  "urp-hdrp": {
    title: "URP vs HDRP",
    boxes: ["URP scale", "HDRP fidelity", "Quality tiers", "Platform"],
  },
  "vfx-graph": {
    title: "VFX System Flow",
    boxes: ["Spawn", "Simulate", "Render", "Sort", "Overdraw"],
  },
  "asset-pipeline": {
    title: "Content Pipeline",
    boxes: ["DCC", "Export", "Import", "Validate", "Runtime", "Build"],
  },
  "normals-uvs": {
    title: "Mesh Literacy",
    boxes: ["Positions", "Normals", "Tangents", "UV0", "UV1", "Pivot"],
  },
  lods: {
    title: "LOD & Culling",
    boxes: ["LOD0", "LOD1", "LOD2", "Frustum", "Occlusion"],
  },
  profiler: {
    title: "Profiling Loop",
    boxes: ["Baseline", "Capture", "Bottleneck", "Fix", "Verify"],
  },
  tools: {
    title: "TA Tooling Loop",
    boxes: ["Author", "Validate", "Report", "Iterate"],
  },
};

function svg(meta) {
  const w = 920;
  const h = 220;
  const n = meta.boxes.length;
  const bw = Math.min(130, Math.floor((w - 40 - n * 12) / n));
  const gap = 12;
  const start = Math.floor((w - (n * bw + (n - 1) * gap)) / 2);
  let boxes = "";
  meta.boxes.forEach((label, i) => {
    const x = start + i * (bw + gap);
    const y = 90;
    boxes += `<rect x="${x}" y="${y}" width="${bw}" height="70" rx="10" fill="#0f766e" opacity="0.92"/>`;
    boxes += `<text x="${x + bw / 2}" y="${y + 40}" text-anchor="middle" fill="#ecfeff" font-family="Segoe UI,system-ui,sans-serif" font-size="12">${label}</text>`;
    if (i < n - 1) {
      const ax = x + bw + 2;
      const ay = y + 35;
      boxes += `<path d="M${ax} ${ay} L${ax + gap - 4} ${ay}" stroke="#5eead4" stroke-width="2" marker-end="url(#arrow)"/>`;
    }
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${meta.title}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b1220"/>
      <stop offset="100%" stop-color="#132337"/>
    </linearGradient>
    <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#5eead4"/>
    </marker>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <text x="32" y="44" fill="#99f6e4" font-family="Segoe UI,system-ui,sans-serif" font-size="22" font-weight="600">${meta.title}</text>
  <text x="32" y="68" fill="#94a3b8" font-family="Segoe UI,system-ui,sans-serif" font-size="13">Technical Artist reference · study diagram</text>
  ${boxes}
</svg>
`;
}

for (const [id, meta] of Object.entries(diagrams)) {
  fs.writeFileSync(path.join(outDir, `${id}.svg`), svg(meta));
}

console.log(`wrote ${Object.keys(diagrams).length} diagrams to ${outDir}`);
