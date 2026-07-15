import type { Metadata } from "next";
import { RoadmapView } from "@/features/roadmap/components/roadmap-view";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "Interactive Technical Artist learning roadmap with dependencies.",
};

export default function RoadmapPage() {
  return <RoadmapView />;
}
