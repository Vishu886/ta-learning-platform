import type { HeatmapCell } from "@/lib/streaks";
import { cn } from "@/lib/utils";

type StudyHeatmapProps = {
  cells: HeatmapCell[];
  className?: string;
};

const levelClass: Record<HeatmapCell["level"], string> = {
  0: "bg-muted/40",
  1: "bg-teal-900/70",
  2: "bg-teal-700/80",
  3: "bg-teal-500",
  4: "bg-teal-300 text-black",
};

export function StudyHeatmap({ cells, className }: StudyHeatmapProps) {
  const weeks: HeatmapCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((cell) => (
              <div
                key={cell.date}
                title={`${cell.date}: ${cell.minutes}m`}
                className={cn(
                  "size-3 rounded-[3px] border border-transparent",
                  levelClass[cell.level],
                )}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span
            key={level}
            className={cn(
              "size-3 rounded-[3px]",
              levelClass[level as HeatmapCell["level"]],
            )}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
