import {
  buildFlashcardBank,
  buildInterviewBank,
  journalTemplate,
  knowledgeNotes,
  lessons as mentorLessons,
  projects as curriculumProjects,
  tipsCatalog,
  weekChapterToMarkdown,
  buildWeekChapter,
  yearRoadmap,
  topicQuizzes,
} from "@/lib/curriculum";
import { createEntity } from "../repository";
import type {
  Achievement,
  Card,
  Challenge,
  Course,
  Deck,
  Difficulty,
  Goal,
  InterviewCategory,
  InterviewQuestion,
  JournalEntry,
  Lesson,
  MentorProgress,
  Note,
  NoteFolder,
  PortfolioItem,
  Project,
  Question,
  Quiz,
  Resource,
  RoadmapNode,
  Task,
} from "../types";

const due = () => new Date().toISOString();

/** Bump when seed content gains new IDs or refreshes card/quiz bodies. */
export const SEED_VERSION = 8;

function slug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatTipsMarkdown(
  tips: { tip: string; why: string; references: { title: string; url?: string; author?: string; type: string }[] }[],
): string {
  if (!tips.length) return "";
  const lines = ["## Tips & Tricks", ""];
  for (const tip of tips) {
    lines.push(`### ${tip.tip}`);
    lines.push("");
    lines.push(`**Why:** ${tip.why}`);
    lines.push("");
    if (tip.references.length) {
      lines.push("**References:**");
      for (const ref of tip.references) {
        const link = ref.url ? `[${ref.title}](${ref.url})` : ref.title;
        const author = ref.author ? ` — ${ref.author}` : "";
        lines.push(`- ${link}${author} (${ref.type})`);
      }
      lines.push("");
    }
  }
  return lines.join("\n");
}

function formatRefsMarkdown(
  refs: { title: string; url?: string; author?: string; type: string }[],
): string {
  if (!refs.length) return "";
  const lines = ["## References", ""];
  for (const ref of refs) {
    const link = ref.url ? `[${ref.title}](${ref.url})` : ref.title;
    const author = ref.author ? ` — ${ref.author}` : "";
    lines.push(`- ${link}${author} (${ref.type})`);
  }
  return `${lines.join("\n")}\n`;
}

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
    createEntity({
      id: "portfolio-dungeon-raider",
      title: "Dungeon Raider 2D",
      summary: "Early portfolio vertical slice — tilemap dungeon loop with juice.",
      description:
        "Project-based course starter: readable silhouettes, tilemap authoring, and feedback polish.",
      category: "Game Slice",
      skills: ["Unity", "2D", "Tilemap", "VFX"],
      lessonsLearned: [
        "Ship a short polished loop before sprawling content",
        "Document PPU and sorting rules for 2D pipelines",
      ],
      imageUrls: [],
      videoUrls: [],
      githubUrl: null,
      liveUrl: null,
      featured: false,
      sortOrder: 3,
    }),
  ];

  // Year roadmap → month parents + 52 week nodes
  const roadmapNodes: RoadmapNode[] = [];
  for (let month = 1; month <= 12; month++) {
    const monthWeeks = yearRoadmap.filter((w) => w.month === month);
    const hours = monthWeeks.reduce((sum, w) => sum + w.estimatedHours, 0);
    roadmapNodes.push(
      createEntity({
        id: `road-month-${String(month).padStart(2, "0")}`,
        title: `Month ${month}`,
        description: `${monthWeeks.length} weeks · ~${hours}h at 3h/day focus`,
        parentId: null,
        dependsOn: month > 1 ? [`road-month-${String(month - 1).padStart(2, "0")}`] : [],
        status: month === 1 ? "in_progress" : "not_started",
        estimatedHours: hours,
        difficulty: (monthWeeks[0]?.difficulty ?? "beginner") as Difficulty,
        resourceIds: [],
        projectIds: [],
        sortOrder: month - 1,
      }),
    );
  }

  for (const week of yearRoadmap) {
    const chapter = buildWeekChapter(week);
    roadmapNodes.push(
      createEntity({
        id: week.id,
        title: `W${String(week.week).padStart(2, "0")}: ${week.title}`,
        description: weekChapterToMarkdown(chapter),
        parentId: `road-month-${String(week.month).padStart(2, "0")}`,
        dependsOn: [],
        status: week.week === 1 ? "in_progress" : "not_started",
        estimatedHours: week.estimatedHours,
        difficulty: week.difficulty,
        resourceIds: [],
        projectIds: [],
        sortOrder: week.week,
      }),
    );
  }

  // Domain tracks (legacy nodes — keep for skill tree glance)
  const domainTracks: RoadmapNode[] = [
    createEntity({
      id: "road-foundations",
      title: "Track: TA Foundations",
      description: "Core pipelines, engines, and art-tech collaboration.",
      parentId: null,
      dependsOn: [],
      status: "in_progress",
      estimatedHours: 40,
      difficulty: "beginner",
      resourceIds: [],
      projectIds: [],
      sortOrder: 100,
    }),
    createEntity({
      id: "road-shaders",
      title: "Track: Real-time Shaders",
      description: "Shader Graph, HLSL basics, PBR, stylized look-dev.",
      parentId: "road-foundations",
      dependsOn: ["road-foundations"],
      status: "not_started",
      estimatedHours: 60,
      difficulty: "intermediate",
      resourceIds: [],
      projectIds: [],
      sortOrder: 101,
    }),
    createEntity({
      id: "road-vfx",
      title: "Track: Real-time VFX",
      description: "Particle systems, trails, GPU events, and optimization.",
      parentId: "road-foundations",
      dependsOn: ["road-shaders"],
      status: "not_started",
      estimatedHours: 50,
      difficulty: "intermediate",
      resourceIds: [],
      projectIds: [],
      sortOrder: 102,
    }),
    createEntity({
      id: "road-unity",
      title: "Track: Unity Technical Art",
      description: "URP/HDRP, tooling, asset pipelines, and editor scripts.",
      parentId: null,
      dependsOn: ["road-foundations"],
      status: "not_started",
      estimatedHours: 80,
      difficulty: "intermediate",
      resourceIds: [],
      projectIds: [],
      sortOrder: 103,
    }),
    createEntity({
      id: "road-houdini",
      title: "Track: Houdini for Games",
      description: "Procedural modeling, PDG, and engine export workflows.",
      parentId: null,
      dependsOn: ["road-foundations"],
      status: "not_started",
      estimatedHours: 70,
      difficulty: "advanced",
      resourceIds: [],
      projectIds: [],
      sortOrder: 104,
    }),
    createEntity({
      id: "road-unreal",
      title: "Track: Unreal Technical Art",
      description: "Materials, Niagara, Blueprint helpers, and Nanite workflows.",
      parentId: null,
      dependsOn: ["road-shaders"],
      status: "not_started",
      estimatedHours: 70,
      difficulty: "advanced",
      resourceIds: [],
      projectIds: [],
      sortOrder: 105,
    }),
  ];
  roadmapNodes.push(...domainTracks);

  const courses: Course[] = [
    createEntity({
      id: "course-mentor-path",
      title: "TA Mentor Path (24 Lessons)",
      description:
        "Interactive mentor curriculum — fundamentals through interview prep with quizzes, homework, and industry tips.",
      category: "Mentor",
      difficulty: "beginner",
      estimatedHours: Math.round(
        mentorLessons.reduce((sum, l) => sum + l.estimatedMinutes, 0) / 60,
      ),
      sortOrder: 0,
    }),
    createEntity({
      id: "course-project-path",
      title: "20 Portfolio Projects",
      description:
        "Progressive project course from Dungeon Raider 2D through advanced TA systems.",
      category: "Projects",
      difficulty: "intermediate",
      estimatedHours: 120,
      sortOrder: 1,
    }),
  ];

  const lessons: Lesson[] = mentorLessons.map((lesson, index) => {
    const quizBlock = lesson.quiz
      .map(
        (q, i) =>
          `**Q${i + 1}.** ${q.q}\n- ${q.options.map((o) => (o === q.answer ? `**${o}**` : o)).join(" · ")}\n  _${q.explain}_`,
      )
      .join("\n\n");
    const content = [
      `# ${lesson.title}`,
      "",
      `> Topic: ${lesson.topicPath} · ~${lesson.estimatedMinutes} minutes`,
      "",
      `## Explanation`,
      "",
      lesson.explanation,
      "",
      `## Visual analogy`,
      "",
      lesson.analogy,
      "",
      `## Real game example`,
      "",
      lesson.gameExample,
      "",
      `## Mini project`,
      "",
      lesson.miniProject,
      "",
      `## Homework`,
      "",
      ...lesson.homework.map((h) => `- ${h}`),
      "",
      `## Quiz`,
      "",
      quizBlock,
      "",
      `## Interview questions`,
      "",
      ...lesson.interviewQs.map((q) => `- ${q}`),
      "",
      `## Common mistakes`,
      "",
      ...lesson.commonMistakes.map((m) => `- ${m}`),
      "",
      `## Industry tips`,
      "",
      ...lesson.industryTips.map((t) => `- ${t}`),
      "",
      formatTipsMarkdown(lesson.tipsAndTricks),
      formatRefsMarkdown(lesson.references),
    ].join("\n");

    return createEntity({
      id: lesson.id,
      courseId: "course-mentor-path",
      title: lesson.title,
      content,
      completed: false,
      sortOrder: index,
    });
  });

  // Project briefs also appear as course lessons (guidance, not full code dumps)
  for (const project of curriculumProjects) {
    lessons.push(
      createEntity({
        id: `lesson-${project.id}`,
        courseId: "course-project-path",
        title: `${project.order}. ${project.title}`,
        content: [
          `# ${project.title}`,
          "",
          `**Introduces:** ${project.conceptIntroduced}`,
          "",
          `**Difficulty:** ${project.difficulty}`,
          "",
          project.brief,
          "",
          `## Steps`,
          "",
          ...project.steps.map((s, i) => `${i + 1}. ${s}`),
          "",
          `## Portfolio criteria`,
          "",
          ...project.portfolioCriteria.map((c) => `- ${c}`),
          "",
          formatTipsMarkdown(project.tipsAndTricks),
          formatRefsMarkdown(project.references),
        ].join("\n"),
        completed: false,
        sortOrder: project.order,
      }),
    );
  }

  const folderNames = [
    "Unity",
    "Unreal",
    "Rendering",
    "Shader Graph",
    "HLSL",
    "Houdini",
    "Python",
    "C#",
    "Optimization",
    "Interview",
    "Portfolio",
    "Resources",
    "Notes",
    ...knowledgeNotes.map((n) => n.folder),
  ];
  const uniqueFolders = [...new Set(folderNames)];
  const noteFolders: NoteFolder[] = [
    createEntity({
      id: "folder-kb-root",
      name: "Knowledge Base",
      parentId: null,
      sortOrder: 0,
    }),
    createEntity({
      id: "folder-tips",
      name: "Tips & Tricks",
      parentId: "folder-kb-root",
      sortOrder: 98,
    }),
    createEntity({
      id: "folder-notes",
      name: "Notes",
      parentId: "folder-kb-root",
      sortOrder: 99,
    }),
  ];
  uniqueFolders
    .filter((name) => name !== "Notes")
    .forEach((name, i) => {
      noteFolders.push(
        createEntity({
          id: `folder-${slug(name)}`,
          name,
          parentId: "folder-kb-root",
          sortOrder: i + 1,
        }),
      );
    });

  const notes: Note[] = knowledgeNotes.map((note) =>
    createEntity({
      id: note.id,
      title: note.title,
      body: [
        `# ${note.title}`,
        "",
        `> Folder: ${note.folder}`,
        "",
        `## Beginner`,
        "",
        note.beginner,
        "",
        `## Intermediate`,
        "",
        note.intermediate,
        "",
        `## Advanced`,
        "",
        note.advanced,
        "",
        `## Diagram`,
        "",
        "```",
        note.diagram,
        "```",
        "",
        `## Examples`,
        "",
        ...note.examples.map((e) => `- ${e}`),
        "",
        `## Interview questions`,
        "",
        ...note.interviewQuestions.map((q) => `- ${q}`),
        "",
        formatTipsMarkdown(note.tipsAndTricks),
        formatRefsMarkdown(note.references),
      ].join("\n"),
      folderId: `folder-${slug(note.folder)}`,
      tags: note.tags,
      pinned: note.tags.includes("fundamentals") || note.title === "Rendering Pipeline",
    }),
  );

  // Tips index as notes
  for (const tip of tipsCatalog) {
    notes.push(
      createEntity({
        id: `note-${tip.id}`,
        title: tip.tip.slice(0, 80),
        body: [
          `# Tip`,
          "",
          tip.tip,
          "",
          `## Why`,
          "",
          tip.why,
          "",
          formatRefsMarkdown(tip.references),
          "",
          `**Topics:** ${tip.topics.join(", ")}`,
        ].join("\n"),
        folderId: "folder-tips",
        tags: ["tips", ...tip.topics.slice(0, 4)],
        pinned: false,
      }),
    );
  }

  notes.push(
    createEntity({
      id: "note-learning-journal-template",
      title: journalTemplate.title,
      body: [
        `# ${journalTemplate.title}`,
        "",
        journalTemplate.description,
        "",
        ...journalTemplate.fields.flatMap((field) => [
          `## ${field.label}`,
          "",
          field.helper ? `_${field.helper}_` : "",
          field.placeholder ? `> ${field.placeholder}` : "",
          "",
        ]),
        "## Reflection prompts",
        "",
        ...journalTemplate.reflectionPrompts.map((p) => `- ${p}`),
      ]
        .filter((line) => line !== undefined)
        .join("\n"),
      folderId: "folder-notes",
      tags: ["journal", "template", "mentor"],
      pinned: true,
    }),
  );

  notes.push(
    createEntity({
      id: "note-mentor-rules",
      title: "Personal Mentor Rules",
      body: `# Personal Senior TA Mentor Rules

1. Teach beginner → professional. Never skip fundamentals.
2. Every lesson: Explanation → Analogy → Game example → Mini project → Homework → Quiz → Interview → Mistakes → Tips.
3. Follow the curriculum order on the 12-month roadmap.
4. ~3h/day, weekly objectives, Friday revision.
5. After each lesson: mark complete, take the quiz, log a journal entry.
`,
      folderId: "folder-notes",
      tags: ["mentor", "rules"],
      pinned: true,
    }),
  );

  const flashBank = buildFlashcardBank();
  const deckTitles = [...new Set(flashBank.map((c) => c.deck))];
  const DECK_META: Record<string, { description: string; tags: string[] }> = {
    "Technical Artist": {
      description: "Role, budgets, tools craft, portfolio & interview habits.",
      tags: ["ta", "foundations"],
    },
    "Meshes & Texturing": {
      description: "Normals, UVs, texel density, POT textures, LODs, atlases.",
      tags: ["meshes", "texturing"],
    },
    Unity: {
      description: "URP, import, batching, Addressables, Frame Debugger.",
      tags: ["unity"],
    },
    Shaders: {
      description: "PBR, Graph/HLSL, transparency, variants — teen-clear → TA depth.",
      tags: ["shaders"],
    },
    "Lighting & Look-dev": {
      description: "Forward/deferred, shadows, probes, look-dev timing.",
      tags: ["lighting"],
    },
    VFX: {
      description: "Overdraw, juice/feedback, particles, Niagara vocabulary.",
      tags: ["vfx"],
    },
    Optimization: {
      description: "Measure first — draws, memory, mobile, profiling tools.",
      tags: ["optimization"],
    },
    "Tools & Pipelines": {
      description: "Validation, naming, Python/C#, git, Houdini HDAs, builds.",
      tags: ["pipeline", "tools"],
    },
    Unreal: {
      description: "Nanite, Lumen, materials, Niagara, PCG, Insights.",
      tags: ["unreal"],
    },
    "Design Literacy": {
      description: "Systems, meaningful play, fairness — shelf-book literacy for TAs.",
      tags: ["design"],
    },
  };
  const decks: Deck[] = deckTitles.map((title) => {
    const meta = DECK_META[title] ?? {
      description: `Study-aid deck: ${title}`,
      tags: [slug(title)],
    };
    return createEntity({
      id: `deck-${slug(title)}`,
      title,
      description: meta.description,
      tags: meta.tags,
    });
  });

  const cards: Card[] = flashBank.map((card) =>
    createEntity({
      id: card.id,
      deckId: `deck-${slug(card.deck)}`,
      front: card.front,
      back: card.back,
      tags: card.tags,
      bookmarked: false,
      interval: 0,
      easeFactor: 2.5,
      repetitions: 0,
      dueDate: due(),
    }),
  );

  const quizzes: Quiz[] = mentorLessons.map((lesson) =>
    createEntity({
      id: `quiz-${lesson.id}`,
      title: `Quiz: ${lesson.title}`,
      description: `Mentor check for ${lesson.topicPath}`,
      tags: [slug(lesson.topicPath.split("/")[0] ?? "ta"), "mentor"],
    }),
  );

  for (const topic of topicQuizzes) {
    quizzes.push(
      createEntity({
        id: topic.id,
        title: topic.title,
        description: topic.description,
        tags: topic.tags,
      }),
    );
  }

  const questions: Question[] = [];
  for (const lesson of mentorLessons) {
    lesson.quiz.forEach((q, qi) => {
      questions.push(
        createEntity({
          id: `q-${lesson.id}-${qi + 1}`,
          quizId: `quiz-${lesson.id}`,
          type: "multiple_choice",
          prompt: q.q,
          options: q.options,
          correctAnswer: q.answer,
          explanation: q.explain,
          imageUrl: null,
          codeLanguage: null,
          tags: [slug(lesson.topicPath.split("/")[0] ?? "ta"), "mentor"],
        }),
      );
    });
  }

  for (const topic of topicQuizzes) {
    for (const q of topic.questions) {
      questions.push(
        createEntity({
          id: q.id,
          quizId: topic.id,
          type: "multiple_choice",
          prompt: q.prompt,
          options: q.options,
          correctAnswer: q.answer,
          explanation: q.explain,
          imageUrl: null,
          codeLanguage: null,
          tags: q.tags,
        }),
      );
    }
  }

  const interviewQuestions: InterviewQuestion[] = buildInterviewBank().map((item) =>
    createEntity({
      id: item.id,
      category: item.category as InterviewCategory,
      prompt: item.prompt,
      sampleAnswer: item.sampleAnswer,
      yourAnswer: "",
      confidence: 1,
      tags: item.tags,
    }),
  );

  const challenges: Challenge[] = curriculumProjects.map((project) =>
    createEntity({
      id: `chal-${project.id}`,
      type:
        project.title.toLowerCase().includes("unreal") ||
        project.title.toLowerCase().includes("niagara") ||
        project.title.toLowerCase().includes("pcg")
          ? "unreal"
          : project.title.toLowerCase().includes("houdini")
            ? "houdini"
            : project.conceptIntroduced.toLowerCase().includes("shader")
              ? "shader"
              : project.difficulty.includes("beginner")
                ? "unity"
                : "unity",
      title: project.title,
      prompt: `${project.brief}\n\nSteps:\n${project.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
      difficulty: (project.difficulty.includes("advanced")
        ? "advanced"
        : project.difficulty.includes("expert")
          ? "expert"
          : project.difficulty.includes("intermediate")
            ? "intermediate"
            : "beginner") as Difficulty,
      tags: [slug(project.conceptIntroduced).split("-").slice(0, 3).join("-")],
      solutionNotes: formatTipsMarkdown(project.tipsAndTricks),
    }),
  );

  const projects: Project[] = curriculumProjects.map((project) =>
    createEntity({
      id: project.id,
      title: project.title,
      description: project.brief,
      status: project.order === 1 ? "in_progress" : "backlog",
      priority: project.order <= 3 ? "high" : project.order <= 10 ? "medium" : "low",
      labels: [project.difficulty, slug(project.conceptIntroduced).split("-")[0] ?? "ta"],
      progress: 0,
      deadline: null,
    }),
  );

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
      id: "res-learnopengl",
      title: "LearnOpenGL",
      url: "https://learnopengl.com/",
      type: "tutorial",
      tags: ["graphics", "fundamentals"],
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
      tags: ["profiling"],
      read: false,
      notes: "",
    }),
    createEntity({
      id: "res-houdini-games",
      title: "SideFX — Houdini for Games",
      url: "https://www.sidefx.com/docs/houdini/games/index.html",
      type: "documentation",
      tags: ["houdini"],
      read: false,
      notes: "",
    }),
    createEntity({
      id: "res-gpu-gems",
      title: "GPU Gems (NVIDIA archive)",
      url: "https://developer.nvidia.com/gpugems/gpugems/contributors",
      type: "book",
      tags: ["gpu", "classic"],
      read: false,
      notes: "",
    }),
    createEntity({
      id: "res-book-of-shaders",
      title: "The Book of Shaders",
      url: "https://thebookofshaders.com/",
      type: "book",
      tags: ["shaders", "glsl", "fundamentals"],
      read: false,
      notes:
        "Interactive GLSL primer (ch. 00–12+). Cite chapters like *(The Book of Shaders, ch. 05)*. Pair with Unity Shader Graph / HLSL after you can draw shapes and noise by hand.",
    }),
    ...tipsCatalog.flatMap((tip): Resource[] =>
      tip.references
        .filter((r): r is typeof r & { url: string } => Boolean(r.url))
        .map((r) =>
          createEntity<Resource>({
            id: `res-${tip.id}-${slug(r.title)}`.slice(0, 120),
            title: r.title,
            url: r.url,
            type: r.type,
            tags: tip.topics.slice(0, 3),
            read: false,
            notes: tip.tip,
          }),
        ),
    ),
  ];

  // Deduplicate resources by URL
  const resourceByUrl = new Map<string, Resource>();
  for (const res of resources) {
    if (!resourceByUrl.has(res.url)) resourceByUrl.set(res.url, res);
  }
  const uniqueResources = [...resourceByUrl.values()];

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
      id: "ach-mentor-5",
      code: "mentor_lessons_5",
      title: "Mentor Initiate",
      description: "Complete 5 mentor lessons.",
      unlockedAt: null,
    }),
    createEntity({
      id: "ach-journal-7",
      code: "journal_7",
      title: "Reflective Craftsperson",
      description: "Write 7 learning journal entries.",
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
      id: "task-daily-journal",
      title: "Write a learning journal entry",
      description: "Capture what you learned, measured, and will do tomorrow.",
      recurrence: "daily",
      dueDate: new Date().toISOString().slice(0, 10),
      completed: false,
      completedAt: null,
    }),
    createEntity({
      id: "task-weekly-mentor",
      title: "Finish one mentor lesson + quiz",
      description: "Open Mentor mode and complete the next lesson.",
      recurrence: "weekly",
      dueDate: null,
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
      description: "Minutes of deliberate practice today (~3h roadmap pace).",
      period: "daily",
      target: 180,
      current: 0,
      unit: "minutes",
      completed: false,
    }),
    createEntity({
      id: "goal-weekly-topics",
      title: "Weekly roadmap week",
      description: "Complete the current week node on the 52-week plan.",
      period: "weekly",
      target: 1,
      current: 0,
      unit: "weeks",
      completed: false,
    }),
    createEntity({
      id: "goal-monthly-hours",
      title: "Monthly study hours",
      description: "Cumulative focus hours this month.",
      period: "monthly",
      target: 60,
      current: 0,
      unit: "hours",
      completed: false,
    }),
  ];

  const journalEntries: JournalEntry[] = [];
  const mentorProgress: MentorProgress[] = mentorLessons.map((lesson, index) =>
    createEntity({
      id: `mp-${lesson.id}`,
      lessonId: lesson.id,
      status: index === 0 ? "available" : "locked",
      quizScore: null,
      weakTags: [],
      homeworkDone: false,
      lastAnswer: "",
      notes: "",
    }),
  );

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
    projects,
    resources: uniqueResources,
    achievements,
    tasks,
    goals,
    journalEntries,
    mentorProgress,
  };
}
