import type { Metadata } from "next";
import { MentorView } from "@/features/mentor/components/mentor-view";

export const metadata: Metadata = { title: "Mentor" };

export default function Page() {
  return <MentorView />;
}
