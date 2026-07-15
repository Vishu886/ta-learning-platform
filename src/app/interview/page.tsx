import type { Metadata } from "next";
import { InterviewView } from "@/features/interview/components/interview-view";

export const metadata: Metadata = { title: "Interview Prep" };

export default function Page() {
  return <InterviewView />;
}
