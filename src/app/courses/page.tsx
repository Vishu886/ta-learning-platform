import type { Metadata } from "next";
import { Suspense } from "react";
import { CoursesView } from "@/features/courses/components/courses-view";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Courses",
  description: "Course viewer with lesson completion tracking.",
};

function CoursesFallback() {
  return (
    <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 md:px-6">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-40 w-full" />
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={<CoursesFallback />}>
      <CoursesView />
    </Suspense>
  );
}
