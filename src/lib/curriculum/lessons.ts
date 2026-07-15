import type { LessonBlockInput } from "./types";
import { enrichLesson } from "./enrich";
import { mentorQuizOverrides } from "./mentor-quizzes";

const lessonsRaw: LessonBlockInput[] = [
  {
    id: "lesson-fundamentals",
    title: "Technical Artist Fundamentals",
    order: 1,
    topicPath: "Fundamentals/Role",
    explanation: `## What a TA actually does
A **Technical Artist** sits between art and engineering. You translate art direction into systems that are **authorable**, **repeatable**, and **within budget**. That means shaders and VFX, but also naming conventions, importers, LODs, material masters, validation tools, and profiling.

## Mental model
Think in **pipelines**: idea → DCC → export → engine import → runtime systems → build. Every stage can inject defects (scale wrong, missing UV1, unique materials exploding draw calls). Your job is to remove friction and guardrails.

## Collaboration
You write docs humans read, demo tools in standup, and negotiate budgets with engineering. Soft skill: explain tradeoffs without jargon assaults.`,
    analogy: "A TA is like a pit-crew chief + toolmaker for the art team: you do not only drive the car (make a shader), you design the garage so twenty cars can race every week.",
    gameExample: "In a live service title, the TA ships a foliage wind shader AND an HDA that generates LODs so environment artists can place biome content without filing engine bugs.",
    miniProject: "Write a one-page 'TA pipeline map' for a small game: boxes for Maya/Blender → FBX → Unity URP → Addressables → Player build. Annotate three failure points you will prevent.",
    homework: ["Interview one online GDC talk on the TA role; list 5 responsibilities.","Audit any Unity sample scene: count unique materials and estimate batch risk.","Draft a naming convention table (SM_/M_/T_/P_/VFX_)."],
    quiz: [
      {
        q: "Primary TA mission?",
        options: ["Only paint textures","Bridge art and tech so content ships in budget","Only write gameplay AI","Only manage producers"],
        answer: "Bridge art and tech so content ships in budget",
        explain: "TA is a hybrid production role, not a single craft silo.",
      },
      {
        q: "Which is a pipeline concern?",
        options: ["FBX scale mismatches","Soundtrack key","Marketing blurb","Voice casting"],
        answer: "FBX scale mismatches",
        explain: "Import scale bugs are classic pipeline defects TAs prevent.",
      },
      {
        q: "Best budget negotiation tool?",
        options: ["Loud opinions","Profiler captures and targets","Ignoring platforms","More bloom"],
        answer: "Profiler captures and targets",
        explain: "Data beats taste arguments in production.",
      },
      {
        q: "Why naming conventions matter?",
        options: ["They look pretty","They enable automation, search, and handoff","Engines require emojis","They replace LODs"],
        answer: "They enable automation, search, and handoff",
        explain: "Tools and humans rely on consistent prefixes/tokens.",
      },
      {
        q: "Vertical slice means?",
        options: ["Only UI","A small complete quality bar across disciplines","Delete all LODs","Offline render"],
        answer: "A small complete quality bar across disciplines",
        explain: "Slices prove the team can ship end-to-end quality.",
      }
    ],
    interviewQs: ["How do you prioritize tool work vs content firefighting?","Describe a time art and engineering wanted opposite things — what did you do?","What does 'production ready' mean for an asset?"],
    commonMistakes: ["Making flashy personal shaders that no artist can control.","Skipping documentation because 'it's obvious'.","Optimizing without a measured baseline."],
    industryTips: ["Ship small tools early; trust builds from weekly wins.","Keep a personal wiki of engine gotchas.","Learn to say no with data (profiler capture > opinion)."],
    estimatedMinutes: 75,
  },
  {
    id: "lesson-unity",
    title: "Unity for Technical Artists",
    order: 2,
    topicPath: "Unity/Engine",
    explanation: `## Unity as a content OS
You must know **Prefabs**, **ScriptableObjects**, **URP/HDRP assets**, **Quality settings**, **Addressables**, and **Frame Debugger**. Scene hierarchy hygiene matters.

## Packages & SRP
Production Unity = Package Manager discipline. Pin versions. URP Renderer Features are your friend for custom passes without forking packages.

## TA scripting surface
Editor folders + asmdefs keep tools out of players. AssetPostprocessor enforces import rules. Prefer AssetDatabase APIs over raw file IO.`,
    analogy: "Unity is a factory floor: Prefabs are jigs, ScriptableObjects are recipe cards, Addressables are the warehouse labels.",
    gameExample: "FPS game uses Addressable weapon skins remote-updated without reshipping the whole player binary.",
    miniProject: "Create a URP scene with a Prefab variant prop kit, one Addressable group, and an Editor menu that selects all materials missing GPU instancing.",
    homework: ["Diff Built-in vs URP docs for lighting differences.","Break and fix a prefab override intentionally.","Capture Frame Debugger of 50 duplicate meshes."],
    quiz: [
      {
        q: "URP stands for?",
        options: ["Ultra Red Pipeline","Universal Render Pipeline","Unreal Render Path","Unified Raster Program"],
        answer: "Universal Render Pipeline",
        explain: "URP is Unity's scalable SRP.",
      },
      {
        q: "Danger of renderer.material?",
        options: ["It is faster","It instantiates a unique material and can break batching","It deletes meshes","It disables lights"],
        answer: "It instantiates a unique material and can break batching",
        explain: "Creates unique instances; prefer MPB/shared.",
      },
      {
        q: "AssetDatabase used for?",
        options: ["Runtime physics","Editor asset create/rename/load operations","Audio DSP","Networking"],
        answer: "Editor asset create/rename/load operations",
        explain: "Editor-only asset pipeline API.",
      },
      {
        q: "Frame Debugger helps with?",
        options: ["Audio latency","Inspecting draw events and batching","Localization","Input lag only"],
        answer: "Inspecting draw events and batching",
        explain: "Per-draw inspection for CPU submit issues.",
      },
      {
        q: "ScriptableObject good for?",
        options: ["Only scene transforms","Shared data assets/configs","Replacing the GPU","Baking OS kernels"],
        answer: "Shared data assets/configs",
        explain: "Data containers reusable across content.",
      }
    ],
    interviewQs: ["SRP Batcher requirements?","When Addressables over Resources?","How do you strip shader variants?"],
    commonMistakes: ["Editing package cache files.","Unique material per instance via .material accessor.","Leaving unused packages bloating builds."],
    industryTips: ["Use MaterialPropertyBlock for per-renderer tweaks.","Quality tiers mirror platform SKUs.","CI headless builds catch import errors early."],
    estimatedMinutes: 90,
  },
  {
    id: "lesson-rendering",
    title: "Rendering Systems",
    order: 3,
    topicPath: "Rendering/Pipeline",
    explanation: `## Rendering for TAs
The engine turns submitted meshes into pixels via **culling → shadows → opaque → sky → transparent → post**. Know whether your target uses **forward** or **deferred**, and what intermediate textures are allocated.

### What you own
- Predict **draw call / setpass** cost from content structure
- Spot **overdraw** (especially VFX/UI)
- Read **Frame Debugger / RenderDoc** without fear

### Practical discipline
When something is expensive, ask: CPU submit? Vertex? Pixel fill? Bandwidth? Pick the lever that matches the bottleneck.`,
    analogy: "Rendering is an assembly line with stations; bottlenecks move — adding workers (GPU power) at the wrong station does nothing if boxes pile up at packaging (CPU submit).",
    gameExample: "An open-world map that is CPU-bound from 15k unique foliages is fixed with instancing/HISMs more than with a cheaper leaf shader.",
    miniProject: "Build a small demo proving you understand Passes, culling, forward/deferred, resource lifetimes. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Rendering and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Rendering aloud."],
    quiz: [
      {
        q: "Primary goal when studying Rendering?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Rendering failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Rendering to a junior artist in plain language.","What metrics prove Rendering work is successful?","Describe a failure mode when Rendering is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Rendering.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 85,
  },
  {
    id: "lesson-shaders",
    title: "Shader Fundamentals",
    order: 4,
    topicPath: "Shaders/Core",
    explanation: `## Shader fundamentals
Shaders are GPU programs: **vertex** transforms, **fragment** shades pixels. States (blend, ZWrite, cull) matter as much as math. PBR shading models define how albedo/metal/roughness respond to light.

### TA craft
Expose only safe parameters, keep variants under control, and document intended use (opaque cutout vs transparent).`,
    analogy: "A shader is a recipe card the GPU cooks millions of times per frame — messy recipes burned at scale.",
    gameExample: "Dissolve death effect clipping on noise with an edge color lerp — classic fragment discard + emissive rim.",
    miniProject: "Build a small demo proving you understand Vertices, fragments, sampling, states. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Shaders and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Shaders aloud."],
    quiz: [
      {
        q: "Primary goal when studying Shaders?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Shaders failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Shaders to a junior artist in plain language.","What metrics prove Shaders work is successful?","Describe a failure mode when Shaders is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Shaders.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 90,
  },
  {
    id: "lesson-shader-graph",
    title: "Shader Graph Production",
    order: 5,
    topicPath: "Shader Graph/Production",
    explanation: `## Production Shader Graph
Use **subgraphs** for shared fresnel/wind/dissolve. Blackboard properties need ranges and categories. Prefer fewer keywords. Custom Function nodes call HLSL includes when nodes are not enough.

### Ship criteria
Another TA can open your graph and understand signal flow in under two minutes.`,
    analogy: "Shader Graph is LEGO; subgraphs are bagged subassemblies you reuse across sets.",
    gameExample: "A studio look-dev library: rim, snow cover, damage blend — three subgraphs composed into environment masters.",
    miniProject: "Build a small demo proving you understand Subgraphs, keywords, artist params. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Shader Graph and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Shader Graph aloud."],
    quiz: [
      {
        q: "Primary goal when studying Shader Graph?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Shader Graph failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Shader Graph to a junior artist in plain language.","What metrics prove Shader Graph work is successful?","Describe a failure mode when Shader Graph is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Shader Graph.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 70,
  },
  {
    id: "lesson-hlsl",
    title: "HLSL for Game TAs",
    order: 6,
    topicPath: "HLSL/Authoring",
    explanation: `## HLSL literacy
Understand appdata/v2f, SV semantics, TRANSFORM_TEX, SAMPLE_TEXTURE2D, and URP lighting includes. CBUFFER layouts affect **SRP Batcher** compatibility. multi_compile creates variants — use sparingly.

### Debug skill
Know how to read compiled shader and confirm keywords active in Frame Debugger.`,
    analogy: "HLSL is the shop-floor CNC G-code behind the pretty Graph UI.",
    gameExample: "Inverted-hull outline pass in a second LightMode with extruded normals and front culling.",
    miniProject: "Build a small demo proving you understand Includes, CBUFFERs, multi_compile, SRP. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to HLSL and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on HLSL aloud."],
    quiz: [
      {
        q: "Primary goal when studying HLSL?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common HLSL failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain HLSL to a junior artist in plain language.","What metrics prove HLSL work is successful?","Describe a failure mode when HLSL is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on HLSL.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 75,
  },
  {
    id: "lesson-vfx-graph",
    title: "VFX Graph",
    order: 7,
    topicPath: "VFX Graph/GPU",
    explanation: `## VFX Graph
GPU-oriented particle authoring with contexts (Initialize/Update/Output). Capacity, bounds, and sorting drive cost. Event systems chain impacts. Prefer reusable templates over one-off monsters.`,
    analogy: "VFX Graph is a particle factory with conveyor belts; capacity is how many units the line can hold.",
    gameExample: "Spell cast: spawn burst on charge complete, GPU simulate sparks, output distorted Distortion quads carefully budgeted.",
    miniProject: "Build a small demo proving you understand GPU events, capacity, sorting. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to VFX Graph and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on VFX Graph aloud."],
    quiz: [
      {
        q: "Primary goal when studying VFX Graph?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common VFX Graph failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain VFX Graph to a junior artist in plain language.","What metrics prove VFX Graph work is successful?","Describe a failure mode when VFX Graph is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on VFX Graph.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 80,
  },
  {
    id: "lesson-particles",
    title: "Particle Systems",
    order: 8,
    topicPath: "Particles/Systems",
    explanation: `## Classic particles
Shuriken modules (emission, velocity, color over life, renderer) still dominate many Unity games. Soft particles fade against depth. Overdraw is the silent killer — shrink quads and reduce layered additive stacks.`,
    analogy: "Particles are confetti cannons; taste is aiming them; budgets are buying fewer cannons that still feel festive.",
    gameExample: "Melee hit: short-lived sparks + flash quad + optional decal — pooled and culled beyond 40m.",
    miniProject: "Build a small demo proving you understand Modules, curves, soft particles, overdraw. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Particles and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Particles aloud."],
    quiz: [
      {
        q: "Primary goal when studying Particles?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Particles failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Particles to a junior artist in plain language.","What metrics prove Particles work is successful?","Describe a failure mode when Particles is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Particles.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 85,
  },
  {
    id: "lesson-lighting",
    title: "Game Lighting",
    order: 9,
    topicPath: "Lighting/Mood",
    explanation: `## Lighting for mood and cost
Mix realtime key lights with baked GI where appropriate. Control exposure/tonemap. Reflection probes and probe volumes lift dynamics. Shadow-casting lights are expensive — budget them like gold.`,
    analogy: "Lighting is cinematography with a frame-time invoice attached to every practical lamp.",
    gameExample: "Horror hallway: one practical, cool fill, fog density — same meshes as sterile hospital variant swapped only by lighting.",
    miniProject: "Build a small demo proving you understand GI, probes, exposure, practicals. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Lighting and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Lighting aloud."],
    quiz: [
      {
        q: "Primary goal when studying Lighting?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Lighting failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Lighting to a junior artist in plain language.","What metrics prove Lighting work is successful?","Describe a failure mode when Lighting is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Lighting.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 90,
  },
  {
    id: "lesson-optimization",
    title: "Content Optimization",
    order: 10,
    topicPath: "Optimization/Budgets",
    explanation: `## Optimization loop
Measure → hypothesize → change one variable → remeasure → document. Own content levers: LODs, materials consolidation, texture sizes, occlusion, Impostors, overdraw cull distances.`,
    analogy: "Optimization is detective work with a stopwatch, not folklore.",
    gameExample: "Village scene: 2200 batches → 400 via atlasing/instancing; GPU ms barely moved because it was CPU submit bound.",
    miniProject: "Build a small demo proving you understand Budgets, batching, LODs, fill-rate. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Optimization and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Optimization aloud."],
    quiz: [
      {
        q: "Primary goal when studying Optimization?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Optimization failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Optimization to a junior artist in plain language.","What metrics prove Optimization work is successful?","Describe a failure mode when Optimization is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Optimization.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 70,
  },
  {
    id: "lesson-profiling",
    title: "Profiling Practice",
    order: 11,
    topicPath: "Profiling/Tools",
    explanation: `## Profiling practice
Unity Profiler markers, Memory Profiler, Frame Debugger; RenderDoc/PIX for GPU; Unreal Insights for UE. Separate hitch spikes from sustained load. Never trust a single capture.`,
    analogy: "Profilers are MRI machines — still photos of a running athlete.",
    gameExample: "First-fight hitch traced to PSO compile; fix via warmup scene + cached collection.",
    miniProject: "Build a small demo proving you understand Unity Profiler, RenderDoc, Insights. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Profiling and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Profiling aloud."],
    quiz: [
      {
        q: "Primary goal when studying Profiling?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Profiling failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Profiling to a junior artist in plain language.","What metrics prove Profiling work is successful?","Describe a failure mode when Profiling is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Profiling.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 75,
  },
  {
    id: "lesson-editor-scripting",
    title: "Unity Editor Scripting",
    order: 12,
    topicPath: "Editor Scripting/Unity",
    explanation: `## Editor tooling
EditorWindow, ScriptableWizard, MenuItem, AssetDatabase, SerializedObject for undo. Dry-run previews prevent artist fear. Emit Markdown reports.`,
    analogy: "Editor scripts are the jigs and calipers of the factory — invisible when perfect, hated when wrong.",
    gameExample: "Batch renamer dry-run lists 400 assets, Apply uses RenameAsset, report committed to repo.",
    miniProject: "Build a small demo proving you understand Windows, wizards, AssetDatabase. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Editor Scripting and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Editor Scripting aloud."],
    quiz: [
      {
        q: "Primary goal when studying Editor Scripting?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Editor Scripting failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Editor Scripting to a junior artist in plain language.","What metrics prove Editor Scripting work is successful?","Describe a failure mode when Editor Scripting is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Editor Scripting.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 80,
  },
  {
    id: "lesson-python",
    title: "Python for Pipelines",
    order: 13,
    topicPath: "Python/Pipeline",
    explanation: `## Python pipelines
Validators, publish tools, FBX checks, JSON reports, CI exit codes. Keep CLIs boring and logs loud. Path-agnostic and idempotent tools survive team growth.`,
    analogy: "Python is the clipboard and checklist runner for DCCs.",
    gameExample: "Pre-publish validator blocks non-manifold hero meshes and missing UV1 with a HTML report.",
    miniProject: "Build a small demo proving you understand Validators, CLIs, DCC automation. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Python and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Python aloud."],
    quiz: [
      {
        q: "Primary goal when studying Python?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Python failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Python to a junior artist in plain language.","What metrics prove Python work is successful?","Describe a failure mode when Python is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Python.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 85,
  },
  {
    id: "lesson-csharp",
    title: "C# for Technical Artists",
    order: 14,
    topicPath: "C#/Unity",
    explanation: `## C# for TAs
Runtime: thin helpers (VFX spawn, material controllers). Editor: importers and windows. ScriptableObjects for catalogs. asmdef isolation. Avoid sync GPU readbacks on hot paths.`,
    analogy: "C# is the remote control — artists press buttons you wired safely.",
    gameExample: "VfxPlayer.Play(HitType) pools instances and applies Color via MPB.",
    miniProject: "Build a small demo proving you understand Runtime helpers, SOs, editor boundaries. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to C# and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on C# aloud."],
    quiz: [
      {
        q: "Primary goal when studying C#?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common C# failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain C# to a junior artist in plain language.","What metrics prove C# work is successful?","Describe a failure mode when C# is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on C#.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 90,
  },
  {
    id: "lesson-git",
    title: "Git & LFS for Games",
    order: 15,
    topicPath: "Git/Workflow",
    explanation: `## Git for games
LFS for binaries, lock where needed, small PRs, never commit Library/.meta pairing discipline. Bake/lightmap churn needs policy.`,
    analogy: "Git without LFS for FBX is like emailing zip files forever.",
    gameExample: "Texture renamed via git mv + meta follows; CI fails if meta missing.",
    miniProject: "Build a small demo proving you understand LFS, locks, binary hygiene, PRs. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Git and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Git aloud."],
    quiz: [
      {
        q: "Primary goal when studying Git?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Git failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Git to a junior artist in plain language.","What metrics prove Git work is successful?","Describe a failure mode when Git is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Git.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 70,
  },
  {
    id: "lesson-build-pipeline",
    title: "Build Pipeline",
    order: 16,
    topicPath: "Build Pipeline/CI",
    explanation: `## Builds & CI
Headless editor builds, artifact storage, smoke tests, Addressables content builds, versioned catalogs. Fail fast on import errors.`,
    analogy: "CI is the night watch that catches fires before players do.",
    gameExample: "PR builds WebGL sample + content catalog; smoke test loads boot scene via Addressables.",
    miniProject: "Build a small demo proving you understand CI, headless, artifacts, smoke tests. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Build Pipeline and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Build Pipeline aloud."],
    quiz: [
      {
        q: "Primary goal when studying Build Pipeline?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Build Pipeline failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Build Pipeline to a junior artist in plain language.","What metrics prove Build Pipeline work is successful?","Describe a failure mode when Build Pipeline is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Build Pipeline.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 75,
  },
  {
    id: "lesson-asset-pipeline",
    title: "Asset Pipeline Design",
    order: 17,
    topicPath: "Asset Pipeline/Gates",
    explanation: `## Asset pipeline design
Naming → validation → import presets → bake → cook → runtime loaders. Gates with severities. Docs artists actually open.`,
    analogy: "A pipeline is a kitchen pass: tickets (assets) leave only when plated correctly.",
    gameExample: "OnPreprocessTexture sets ASTC and max size from folder tokens /Characters/ vs /UI/.",
    miniProject: "Build a small demo proving you understand Gates, naming, importers, QA. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Asset Pipeline and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Asset Pipeline aloud."],
    quiz: [
      {
        q: "Primary goal when studying Asset Pipeline?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Asset Pipeline failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Asset Pipeline to a junior artist in plain language.","What metrics prove Asset Pipeline work is successful?","Describe a failure mode when Asset Pipeline is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Asset Pipeline.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 80,
  },
  {
    id: "lesson-procgen",
    title: "Procedural Generation",
    order: 18,
    topicPath: "Procedural Generation/Runtime",
    explanation: `## Proc gen for games
Seeds, modules, constraints, validation of reachability. Determinism for QA. Artist overrides and exclusion zones. Runtime vs offline cook tradeoffs.`,
    analogy: "Proc gen is a grammar that writes levels — editors still need red pens.",
    gameExample: "Dungeon sockets ensure door-to-door connectivity with seed replay for bug reports.",
    miniProject: "Build a small demo proving you understand Seeds, modules, constraints. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Procedural Generation and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Procedural Generation aloud."],
    quiz: [
      {
        q: "Primary goal when studying Procedural Generation?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Procedural Generation failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Procedural Generation to a junior artist in plain language.","What metrics prove Procedural Generation work is successful?","Describe a failure mode when Procedural Generation is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Procedural Generation.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 85,
  },
  {
    id: "lesson-houdini",
    title: "Houdini for Games",
    order: 19,
    topicPath: "Houdini/HDA",
    explanation: `## Houdini game tools
SOPs → HDA parameters → clean attributes → LOD → FBX/ROP. Engine integrations optional. Design for non-TD artists with clear errors.`,
    analogy: "Houdini is a procedural machine shop — HDAs are the CNC programs artists operate.",
    gameExample: "Rock HDA outputs LOD0–2, UV0, Cd AO, exported to UE as Nanite-optional static mesh.",
    miniProject: "Build a small demo proving you understand HDA design, LODs, export. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Houdini and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Houdini aloud."],
    quiz: [
      {
        q: "Primary goal when studying Houdini?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Houdini failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Houdini to a junior artist in plain language.","What metrics prove Houdini work is successful?","Describe a failure mode when Houdini is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Houdini.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 90,
  },
  {
    id: "lesson-unreal",
    title: "Unreal Engine 5 for TAs",
    order: 20,
    topicPath: "Unreal/UE5",
    explanation: `## UE5 TA essentials
Content Browser hygiene, master materials, Nanite/Lumen decisions, World Partition, Niagara, PCG, Insights. Respect PSO and streaming.`,
    analogy: "UE5 is a city; World Partition is zoning; Nanite is dense downtown architecture that still needs roads (streaming).",
    gameExample: "Landscape biome: Nanite cliffs, HISM foliage, Lumen GI, PCG scatter with path exclusions.",
    miniProject: "Build a small demo proving you understand Materials, Nanite, Lumen, World Partition. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Unreal and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Unreal aloud."],
    quiz: [
      {
        q: "Primary goal when studying Unreal?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Unreal failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Unreal to a junior artist in plain language.","What metrics prove Unreal work is successful?","Describe a failure mode when Unreal is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Unreal.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 70,
  },
  {
    id: "lesson-niagara",
    title: "Niagara VFX",
    order: 21,
    topicPath: "Niagara/VFX",
    explanation: `## Niagara production
Systems/emitters/modules, user parameters, GPU vs CPU, pooling, significance. Designer-safe interfaces beat clever graphs nobody understands.`,
    analogy: "Niagara is an orchestra score — emitters are sections, parameters are the conductor's baton.",
    gameExample: "Pooled impact system parameterized by element color/scale; designers never duplicate emitters.",
    miniProject: "Build a small demo proving you understand Systems, params, pooling, GPU/CPU. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Niagara and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Niagara aloud."],
    quiz: [
      {
        q: "Primary goal when studying Niagara?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Niagara failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Niagara to a junior artist in plain language.","What metrics prove Niagara work is successful?","Describe a failure mode when Niagara is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Niagara.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 75,
  },
  {
    id: "lesson-materials",
    title: "Material Systems",
    order: 22,
    topicPath: "Materials/Masters",
    explanation: `## Material systems
Masters + instances, channel packing, static switches/keywords, sorting for translucency, instruction counts. One master beating thirty forks.`,
    analogy: "A master material is a brand platform; instances are SKUs on the shelf.",
    gameExample: "Environment master with dirt layer + wetness switch; 80% of props as MIs.",
    miniProject: "Build a small demo proving you understand Masters, instances, packing, switches. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Materials and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Materials aloud."],
    quiz: [
      {
        q: "Primary goal when studying Materials?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Materials failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Materials to a junior artist in plain language.","What metrics prove Materials work is successful?","Describe a failure mode when Materials is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Materials.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 80,
  },
  {
    id: "lesson-pcg",
    title: "UE5 PCG Framework",
    order: 23,
    topicPath: "PCG/Scatter",
    explanation: `## PCG graphs
Sample → filter → transform → spawn. Density masks, slope, exclusion, hierarchical generation. Deterministic seeds for QA and multiplayer alignment when needed.`,
    analogy: "PCG is industrial farming of props — fences (exclusions) keep crops off the highway.",
    gameExample: "Forest density from landscape layer; roads carve exclusion; rocks on steep slopes only.",
    miniProject: "Build a small demo proving you understand Graphs, filters, hierarchical gen. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to PCG and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on PCG aloud."],
    quiz: [
      {
        q: "Primary goal when studying PCG?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common PCG failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain PCG to a junior artist in plain language.","What metrics prove PCG work is successful?","Describe a failure mode when PCG is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on PCG.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 85,
  },
  {
    id: "lesson-portfolio",
    title: "Portfolio & Case Studies",
    order: 24,
    topicPath: "Portfolio/CaseStudies",
    explanation: `## Portfolio craft
Problem → constraints → approach → metrics → visuals → learnings. Reel under 90s. Case studies with numbers. Host demos. Align resume verbs with artifacts.`,
    analogy: "Portfolio is a museum: fewer excellent rooms beat a warehouse of sketches.",
    gameExample: "Optimization case study with before/after table next to shader look-dev reel.",
    miniProject: "Build a small demo proving you understand Reels, metrics, storytelling. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Portfolio and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Portfolio aloud."],
    quiz: [
      {
        q: "Primary goal when studying Portfolio?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Portfolio failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Portfolio to a junior artist in plain language.","What metrics prove Portfolio work is successful?","Describe a failure mode when Portfolio is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Portfolio.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 90,
  },
  {
    id: "lesson-interview-prep",
    title: "Interview Preparation",
    order: 25,
    topicPath: "Interview Preparation/Drills",
    explanation: `## Interview prep
Drill Unity/UE/TA/shader banks aloud. Prepare STAR stories. Whiteboard a pipeline. Live-debug a Frame Debugger capture. Ask smart questions about budgets and tools culture.`,
    analogy: "Interviews are co-op boss fights — practice rotations before raid night.",
    gameExample: "Mock: explain SRP Batcher failure, then walk through a dissolve graph, then a conflict STAR story.",
    miniProject: "Build a small demo proving you understand Technical, art-tech, behavioral. Record a 20–40s capture and write 8 bullets on cost/quality tradeoffs.",
    homework: ["Read one official doc page related to Interview Preparation and summarize in 5 bullets.","Create 5 flashcards from mistakes you make while practicing.","Answer two interview questions on Interview Preparation aloud."],
    quiz: [
      {
        q: "Primary goal when studying Interview Preparation?",
        options: ["Ignore cost","Connect visuals, authoring, and performance","Only memorize acronyms","Delete documentation"],
        answer: "Connect visuals, authoring, and performance",
        explain: "TA work balances look, usability, and budget.",
      },
      {
        q: "Best evidence in a review?",
        options: ["Feelings only","Profiler/frame captures + targets","Longer meetings","More bloom always"],
        answer: "Profiler/frame captures + targets",
        explain: "Measured evidence drives production decisions.",
      },
      {
        q: "A common Interview Preparation failure mode?",
        options: ["Clear naming","Unvalidated assumptions shipping to players","Documented budgets","Shared materials"],
        answer: "Unvalidated assumptions shipping to players",
        explain: "Untested content/settings cause live issues.",
      },
      {
        q: "Artist-facing params should be?",
        options: ["All possible floats unbounded","Curated with ranges and safe defaults","Hidden forever","Randomized each frame"],
        answer: "Curated with ranges and safe defaults",
        explain: "Authorability with guardrails.",
      },
      {
        q: "After a successful experiment you should?",
        options: ["Keep it tribal knowledge","Document and productize (tool/subgraph/master)","Delete the scene","Disable version control"],
        answer: "Document and productize (tool/subgraph/master)",
        explain: "TAs turn experiments into team leverage.",
      }
    ],
    interviewQs: ["Explain Interview Preparation to a junior artist in plain language.","What metrics prove Interview Preparation work is successful?","Describe a failure mode when Interview Preparation is ignored."],
    commonMistakes: ["Cargo-cult settings without measuring impact on Interview Preparation.","Skipping platform-specific validation (mobile/console vs PC).","Overexposing unsafe parameters to artists."],
    industryTips: ["Keep a before/after capture for every non-trivial change.","Prefer shared masters/tools over one-off heroes.","Write the README while you still remember why."],
    estimatedMinutes: 70,
  }
];

export const lessons = lessonsRaw.map((raw) => {
  const enriched = enrichLesson(raw);
  const quiz = mentorQuizOverrides[raw.id];
  return quiz ? { ...enriched, quiz } : enriched;
});
