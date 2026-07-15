import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Challenges" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Challenges"
      description="Coding, shader, Unity, Houdini, and Unreal challenges with difficulty tiers and progress tracking."
      phase="Phase 9"
    />
  );
}
