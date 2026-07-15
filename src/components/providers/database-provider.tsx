"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { applySeed } from "@/lib/db";

type DatabaseStatus = "loading" | "ready" | "error";

type DatabaseContextValue = {
  status: DatabaseStatus;
  error: string | null;
  reseed: () => Promise<void>;
  refresh: () => Promise<void>;
};

const DatabaseContext = createContext<DatabaseContextValue | null>(null);

async function bootstrapDatabase(): Promise<void> {
  await applySeed(false);
}

export function DatabaseProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<DatabaseStatus>("loading");
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      await bootstrapDatabase();
      setStatus("ready");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to initialize database.";
      setError(message);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    void bootstrapDatabase()
      .then(() => {
        if (!cancelled) {
          setStatus("ready");
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : "Failed to initialize database.";
          setError(message);
          setStatus("error");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const reseed = useCallback(async () => {
    await applySeed(true);
    setStatus("ready");
    setError(null);
  }, []);

  return (
    <DatabaseContext.Provider value={{ status, error, reseed, refresh }}>
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase(): DatabaseContextValue {
  const ctx = useContext(DatabaseContext);
  if (!ctx) {
    throw new Error("useDatabase must be used within DatabaseProvider.");
  }
  return ctx;
}
