import type { Metadata } from "next";
import { Suspense } from "react";
import { SyllabusView } from "@/features/syllabus/components/syllabus-view";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Syllabus",
  description: "Technical Artist study-book table of contents and full chapter readings.",
};

export default function SyllabusPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl space-y-4 px-4 py-8 md:px-6">
          <Skeleton className="h-10 w-56" />
          <Skeleton className="h-64 w-full" />
        </div>
      }
    >
      <SyllabusView />
    </Suspense>
  );
}
