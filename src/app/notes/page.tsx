import type { Metadata } from "next";
import { Suspense } from "react";
import { NotesView } from "@/features/notes/components/notes-view";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Notes" };

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl space-y-4 px-4 py-8 md:px-6">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-64 w-full" />
        </div>
      }
    >
      <NotesView />
    </Suspense>
  );
}
