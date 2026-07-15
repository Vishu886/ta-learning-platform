import type { Metadata } from "next";
import { ResumeView } from "@/features/resume/components/resume-view";

export const metadata: Metadata = {
  title: "Resume",
  description: "Technical Artist resume — skills, experience, and selected work.",
};

export default function ResumePage() {
  return <ResumeView />;
}
