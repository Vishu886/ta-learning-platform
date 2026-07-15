import type { Metadata } from "next";
import { LearnView } from "@/features/learn/components/learn-view";

export const metadata: Metadata = {
  title: "Learn",
  description: "Study timer, current topic, and daily learning tasks.",
};

export default function LearnPage() {
  return <LearnView />;
}
