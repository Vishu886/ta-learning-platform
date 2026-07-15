import type { Metadata } from "next";
import { SessionsView } from "@/features/sessions/components/sessions-view";

export const metadata: Metadata = {
  title: "Study Sessions",
  description: "Focus session log, streaks, and study heatmap.",
};

export default function SessionsPage() {
  return <SessionsView />;
}
