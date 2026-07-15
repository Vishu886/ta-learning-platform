import { MONTH_TITLES, yearRoadmap } from "@/lib/curriculum";
import { createEntity } from "../repository";
import type { RoadmapNode } from "../types";
import { weekToDescription } from "./helpers";

export function buildRoadmapSeed(): RoadmapNode[] {
  const nodes: RoadmapNode[] = [];

  for (let month = 1; month <= 12; month++) {
    const monthWeeks = yearRoadmap.filter((w) => w.month === month);
    const hours = monthWeeks.reduce((sum, w) => sum + w.estimatedHours, 0);
    nodes.push(
      createEntity({
        id: `road-month-${String(month).padStart(2, "0")}`,
        title: `Month ${month}: ${MONTH_TITLES[month]}`,
        description: `12-month TA roadmap block covering weeks ${monthWeeks[0]?.week ?? "?"}–${monthWeeks.at(-1)?.week ?? "?"}. Target ~3h/day.`,
        parentId: null,
        dependsOn:
          month === 1
            ? []
            : [`road-month-${String(month - 1).padStart(2, "0")}`],
        status: month === 1 ? "in_progress" : "not_started",
        estimatedHours: hours,
        difficulty: monthWeeks[0]?.difficulty ?? "beginner",
        resourceIds: [],
        projectIds: [],
        sortOrder: month - 1,
      }),
    );
  }

  for (const week of yearRoadmap) {
    const monthId = `road-month-${String(week.month).padStart(2, "0")}`;
    const prev =
      week.week > 1 ? `road-week-${String(week.week - 1).padStart(2, "0")}` : null;
    nodes.push(
      createEntity({
        id: `road-week-${String(week.week).padStart(2, "0")}`,
        title: `Week ${week.week}: ${week.title}`,
        description: weekToDescription(week),
        parentId: monthId,
        dependsOn: prev ? [prev] : [monthId],
        status: week.week === 1 ? "in_progress" : "not_started",
        estimatedHours: week.estimatedHours,
        difficulty: week.difficulty,
        resourceIds: [],
        projectIds: [],
        sortOrder: week.week + 100,
      }),
    );
  }

  return nodes;
}
