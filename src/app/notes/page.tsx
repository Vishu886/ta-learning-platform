import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Notes" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Knowledge Base"
      description="Markdown notes with folders, tags, search, backlinks, code snippets, and diagrams."
      phase="Phase 7"
    />
  );
}
