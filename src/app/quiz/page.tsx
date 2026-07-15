import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Quiz" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Quiz System"
      description="Multiple choice, true/false, code, image, and practical questions with scoring and review mode."
      phase="Phase 8"
    />
  );
}
