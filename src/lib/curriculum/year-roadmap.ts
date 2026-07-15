import type { WeekPlanInput } from "./types";
import { enrichWeek } from "./enrich";

/** 52-week Technical Artist year plan (~3h/day focus). */
const yearRoadmapRaw: WeekPlanInput[] = [
  {
    id: "week-01",
    month: 1,
    week: 1,
    title: "Game TA Foundations",
    objectives: [
      "Complete core study for: Role of TA, Game pipelines overview, Engines map",
      "Ship weekly artifact toward: Explain the TA role and end-to-end content flow",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Role of TA","Game pipelines overview","Engines map"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unity Learn pathway","type":"course"}],
    exercises: [
      "Hands-on lab covering Role of TA",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Explain the TA role and end-to-end content flow",
    portfolioPiece: "WIP note + one annotated screenshot for Game TA Foundations",
    estimatedHours: 15,
    revisionDay: "Week 1 Friday: spaced review of weeks 1–1",
    interviewQuestions: [
      "Explain Role of TA to a non-technical producer.",
      "What can go wrong with Engines map in production?",
      "How would you measure success for this week's outcome: Explain the TA role and end-to-end content flow?"
    ],
    difficulty: "beginner",
    expectedOutcome: "Explain the TA role and end-to-end content flow"
  },
  {
    id: "week-02",
    month: 1,
    week: 2,
    title: "3D Asset Literacy",
    objectives: [
      "Complete core study for: Meshes, Normals, UVs, Pivots",
      "Ship weekly artifact toward: Critique a mesh for game readiness",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Meshes","Normals","UVs","Pivots"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unity Learn pathway","type":"course"}],
    exercises: [
      "Hands-on lab covering Meshes",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Critique a mesh for game readiness",
    portfolioPiece: "WIP note + one annotated screenshot for 3D Asset Literacy",
    estimatedHours: 15,
    revisionDay: "Week 2 Friday: spaced review of weeks 1–2",
    interviewQuestions: [
      "Explain Meshes to a non-technical producer.",
      "What can go wrong with Pivots in production?",
      "How would you measure success for this week's outcome: Critique a mesh for game readiness?"
    ],
    difficulty: "beginner",
    expectedOutcome: "Critique a mesh for game readiness"
  },
  {
    id: "week-03",
    month: 1,
    week: 3,
    title: "Texturing & PBR Basics",
    objectives: [
      "Complete core study for: Albedo, Roughness, Metal, Normals",
      "Ship weekly artifact toward: Author a correct PBR material set",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Albedo","Roughness","Metal","Normals"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unity Learn pathway","type":"course"}],
    exercises: [
      "Hands-on lab covering Albedo",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Author a correct PBR material set",
    portfolioPiece: "WIP note + one annotated screenshot for Texturing & PBR Basics",
    estimatedHours: 15,
    revisionDay: "Week 3 Friday: spaced review of weeks 1–3",
    interviewQuestions: [
      "Explain Albedo to a non-technical producer.",
      "What can go wrong with Normals in production?",
      "How would you measure success for this week's outcome: Author a correct PBR material set?"
    ],
    difficulty: "beginner",
    expectedOutcome: "Author a correct PBR material set"
  },
  {
    id: "week-04",
    month: 1,
    week: 4,
    title: "Engine Import Discipline",
    objectives: [
      "Complete core study for: FBX scale, Materials, Naming",
      "Ship weekly artifact toward: Import a prop kit cleanly into Unity",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["FBX scale","Materials","Naming"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unity Learn pathway","type":"course"}],
    exercises: [
      "Hands-on lab covering FBX scale",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Import a prop kit cleanly into Unity",
    portfolioPiece: "Milestone screenshot/GIF + notes for Engine Import Discipline",
    estimatedHours: 15,
    revisionDay: "Week 4 Friday: spaced review of weeks 1–4",
    interviewQuestions: [
      "Explain FBX scale to a non-technical producer.",
      "What can go wrong with Naming in production?",
      "How would you measure success for this week's outcome: Import a prop kit cleanly into Unity?"
    ],
    difficulty: "beginner",
    expectedOutcome: "Import a prop kit cleanly into Unity"
  },
  {
    id: "week-05",
    month: 2,
    week: 5,
    title: "Unity Editor Mastery",
    objectives: [
      "Complete core study for: Hierarchy, Prefabs, Packages",
      "Ship weekly artifact toward: Build a tidy sample scene architecture",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Hierarchy","Prefabs","Packages"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unity Learn pathway","type":"course"}],
    exercises: [
      "Hands-on lab covering Hierarchy",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Build a tidy sample scene architecture",
    portfolioPiece: "WIP note + one annotated screenshot for Unity Editor Mastery",
    estimatedHours: 15,
    revisionDay: "Week 5 Friday: spaced review of weeks 2–5",
    interviewQuestions: [
      "Explain Hierarchy to a non-technical producer.",
      "What can go wrong with Packages in production?",
      "How would you measure success for this week's outcome: Build a tidy sample scene architecture?"
    ],
    difficulty: "beginner",
    expectedOutcome: "Build a tidy sample scene architecture"
  },
  {
    id: "week-06",
    month: 2,
    week: 6,
    title: "Scenes, Prefabs, Addressables Intro",
    objectives: [
      "Complete core study for: Prefabs, Variants, Addressables basics",
      "Ship weekly artifact toward: Create nested prefabs with variants",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Prefabs","Variants","Addressables basics"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unity Learn pathway","type":"course"}],
    exercises: [
      "Hands-on lab covering Prefabs",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Create nested prefabs with variants",
    portfolioPiece: "WIP note + one annotated screenshot for Scenes, Prefabs, Addressables Intro",
    estimatedHours: 15,
    revisionDay: "Week 6 Friday: spaced review of weeks 3–6",
    interviewQuestions: [
      "Explain Prefabs to a non-technical producer.",
      "What can go wrong with Addressables basics in production?",
      "How would you measure success for this week's outcome: Create nested prefabs with variants?"
    ],
    difficulty: "beginner",
    expectedOutcome: "Create nested prefabs with variants"
  },
  {
    id: "week-07",
    month: 2,
    week: 7,
    title: "URP Setup & Quality Tiers",
    objectives: [
      "Complete core study for: URP Asset, Renderer, Quality",
      "Ship weekly artifact toward: Configure Low/Med/High URP tiers",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["URP Asset","Renderer","Quality"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unity Learn pathway","type":"course"}],
    exercises: [
      "Hands-on lab covering URP Asset",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Configure Low/Med/High URP tiers",
    portfolioPiece: "WIP note + one annotated screenshot for URP Setup & Quality Tiers",
    estimatedHours: 15,
    revisionDay: "Week 7 Friday: spaced review of weeks 4–7",
    interviewQuestions: [
      "Explain URP Asset to a non-technical producer.",
      "What can go wrong with Quality in production?",
      "How would you measure success for this week's outcome: Configure Low/Med/High URP tiers?"
    ],
    difficulty: "beginner",
    expectedOutcome: "Configure Low/Med/High URP tiers"
  },
  {
    id: "week-08",
    month: 2,
    week: 8,
    title: "2D Pipeline Slice (Dungeon Raider)",
    objectives: [
      "Complete core study for: Tilemaps, Sprites, Sorting",
      "Ship weekly artifact toward: Playable Dungeon Raider room slice",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Tilemaps","Sprites","Sorting"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unity Learn pathway","type":"course"}],
    exercises: [
      "Hands-on lab covering Tilemaps",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Playable Dungeon Raider room slice",
    portfolioPiece: "Milestone screenshot/GIF + notes for 2D Pipeline Slice (Dungeon Raider)",
    estimatedHours: 15,
    revisionDay: "Week 8 Friday: spaced review of weeks 5–8",
    interviewQuestions: [
      "Explain Tilemaps to a non-technical producer.",
      "What can go wrong with Sorting in production?",
      "How would you measure success for this week's outcome: Playable Dungeon Raider room slice?"
    ],
    difficulty: "beginner",
    expectedOutcome: "Playable Dungeon Raider room slice"
  },
  {
    id: "week-09",
    month: 3,
    week: 9,
    title: "Rendering Pipeline Deep Dive",
    objectives: [
      "Complete core study for: Forward/Deferred, Passes, Frame Debugger",
      "Ship weekly artifact toward: Trace one frame in Frame Debugger",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Forward/Deferred","Passes","Frame Debugger"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering Forward/Deferred",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Trace one frame in Frame Debugger",
    portfolioPiece: "WIP note + one annotated screenshot for Rendering Pipeline Deep Dive",
    estimatedHours: 18,
    revisionDay: "Week 9 Friday: spaced review of weeks 6–9",
    interviewQuestions: [
      "Explain Forward/Deferred to a non-technical producer.",
      "What can go wrong with Frame Debugger in production?",
      "How would you measure success for this week's outcome: Trace one frame in Frame Debugger?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Trace one frame in Frame Debugger"
  },
  {
    id: "week-10",
    month: 3,
    week: 10,
    title: "Lighting Theory for Games",
    objectives: [
      "Complete core study for: Direct/Indirect, Color temp, Exposure",
      "Ship weekly artifact toward: Light a mood interior A/B",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Direct/Indirect","Color temp","Exposure"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering Direct/Indirect",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Light a mood interior A/B",
    portfolioPiece: "WIP note + one annotated screenshot for Lighting Theory for Games",
    estimatedHours: 18,
    revisionDay: "Week 10 Friday: spaced review of weeks 7–10",
    interviewQuestions: [
      "Explain Direct/Indirect to a non-technical producer.",
      "What can go wrong with Exposure in production?",
      "How would you measure success for this week's outcome: Light a mood interior A/B?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Light a mood interior A/B"
  },
  {
    id: "week-11",
    month: 3,
    week: 11,
    title: "Shadows & Cascades",
    objectives: [
      "Complete core study for: CSM, Bias, Atlas",
      "Ship weekly artifact toward: Tune shadows without acne/peter-pan",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["CSM","Bias","Atlas"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering CSM",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Tune shadows without acne/peter-pan",
    portfolioPiece: "WIP note + one annotated screenshot for Shadows & Cascades",
    estimatedHours: 18,
    revisionDay: "Week 11 Friday: spaced review of weeks 8–11",
    interviewQuestions: [
      "Explain CSM to a non-technical producer.",
      "What can go wrong with Atlas in production?",
      "How would you measure success for this week's outcome: Tune shadows without acne/peter-pan?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Tune shadows without acne/peter-pan"
  },
  {
    id: "week-12",
    month: 3,
    week: 12,
    title: "Reflection & Probes",
    objectives: [
      "Complete core study for: Reflection probes, Probe volumes",
      "Ship weekly artifact toward: Place probes for a glossy corridor",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Reflection probes","Probe volumes"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering Reflection probes",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Place probes for a glossy corridor",
    portfolioPiece: "Milestone screenshot/GIF + notes for Reflection & Probes",
    estimatedHours: 18,
    revisionDay: "Week 12 Friday: spaced review of weeks 9–12",
    interviewQuestions: [
      "Explain Reflection probes to a non-technical producer.",
      "What can go wrong with Probe volumes in production?",
      "How would you measure success for this week's outcome: Place probes for a glossy corridor?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Place probes for a glossy corridor"
  },
  {
    id: "week-13",
    month: 3,
    week: 13,
    title: "Shader Graph Fundamentals",
    objectives: [
      "Complete core study for: Properties, Samples, Master stack",
      "Ship weekly artifact toward: Ship fresnel + dissolve materials",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Properties","Samples","Master stack"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Catlike Coding / Shader refs","type":"article"}],
    exercises: [
      "Hands-on lab covering Properties",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Ship fresnel + dissolve materials",
    portfolioPiece: "WIP note + one annotated screenshot for Shader Graph Fundamentals",
    estimatedHours: 18,
    revisionDay: "Week 13 Friday: spaced review of weeks 10–13",
    interviewQuestions: [
      "Explain Properties to a non-technical producer.",
      "What can go wrong with Master stack in production?",
      "How would you measure success for this week's outcome: Ship fresnel + dissolve materials?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Ship fresnel + dissolve materials"
  },
  {
    id: "week-14",
    month: 4,
    week: 14,
    title: "Look-dev Library",
    objectives: [
      "Complete core study for: Subgraphs, Rims, Toon",
      "Ship weekly artifact toward: Gallery scene with 3 subgraphs",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Subgraphs","Rims","Toon"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Catlike Coding / Shader refs","type":"article"}],
    exercises: [
      "Hands-on lab covering Subgraphs",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Gallery scene with 3 subgraphs",
    portfolioPiece: "WIP note + one annotated screenshot for Look-dev Library",
    estimatedHours: 18,
    revisionDay: "Week 14 Friday: spaced review of weeks 11–14",
    interviewQuestions: [
      "Explain Subgraphs to a non-technical producer.",
      "What can go wrong with Toon in production?",
      "How would you measure success for this week's outcome: Gallery scene with 3 subgraphs?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Gallery scene with 3 subgraphs"
  },
  {
    id: "week-15",
    month: 4,
    week: 15,
    title: "HLSL Literacy",
    objectives: [
      "Complete core study for: vert/frag, CBUFFER, Includes",
      "Ship weekly artifact toward: Write a simple unlit HLSL shader",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["vert/frag","CBUFFER","Includes"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Catlike Coding / Shader refs","type":"article"}],
    exercises: [
      "Hands-on lab covering vert/frag",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Write a simple unlit HLSL shader",
    portfolioPiece: "WIP note + one annotated screenshot for HLSL Literacy",
    estimatedHours: 18,
    revisionDay: "Week 15 Friday: spaced review of weeks 12–15",
    interviewQuestions: [
      "Explain vert/frag to a non-technical producer.",
      "What can go wrong with Includes in production?",
      "How would you measure success for this week's outcome: Write a simple unlit HLSL shader?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Write a simple unlit HLSL shader"
  },
  {
    id: "week-16",
    month: 4,
    week: 16,
    title: "Custom Passes & Outlines",
    objectives: [
      "Complete core study for: Multi-pass, Renderer Features",
      "Ship weekly artifact toward: Toon outline on skinned mesh",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Multi-pass","Renderer Features"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Catlike Coding / Shader refs","type":"article"}],
    exercises: [
      "Hands-on lab covering Multi-pass",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Toon outline on skinned mesh",
    portfolioPiece: "Milestone screenshot/GIF + notes for Custom Passes & Outlines",
    estimatedHours: 18,
    revisionDay: "Week 16 Friday: spaced review of weeks 13–16",
    interviewQuestions: [
      "Explain Multi-pass to a non-technical producer.",
      "What can go wrong with Renderer Features in production?",
      "How would you measure success for this week's outcome: Toon outline on skinned mesh?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Toon outline on skinned mesh"
  },
  {
    id: "week-17",
    month: 4,
    week: 17,
    title: "Particles / Shuriken",
    objectives: [
      "Complete core study for: Modules, Curves, Soft particles",
      "Ship weekly artifact toward: Hit-react particle pack",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Modules","Curves","Soft particles"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Catlike Coding / Shader refs","type":"article"}],
    exercises: [
      "Hands-on lab covering Modules",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Hit-react particle pack",
    portfolioPiece: "WIP note + one annotated screenshot for Particles / Shuriken",
    estimatedHours: 18,
    revisionDay: "Week 17 Friday: spaced review of weeks 14–17",
    interviewQuestions: [
      "Explain Modules to a non-technical producer.",
      "What can go wrong with Soft particles in production?",
      "How would you measure success for this week's outcome: Hit-react particle pack?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Hit-react particle pack"
  },
  {
    id: "week-18",
    month: 5,
    week: 18,
    title: "VFX Graph Foundations",
    objectives: [
      "Complete core study for: Contexts, Events, GPU",
      "Ship weekly artifact toward: Magic burst in VFX Graph",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Contexts","Events","GPU"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Catlike Coding / Shader refs","type":"article"}],
    exercises: [
      "Hands-on lab covering Contexts",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Magic burst in VFX Graph",
    portfolioPiece: "WIP note + one annotated screenshot for VFX Graph Foundations",
    estimatedHours: 18,
    revisionDay: "Week 18 Friday: spaced review of weeks 15–18",
    interviewQuestions: [
      "Explain Contexts to a non-technical producer.",
      "What can go wrong with GPU in production?",
      "How would you measure success for this week's outcome: Magic burst in VFX Graph?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Magic burst in VFX Graph"
  },
  {
    id: "week-19",
    month: 5,
    week: 19,
    title: "Trails, Ribbons, Distortion",
    objectives: [
      "Complete core study for: Trails, Distortion RT",
      "Ship weekly artifact toward: Slash trail + screen distortion",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Trails","Distortion RT"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Catlike Coding / Shader refs","type":"article"}],
    exercises: [
      "Hands-on lab covering Trails",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Slash trail + screen distortion",
    portfolioPiece: "WIP note + one annotated screenshot for Trails, Ribbons, Distortion",
    estimatedHours: 18,
    revisionDay: "Week 19 Friday: spaced review of weeks 16–19",
    interviewQuestions: [
      "Explain Trails to a non-technical producer.",
      "What can go wrong with Distortion RT in production?",
      "How would you measure success for this week's outcome: Slash trail + screen distortion?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Slash trail + screen distortion"
  },
  {
    id: "week-20",
    month: 5,
    week: 20,
    title: "VFX Budgeting",
    objectives: [
      "Complete core study for: Overdraw, LOD, Pooling",
      "Ship weekly artifact toward: Cut overdraw 30%+ on combat FX",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Overdraw","LOD","Pooling"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Catlike Coding / Shader refs","type":"article"}],
    exercises: [
      "Hands-on lab covering Overdraw",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Cut overdraw 30%+ on combat FX",
    portfolioPiece: "Milestone screenshot/GIF + notes for VFX Budgeting",
    estimatedHours: 18,
    revisionDay: "Week 20 Friday: spaced review of weeks 17–20",
    interviewQuestions: [
      "Explain Overdraw to a non-technical producer.",
      "What can go wrong with Pooling in production?",
      "How would you measure success for this week's outcome: Cut overdraw 30%+ on combat FX?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Cut overdraw 30%+ on combat FX"
  },
  {
    id: "week-21",
    month: 5,
    week: 21,
    title: "Profiling Methodology",
    objectives: [
      "Complete core study for: CPU/GPU bound, Markers",
      "Ship weekly artifact toward: Baseline metrics doc for a scene",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["CPU/GPU bound","Markers"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering CPU/GPU bound",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Baseline metrics doc for a scene",
    portfolioPiece: "WIP note + one annotated screenshot for Profiling Methodology",
    estimatedHours: 18,
    revisionDay: "Week 21 Friday: spaced review of weeks 18–21",
    interviewQuestions: [
      "Explain CPU/GPU bound to a non-technical producer.",
      "What can go wrong with Markers in production?",
      "How would you measure success for this week's outcome: Baseline metrics doc for a scene?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Baseline metrics doc for a scene"
  },
  {
    id: "week-22",
    month: 6,
    week: 22,
    title: "Batching & Instancing",
    objectives: [
      "Complete core study for: SRP Batcher, GPU Instancing",
      "Ship weekly artifact toward: Prove batching wins via Frame Debugger",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["SRP Batcher","GPU Instancing"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering SRP Batcher",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Prove batching wins via Frame Debugger",
    portfolioPiece: "WIP note + one annotated screenshot for Batching & Instancing",
    estimatedHours: 18,
    revisionDay: "Week 22 Friday: spaced review of weeks 19–22",
    interviewQuestions: [
      "Explain SRP Batcher to a non-technical producer.",
      "What can go wrong with GPU Instancing in production?",
      "How would you measure success for this week's outcome: Prove batching wins via Frame Debugger?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Prove batching wins via Frame Debugger"
  },
  {
    id: "week-23",
    month: 6,
    week: 23,
    title: "Texture Memory & Streaming",
    objectives: [
      "Complete core study for: ASTC/BC, Mip streaming",
      "Ship weekly artifact toward: Memory Profiler before/after",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["ASTC/BC","Mip streaming"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering ASTC/BC",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Memory Profiler before/after",
    portfolioPiece: "WIP note + one annotated screenshot for Texture Memory & Streaming",
    estimatedHours: 18,
    revisionDay: "Week 23 Friday: spaced review of weeks 20–23",
    interviewQuestions: [
      "Explain ASTC/BC to a non-technical producer.",
      "What can go wrong with Mip streaming in production?",
      "How would you measure success for this week's outcome: Memory Profiler before/after?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Memory Profiler before/after"
  },
  {
    id: "week-24",
    month: 6,
    week: 24,
    title: "Optimization Case Study",
    objectives: [
      "Complete core study for: Hypotheses, Fixes, Results",
      "Ship weekly artifact toward: Published optimization write-up",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Hypotheses","Fixes","Results"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering Hypotheses",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Published optimization write-up",
    portfolioPiece: "Milestone screenshot/GIF + notes for Optimization Case Study",
    estimatedHours: 20,
    revisionDay: "Week 24 Friday: spaced review of weeks 21–24",
    interviewQuestions: [
      "Explain Hypotheses to a non-technical producer.",
      "What can go wrong with Results in production?",
      "How would you measure success for this week's outcome: Published optimization write-up?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Published optimization write-up"
  },
  {
    id: "week-25",
    month: 6,
    week: 25,
    title: "C# for TAs",
    objectives: [
      "Complete core study for: SO, Editors, Lifecycle",
      "Ship weekly artifact toward: Material controller ScriptableObject",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["SO","Editors","Lifecycle"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering SO",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Material controller ScriptableObject",
    portfolioPiece: "WIP note + one annotated screenshot for C# for TAs",
    estimatedHours: 18,
    revisionDay: "Week 25 Friday: spaced review of weeks 22–25",
    interviewQuestions: [
      "Explain SO to a non-technical producer.",
      "What can go wrong with Lifecycle in production?",
      "How would you measure success for this week's outcome: Material controller ScriptableObject?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Material controller ScriptableObject"
  },
  {
    id: "week-26",
    month: 6,
    week: 26,
    title: "Editor Scripting",
    objectives: [
      "Complete core study for: EditorWindow, AssetDatabase",
      "Ship weekly artifact toward: Batch renamer with dry-run",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["EditorWindow","AssetDatabase"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering EditorWindow",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Batch renamer with dry-run",
    portfolioPiece: "WIP note + one annotated screenshot for Editor Scripting",
    estimatedHours: 18,
    revisionDay: "Week 26 Friday: spaced review of weeks 23–26",
    interviewQuestions: [
      "Explain EditorWindow to a non-technical producer.",
      "What can go wrong with AssetDatabase in production?",
      "How would you measure success for this week's outcome: Batch renamer with dry-run?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Batch renamer with dry-run"
  },
  {
    id: "week-27",
    month: 7,
    week: 27,
    title: "Asset Postprocessors",
    objectives: [
      "Complete core study for: Model, Texture hooks",
      "Ship weekly artifact toward: Auto-enforce import settings",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Model","Texture hooks"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering Model",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Auto-enforce import settings",
    portfolioPiece: "WIP note + one annotated screenshot for Asset Postprocessors",
    estimatedHours: 18,
    revisionDay: "Week 27 Friday: spaced review of weeks 24–27",
    interviewQuestions: [
      "Explain Model to a non-technical producer.",
      "What can go wrong with Texture hooks in production?",
      "How would you measure success for this week's outcome: Auto-enforce import settings?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Auto-enforce import settings"
  },
  {
    id: "week-28",
    month: 7,
    week: 28,
    title: "Python DCC Automation",
    objectives: [
      "Complete core study for: Validators, CLI, JSON",
      "Ship weekly artifact toward: FBX validator + report",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Validators","CLI","JSON"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering Validators",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: FBX validator + report",
    portfolioPiece: "Milestone screenshot/GIF + notes for Python DCC Automation",
    estimatedHours: 18,
    revisionDay: "Week 28 Friday: spaced review of weeks 25–28",
    interviewQuestions: [
      "Explain Validators to a non-technical producer.",
      "What can go wrong with JSON in production?",
      "How would you measure success for this week's outcome: FBX validator + report?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "FBX validator + report"
  },
  {
    id: "week-29",
    month: 7,
    week: 29,
    title: "Procedural Thinking",
    objectives: [
      "Complete core study for: Seeds, Modules, Grammars",
      "Ship weekly artifact toward: Deterministic layout generator design",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Seeds","Modules","Grammars"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering Seeds",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Deterministic layout generator design",
    portfolioPiece: "WIP note + one annotated screenshot for Procedural Thinking",
    estimatedHours: 18,
    revisionDay: "Week 29 Friday: spaced review of weeks 26–29",
    interviewQuestions: [
      "Explain Seeds to a non-technical producer.",
      "What can go wrong with Grammars in production?",
      "How would you measure success for this week's outcome: Deterministic layout generator design?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Deterministic layout generator design"
  },
  {
    id: "week-30",
    month: 7,
    week: 30,
    title: "Runtime Proc Gen (Unity)",
    objectives: [
      "Complete core study for: Dungeon modules, Sockets",
      "Ship weekly artifact toward: Seeded dungeon graph",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Dungeon modules","Sockets"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering Dungeon modules",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Seeded dungeon graph",
    portfolioPiece: "WIP note + one annotated screenshot for Runtime Proc Gen (Unity)",
    estimatedHours: 20,
    revisionDay: "Week 30 Friday: spaced review of weeks 27–30",
    interviewQuestions: [
      "Explain Dungeon modules to a non-technical producer.",
      "What can go wrong with Sockets in production?",
      "How would you measure success for this week's outcome: Seeded dungeon graph?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Seeded dungeon graph"
  },
  {
    id: "week-31",
    month: 8,
    week: 31,
    title: "Houdini Foundations",
    objectives: [
      "Complete core study for: SOPs, Attributes, HDA",
      "Ship weekly artifact toward: First rock HDA export",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["SOPs","Attributes","HDA"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering SOPs",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: First rock HDA export",
    portfolioPiece: "WIP note + one annotated screenshot for Houdini Foundations",
    estimatedHours: 20,
    revisionDay: "Week 31 Friday: spaced review of weeks 28–31",
    interviewQuestions: [
      "Explain SOPs to a non-technical producer.",
      "What can go wrong with HDA in production?",
      "How would you measure success for this week's outcome: First rock HDA export?"
    ],
    difficulty: "advanced",
    expectedOutcome: "First rock HDA export"
  },
  {
    id: "week-32",
    month: 8,
    week: 32,
    title: "Houdini Game Export",
    objectives: [
      "Complete core study for: LOD, FBX, Engine",
      "Ship weekly artifact toward: LOD rocks in engine scene",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["LOD","FBX","Engine"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"}],
    exercises: [
      "Hands-on lab covering LOD",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: LOD rocks in engine scene",
    portfolioPiece: "Milestone screenshot/GIF + notes for Houdini Game Export",
    estimatedHours: 20,
    revisionDay: "Week 32 Friday: spaced review of weeks 29–32",
    interviewQuestions: [
      "Explain LOD to a non-technical producer.",
      "What can go wrong with Engine in production?",
      "How would you measure success for this week's outcome: LOD rocks in engine scene?"
    ],
    difficulty: "advanced",
    expectedOutcome: "LOD rocks in engine scene"
  },
  {
    id: "week-33",
    month: 8,
    week: 33,
    title: "Unreal 5 Orientation",
    objectives: [
      "Complete core study for: Editor, Content Browser, World",
      "Ship weekly artifact toward: Portable prop kit in UE5",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Editor","Content Browser","World"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"}],
    exercises: [
      "Hands-on lab covering Editor",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Portable prop kit in UE5",
    portfolioPiece: "WIP note + one annotated screenshot for Unreal 5 Orientation",
    estimatedHours: 18,
    revisionDay: "Week 33 Friday: spaced review of weeks 30–33",
    interviewQuestions: [
      "Explain Editor to a non-technical producer.",
      "What can go wrong with World in production?",
      "How would you measure success for this week's outcome: Portable prop kit in UE5?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Portable prop kit in UE5"
  },
  {
    id: "week-34",
    month: 8,
    week: 34,
    title: "UE Materials & Instances",
    objectives: [
      "Complete core study for: Master, MIC, Switches",
      "Ship weekly artifact toward: Master material with 8 MIs",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Master","MIC","Switches"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"}],
    exercises: [
      "Hands-on lab covering Master",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Master material with 8 MIs",
    portfolioPiece: "WIP note + one annotated screenshot for UE Materials & Instances",
    estimatedHours: 18,
    revisionDay: "Week 34 Friday: spaced review of weeks 31–34",
    interviewQuestions: [
      "Explain Master to a non-technical producer.",
      "What can go wrong with Switches in production?",
      "How would you measure success for this week's outcome: Master material with 8 MIs?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Master material with 8 MIs"
  },
  {
    id: "week-35",
    month: 9,
    week: 35,
    title: "Nanite & Lumen Practical",
    objectives: [
      "Complete core study for: When to use, Limits",
      "Ship weekly artifact toward: Comparison scene Nanite on/off",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["When to use","Limits"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"}],
    exercises: [
      "Hands-on lab covering When to use",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Comparison scene Nanite on/off",
    portfolioPiece: "WIP note + one annotated screenshot for Nanite & Lumen Practical",
    estimatedHours: 20,
    revisionDay: "Week 35 Friday: spaced review of weeks 32–35",
    interviewQuestions: [
      "Explain When to use to a non-technical producer.",
      "What can go wrong with Limits in production?",
      "How would you measure success for this week's outcome: Comparison scene Nanite on/off?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Comparison scene Nanite on/off"
  },
  {
    id: "week-36",
    month: 9,
    week: 36,
    title: "Niagara Spell System",
    objectives: [
      "Complete core study for: Emitters, Parameters, Pool",
      "Ship weekly artifact toward: Charge/projectile/impact spell",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Emitters","Parameters","Pool"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"}],
    exercises: [
      "Hands-on lab covering Emitters",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Charge/projectile/impact spell",
    portfolioPiece: "Milestone screenshot/GIF + notes for Niagara Spell System",
    estimatedHours: 20,
    revisionDay: "Week 36 Friday: spaced review of weeks 33–36",
    interviewQuestions: [
      "Explain Emitters to a non-technical producer.",
      "What can go wrong with Pool in production?",
      "How would you measure success for this week's outcome: Charge/projectile/impact spell?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Charge/projectile/impact spell"
  },
  {
    id: "week-37",
    month: 9,
    week: 37,
    title: "PCG Scatter Graphs",
    objectives: [
      "Complete core study for: Sample, Filter, Spawn",
      "Ship weekly artifact toward: Biome scatter with exclusions",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Sample","Filter","Spawn"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"}],
    exercises: [
      "Hands-on lab covering Sample",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Biome scatter with exclusions",
    portfolioPiece: "WIP note + one annotated screenshot for PCG Scatter Graphs",
    estimatedHours: 20,
    revisionDay: "Week 37 Friday: spaced review of weeks 34–37",
    interviewQuestions: [
      "Explain Sample to a non-technical producer.",
      "What can go wrong with Spawn in production?",
      "How would you measure success for this week's outcome: Biome scatter with exclusions?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Biome scatter with exclusions"
  },
  {
    id: "week-38",
    month: 9,
    week: 38,
    title: "World Partition & Streaming",
    objectives: [
      "Complete core study for: Cells, Data Layers",
      "Ship weekly artifact toward: Streaming demo level",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Cells","Data Layers"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"}],
    exercises: [
      "Hands-on lab covering Cells",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Streaming demo level",
    portfolioPiece: "WIP note + one annotated screenshot for World Partition & Streaming",
    estimatedHours: 20,
    revisionDay: "Week 38 Friday: spaced review of weeks 35–38",
    interviewQuestions: [
      "Explain Cells to a non-technical producer.",
      "What can go wrong with Data Layers in production?",
      "How would you measure success for this week's outcome: Streaming demo level?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Streaming demo level"
  },
  {
    id: "week-39",
    month: 9,
    week: 39,
    title: "UE Profiling & PSOs",
    objectives: [
      "Complete core study for: Insights, PSO cache",
      "Ship weekly artifact toward: Reduce hitch via PSO notes",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Insights","PSO cache"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"}],
    exercises: [
      "Hands-on lab covering Insights",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Reduce hitch via PSO notes",
    portfolioPiece: "WIP note + one annotated screenshot for UE Profiling & PSOs",
    estimatedHours: 20,
    revisionDay: "Week 39 Friday: spaced review of weeks 36–39",
    interviewQuestions: [
      "Explain Insights to a non-technical producer.",
      "What can go wrong with PSO cache in production?",
      "How would you measure success for this week's outcome: Reduce hitch via PSO notes?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Reduce hitch via PSO notes"
  },
  {
    id: "week-40",
    month: 10,
    week: 40,
    title: "Cross-Engine Material Port",
    objectives: [
      "Complete core study for: Unity↔UE ideas",
      "Ship weekly artifact toward: Document mapping of a master material",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Unity↔UE ideas"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"}],
    exercises: [
      "Hands-on lab covering Unity↔UE ideas",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Document mapping of a master material",
    portfolioPiece: "Milestone screenshot/GIF + notes for Cross-Engine Material Port",
    estimatedHours: 20,
    revisionDay: "Week 40 Friday: spaced review of weeks 37–40",
    interviewQuestions: [
      "Explain Unity↔UE ideas to a non-technical producer.",
      "What can go wrong with Unity↔UE ideas in production?",
      "How would you measure success for this week's outcome: Document mapping of a master material?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Document mapping of a master material"
  },
  {
    id: "week-41",
    month: 10,
    week: 41,
    title: "Git for Game Teams",
    objectives: [
      "Complete core study for: LFS, Locking, PRs",
      "Ship weekly artifact toward: Team branching convention doc",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["LFS","Locking","PRs"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering LFS",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Team branching convention doc",
    portfolioPiece: "WIP note + one annotated screenshot for Git for Game Teams",
    estimatedHours: 18,
    revisionDay: "Week 41 Friday: spaced review of weeks 38–41",
    interviewQuestions: [
      "Explain LFS to a non-technical producer.",
      "What can go wrong with PRs in production?",
      "How would you measure success for this week's outcome: Team branching convention doc?"
    ],
    difficulty: "intermediate",
    expectedOutcome: "Team branching convention doc"
  },
  {
    id: "week-42",
    month: 10,
    week: 42,
    title: "Build Pipeline",
    objectives: [
      "Complete core study for: CI, Headless, Artifacts",
      "Ship weekly artifact toward: Scripted player build",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["CI","Headless","Artifacts"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering CI",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Scripted player build",
    portfolioPiece: "WIP note + one annotated screenshot for Build Pipeline",
    estimatedHours: 20,
    revisionDay: "Week 42 Friday: spaced review of weeks 39–42",
    interviewQuestions: [
      "Explain CI to a non-technical producer.",
      "What can go wrong with Artifacts in production?",
      "How would you measure success for this week's outcome: Scripted player build?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Scripted player build"
  },
  {
    id: "week-43",
    month: 10,
    week: 43,
    title: "Addressables / Content Update",
    objectives: [
      "Complete core study for: Groups, Catalogs",
      "Ship weekly artifact toward: Remote content update demo",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Groups","Catalogs"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering Groups",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Remote content update demo",
    portfolioPiece: "WIP note + one annotated screenshot for Addressables / Content Update",
    estimatedHours: 20,
    revisionDay: "Week 43 Friday: spaced review of weeks 40–43",
    interviewQuestions: [
      "Explain Groups to a non-technical producer.",
      "What can go wrong with Catalogs in production?",
      "How would you measure success for this week's outcome: Remote content update demo?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Remote content update demo"
  },
  {
    id: "week-44",
    month: 11,
    week: 44,
    title: "Asset Pipeline Spec",
    objectives: [
      "Complete core study for: Naming, Gates, QA",
      "Ship weekly artifact toward: Studio TA pipeline PDF",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Naming","Gates","QA"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering Naming",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Studio TA pipeline PDF",
    portfolioPiece: "Milestone screenshot/GIF + notes for Asset Pipeline Spec",
    estimatedHours: 20,
    revisionDay: "Week 44 Friday: spaced review of weeks 41–44",
    interviewQuestions: [
      "Explain Naming to a non-technical producer.",
      "What can go wrong with QA in production?",
      "How would you measure success for this week's outcome: Studio TA pipeline PDF?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Studio TA pipeline PDF"
  },
  {
    id: "week-45",
    month: 11,
    week: 45,
    title: "Portfolio Architecture",
    objectives: [
      "Complete core study for: Case studies, Reel structure",
      "Ship weekly artifact toward: Case study template filled ×2",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Case studies","Reel structure"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering Case studies",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Case study template filled ×2",
    portfolioPiece: "WIP note + one annotated screenshot for Portfolio Architecture",
    estimatedHours: 20,
    revisionDay: "Week 45 Friday: spaced review of weeks 42–45",
    interviewQuestions: [
      "Explain Case studies to a non-technical producer.",
      "What can go wrong with Reel structure in production?",
      "How would you measure success for this week's outcome: Case study template filled ×2?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Case study template filled ×2"
  },
  {
    id: "week-46",
    month: 11,
    week: 46,
    title: "Showreel Editing",
    objectives: [
      "Complete core study for: Story, Pacing, Captions",
      "Ship weekly artifact toward: 60–90s reel cut",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Story","Pacing","Captions"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering Story",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: 60–90s reel cut",
    portfolioPiece: "WIP note + one annotated screenshot for Showreel Editing",
    estimatedHours: 20,
    revisionDay: "Week 46 Friday: spaced review of weeks 43–46",
    interviewQuestions: [
      "Explain Story to a non-technical producer.",
      "What can go wrong with Captions in production?",
      "How would you measure success for this week's outcome: 60–90s reel cut?"
    ],
    difficulty: "advanced",
    expectedOutcome: "60–90s reel cut"
  },
  {
    id: "week-47",
    month: 11,
    week: 47,
    title: "Interview Technical Drills",
    objectives: [
      "Complete core study for: Whiteboards, Live debug",
      "Ship weekly artifact toward: Mock interview recording",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Whiteboards","Live debug"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering Whiteboards",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Mock interview recording",
    portfolioPiece: "WIP note + one annotated screenshot for Interview Technical Drills",
    estimatedHours: 20,
    revisionDay: "Week 47 Friday: spaced review of weeks 44–47",
    interviewQuestions: [
      "Explain Whiteboards to a non-technical producer.",
      "What can go wrong with Live debug in production?",
      "How would you measure success for this week's outcome: Mock interview recording?"
    ],
    difficulty: "advanced",
    expectedOutcome: "Mock interview recording"
  },
  {
    id: "week-48",
    month: 12,
    week: 48,
    title: "Behavioral & HR Prep",
    objectives: [
      "Complete core study for: STAR stories, Conflict",
      "Ship weekly artifact toward: 6 STAR stories written",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["STAR stories","Conflict"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering STAR stories",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: 6 STAR stories written",
    portfolioPiece: "Milestone screenshot/GIF + notes for Behavioral & HR Prep",
    estimatedHours: 20,
    revisionDay: "Week 48 Friday: spaced review of weeks 45–48",
    interviewQuestions: [
      "Explain STAR stories to a non-technical producer.",
      "What can go wrong with Conflict in production?",
      "How would you measure success for this week's outcome: 6 STAR stories written?"
    ],
    difficulty: "advanced",
    expectedOutcome: "6 STAR stories written"
  },
  {
    id: "week-49",
    month: 12,
    week: 49,
    title: "Shader & TA Interview Bank",
    objectives: [
      "Complete core study for: Shaders, Budgets",
      "Ship weekly artifact toward: Score 80%+ on bank quizzes",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Shaders","Budgets"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering Shaders",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Score 80%+ on bank quizzes",
    portfolioPiece: "WIP note + one annotated screenshot for Shader & TA Interview Bank",
    estimatedHours: 21,
    revisionDay: "Week 49 Friday: spaced review of weeks 46–49",
    interviewQuestions: [
      "Explain Shaders to a non-technical producer.",
      "What can go wrong with Budgets in production?",
      "How would you measure success for this week's outcome: Score 80%+ on bank quizzes?"
    ],
    difficulty: "expert",
    expectedOutcome: "Score 80%+ on bank quizzes"
  },
  {
    id: "week-50",
    month: 12,
    week: 50,
    title: "Capstone Polish Week",
    objectives: [
      "Complete core study for: Demo, Docs, Site",
      "Ship weekly artifact toward: Live portfolio site + reel host",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Demo","Docs","Site"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering Demo",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Live portfolio site + reel host",
    portfolioPiece: "WIP note + one annotated screenshot for Capstone Polish Week",
    estimatedHours: 21,
    revisionDay: "Week 50 Friday: spaced review of weeks 47–50",
    interviewQuestions: [
      "Explain Demo to a non-technical producer.",
      "What can go wrong with Site in production?",
      "How would you measure success for this week's outcome: Live portfolio site + reel host?"
    ],
    difficulty: "expert",
    expectedOutcome: "Live portfolio site + reel host"
  },
  {
    id: "week-51",
    month: 12,
    week: 51,
    title: "Networking & Applications",
    objectives: [
      "Complete core study for: Resume, Applications",
      "Ship weekly artifact toward: Apply to 5 targeted roles",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Resume","Applications"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering Resume",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Apply to 5 targeted roles",
    portfolioPiece: "WIP note + one annotated screenshot for Networking & Applications",
    estimatedHours: 21,
    revisionDay: "Week 51 Friday: spaced review of weeks 48–51",
    interviewQuestions: [
      "Explain Resume to a non-technical producer.",
      "What can go wrong with Applications in production?",
      "How would you measure success for this week's outcome: Apply to 5 targeted roles?"
    ],
    difficulty: "expert",
    expectedOutcome: "Apply to 5 targeted roles"
  },
  {
    id: "week-52",
    month: 12,
    week: 52,
    title: "Year Retrospective",
    objectives: [
      "Complete core study for: Gaps, Next year plan",
      "Ship weekly artifact toward: Personal Year-2 roadmap",
      "Log profiler or process notes in learning journal"
    ],
    topics: ["Gaps","Next year plan"],
    resources: [{"title":"Official Engine Docs","type":"docs"},{"title":"Frame capture practice (RenderDoc)","type":"tool"},{"title":"Unreal Learning Portal","type":"course"},{"title":"Git LFS best practices","type":"article"}],
    exercises: [
      "Hands-on lab covering Gaps",
      "Write 5 flashcards from mistakes made this week",
      "Answer 3 interview questions aloud (record once)"
    ],
    miniProject: "Mini: Personal Year-2 roadmap",
    portfolioPiece: "Milestone screenshot/GIF + notes for Year Retrospective",
    estimatedHours: 21,
    revisionDay: "Week 52 Friday: spaced review of weeks 49–52",
    interviewQuestions: [
      "Explain Gaps to a non-technical producer.",
      "What can go wrong with Next year plan in production?",
      "How would you measure success for this week's outcome: Personal Year-2 roadmap?"
    ],
    difficulty: "expert",
    expectedOutcome: "Personal Year-2 roadmap"
  }
];

export const yearRoadmap = yearRoadmapRaw.map(enrichWeek);
