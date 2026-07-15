import { createEntity } from "../repository";
import type {
  Achievement,
  Goal,
  PortfolioItem,
  Resource,
  Task,
} from "../types";

export function buildMetaSeed(): {
  portfolioItems: PortfolioItem[];
  resources: Resource[];
  achievements: Achievement[];
  tasks: Task[];
  goals: Goal[];
} {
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
        "A growing library of reusable Shader Graph subgraphs for dissolve, rim, and toon looks.",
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
    createEntity({
      id: "res-unreal-docs",
      title: "Unreal Engine Documentation",
      url: "https://dev.epicgames.com/documentation/unreal-engine/",
      type: "documentation",
      tags: ["unreal"],
      read: false,
      notes: "",
    }),
    createEntity({
      id: "res-renderdoc",
      title: "RenderDoc",
      url: "https://renderdoc.org/",
      type: "tool",
      tags: ["profiling", "gpu"],
      read: false,
      notes: "Frame capture practice for interviews and weekly labs.",
    }),
    createEntity({
      id: "res-houdini-gamedev",
      title: "SideFX GameDev Tools / Docs",
      url: "https://www.sidefx.com/docs/",
      type: "documentation",
      tags: ["houdini"],
      read: false,
      notes: "",
    }),
    createEntity({
      id: "res-niagara",
      title: "Niagara Overview (Unreal)",
      url: "https://dev.epicgames.com/documentation/unreal-engine/niagara-overview",
      type: "documentation",
      tags: ["niagara", "unreal"],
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
    createEntity({
      id: "ach-mentor-first-lesson",
      code: "mentor_first_lesson",
      title: "Mentor Session One",
      description: "Complete your first mentor lesson.",
      unlockedAt: null,
    }),
    createEntity({
      id: "ach-mentor-quiz-pass",
      code: "mentor_quiz_pass",
      title: "Checked Understanding",
      description: "Score 70%+ on a mentor quiz.",
      unlockedAt: null,
    }),
    createEntity({
      id: "ach-roadmap-month",
      code: "roadmap_month",
      title: "Month Cleared",
      description: "Complete all weeks in a roadmap month.",
      unlockedAt: null,
    }),
    createEntity({
      id: "ach-project-01",
      code: "project_dungeon_raider",
      title: "Dungeon Raider Shipped",
      description: "Finish the first guided portfolio project.",
      unlockedAt: null,
    }),
    createEntity({
      id: "ach-flash-100",
      code: "flash_100",
      title: "Hundred Reviews",
      description: "Review 100 flashcards.",
      unlockedAt: null,
    }),
    createEntity({
      id: "ach-interview-50",
      code: "interview_50",
      title: "Interview Fifty",
      description: "Practice 50 interview prompts.",
      unlockedAt: null,
    }),
    createEntity({
      id: "ach-year-halfway",
      code: "year_halfway",
      title: "Six-Month Momentum",
      description: "Reach week 26 on the year roadmap.",
      unlockedAt: null,
    }),
  ];

  const today = new Date().toISOString().slice(0, 10);

  const tasks: Task[] = [
    createEntity({
      id: "task-daily-study",
      title: "Complete one focused study block (25m+)",
      description: "Use Learn timer or Mentor lesson flow.",
      recurrence: "daily",
      dueDate: today,
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-daily-cards",
      title: "Review due flashcards",
      description: "Clear today's spaced-repetition queue.",
      recurrence: "daily",
      dueDate: today,
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-daily-mentor",
      title: "Advance one mentor lesson section",
      description: "Explanation → mini project → mark progress in Mentor.",
      recurrence: "daily",
      dueDate: today,
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-daily-journal",
      title: "Write a learning journal entry",
      description: "Duplicate the Learning Journal Template in Notes.",
      recurrence: "daily",
      dueDate: today,
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-weekly-shader",
      title: "Ship one small shader or VFX experiment",
      description: "Document in Notes and update roadmap week status.",
      recurrence: "weekly",
      dueDate: null,
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-weekly-interview",
      title: "Drill 10 interview questions aloud",
      description: "Record once; score confidence in Interview Prep.",
      recurrence: "weekly",
      dueDate: null,
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-weekly-revision",
      title: "Friday revision day",
      description: "Spaced review of the current roadmap week's topics.",
      recurrence: "weekly",
      dueDate: null,
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-monthly-portfolio",
      title: "Publish or polish one portfolio piece",
      description: "Update Projects tracker and Portfolio section.",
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
      description: "Minutes of deliberate practice today (~3h stretch goal).",
      period: "daily",
      target: 180,
      current: 0,
      unit: "minutes",
      completed: false,
    }),
    createEntity({
      id: "goal-weekly-topics",
      title: "Weekly topics completed",
      description: "Roadmap week objectives finished this week.",
      period: "weekly",
      target: 1,
      current: 0,
      unit: "weeks",
      completed: false,
    }),
    createEntity({
      id: "goal-weekly-quiz",
      title: "Weekly quiz attempts",
      description: "Mentor quizzes completed this week.",
      period: "weekly",
      target: 3,
      current: 0,
      unit: "quizzes",
      completed: false,
    }),
    createEntity({
      id: "goal-monthly-hours",
      title: "Monthly study hours",
      description: "Cumulative focus hours this month (~60–90h at 3h/day).",
      period: "monthly",
      target: 60,
      current: 0,
      unit: "hours",
      completed: false,
    }),
  ];

  return { portfolioItems, resources, achievements, tasks, goals };
}
