import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Projects" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Project Tracker"
      description="Kanban board with backlog, in progress, completed columns, priorities, labels, and deadlines."
      phase="Phase 9"
    />
  );
}
