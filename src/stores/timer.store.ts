import { create } from "zustand";

type TimerStatus = "idle" | "running" | "paused";

type TimerState = {
  status: TimerStatus;
  topic: string;
  startedAt: string | null;
  elapsedMs: number;
  tickAnchorMs: number | null;
  setTopic: (topic: string) => void;
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  /** Elapsed milliseconds including current running segment. */
  getElapsedMs: () => number;
};

export const useTimerStore = create<TimerState>((set, get) => ({
  status: "idle",
  topic: "Technical Artist Foundations",
  startedAt: null,
  elapsedMs: 0,
  tickAnchorMs: null,
  setTopic: (topic) => set({ topic }),
  start: () =>
    set({
      status: "running",
      startedAt: new Date().toISOString(),
      elapsedMs: 0,
      tickAnchorMs: Date.now(),
    }),
  pause: () => {
    const state = get();
    if (state.status !== "running" || state.tickAnchorMs === null) return;
    set({
      status: "paused",
      elapsedMs: state.elapsedMs + (Date.now() - state.tickAnchorMs),
      tickAnchorMs: null,
    });
  },
  resume: () => {
    const state = get();
    if (state.status !== "paused") return;
    set({
      status: "running",
      tickAnchorMs: Date.now(),
    });
  },
  reset: () =>
    set({
      status: "idle",
      startedAt: null,
      elapsedMs: 0,
      tickAnchorMs: null,
    }),
  getElapsedMs: () => {
    const state = get();
    if (state.status === "running" && state.tickAnchorMs !== null) {
      return state.elapsedMs + (Date.now() - state.tickAnchorMs);
    }
    return state.elapsedMs;
  },
}));
