import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Interview Prep" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Interview Preparation"
      description="HR, technical, Unity, TA, shader, coding, and behavioral questions with mock interview mode."
      phase="Phase 9"
    />
  );
}
