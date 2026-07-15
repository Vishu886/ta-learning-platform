"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Lock,
  Route,
} from "lucide-react";
import { BookChapterView } from "@/components/shared/book-chapter-view";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { getChapterByWeekId } from "@/lib/curriculum/syllabus";
import { roadmapRepo, type RoadmapNode } from "@/lib/db";
import {
  buildRoadmapTree,
  nextRoadmapStatus,
  roadmapCompletion,
  statusLabel,
  type RoadmapTreeNode,
} from "@/lib/roadmap";
import { withBasePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

function toEntity(node: RoadmapTreeNode): RoadmapNode {
  return {
    id: node.id,
    createdAt: node.createdAt,
    updatedAt: node.updatedAt,
    deletedAt: node.deletedAt,
    title: node.title,
    description: node.description,
    parentId: node.parentId,
    dependsOn: node.dependsOn,
    status: node.status,
    estimatedHours: node.estimatedHours,
    difficulty: node.difficulty,
    resourceIds: node.resourceIds,
    projectIds: node.projectIds,
    sortOrder: node.sortOrder,
  };
}

function RoadmapNodeRow({
  node,
  depth,
  byTitle,
  expanded,
  selectedId,
  onToggleExpand,
  onSelect,
  onCycleStatus,
}: {
  node: RoadmapTreeNode;
  depth: number;
  byTitle: Map<string, string>;
  expanded: Set<string>;
  selectedId: string | null;
  onToggleExpand: (id: string) => void;
  onSelect: (id: string) => void;
  onCycleStatus: (node: RoadmapTreeNode) => void;
}) {
  const hasChildren = node.children.length > 0;
  const isOpen = expanded.has(node.id);
  const isWeek = node.id.startsWith("week-");
  const chapter = isWeek ? getChapterByWeekId(node.id) : undefined;
  const depTitles = node.dependsOn
    .map((id) => byTitle.get(id))
    .filter(Boolean) as string[];
  const selected = selectedId === node.id;

  return (
    <div className="space-y-1">
      <div
        className={cn(
          "rounded-xl border bg-card/60 transition-colors",
          node.locked && "opacity-60",
          selected && "border-teal-500/40 ring-1 ring-teal-500/30",
        )}
        style={{ marginLeft: depth * 16 }}
      >
        <div className="flex items-start gap-2 p-3 md:gap-3 md:p-4">
          {hasChildren ? (
            <Button
              variant="ghost"
              size="icon-sm"
              className="mt-0.5"
              onClick={() => onToggleExpand(node.id)}
              aria-label={isOpen ? "Collapse" : "Expand"}
            >
              {isOpen ? (
                <ChevronDown className="size-4" />
              ) : (
                <ChevronRight className="size-4" />
              )}
            </Button>
          ) : (
            <span className="mt-0.5 inline-flex size-7 items-center justify-center">
              {node.status === "completed" ? (
                <Check className="size-4 text-teal-400" />
              ) : node.locked ? (
                <Lock className="size-4 text-muted-foreground" />
              ) : (
                <span className="size-2 rounded-full bg-muted-foreground/50" />
              )}
            </span>
          )}

          <button
            type="button"
            className="min-w-0 flex-1 space-y-2 text-left"
            onClick={() => {
              if (hasChildren) onToggleExpand(node.id);
              onSelect(node.id);
            }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-medium">{node.title}</h3>
              <Badge variant="secondary">{node.difficulty}</Badge>
              <Badge variant="outline">{statusLabel(node.status)}</Badge>
              {node.locked ? <Badge variant="outline">Locked</Badge> : null}
              {chapter ? <Badge variant="outline">Book chapter</Badge> : null}
            </div>
            <p className="text-sm text-muted-foreground">
              {chapter
                ? chapter.expectedOutcome
                : node.description.split("\n").slice(0, 2).join(" ")}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span>~{node.estimatedHours}h</span>
              {depTitles.length > 0 ? (
                <span>Depends on: {depTitles.join(", ")}</span>
              ) : null}
            </div>
            {hasChildren ? (
              <div className="max-w-xs space-y-1">
                <div className="flex justify-between text-[11px] text-muted-foreground">
                  <span>Branch progress</span>
                  <span>{node.progress}%</span>
                </div>
                <Progress value={node.progress} />
              </div>
            ) : null}
          </button>

          <div className="flex flex-col gap-2">
            {isWeek ? (
              <Button size="sm" variant="secondary" onClick={() => onSelect(node.id)}>
                Read
              </Button>
            ) : null}
            <Button
              size="sm"
              variant="outline"
              disabled={node.locked && node.status === "not_started"}
              onClick={() => onCycleStatus(node)}
            >
              Advance
            </Button>
          </div>
        </div>

        {selected && chapter ? (
          <div className="border-t bg-background/40 p-4 md:p-6">
            <BookChapterView chapter={chapter} />
          </div>
        ) : null}

        {selected && !chapter && node.description ? (
          <div className="border-t p-4">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-muted-foreground">
              {node.description}
            </pre>
          </div>
        ) : null}
      </div>

      {hasChildren && isOpen
        ? node.children.map((child) => (
            <RoadmapNodeRow
              key={child.id}
              node={child}
              depth={depth + 1}
              byTitle={byTitle}
              expanded={expanded}
              selectedId={selectedId}
              onToggleExpand={onToggleExpand}
              onSelect={onSelect}
              onCycleStatus={onCycleStatus}
            />
          ))
        : null}
    </div>
  );
}

export function RoadmapView() {
  const { status } = useDatabase();
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(["road-month-01"]),
  );
  const [selectedId, setSelectedId] = useState<string | null>("week-01");

  const nodes = useLiveQuery(async () => {
    if (status !== "ready") return undefined;
    return roadmapRepo.list();
  }, [status]);

  const tree = useMemo(
    () => (nodes ? buildRoadmapTree(nodes) : []),
    [nodes],
  );

  const stats = useMemo(
    () => (nodes ? roadmapCompletion(nodes) : null),
    [nodes],
  );

  const byTitle = useMemo(() => {
    const map = new Map<string, string>();
    nodes?.forEach((node) => map.set(node.id, node.title));
    return map;
  }, [nodes]);

  if (status === "loading" || nodes === undefined || !stats) {
    return (
      <div className="mx-auto max-w-4xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-56" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Skill tree
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          Learning roadmap
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          52 textbook chapters mapped to a year plan. Expand a month, tap{" "}
          <span className="text-foreground">Read</span> on a week, and study the full
          chapter — figures, worked examples, exercises, and Mentor/Notes links.
        </p>
        <Link
          href={withBasePath("/syllabus/")}
          className="inline-flex h-8 items-center gap-2 rounded-lg border px-3 text-sm transition-colors hover:bg-muted/40"
        >
          <BookOpen className="size-4" />
          Open syllabus (book TOC)
        </Link>
      </header>

      <section className="space-y-3 rounded-2xl border bg-card p-5">
        <div className="flex items-center gap-2">
          <Route className="size-4 text-teal-400" />
          <h3 className="font-semibold">Overall progress</h3>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted-foreground">Nodes complete</p>
            <p className="text-xl font-semibold">
              {stats.completed}/{stats.total}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Completion</p>
            <p className="text-xl font-semibold">{stats.percent}%</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Hours cleared</p>
            <p className="text-xl font-semibold">
              {stats.estimatedHoursDone}/{stats.estimatedHoursTotal}h
            </p>
          </div>
        </div>
        <Progress value={stats.percent} />
      </section>

      <section className="space-y-2">
        {tree.map((node) => (
          <RoadmapNodeRow
            key={node.id}
            node={node}
            depth={0}
            byTitle={byTitle}
            expanded={expanded}
            selectedId={selectedId}
            onToggleExpand={(id) => {
              setExpanded((prev) => {
                const next = new Set(prev);
                if (next.has(id)) next.delete(id);
                else next.add(id);
                return next;
              });
            }}
            onSelect={setSelectedId}
            onCycleStatus={async (raw) => {
              if (raw.locked && raw.status === "not_started") return;
              const entity = toEntity(raw);
              await roadmapRepo.update({
                ...entity,
                status: nextRoadmapStatus(entity.status),
                updatedAt: new Date().toISOString(),
              });
            }}
          />
        ))}
      </section>
    </div>
  );
}
