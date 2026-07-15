/**
 * Future cloud sync contract.
 * Implementations (GitHub Gist, custom API, etc.) can plug in later
 * without changing local repositories or IndexedDB schema.
 */
export type SyncChange = {
  table: string;
  id: string;
  updatedAt: string;
  deletedAt: string | null;
  payload: unknown;
};

export type SyncAdapter = {
  push: (changes: SyncChange[]) => Promise<void>;
  pull: (since: string | null) => Promise<SyncChange[]>;
};

/** No-op adapter used until optional cloud sync ships. */
export const localOnlySyncAdapter: SyncAdapter = {
  async push() {
    /* intentional no-op */
  },
  async pull() {
    return [];
  },
};
