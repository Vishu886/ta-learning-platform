import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Resources" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Resources & Bookmarks"
      description="Curated links, tutorials, documentation, and reading list with tags and read status."
      phase="Phase 9"
    />
  );
}
