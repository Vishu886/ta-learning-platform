import { createId, createTimestamps, nowIso, touchUpdatedAt } from "./id";
import type { BaseEntity } from "./types";

type NewEntity<T extends BaseEntity> = Omit<
  T,
  "id" | "createdAt" | "updatedAt" | "deletedAt"
> &
  Partial<Pick<T, "id" | "createdAt" | "updatedAt" | "deletedAt">>;

type PuttableTable<T> = {
  get: (id: string) => Promise<T | undefined>;
  put: (item: T) => Promise<unknown>;
};

export function createEntity<T extends BaseEntity>(data: NewEntity<T>): T {
  const stamps = createTimestamps();
  return {
    ...data,
    id: data.id ?? createId(),
    createdAt: data.createdAt ?? stamps.createdAt,
    updatedAt: data.updatedAt ?? stamps.updatedAt,
    deletedAt: data.deletedAt ?? null,
  } as T;
}

export async function softDelete<T extends BaseEntity>(
  table: PuttableTable<T>,
  id: string,
): Promise<void> {
  const existing = await table.get(id);
  if (!existing) return;
  await table.put({
    ...existing,
    deletedAt: nowIso(),
    updatedAt: nowIso(),
  });
}

export async function upsertEntity<T extends BaseEntity>(
  table: PuttableTable<T>,
  entity: T,
): Promise<T> {
  const next = touchUpdatedAt(entity);
  await table.put(next);
  return next;
}

export function notDeleted<T extends { deletedAt: string | null }>(
  items: T[],
): T[] {
  return items.filter((item) => item.deletedAt === null);
}
