import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Flashcards" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Flashcards"
      description="Spaced repetition with SM-2, difficulty ratings, bookmarks, tags, and review history."
      phase="Phase 8"
    />
  );
}
