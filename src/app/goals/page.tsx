import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/shared/section-placeholder";

export const metadata: Metadata = { title: "Goals" };

export default function Page() {
  return (
    <SectionPlaceholder
      title="Goals"
      description="Daily, weekly, and monthly learning goals with progress tracking."
      phase="Phase 9"
    />
  );
}
