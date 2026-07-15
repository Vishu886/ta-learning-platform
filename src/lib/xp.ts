import { getDb } from "@/lib/db/db";
import { createEntity } from "@/lib/db/repository";
import type { XpEvent } from "@/lib/db/types";

export const XP_REWARDS = {
  studyMinute: 1,
  studySessionBonus: 10,
} as const;

export function levelFromXp(totalXp: number): number {
  return Math.max(1, Math.floor(Math.sqrt(Math.max(0, totalXp) / 50)) + 1);
}

export function xpProgressInLevel(totalXp: number): {
  level: number;
  current: number;
  next: number;
  percent: number;
} {
  const level = levelFromXp(totalXp);
  const currentFloor = (level - 1) ** 2 * 50;
  const nextFloor = level ** 2 * 50;
  const current = totalXp - currentFloor;
  const span = Math.max(1, nextFloor - currentFloor);
  return {
    level,
    current,
    next: span,
    percent: Math.min(100, Math.round((current / span) * 100)),
  };
}

export async function awardStudySessionXp(focusMinutes: number): Promise<number> {
  const amount =
    focusMinutes * XP_REWARDS.studyMinute +
    (focusMinutes >= 5 ? XP_REWARDS.studySessionBonus : 0);

  if (amount <= 0) return 0;

  const event = createEntity<XpEvent>({
    source: "study_session",
    amount,
    meta: { focusMinutes },
  });
  await getDb().xpEvents.put(event);

  return amount;
}

export async function getTotalXp(): Promise<number> {
  const events = await getDb().xpEvents.toArray();
  return events
    .filter((item) => item.deletedAt === null)
    .reduce((sum, item) => sum + item.amount, 0);
}
