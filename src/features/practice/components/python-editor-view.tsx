"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, Play, RotateCcw, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { getPyodide } from "../lib/pyodide-loader";
import {
  DEFAULT_PYTHON_SOURCE,
  pythonPresets,
} from "../lib/python-presets";

const STORAGE_KEY = "ta.practice.python-lab.source";

export function PythonEditorView() {
  const [source, setSource] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_PYTHON_SOURCE;
    try {
      return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_PYTHON_SOURCE;
    } catch {
      return DEFAULT_PYTHON_SOURCE;
    }
  });
  const [output, setOutput] = useState(
    "Press Run. First launch downloads Pyodide (needs network once).",
  );
  const [activePreset, setActivePreset] = useState(
    pythonPresets[0]?.id ?? "naming",
  );
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("Cold");
  const [pending, setPending] = useState(false);

  function persist(next: string) {
    setSource(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }

  function loadPreset(id: string) {
    const preset = pythonPresets.find((p) => p.id === id);
    if (!preset) return;
    setActivePreset(id);
    persist(preset.source);
  }

  async function run() {
    setPending(true);
    setStatus("Loading runtime…");
    setOutput("");
    try {
      const pyodide = await getPyodide();
      setReady(true);
      let buffer = "";
      pyodide.setStdout({
        batched: (text) => {
          buffer += `${text}\n`;
          setOutput(buffer);
        },
      });
      pyodide.setStderr({
        batched: (text) => {
          buffer += `[stderr] ${text}\n`;
          setOutput(buffer);
        },
      });
      setStatus("Running…");
      const result = await pyodide.runPythonAsync(source);
      if (result != null && String(result) !== "undefined") {
        buffer += `${String(result)}\n`;
        setOutput(buffer || "(no stdout)");
      } else if (!buffer.trim()) {
        setOutput("(no stdout — add print() calls)");
      }
      setStatus("Done");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Python run failed.";
      setStatus("Error");
      setOutput(message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 md:px-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/practice/" className="hover:text-foreground">
              Practice Labs
            </Link>
            <span>/</span>
            <span>Python Lab</span>
          </div>
          <h1 className="font-display text-3xl tracking-tight md:text-[2.5rem]">Python Lab</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Browser Python for Technical Artist glue scripts — naming, JSON,
            regex, budgets. Powered by Pyodide (WASM). Offline after the runtime
            is cached by your browser.
          </p>
        </div>
        <Badge variant="secondary">
          {pending ? "Working…" : ready ? status : "Pyodide on demand"}
        </Badge>
      </header>

      <div className="flex flex-wrap gap-2">
        {pythonPresets.map((preset) => (
          <Button
            key={preset.id}
            size="sm"
            variant={activePreset === preset.id ? "default" : "outline"}
            onClick={() => loadPreset(preset.id)}
            title={preset.blurb}
          >
            {preset.title}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="flex min-h-[28rem] flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() => void run()}
              disabled={pending}
              className="gap-2"
            >
              {pending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Play className="size-4" />
              )}
              Run Python
            </Button>
            <Button
              variant="ghost"
              className="gap-2"
              onClick={() => loadPreset("naming")}
            >
              <RotateCcw className="size-4" />
              Reset naming drill
            </Button>
            <Link
              href="/shader-lab/"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              Shader Lab →
            </Link>
          </div>
          <Textarea
            value={source}
            onChange={(event) => persist(event.target.value)}
            spellCheck={false}
            className="min-h-[24rem] flex-1 resize-y font-mono text-xs leading-relaxed md:text-sm"
          />
        </section>

        <section className="flex min-h-[28rem] flex-col gap-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Terminal className="size-3.5" />
            Output
          </div>
          <pre className="min-h-[24rem] flex-1 overflow-auto border border-border bg-card/40 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap md:text-sm">
            {output}
          </pre>
        </section>
      </div>
    </div>
  );
}
