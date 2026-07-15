import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Calendar" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Calendar"
      description="Study schedule, deadlines, and learning events."
      phase="Phase 9"
    />
  );
}
