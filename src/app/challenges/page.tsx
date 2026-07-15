import type { Metadata } from "next";
import { Suspense } from "react";
import { ChallengesView } from "@/features/challenges/components/challenges-view";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Challenges" };

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 md:px-6">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-40 w-full" />
        </div>
      }
    >
      <ChallengesView />
    </Suspense>
  );
}
