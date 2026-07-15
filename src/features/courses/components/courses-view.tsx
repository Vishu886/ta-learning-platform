"use client";

import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2 } from "lucide-react";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { courseRepo, lessonRepo, type Course, type Lesson } from "@/lib/db";
import { cn } from "@/lib/utils";

function CourseCard({
  course,
  lessons,
}: {
  course: Course;
  lessons: Lesson[];
}) {
  const completed = lessons.filter((lesson) => lesson.completed).length;
  const percent =
    lessons.length === 0 ? 0 : Math.round((completed / lessons.length) * 100);

  return (
    <Link
      href={`/courses/?id=${course.id}`}
      className="space-y-3 rounded-2xl border bg-card p-5 transition-colors hover:border-foreground/20"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary">{course.category}</Badge>
        <Badge variant="outline">{course.difficulty}</Badge>
      </div>
      <h3 className="font-display text-2xl tracking-tight">{course.title}</h3>
      <p className="text-sm text-muted-foreground">{course.description}</p>
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>
            {completed}/{lessons.length} lessons
          </span>
          <span>~{course.estimatedHours}h</span>
        </div>
        <Progress value={percent} />
      </div>
    </Link>
  );
}

function CourseDetail({
  course,
  lessons,
}: {
  course: Course;
  lessons: Lesson[];
}) {
  const [activeId, setActiveId] = useState(lessons[0]?.id ?? null);
  const active = lessons.find((lesson) => lesson.id === activeId) ?? lessons[0];
  const completed = lessons.filter((lesson) => lesson.completed).length;
  const percent =
    lessons.length === 0 ? 0 : Math.round((completed / lessons.length) * 100);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 md:px-6">
      <Link href="/courses/" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "gap-2")}>
        <ArrowLeft className="size-4" />
        All courses
      </Link>

      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{course.category}</Badge>
          <Badge variant="outline">{course.difficulty}</Badge>
        </div>
        <h2 className="font-display text-4xl tracking-tight">{course.title}</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">{course.description}</p>
        <div className="max-w-sm space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>
              {completed}/{lessons.length} complete
            </span>
            <span>{percent}%</span>
          </div>
          <Progress value={percent} />
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.3fr]">
        <aside className="space-y-2">
          {lessons.map((lesson, index) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => setActiveId(lesson.id)}
              className={cn(
                "flex w-full items-start gap-3 rounded-xl border px-3 py-3 text-left text-sm transition-colors",
                active?.id === lesson.id
                  ? "border-foreground/30 bg-muted/40"
                  : "hover:bg-muted/20",
              )}
            >
              <span className="mt-0.5 text-xs text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="font-medium">{lesson.title}</span>
              </span>
              {lesson.completed ? (
                <CheckCircle2 className="size-4 shrink-0 text-teal-400" />
              ) : null}
            </button>
          ))}
        </aside>

        <article className="space-y-4 rounded-2xl border bg-card p-5 md:p-6">
          {active ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-display text-2xl tracking-tight">
                  {active.title}
                </h3>
                <Button
                  size="sm"
                  variant={active.completed ? "outline" : "default"}
                  onClick={() =>
                    void lessonRepo.update({
                      ...active,
                      completed: !active.completed,
                      updatedAt: new Date().toISOString(),
                    })
                  }
                >
                  {active.completed ? "Mark incomplete" : "Mark complete"}
                </Button>
              </div>
              <div className="prose prose-invert max-w-none whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                {active.content}
              </div>
              <div className="flex flex-wrap gap-2 border-t pt-4">
                <Link
                  href={`/quiz/?id=quiz-${active.id}`}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Check understanding (quiz)
                </Link>
                <Link
                  href={`/mentor/?lesson=${active.id}`}
                  className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                  Open in Mentor
                </Link>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">No lessons in this course.</p>
          )}
        </article>
      </div>
    </div>
  );
}

export function CoursesView() {
  const { status } = useDatabase();
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("id");

  const data = useLiveQuery(async () => {
    if (status !== "ready") return null;
    const [courses, lessons] = await Promise.all([
      courseRepo.list(),
      lessonRepo.list(),
    ]);
    return { courses, lessons };
  }, [status]);

  if (!data) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (selectedId) {
    const course = data.courses.find((item) => item.id === selectedId);
    if (course) {
      const lessons = data.lessons
        .filter((lesson) => lesson.courseId === course.id)
        .sort((a, b) => a.sortOrder - b.sortOrder);
      return <CourseDetail course={course} lessons={lessons} />;
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Curriculum
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">Courses</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Structured paths with lesson completion tracking. Open a course to study
          and mark lessons done.
        </p>
      </header>

      {data.courses.length === 0 ? (
        <p className="text-sm text-muted-foreground">No courses seeded yet.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {data.courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              lessons={data.lessons.filter((lesson) => lesson.courseId === course.id)}
            />
          ))}
        </div>
      )}

      <div className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <BookOpen className="size-4 text-teal-400" />
          Tip: pair course lessons with a focus session in Learn to log hours.
        </div>
      </div>
    </div>
  );
}
