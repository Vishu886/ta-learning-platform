import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Analytics" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Analytics"
      description="Charts, heatmaps, skills radar, trends, and topic mastery."
      phase="Phase 10"
    />
  );
}
