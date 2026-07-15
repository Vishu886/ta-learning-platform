import type { Metadata } from "next";
import { PracticeHubView } from "@/features/practice/components/practice-hub-view";

export const metadata: Metadata = { title: "Practice Labs" };

export default function Page() {
  return <PracticeHubView />;
}
