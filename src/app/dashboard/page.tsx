import type { Metadata } from "next";
import { DashboardView } from "@/features/dashboard/components/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Learning overview — streaks, focus time, and current topic.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
