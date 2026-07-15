import type { Metadata } from "next";
import { Suspense } from "react";
import { PortfolioView } from "@/features/portfolio/components/portfolio-view";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Real-time environments, shaders, and VFX projects by Vishal Thakur.",
};

function PortfolioFallback() {
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-4 py-8 md:px-6">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-48 w-full" />
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <Suspense fallback={<PortfolioFallback />}>
      <PortfolioView />
    </Suspense>
  );
}
