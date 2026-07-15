"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Pause, Play, RotateCcw, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { studySessionRepo } from "@/lib/db";
import { formatClock } from "@/lib/streaks";
import { awardStudySessionXp } from "@/lib/xp";
import { useTimerStore } from "@/stores/timer.store";
import { cn } from "@/lib/utils";

function subscribeTick(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 250);
  return () => window.clearInterval(id);
}

type StudyTimerProps = {
  className?: string;
  defaultTopic?: string;
};

export function StudyTimer({ className, defaultTopic }: StudyTimerProps) {
  const {
    status,
    topic,
    startedAt,
    setTopic,
    start,
    pause,
    resume,
    reset,
    getElapsedMs,
  } = useTimerStore();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (defaultTopic) setTopic(defaultTopic);
  }, [defaultTopic, setTopic]);

  const elapsedMs = useSyncExternalStore(
    subscribeTick,
    getElapsedMs,
    () => 0,
  );

  const elapsedSeconds = Math.floor(elapsedMs / 1000);

  const stopAndSave = async () => {
    const focusMinutes = Math.max(1, Math.round(elapsedMs / 60000));
    if (elapsedMs < 15_000) {
      setMessage("Study at least 15 seconds before saving a session.");
      return;
    }

    try {
      setSaving(true);
      setMessage(null);
      const endedAt = new Date().toISOString();
      await studySessionRepo.put({
        topic: topic.trim() || "Untitled study",
        startedAt: startedAt ?? endedAt,
        endedAt,
        focusMinutes,
        notes: "",
      });
      const xp = await awardStudySessionXp(focusMinutes);
      reset();
      setMessage(`Saved ${focusMinutes}m · +${xp} XP`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Failed to save session.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={cn("space-y-6 rounded-2xl border bg-card p-6", className)}>
      <div className="space-y-2">
        <Label htmlFor="study-topic">Topic</Label>
        <Input
          id="study-topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder="What are you studying?"
          disabled={status !== "idle"}
        />
      </div>

      <div className="text-center">
        <p className="font-display text-5xl tracking-tight tabular-nums md:text-6xl">
          {formatClock(elapsedSeconds)}
        </p>
        <p className="mt-2 text-xs tracking-wide text-muted-foreground uppercase">
          {status === "idle" && "Ready"}
          {status === "running" && "Focusing"}
          {status === "paused" && "Paused"}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {status === "idle" ? (
          <Button onClick={start} className="gap-2">
            <Play className="size-4" />
            Start
          </Button>
        ) : null}

        {status === "running" ? (
          <Button variant="outline" onClick={pause} className="gap-2">
            <Pause className="size-4" />
            Pause
          </Button>
        ) : null}

        {status === "paused" ? (
          <Button onClick={resume} className="gap-2">
            <Play className="size-4" />
            Resume
          </Button>
        ) : null}

        {status !== "idle" ? (
          <>
            <Button
              variant="default"
              onClick={() => void stopAndSave()}
              disabled={saving}
              className="gap-2"
            >
              <Square className="size-4" />
              Save session
            </Button>
            <Button variant="ghost" onClick={reset} className="gap-2">
              <RotateCcw className="size-4" />
              Discard
            </Button>
          </>
        ) : null}
      </div>

      {message ? (
        <p className="text-center text-sm text-muted-foreground">{message}</p>
      ) : null}
    </div>
  );
}
