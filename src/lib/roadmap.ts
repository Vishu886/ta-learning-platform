import type { RoadmapNode, RoadmapStatus } from "@/lib/db/types";

export type RoadmapTreeNode = RoadmapNode & {
  children: RoadmapTreeNode[];
  locked: boolean;
  progress: number;
};

const STATUS_ORDER: RoadmapStatus[] = [
  "not_started",
  "in_progress",
  "completed",
  "skipped",
];

export function nextRoadmapStatus(status: RoadmapStatus): RoadmapStatus {
  const index = STATUS_ORDER.indexOf(status);
  return STATUS_ORDER[(index + 1) % STATUS_ORDER.length];
}

export function isNodeUnlocked(
  node: RoadmapNode,
  byId: Map<string, RoadmapNode>,
): boolean {
  if (node.dependsOn.length === 0) return true;
  return node.dependsOn.every((depId) => {
    const dep = byId.get(depId);
    return dep?.status === "completed" || dep?.status === "skipped";
  });
}

export function buildRoadmapTree(nodes: RoadmapNode[]): RoadmapTreeNode[] {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const childrenMap = new Map<string | null, RoadmapNode[]>();

  for (const node of nodes) {
    const key = node.parentId;
    const list = childrenMap.get(key) ?? [];
    list.push(node);
    childrenMap.set(key, list);
  }

  const build = (parentId: string | null): RoadmapTreeNode[] => {
    const kids = (childrenMap.get(parentId) ?? []).sort(
      (a, b) => a.sortOrder - b.sortOrder,
    );
    return kids.map((node) => {
      const children = build(node.id);
      const childCompleted = children.filter(
        (child) => child.status === "completed" || child.status === "skipped",
      ).length;
      const progress =
        children.length > 0
          ? Math.round((childCompleted / children.length) * 100)
          : node.status === "completed" || node.status === "skipped"
            ? 100
            : node.status === "in_progress"
              ? 40
              : 0;

      return {
        ...node,
        children,
        locked: !isNodeUnlocked(node, byId),
        progress,
      };
    });
  };

  return build(null);
}

export function roadmapCompletion(nodes: RoadmapNode[]): {
  completed: number;
  total: number;
  percent: number;
  estimatedHoursDone: number;
  estimatedHoursTotal: number;
} {
  const total = nodes.length;
  const completed = nodes.filter(
    (node) => node.status === "completed" || node.status === "skipped",
  ).length;
  const estimatedHoursTotal = nodes.reduce(
    (sum, node) => sum + node.estimatedHours,
    0,
  );
  const estimatedHoursDone = nodes
    .filter((node) => node.status === "completed" || node.status === "skipped")
    .reduce((sum, node) => sum + node.estimatedHours, 0);

  return {
    completed,
    total,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
    estimatedHoursDone,
    estimatedHoursTotal,
  };
}

export function statusLabel(status: RoadmapStatus): string {
  switch (status) {
    case "not_started":
      return "Not started";
    case "in_progress":
      return "In progress";
    case "completed":
      return "Completed";
    case "skipped":
      return "Skipped";
  }
}
