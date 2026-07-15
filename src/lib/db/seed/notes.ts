import { knowledgeNotes } from "@/lib/curriculum";
import { createEntity } from "../repository";
import type { Note, NoteFolder } from "../types";
import { journalTemplateMarkdown, knowledgeNoteToMarkdown, slugify } from "./helpers";

const SECOND_BRAIN_FOLDERS = [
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
  "Hardware",
  "VFX",
  "Career",
] as const;

const FOLDER_ALIASES: Record<string, string> = {
  Hardware: "Optimization",
  VFX: "Rendering",
  Career: "Portfolio",
};

export function buildNotesSeed(): { noteFolders: NoteFolder[]; notes: Note[] } {
  const noteFolders: NoteFolder[] = SECOND_BRAIN_FOLDERS.map((name, index) =>
    createEntity({
      id: `folder-${slugify(name)}`,
      name,
      parentId: null,
      sortOrder: index,
    }),
  );

  const notes: Note[] = knowledgeNotes.map((note, index) => {
    const folderName = FOLDER_ALIASES[note.folder] ?? note.folder;
    const folderId =
      noteFolders.find((f) => f.name === folderName)?.id ??
      noteFolders.find((f) => f.name === note.folder)?.id ??
      null;

    // Ensure folder exists for KB folder names not in Second Brain list
    if (!folderId && note.folder) {
      const id = `folder-${slugify(note.folder)}`;
      if (!noteFolders.some((f) => f.id === id)) {
        noteFolders.push(
          createEntity({
            id,
            name: note.folder,
            parentId: null,
            sortOrder: noteFolders.length,
          }),
        );
      }
    }

    const resolvedFolderId =
      noteFolders.find((f) => f.name === (FOLDER_ALIASES[note.folder] ?? note.folder))
        ?.id ??
      noteFolders.find((f) => f.name === note.folder)?.id ??
      null;

    return createEntity({
      id: note.id,
      title: note.title,
      body: knowledgeNoteToMarkdown(note),
      folderId: resolvedFolderId,
      tags: note.tags,
      pinned: index < 4,
    });
  });

  notes.push(
    createEntity({
      id: "note-learning-journal-template",
      title: "Learning Journal Template",
      body: journalTemplateMarkdown(),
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
2. Every lesson: Explanation → Analogy → Game example → Mini project → Homework → Quiz → Interview Qs → Mistakes → Tips.
3. Follow the curriculum order; do not jump to Houdini/Unreal before pipelines and rendering literacy.
4. ~3h/day, weekly roadmap objectives, Friday revision.
5. Portfolio ships evidence (metrics + README), not only screenshots.
6. After each lesson: mark complete, take the quiz, log a journal entry.
`,
      folderId: "folder-notes",
      tags: ["mentor", "rules"],
      pinned: true,
    }),
  );

  return { noteFolders, notes };
}
