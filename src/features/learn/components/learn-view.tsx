"use client";

import { useMemo } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import Link from "next/link";
import { ArrowRight, BookMarked, BookOpen, CalendarRange, Target } from "lucide-react";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { StudyTimer } from "@/features/sessions/components/study-timer";
import { getDb, goalRepo, taskRepo, type Goal, type Task } from "@/lib/db";
import { weeklyFocusMinutes } from "@/lib/streaks";
import { cn } from "@/lib/utils";

function TaskGroup({
  title,
  tasks,
  onToggle,
}: {
  title: string;
  tasks: Task[];
  onToggle: (task: Task) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {title}
      </p>
      {tasks.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nothing here yet.</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start gap-3 rounded-lg border px-3 py-2"
            >
              <Checkbox
                checked={task.completed}
                onCheckedChange={() => onToggle(task)}
                className="mt-0.5"
              />
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-sm font-medium",
                    task.completed && "text-muted-foreground line-through",
                  )}
                >
                  {task.title}
                </p>
                {task.description ? (
                  <p className="text-xs text-muted-foreground">{task.description}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function GoalCard({ goal }: { goal: Goal }) {
  const percent = Math.min(
    100,
    Math.round((goal.current / Math.max(1, goal.target)) * 100),
  );

  return (
    <div className="space-y-2 rounded-xl border p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium">{goal.title}</p>
        <Badge variant="outline">{goal.period}</Badge>
      </div>
      <p className="text-xs text-muted-foreground">
        {goal.current}/{goal.target} {goal.unit}
      </p>
      <Progress value={percent} />
    </div>
  );
}

export function LearnView() {
  const { status } = useDatabase();

  const data = useLiveQuery(async () => {
    if (status !== "ready") return null;
    const db = getDb();
    const [roadmap, tasks, goals, sessions] = await Promise.all([
      db.roadmapNodes.filter((n) => n.deletedAt === null).toArray(),
      taskRepo.list(),
      goalRepo.list(),
      db.studySessions.filter((s) => s.deletedAt === null).toArray(),
    ]);
    const current =
      roadmap.find((n) => n.status === "in_progress") ??
      roadmap.sort((a, b) => a.sortOrder - b.sortOrder)[0];

    const weekMinutes = weeklyFocusMinutes(sessions);
    const syncedGoals = goals.map((goal) => {
      if (goal.id === "goal-daily-focus" || goal.period === "daily") {
        const today = new Date().toISOString().slice(0, 10);
        const todayMinutes = sessions
          .filter((s) => s.startedAt.slice(0, 10) === today)
          .reduce((sum, s) => sum + s.focusMinutes, 0);
        return { ...goal, current: todayMinutes };
      }
      if (goal.period === "weekly" && goal.unit === "hours") {
        return { ...goal, current: Math.round((weekMinutes / 60) * 10) / 10 };
      }
      if (goal.id === "goal-monthly-hours") {
        const month = new Date().toISOString().slice(0, 7);
        const monthMinutes = sessions
          .filter((s) => s.startedAt.startsWith(month))
          .reduce((sum, s) => sum + s.focusMinutes, 0);
        return {
          ...goal,
          current: Math.round((monthMinutes / 60) * 10) / 10,
        };
      }
      if (goal.id === "goal-weekly-topics") {
        const completed = roadmap.filter((n) => n.status === "completed").length;
        return { ...goal, current: Math.min(goal.target, completed) };
      }
      return goal;
    });

    return { current, tasks, goals: syncedGoals };
  }, [status]);

  const grouped = useMemo(() => {
    const tasks = data?.tasks ?? [];
    return {
      daily: tasks.filter((t) => t.recurrence === "daily"),
      weekly: tasks.filter((t) => t.recurrence === "weekly"),
      monthly: tasks.filter((t) => t.recurrence === "monthly"),
    };
  }, [data]);

  const toggleTask = async (task: Task) => {
    const completed = !task.completed;
    await taskRepo.update({
      ...task,
      completed,
      completedAt: completed ? new Date().toISOString() : null,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Learning Hub
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          Focus session
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
          Timer for deep work, plus daily / weekly / monthly tasks and live goal
          progress.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <StudyTimer defaultTopic={data?.current?.title} />

        <div className="space-y-4">
          <div className="rounded-2xl border bg-card p-5">
            <div className="mb-3 flex items-center gap-2">
              <BookOpen className="size-4 text-teal-400" />
              <h3 className="font-semibold">Current topic</h3>
            </div>
            {!data ? (
              <Skeleton className="h-16 w-full" />
            ) : data.current ? (
              <div className="space-y-2">
                <p className="font-display text-xl tracking-tight">
                  {data.current.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {data.current.description}
                </p>
                <Badge variant="secondary">{data.current.difficulty}</Badge>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No roadmap topics yet.</p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/roadmap/"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-2")}
              >
                Roadmap
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/syllabus/"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-2")}
              >
                <BookMarked className="size-4" />
                Syllabus
              </Link>
              <Link
                href="/courses/"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Courses
              </Link>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border bg-card p-5">
            <div className="flex items-center gap-2">
              <Target className="size-4 text-teal-400" />
              <h3 className="font-semibold">Goals</h3>
            </div>
            {!data ? (
              <Skeleton className="h-24 w-full" />
            ) : (
              <div className="space-y-3">
                {data.goals.map((goal) => (
                  <GoalCard key={goal.id} goal={goal} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="space-y-5 rounded-2xl border bg-card p-5">
        <div className="flex items-center gap-2">
          <CalendarRange className="size-4 text-teal-400" />
          <h3 className="font-semibold">Tasks</h3>
        </div>
        {!data ? (
          <Skeleton className="h-32 w-full" />
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            <TaskGroup title="Daily" tasks={grouped.daily} onToggle={toggleTask} />
            <TaskGroup title="Weekly" tasks={grouped.weekly} onToggle={toggleTask} />
            <TaskGroup title="Monthly" tasks={grouped.monthly} onToggle={toggleTask} />
          </div>
        )}
      </section>
    </div>
  );
}
