import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Achievements" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Achievements"
      description="XP system, levels, badges, milestones, and study streak rewards."
      phase="Phase 10"
    />
  );
}
