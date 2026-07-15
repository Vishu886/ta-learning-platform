import type { InterviewItem } from "./types";
import { interviewBank as curated } from "./interview-bank";

type Spec = {
  category: InterviewItem["category"];
  prefix: string;
  prompts: { prompt: string; sampleAnswer: string; tags: string[]; difficulty: number }[];
};

const GENERATED_SPECS: Spec[] = [
  {
    category: "unity",
    prefix: "unity-extra",
    prompts: [
      {
        prompt: "How do you set up an import pipeline for modular kits in Unity?",
        sampleAnswer:
          "AssetPostprocessor for scale/normals/compression; naming gates; shared materials; LOD groups; document UV1 lightmap policy.",
        tags: ["pipeline", "import"],
        difficulty: 4,
      },
      {
        prompt: "Explain URP vs Built-in lighting differences that break content ports.",
        sampleAnswer:
          "Different lighting models, GI, additional lights, and shader targets. Retarget materials/Shader Graph and re-light; don't assume 1:1.",
        tags: ["urp"],
        difficulty: 5,
      },
      {
        prompt: "How would you teach an artist to use Shader Graph parameters safely?",
        sampleAnswer:
          "Expose ranges, hide advanced keywords, use subgraphs, provide presets, and document what each slider does to cost.",
        tags: ["shader-graph", "mentoring"],
        difficulty: 3,
      },
      {
        prompt: "Diagnose a spike after enabling soft shadows on mobile URP.",
        sampleAnswer:
          "Check cascade count/resolution, shadowed light count, caster lists, and overdraw; capture Frame Debugger + Profiler markers.",
        tags: ["shadows", "mobile"],
        difficulty: 6,
      },
      {
        prompt: "When is VFX Graph preferable to Particle System?",
        sampleAnswer:
          "High count GPU events, complex graph logic, and modern SRP targets where Particle System CPU cost would dominate.",
        tags: ["vfx-graph"],
        difficulty: 4,
      },
    ],
  },
  {
    category: "unreal",
    prefix: "unreal-extra",
    prompts: [
      {
        prompt: "How do you structure a master material for a realistic environment kit?",
        sampleAnswer:
          "Layered masks, UV scales, detail maps, quality switches, and Material Instances for variation without unique masters.",
        tags: ["materials"],
        difficulty: 5,
      },
      {
        prompt: "What is your Niagara profiling workflow?",
        sampleAnswer:
          "Niagara debugger + GPU/CPU stats; reduce overdraw, particle counts, and expensive modules; parameterize intensity for LOD.",
        tags: ["niagara", "perf"],
        difficulty: 6,
      },
      {
        prompt: "When is PCG the wrong tool?",
        sampleAnswer:
          "One-off handcraft that needs unique art direction; PCG shines on rule-driven scatter/volume content at scale.",
        tags: ["pcg"],
        difficulty: 4,
      },
      {
        prompt: "Nanite translucent content — what do you watch for?",
        sampleAnswer:
          "Nanite constraints around masked/translucent/skinned; often fall back to traditional LODs for those cases.",
        tags: ["nanite"],
        difficulty: 7,
      },
      {
        prompt: "How do you keep Material Instance proliferation under control?",
        sampleAnswer:
          "Hierarchy of parents, shared texture sets, naming rules, and audits that detect near-duplicate MICs.",
        tags: ["materials", "pipeline"],
        difficulty: 5,
      },
    ],
  },
  {
    category: "technical_artist",
    prefix: "ta-extra",
    prompts: [
      {
        prompt: "Outline a 30-day onboarding plan for a junior artist joining your pipeline.",
        sampleAnswer:
          "Week 1 naming/import; week 2 materials/LODs; week 3 budgets/tools; week 4 ship a micro asset with your review checklist.",
        tags: ["mentoring"],
        difficulty: 4,
      },
      {
        prompt: "How do you prioritize tooling debt vs feature VFX requests?",
        sampleAnswer:
          "Impact × frequency scoring with producer; schedule tool slices beside features; refuse silent debt that burns weekly hours.",
        tags: ["production"],
        difficulty: 5,
      },
      {
        prompt: "Describe a validation report you would ship to CI.",
        sampleAnswer:
          "Tris, materials, textures sizes, naming, missing LODs, UV overlaps, and fail/warn thresholds with markdown output.",
        tags: ["pipeline", "ci"],
        difficulty: 5,
      },
      {
        prompt: "How do you gather evidence for a performance regression blame?",
        sampleAnswer:
          "Bisect content/changelists, capture profiler+GPU frame, compare budgets, isolate scene toggles (lights/VFX/post).",
        tags: ["profiling"],
        difficulty: 6,
      },
      {
        prompt: "What makes a portfolio piece 'TA-complete'?",
        sampleAnswer:
          "Problem → approach → metrics → tooling/reuse → before/after → what you'd do next. Not just pretty shots.",
        tags: ["portfolio"],
        difficulty: 3,
      },
    ],
  },
  {
    category: "shader",
    prefix: "shader-extra",
    prompts: [
      {
        prompt: "Implement a cheap stylized rim without killing mobile fill-rate. Options?",
        sampleAnswer:
          "Fresnel in opaque pass with clamped intensity; avoid additive transparent fullscreen layers; bake into matcap if needed.",
        tags: ["stylized", "mobile"],
        difficulty: 5,
      },
      {
        prompt: "Explain world-space dissolve edge glow math briefly.",
        sampleAnswer:
          "Noise/threshold against progress; edge = smoothstep band around threshold; glow color * edge; clip or alpha.",
        tags: ["dissolve"],
        difficulty: 5,
      },
      {
        prompt: "When do derivatives (ddx/ddy) cause artifacts?",
        sampleAnswer:
          "In non-uniform flow control / across 2x2 pixel quads; avoid texture grads inside divergent branches.",
        tags: ["hlsl"],
        difficulty: 7,
      },
      {
        prompt: "Channel packing ORM — assignment?",
        sampleAnswer:
          "Common: Occlusion, Roughness, Metallic in RGB; free alpha for height/smoothness variants per studio convention.",
        tags: ["textures"],
        difficulty: 2,
      },
      {
        prompt: "Custom lighting in Shader Graph limits?",
        sampleAnswer:
          "Graph lighting nodes are pipeline-coupled; complex BRDFs/loops often need Custom Function / HLSL.",
        tags: ["shader-graph"],
        difficulty: 6,
      },
    ],
  },
  {
    category: "coding",
    prefix: "coding-extra",
    prompts: [
      {
        prompt: "Write a C# helper that remaps a float from one range to another.",
        sampleAnswer:
          "t = (v-a)/(b-a); return c + t*(d-c); guard divide-by-zero; optionally clamp.",
        tags: ["csharp", "math"],
        difficulty: 2,
      },
      {
        prompt: "How do you avoid stringly typed Editor menu chaos?",
        sampleAnswer:
          "Constants/asmdefs, MenuItem paths curated, ScriptableWizard/EditorWindow with SerializedObject undo.",
        tags: ["editor"],
        difficulty: 4,
      },
      {
        prompt: "Python pipeline script: rename assets safely — key steps?",
        sampleAnswer:
          "Dry-run first, map old→new, handle collisions, update references if possible, log report, commit-friendly diffs.",
        tags: ["python"],
        difficulty: 4,
      },
      {
        prompt: "AABB overlap test — algorithm?",
        sampleAnswer:
          "Overlaps if axis intervals overlap on X and Y and Z (minA < maxB && minB < maxA per axis).",
        tags: ["math"],
        difficulty: 2,
      },
      {
        prompt: "Why prefer burst/jobs for mesh processing?",
        sampleAnswer:
          "Large mesh ops on main thread hitch; jobs/burst parallelize safely with NativeArrays when appropriate.",
        tags: ["performance"],
        difficulty: 6,
      },
    ],
  },
  {
    category: "hr",
    prefix: "hr-extra",
    prompts: [
      {
        prompt: "Why Technical Artist and not pure engineering or pure art?",
        sampleAnswer:
          "You enjoy both visual craft and systems; TA maximizes impact by making teams faster and content shippable.",
        tags: ["career"],
        difficulty: 2,
      },
      {
        prompt: "How do you handle feedback when your shader is 'too expensive'?",
        sampleAnswer:
          "Thank the data, measure, propose alternatives within budget, and present tradeoffs visually.",
        tags: ["soft-skills"],
        difficulty: 3,
      },
      {
        prompt: "Describe remote collaboration habits that keep art-tech aligned.",
        sampleAnswer:
          "Written briefs, shared captures, short Loom demos, clear owners, and async checklists.",
        tags: ["collaboration"],
        difficulty: 3,
      },
    ],
  },
  {
    category: "behavioral",
    prefix: "beh-extra",
    prompts: [
      {
        prompt: "Tell me about shipping under an impossible content crunch.",
        sampleAnswer:
          "Use STAR: scoped MVP, cut scope with producers, automated checks, nightly builds, calm status, and postmortem.",
        tags: ["star"],
        difficulty: 4,
      },
      {
        prompt: "A senior artist rejects your tool. What next?",
        sampleAnswer:
          "Listen for jobs-to-be-done, shadow their workflow, ship a 10-minute win, iterate with them as co-designer.",
        tags: ["mentoring"],
        difficulty: 4,
      },
    ],
  },
  {
    category: "technical",
    prefix: "tech-extra",
    prompts: [
      {
        prompt: "Explain forward+ vs deferred at a hiring-bar level.",
        sampleAnswer:
          "Forward+: tiled light lists with forward shading. Deferred: G-buffer then lighting. Trade bandwidth vs lights/materials features.",
        tags: ["rendering"],
        difficulty: 6,
      },
      {
        prompt: "What is temporal anti-aliasing's main artifact class?",
        sampleAnswer:
          "Ghosting/lag on thin features and fast motion; needs velocity and careful history rejection.",
        tags: ["post"],
        difficulty: 5,
      },
    ],
  },
];

/** Expand interview coverage incrementally while keeping curated prompts primary. */
export function buildInterviewBank(): InterviewItem[] {
  const generated: InterviewItem[] = [];
  let n = 0;
  for (const spec of GENERATED_SPECS) {
    for (let round = 0; round < 6; round++) {
      for (const item of spec.prompts) {
        n += 1;
        generated.push({
          id: `iv-gen-${spec.prefix}-${String(n).padStart(3, "0")}`,
          category: spec.category,
          difficulty: Math.min(10, item.difficulty + Math.floor(round / 2)),
          prompt:
            round === 0
              ? item.prompt
              : `${item.prompt} (Follow-up angle ${round + 1}: include metrics or a concrete ship example.)`,
          sampleAnswer:
            round === 0
              ? item.sampleAnswer
              : `${item.sampleAnswer} Mention a profiler/tool and a failure mode you would watch for.`,
          tags: [...item.tags, "generated", `round-${round + 1}`],
        });
      }
    }
  }

  const byId = new Map<string, InterviewItem>();
  for (const item of [...curated, ...generated]) {
    byId.set(item.id, item);
  }
  return [...byId.values()];
}
