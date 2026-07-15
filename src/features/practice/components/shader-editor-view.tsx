"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  Search,
  Wand2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ShaderPlayground } from "../lib/shader-playground";
import {
  SHADER_FN_CATEGORIES,
  SHADER_HELPER_LIBRARY,
  shaderFunctions,
  wrapDemo,
  type ShaderFnCategory,
} from "../lib/shader-functions";
import {
  DEFAULT_SHADER_SOURCE,
  shaderPresets,
} from "../lib/shader-presets";

const STORAGE_KEY = "ta.practice.shader-lab.source";
const HELPERS_KEY = "ta.practice.shader-lab.helpers";

function withHelpers(source: string, enabled: boolean): string {
  if (!enabled) return source;
  if (source.includes("——— TA / Book of Shaders helpers")) return source;
  // Strip a leading precision/uniform block conflict by appending helpers first,
  // then user code. Helpers define precision once; user may too — WebGL allows it.
  return `${SHADER_HELPER_LIBRARY}\n${source}`;
}

export function ShaderEditorView() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const playgroundRef = useRef<ShaderPlayground | null>(null);
  const [source, setSource] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_SHADER_SOURCE;
    try {
      return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_SHADER_SOURCE;
    } catch {
      return DEFAULT_SHADER_SOURCE;
    }
  });
  const [helpersOn, setHelpersOn] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const saved = localStorage.getItem(HELPERS_KEY);
      return saved == null ? true : saved === "1";
    } catch {
      return true;
    }
  });
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(true);
  const [activePreset, setActivePreset] = useState(
    shaderPresets[0]?.id ?? "hello",
  );
  const [activeFn, setActiveFn] = useState<string | null>(null);
  const [status, setStatus] = useState("Ready");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ShaderFnCategory | "All">("All");
  const helpersRef = useRef(helpersOn);

  useEffect(() => {
    helpersRef.current = helpersOn;
  }, [helpersOn]);

  const filteredFns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return shaderFunctions.filter((fn) => {
      if (category !== "All" && fn.category !== category) return false;
      if (!q) return true;
      return (
        fn.name.toLowerCase().includes(q) ||
        fn.signature.toLowerCase().includes(q) ||
        fn.blurb.toLowerCase().includes(q) ||
        fn.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    let playground: ShaderPlayground;
    try {
      playground = new ShaderPlayground(canvas);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "WebGL unavailable";
      queueMicrotask(() => {
        setError(message);
        setStatus("WebGL unavailable");
      });
      return;
    }
    playgroundRef.current = playground;
    playground.setErrorHandler((message) => {
      queueMicrotask(() => setError(message));
    });

    const apply = (code: string) => {
      const result = playground.compile(withHelpers(code, helpersRef.current));
      queueMicrotask(() => {
        if (!result.ok) {
          setError(result.error);
          setStatus("Compile error");
        } else {
          setError(null);
          setStatus(helpersRef.current ? "Compiled (+helpers)" : "Compiled");
        }
      });
    };

    apply(source);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      playground.resize(width, height);
    });
    ro.observe(wrap);
    playground.startLoop();

    return () => {
      ro.disconnect();
      playground.dispose();
      playgroundRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function persist(next: string) {
    setSource(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore quota */
    }
  }

  function persistHelpers(next: boolean) {
    setHelpersOn(next);
    helpersRef.current = next;
    try {
      localStorage.setItem(HELPERS_KEY, next ? "1" : "0");
    } catch {
      /* ignore */
    }
  }

  function run(code = source, helpers = helpersOn) {
    const playground = playgroundRef.current;
    if (!playground) return;
    const result = playground.compile(withHelpers(code, helpers));
    if (!result.ok) {
      setError(result.error);
      setStatus("Compile error");
    } else {
      setError(null);
      setStatus(helpers ? "Compiled (+helpers)" : "Compiled");
    }
  }

  function loadPreset(id: string) {
    const preset = shaderPresets.find((p) => p.id === id);
    if (!preset) return;
    setActivePreset(id);
    setActiveFn(null);
    if (preset.needsHelpers && !helpersOn) {
      persistHelpers(true);
      persist(preset.source);
      run(preset.source, true);
      return;
    }
    persist(preset.source);
    run(preset.source, helpersOn || Boolean(preset.needsHelpers));
  }

  function loadFunction(id: string) {
    const fn = shaderFunctions.find((item) => item.id === id);
    if (!fn) return;
    setActiveFn(id);
    setActivePreset("");
    const code = wrapDemo(fn.demoMain, Boolean(fn.needsHelpers));
    if (fn.needsHelpers && !helpersOn) {
      persistHelpers(true);
      persist(code);
      run(code, true);
      return;
    }
    persist(code);
    run(code, helpersOn || Boolean(fn.needsHelpers));
  }

  function toggleRun() {
    const next = !running;
    setRunning(next);
    playgroundRef.current?.setRunning(next);
  }

  function toggleHelpers(next: boolean) {
    persistHelpers(next);
    run(source, next);
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 md:px-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/practice/" className="hover:text-foreground">
              Practice Labs
            </Link>
            <span>/</span>
            <span>Shader Lab</span>
          </div>
          <h1 className="font-display text-3xl tracking-tight md:text-[2.5rem]">Shader Lab</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Live GLSL fragment practice. Click any function to load a demo.
            Helpers inject Book of Shaders shaping / SDF / noise. Pair with{" "}
            <a
              href="https://thebookofshaders.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-signal hover:underline"
            >
              The Book of Shaders
              <ExternalLink className="size-3" />
            </a>
            .
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <Switch checked={helpersOn} onCheckedChange={toggleHelpers} />
            Helpers library
          </label>
          <Badge variant="secondary">{status}</Badge>
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        {shaderPresets.map((preset) => (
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

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(16rem,18rem)]">
        <section className="flex min-h-[28rem] flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => run()} className="gap-2">
              <Wand2 className="size-4" />
              Compile / Run
            </Button>
            <Button variant="outline" onClick={toggleRun} className="gap-2">
              {running ? (
                <>
                  <Pause className="size-4" /> Pause
                </>
              ) : (
                <>
                  <Play className="size-4" /> Resume
                </>
              )}
            </Button>
            <Button
              variant="ghost"
              className="gap-2"
              onClick={() => loadPreset("hello")}
            >
              <RotateCcw className="size-4" />
              Reset hello
            </Button>
            <Link
              href="/python-lab/"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              Python Lab →
            </Link>
          </div>
          <Textarea
            value={source}
            onChange={(event) => persist(event.target.value)}
            spellCheck={false}
            className="min-h-[24rem] flex-1 resize-y border-border/70 bg-card/40 font-mono text-xs leading-relaxed md:text-sm"
          />
          {error ? (
            <pre className="overflow-auto border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive whitespace-pre-wrap">
              {error}
            </pre>
          ) : (
            <p className="text-xs text-muted-foreground">
              {activeFn
                ? `Function demo: ${shaderFunctions.find((f) => f.id === activeFn)?.signature}`
                : `Preset: ${
                    shaderPresets.find((p) => p.id === activePreset)
                      ?.chapterHint ?? "custom"
                  }`}
              {helpersOn ? " · helpers ON" : " · helpers OFF"}
            </p>
          )}
        </section>

        <section className="flex min-h-[28rem] flex-col gap-2">
          <p className="text-xs text-muted-foreground">
            Preview — move the pointer for <code>u_mouse</code>
          </p>
          <div
            ref={wrapRef}
            className="relative min-h-[24rem] flex-1 overflow-hidden border border-border/70 bg-black"
          >
            <canvas ref={canvasRef} className="absolute inset-0 size-full" />
          </div>
        </section>

        <aside className="flex max-h-[42rem] flex-col gap-3 border border-border/70 bg-card/30 p-3 xl:max-h-none">
          <div className="flex items-center gap-2 text-sm font-medium">
            <BookOpen className="size-4 text-signal" />
            Function Library
            <Badge variant="outline" className="ml-auto">
              {shaderFunctions.length}
            </Badge>
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-2 size-3.5 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search functions…"
              className="pl-7"
            />
          </div>
          <div className="flex flex-wrap gap-1">
            <Button
              size="xs"
              variant={category === "All" ? "default" : "outline"}
              onClick={() => setCategory("All")}
            >
              All
            </Button>
            {SHADER_FN_CATEGORIES.map((cat) => (
              <Button
                key={cat}
                size="xs"
                variant={category === cat ? "default" : "outline"}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
          <div className="min-h-0 flex-1 space-y-2 overflow-auto pr-1">
            {filteredFns.map((fn) => (
              <button
                key={fn.id}
                type="button"
                onClick={() => loadFunction(fn.id)}
                className={cn(
                  "w-full border border-transparent px-2 py-2 text-left transition-colors hover:border-border hover:bg-muted/40",
                  activeFn === fn.id && "border-border bg-muted/50",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <code className="text-xs text-signal">{fn.name}</code>
                  <span className="text-[10px] tracking-wide text-muted-foreground uppercase">
                    {fn.category}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                  {fn.signature}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{fn.blurb}</p>
                {fn.needsHelpers ? (
                  <p className="mt-1 text-[10px] text-amber-400/90">
                    Uses Helpers library
                  </p>
                ) : null}
              </button>
            ))}
            {filteredFns.length === 0 ? (
              <p className="text-xs text-muted-foreground">No matches.</p>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}
