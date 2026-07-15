import { createEntity } from "../repository";
import type {
  Achievement,
  Card,
  Challenge,
  Course,
  Deck,
  Goal,
  InterviewQuestion,
  Lesson,
  Note,
  NoteFolder,
  PortfolioItem,
  Question,
  Quiz,
  Resource,
  RoadmapNode,
  Task,
} from "../types";

const due = () => new Date().toISOString();

export const SEED_VERSION = 1;

export function buildSeedData() {
  const portfolioItems: PortfolioItem[] = [
    createEntity({
      id: "portfolio-forgotten-asylum",
      title: "The Forgotten Asylum",
      summary: "Atmospheric horror environment with custom lighting and set dressing.",
      description:
        "A real-time horror environment focused on mood, asset reuse, and game-ready texturing.",
      category: "Environment",
      skills: ["Unity", "Maya", "Substance Painter", "Lighting"],
      lessonsLearned: [
        "Modular kitbashing speeds environment production",
        "Lighting sells horror atmosphere more than dense geometry",
      ],
      imageUrls: [],
      videoUrls: [],
      githubUrl: null,
      liveUrl: "https://d3d-studios.itch.io/the-forgotten-asylum",
      featured: true,
      sortOrder: 0,
    }),
    createEntity({
      id: "portfolio-zorb-fight",
      title: "Zorb Fight",
      summary: "3D game prototype with custom VFX and Shader Graph materials.",
      description:
        "A combat prototype showcasing Shader Graph look-dev and particle-driven feedback.",
      category: "VFX / Gameplay",
      skills: ["Unity", "Shader Graph", "VFX", "C#"],
      lessonsLearned: [
        "Shader Graph prototypes faster than handwritten HLSL for look-dev",
        "Juice and feedback matter as much as raw technical polish",
      ],
      imageUrls: [],
      videoUrls: [],
      githubUrl: null,
      liveUrl: "https://d3d-studios.itch.io/zorb-fight",
      featured: true,
      sortOrder: 1,
    }),
    createEntity({
      id: "portfolio-shader-lab",
      title: "Interactive Shader Lab",
      summary: "Material studies exploring dissolve, fresnel rims, and stylized lighting.",
      description:
        "A growing library of reusable Shader Graph subgraphs for dissolve transitions, rim lighting, and soft toon shading — tuned for URP look-dev iteration speed.",
      category: "Shaders",
      skills: ["Unity", "Shader Graph", "URP", "Look-dev"],
      lessonsLearned: [
        "Subgraphs keep material graphs readable across projects",
        "Parameter exposure turns experiments into artist-friendly tools",
      ],
      imageUrls: [],
      videoUrls: [],
      githubUrl: null,
      liveUrl: null,
      featured: false,
      sortOrder: 2,
    }),
  ];

  const roadmapNodes: RoadmapNode[] = [
    createEntity({
      id: "road-foundations",
      title: "Technical Artist Foundations",
      description: "Core pipelines, engines, and art-tech collaboration.",
      parentId: null,
      dependsOn: [],
      status: "in_progress",
      estimatedHours: 40,
      difficulty: "beginner",
      resourceIds: [],
      projectIds: [],
      sortOrder: 0,
    }),
    createEntity({
      id: "road-shaders",
      title: "Real-time Shaders",
      description: "Shader Graph, HLSL basics, PBR, stylized look-dev.",
      parentId: "road-foundations",
      dependsOn: ["road-foundations"],
      status: "not_started",
      estimatedHours: 60,
      difficulty: "intermediate",
      resourceIds: [],
      projectIds: [],
      sortOrder: 1,
    }),
    createEntity({
      id: "road-vfx",
      title: "Real-time VFX",
      description: "Particle systems, trails, GPU events, and optimization.",
      parentId: "road-foundations",
      dependsOn: ["road-shaders"],
      status: "not_started",
      estimatedHours: 50,
      difficulty: "intermediate",
      resourceIds: [],
      projectIds: [],
      sortOrder: 2,
    }),
    createEntity({
      id: "road-unity",
      title: "Unity Technical Art",
      description: "URP/HDRP, tooling, asset pipelines, and editor scripts.",
      parentId: null,
      dependsOn: ["road-foundations"],
      status: "not_started",
      estimatedHours: 80,
      difficulty: "intermediate",
      resourceIds: [],
      projectIds: [],
      sortOrder: 3,
    }),
    createEntity({
      id: "road-houdini",
      title: "Houdini for Games",
      description: "Procedural modeling, PDG, and engine export workflows.",
      parentId: null,
      dependsOn: ["road-foundations"],
      status: "not_started",
      estimatedHours: 70,
      difficulty: "advanced",
      resourceIds: [],
      projectIds: [],
      sortOrder: 4,
    }),
    createEntity({
      id: "road-unreal",
      title: "Unreal Technical Art",
      description: "Materials, Niagara, Blueprint helpers, and Nanite workflows.",
      parentId: null,
      dependsOn: ["road-shaders"],
      status: "not_started",
      estimatedHours: 70,
      difficulty: "advanced",
      resourceIds: [],
      projectIds: [],
      sortOrder: 5,
    }),
  ];

  const courses: Course[] = [
    createEntity({
      id: "course-shader-fundamentals",
      title: "Shader Fundamentals for Technical Artists",
      description: "From UV space to lighting models in Unity Shader Graph.",
      category: "Shaders",
      difficulty: "beginner",
      estimatedHours: 12,
      sortOrder: 0,
    }),
    createEntity({
      id: "course-unity-pipelines",
      title: "Unity Art Pipelines",
      description: "Import settings, LODs, materials, and tooling for shipping content.",
      category: "Unity",
      difficulty: "intermediate",
      estimatedHours: 16,
      sortOrder: 1,
    }),
  ];

  const lessons: Lesson[] = [
    createEntity({
      id: "lesson-uv-coordinates",
      courseId: "course-shader-fundamentals",
      title: "UV Coordinates & Texture Sampling",
      content:
        "## UV Space\n\nUnderstand how meshes map into 0–1 UV space and how `SAMPLE_TEXTURE2D` works.",
      completed: false,
      sortOrder: 0,
    }),
    createEntity({
      id: "lesson-lambert-pbr",
      courseId: "course-shader-fundamentals",
      title: "Lambert vs PBR Lighting",
      content:
        "## Lighting Models\n\nCompare diffuse Lambert with metallic-roughness PBR terms.",
      completed: false,
      sortOrder: 1,
    }),
    createEntity({
      id: "lesson-import-settings",
      courseId: "course-unity-pipelines",
      title: "Model Import Settings",
      content:
        "## Import Pipeline\n\nNormals, tangents, mesh compression, and read/write settings.",
      completed: false,
      sortOrder: 0,
    }),
  ];

  const noteFolders: NoteFolder[] = [
    createEntity({
      id: "folder-shaders",
      name: "Shaders",
      parentId: null,
      sortOrder: 0,
    }),
    createEntity({
      id: "folder-unity",
      name: "Unity",
      parentId: null,
      sortOrder: 1,
    }),
  ];

  const notes: Note[] = [
    createEntity({
      id: "note-shader-graph-tips",
      title: "Shader Graph Tips",
      body: `# Shader Graph Tips

- Prefer **UV0** unless you need lightmaps.
- Cache expensive nodes into subgraphs.
- See also: [[PBR Checklist]]

\`\`\`hlsl
half4 color = SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, uv);
\`\`\`
`,
      folderId: "folder-shaders",
      tags: ["shaders", "unity"],
      pinned: true,
    }),
    createEntity({
      id: "note-pbr-checklist",
      title: "PBR Checklist",
      body: `# PBR Checklist

1. Albedo is albedo (no lighting baked in)
2. Roughness maps are grayscale and calibrated
3. Normal maps are tangent-space unless intentional
`,
      folderId: "folder-shaders",
      tags: ["shaders", "texturing"],
      pinned: false,
    }),
  ];

  const decks: Deck[] = [
    createEntity({
      id: "deck-shaders",
      title: "Shaders 101",
      description: "Core shader terminology for interviews and production.",
      tags: ["shaders"],
    }),
    createEntity({
      id: "deck-unity-ta",
      title: "Unity Technical Art",
      description: "Pipeline and tooling flashcards.",
      tags: ["unity", "pipeline"],
    }),
  ];

  const cards: Card[] = [
    createEntity({
      id: "card-albedo",
      deckId: "deck-shaders",
      front: "What should an albedo / base color map contain?",
      back: "Only diffuse surface color — no lighting, AO, or specular highlights.",
      tags: ["pbr"],
      bookmarked: false,
      interval: 0,
      easeFactor: 2.5,
      repetitions: 0,
      dueDate: due(),
    }),
    createEntity({
      id: "card-normal-map",
      deckId: "deck-shaders",
      front: "What do normal maps encode?",
      back: "Perturbed surface normals (usually tangent-space RGB).",
      tags: ["texturing"],
      bookmarked: false,
      interval: 0,
      easeFactor: 2.5,
      repetitions: 0,
      dueDate: due(),
    }),
    createEntity({
      id: "card-lod",
      deckId: "deck-unity-ta",
      front: "What problem do LODs solve?",
      back: "They reduce GPU cost at distance by swapping lower-detail meshes.",
      tags: ["optimization"],
      bookmarked: false,
      interval: 0,
      easeFactor: 2.5,
      repetitions: 0,
      dueDate: due(),
    }),
  ];

  const quizzes: Quiz[] = [
    createEntity({
      id: "quiz-shader-basics",
      title: "Shader Basics",
      description: "Quick check on real-time shading concepts.",
      tags: ["shaders"],
    }),
  ];

  const questions: Question[] = [
    createEntity({
      id: "q-pbr-albedo",
      quizId: "quiz-shader-basics",
      type: "multiple_choice",
      prompt: "Which map should NOT include baked lighting?",
      options: ["Albedo", "Lightmap", "Emission", "Shadow Mask"],
      correctAnswer: "Albedo",
      explanation: "Albedo / base color is lighting-free surface color.",
      imageUrl: null,
      codeLanguage: null,
      tags: ["pbr"],
    }),
    createEntity({
      id: "q-true-normal",
      quizId: "quiz-shader-basics",
      type: "true_false",
      prompt: "Tangent-space normal maps are the default for most game assets.",
      options: ["True", "False"],
      correctAnswer: "True",
      explanation: "Object-space normals are rarer and less reusable across poses.",
      imageUrl: null,
      codeLanguage: null,
      tags: ["normals"],
    }),
  ];

  const interviewQuestions: InterviewQuestion[] = [
    createEntity({
      id: "iq-ta-day",
      category: "technical_artist",
      prompt: "Describe a day-to-day technical artist workflow on a game team.",
      sampleAnswer:
        "Bridge art and engineering: tooling, shaders, pipelines, reviews, and performance budgets.",
      yourAnswer: "",
      confidence: 1,
      tags: ["career"],
    }),
    createEntity({
      id: "iq-shader-graph",
      category: "shader",
      prompt: "When would you write HLSL instead of using Shader Graph?",
      sampleAnswer:
        "Complex loops, custom lighting models, or when Graph maintainability / performance suffers.",
      yourAnswer: "",
      confidence: 1,
      tags: ["shaders"],
    }),
    createEntity({
      id: "iq-unity-urp",
      category: "unity",
      prompt: "How do you diagnose a suddenly expensive frame in Unity URP?",
      sampleAnswer:
        "Profiler + Frame Debugger + GPU Capture; check overdraw, batches, shadows, and post.",
      yourAnswer: "",
      confidence: 1,
      tags: ["unity", "perf"],
    }),
    createEntity({
      id: "iq-behavioral",
      category: "behavioral",
      prompt: "Tell me about a time you resolved an art-vs-engineering conflict.",
      sampleAnswer:
        "Framed shared goals, prototyped options, measured cost, and shipped a compromise.",
      yourAnswer: "",
      confidence: 1,
      tags: ["soft-skills"],
    }),
  ];

  const challenges: Challenge[] = [
    createEntity({
      id: "chal-dissolving",
      type: "shader",
      title: "Noise Dissolve Shader",
      prompt: "Build a dissolve effect with edge glow using Shader Graph or HLSL.",
      difficulty: "intermediate",
      tags: ["shaders", "vfx"],
      solutionNotes: "",
    }),
    createEntity({
      id: "chal-toon",
      type: "unity",
      title: "Stylized Toon Character Material",
      prompt: "Create a toon shading look with rim light for a stylized character.",
      difficulty: "intermediate",
      tags: ["unity", "lookdev"],
      solutionNotes: "",
    }),
    createEntity({
      id: "chal-houdini-scatter",
      type: "houdini",
      title: "Procedural Scatter Tool",
      prompt: "Scatter props with density masks and export a HDA-friendly game kit.",
      difficulty: "advanced",
      tags: ["houdini"],
      solutionNotes: "",
    }),
    createEntity({
      id: "chal-niagara",
      type: "unreal",
      title: "Niagara Impact Burst",
      prompt: "Build a Niagara impact VFX with GPU sprites and parameterized intensity.",
      difficulty: "intermediate",
      tags: ["unreal", "niagara"],
      solutionNotes: "",
    }),
    createEntity({
      id: "chal-coding-aabb",
      type: "coding",
      title: "AABB Overlap Utility",
      prompt: "Write a function that returns true if two axis-aligned boxes overlap.",
      difficulty: "beginner",
      tags: ["coding", "math"],
      solutionNotes: "",
    }),
  ];

  const resources: Resource[] = [
    createEntity({
      id: "res-unity-manual",
      title: "Unity Manual",
      url: "https://docs.unity3d.com/Manual/index.html",
      type: "documentation",
      tags: ["unity"],
      read: false,
      notes: "",
    }),
    createEntity({
      id: "res-catlike",
      title: "Catlike Coding — Rendering Tutorials",
      url: "https://catlikecoding.com/unity/tutorials/",
      type: "tutorial",
      tags: ["shaders", "unity"],
      read: false,
      notes: "",
    }),
  ];

  const achievements: Achievement[] = [
    createEntity({
      id: "ach-first-boot",
      code: "first_boot",
      title: "Second Brain Online",
      description: "Opened the TA Learning Platform for the first time.",
      unlockedAt: new Date().toISOString(),
    }),
    createEntity({
      id: "ach-first-hour",
      code: "first_study_hour",
      title: "First Hour",
      description: "Log one hour of focused study.",
      unlockedAt: null,
    }),
    createEntity({
      id: "ach-streak-7",
      code: "streak_7",
      title: "Week Warrior",
      description: "Maintain a 7-day study streak.",
      unlockedAt: null,
    }),
  ];

  const tasks: Task[] = [
    createEntity({
      id: "task-daily-study",
      title: "Complete one focused study block (25m+)",
      description: "Use the Learn timer and save the session.",
      recurrence: "daily",
      dueDate: new Date().toISOString().slice(0, 10),
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-daily-cards",
      title: "Review due flashcards",
      description: "Clear today's spaced-repetition queue.",
      recurrence: "daily",
      dueDate: new Date().toISOString().slice(0, 10),
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-weekly-shader",
      title: "Ship one small shader experiment",
      description: "Document results in Notes and mark roadmap progress.",
      recurrence: "weekly",
      dueDate: null,
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-monthly-portfolio",
      title: "Publish or polish one portfolio piece",
      description: "Update Project Tracker and Portfolio section.",
      recurrence: "monthly",
      dueDate: null,
      completed: false,
      completedAt: null,
    }),
  ];

  const goals: Goal[] = [
    createEntity({
      id: "goal-daily-focus",
      title: "Daily focus target",
      description: "Minutes of deliberate practice today.",
      period: "daily",
      target: 60,
      current: 0,
      unit: "minutes",
      completed: false,
    }),
    createEntity({
      id: "goal-weekly-topics",
      title: "Weekly topics completed",
      description: "Roadmap nodes finished this week.",
      period: "weekly",
      target: 2,
      current: 0,
      unit: "topics",
      completed: false,
    }),
    createEntity({
      id: "goal-monthly-hours",
      title: "Monthly study hours",
      description: "Cumulative focus hours this month.",
      period: "monthly",
      target: 20,
      current: 0,
      unit: "hours",
      completed: false,
    }),
  ];

  return {
    portfolioItems,
    roadmapNodes,
    courses,
    lessons,
    noteFolders,
    notes,
    decks,
    cards,
    quizzes,
    questions,
    interviewQuestions,
    challenges,
    resources,
    achievements,
    tasks,
    goals,
  };
}
