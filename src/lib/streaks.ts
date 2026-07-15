import type { StudySession } from "@/lib/db/types";

export function toDayKey(iso: string): string {
  return iso.slice(0, 10);
}

export function startOfLocalDay(date = new Date()): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function dayKeyFromDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function minutesByDay(sessions: StudySession[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const session of sessions) {
    if (session.deletedAt || session.focusMinutes <= 0) continue;
    const key = toDayKey(session.startedAt);
    map.set(key, (map.get(key) ?? 0) + session.focusMinutes);
  }
  return map;
}

export function computeCurrentStreak(
  sessions: StudySession[],
  today = startOfLocalDay(),
): number {
  const days = minutesByDay(sessions);
  if (days.size === 0) return 0;

  let cursor = today;
  let streak = 0;
  const todayKey = dayKeyFromDate(cursor);

  // If nothing today, allow streak to continue from yesterday.
  if (!days.has(todayKey)) {
    cursor = new Date(cursor);
    cursor.setDate(cursor.getDate() - 1);
  }

  while (days.has(dayKeyFromDate(cursor))) {
    streak += 1;
    cursor = new Date(cursor);
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function computeLongestStreak(sessions: StudySession[]): number {
  const days = [...minutesByDay(sessions).keys()].sort();
  if (days.length === 0) return 0;

  let longest = 1;
  let current = 1;

  for (let i = 1; i < days.length; i += 1) {
    const prev = new Date(`${days[i - 1]}T00:00:00`);
    const next = new Date(`${days[i]}T00:00:00`);
    const diffDays = Math.round(
      (next.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24),
    );
    if (diffDays === 1) {
      current += 1;
      longest = Math.max(longest, current);
    } else {
      current = 1;
    }
  }

  return longest;
}

export type HeatmapCell = {
  date: string;
  minutes: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export function buildHeatmap(
  sessions: StudySession[],
  weeks = 26,
  today = startOfLocalDay(),
): HeatmapCell[] {
  const byDay = minutesByDay(sessions);
  const totalDays = weeks * 7;
  const start = new Date(today);
  start.setDate(start.getDate() - (totalDays - 1));

  // Align to Sunday for a readable GitHub-style grid.
  const startDay = start.getDay();
  start.setDate(start.getDate() - startDay);

  const cells: HeatmapCell[] = [];
  const end = new Date(today);
  end.setDate(end.getDate() + (6 - end.getDay()));

  for (
    let cursor = new Date(start);
    cursor <= end;
    cursor.setDate(cursor.getDate() + 1)
  ) {
    const key = dayKeyFromDate(cursor);
    const minutes = byDay.get(key) ?? 0;
    let level: HeatmapCell["level"] = 0;
    if (minutes > 0 && minutes < 15) level = 1;
    else if (minutes >= 15 && minutes < 45) level = 2;
    else if (minutes >= 45 && minutes < 90) level = 3;
    else if (minutes >= 90) level = 4;
    cells.push({ date: key, minutes, level });
  }

  return cells;
}

export function totalFocusMinutes(sessions: StudySession[]): number {
  return sessions.reduce((sum, session) => {
    if (session.deletedAt) return sum;
    return sum + Math.max(0, session.focusMinutes);
  }, 0);
}

export function weeklyFocusMinutes(
  sessions: StudySession[],
  today = startOfLocalDay(),
): number {
  const start = new Date(today);
  start.setDate(start.getDate() - 6);
  const startKey = dayKeyFromDate(start);
  return sessions.reduce((sum, session) => {
    if (session.deletedAt) return sum;
    if (toDayKey(session.startedAt) < startKey) return sum;
    return sum + Math.max(0, session.focusMinutes);
  }, 0);
}

export function formatDuration(totalMinutes: number): string {
  const minutes = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function formatClock(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
