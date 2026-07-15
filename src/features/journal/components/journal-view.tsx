"use client";

import { useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { NotebookPen, Trash2 } from "lucide-react";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { journalTemplate } from "@/lib/curriculum";
import { createId, journalRepo, type JournalEntry } from "@/lib/db";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function JournalView() {
  const { status } = useDatabase();
  const entries = useLiveQuery(async () => {
    if (status !== "ready") return null;
    return journalRepo.list();
  }, [status]);

  const [date, setDate] = useState(todayIso());
  const [focusMinutes, setFocusMinutes] = useState("180");
  const [topics, setTopics] = useState("");
  const [lessonOrWeek, setLessonOrWeek] = useState("");
  const [whatILearned, setWhatILearned] = useState("");
  const [analogy, setAnalogy] = useState("");
  const [handsOn, setHandsOn] = useState("");
  const [mistakes, setMistakes] = useState("");
  const [profilerNotes, setProfilerNotes] = useState("");
  const [interviewDrill, setInterviewDrill] = useState("");
  const [confidence, setConfidence] = useState("3");
  const [tomorrow, setTomorrow] = useState("");
  const [mood, setMood] = useState("steady");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = useMemo(
    () => entries?.find((e) => e.id === selectedId) ?? null,
    [entries, selectedId],
  );

  function loadEntry(entry: JournalEntry) {
    setSelectedId(entry.id);
    setDate(entry.date);
    setFocusMinutes(String(entry.focusMinutes));
    setTopics(entry.topics.join(", "));
    setLessonOrWeek(entry.lessonOrWeek);
    setWhatILearned(entry.whatILearned);
    setAnalogy(entry.analogy);
    setHandsOn(entry.handsOn);
    setMistakes(entry.mistakes);
    setProfilerNotes(entry.profilerNotes);
    setInterviewDrill(entry.interviewDrill);
    setConfidence(String(entry.confidence));
    setTomorrow(entry.tomorrow);
    setMood(entry.mood || "steady");
  }

  function resetForm() {
    setSelectedId(null);
    setDate(todayIso());
    setFocusMinutes("180");
    setTopics("");
    setLessonOrWeek("");
    setWhatILearned("");
    setAnalogy("");
    setHandsOn("");
    setMistakes("");
    setProfilerNotes("");
    setInterviewDrill("");
    setConfidence("3");
    setTomorrow("");
    setMood("steady");
  }

  async function saveEntry() {
    const payload = {
      date,
      focusMinutes: Number(focusMinutes) || 0,
      topics: topics
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      lessonOrWeek,
      whatILearned,
      analogy,
      handsOn,
      mistakes,
      profilerNotes,
      interviewDrill,
      confidence: Number(confidence) || 3,
      tomorrow,
      mood,
      values: {
        date,
        focusMinutes: Number(focusMinutes) || 0,
        topics: topics
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      },
    };

    if (selected) {
      await journalRepo.update({
        ...selected,
        ...payload,
        updatedAt: new Date().toISOString(),
      });
    } else {
      await journalRepo.put({
        id: createId(),
        ...payload,
      });
    }
    resetForm();
  }

  if (status !== "ready" || !entries) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Reflection
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          {journalTemplate.title}
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {journalTemplate.description}
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.2fr]">
        <aside className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
              Entries
            </p>
            <Button size="sm" variant="outline" onClick={resetForm}>
              New entry
            </Button>
          </div>
          <div className="max-h-[70vh] space-y-2 overflow-y-auto">
            {entries.length === 0 ? (
              <p className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
                No journal entries yet. Log today’s session after studying.
              </p>
            ) : (
              entries.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => loadEntry(entry)}
                  className="w-full rounded-xl border bg-card/60 px-4 py-3 text-left transition-colors hover:border-foreground/20"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium">{entry.date}</span>
                    <Badge variant="outline">{entry.focusMinutes}m</Badge>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {entry.whatILearned || entry.topics.join(", ")}
                  </p>
                </button>
              ))
            )}
          </div>
        </aside>

        <form
          className="space-y-4 rounded-2xl border bg-card p-5 md:p-6"
          onSubmit={(e) => {
            e.preventDefault();
            void saveEntry();
          }}
        >
          <div className="flex items-center gap-2">
            <NotebookPen className="size-4 text-teal-400" />
            <h3 className="font-display text-2xl tracking-tight">
              {selected ? "Edit entry" : "Today’s log"}
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mins">Focused minutes</Label>
              <Input
                id="mins"
                type="number"
                value={focusMinutes}
                onChange={(e) => setFocusMinutes(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="topics">Topics (comma separated)</Label>
            <Input
              id="topics"
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
              placeholder="shaders, URP, profiling"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lesson">Lesson / roadmap week</Label>
            <Input
              id="lesson"
              value={lessonOrWeek}
              onChange={(e) => setLessonOrWeek(e.target.value)}
              placeholder="lesson-shader-graph or week-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="learned">What I learned</Label>
            <Textarea
              id="learned"
              value={whatILearned}
              onChange={(e) => setWhatILearned(e.target.value)}
              rows={4}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="analogy">Analogy</Label>
            <Textarea id="analogy" value={analogy} onChange={(e) => setAnalogy(e.target.value)} rows={2} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hands">What I built / measured</Label>
            <Textarea id="hands" value={handsOn} onChange={(e) => setHandsOn(e.target.value)} rows={3} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mistakes">Mistakes & dead ends</Label>
            <Textarea id="mistakes" value={mistakes} onChange={(e) => setMistakes(e.target.value)} rows={2} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="profiler">Profiler / capture notes</Label>
            <Textarea
              id="profiler"
              value={profilerNotes}
              onChange={(e) => setProfilerNotes(e.target.value)}
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="interview">Interview drill</Label>
            <Textarea
              id="interview"
              value={interviewDrill}
              onChange={(e) => setInterviewDrill(e.target.value)}
              rows={2}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="confidence">Confidence (1–5)</Label>
              <Input
                id="confidence"
                type="number"
                min={1}
                max={5}
                value={confidence}
                onChange={(e) => setConfidence(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mood">Energy</Label>
              <Input id="mood" value={mood} onChange={(e) => setMood(e.target.value)} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tomorrow">Tomorrow’s next step</Label>
            <Textarea
              id="tomorrow"
              value={tomorrow}
              onChange={(e) => setTomorrow(e.target.value)}
              rows={2}
              required
            />
          </div>

          <div className="rounded-xl border border-dashed bg-muted/15 p-4">
            <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
              Reflection prompts
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {journalTemplate.reflectionPrompts.map((prompt) => (
                <li key={prompt}>{prompt}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="submit">{selected ? "Update entry" : "Save entry"}</Button>
            {selected ? (
              <Button
                type="button"
                variant="outline"
                className="gap-2"
                onClick={() => {
                  void journalRepo.remove(selected.id).then(resetForm);
                }}
              >
                <Trash2 className="size-4" />
                Delete
              </Button>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
}
