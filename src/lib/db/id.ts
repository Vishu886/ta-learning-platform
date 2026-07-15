import { nanoid } from "nanoid";

export function createId(): string {
  return nanoid();
}

export function nowIso(): string {
  return new Date().toISOString();
}

export function createTimestamps() {
  const now = nowIso();
  return {
    createdAt: now,
    updatedAt: now,
    deletedAt: null as string | null,
  };
}

export function touchUpdatedAt<T extends { updatedAt: string }>(entity: T): T {
  return { ...entity, updatedAt: nowIso() };
}
