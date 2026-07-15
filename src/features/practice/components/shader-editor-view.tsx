"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ExternalLink, Pause, Play, RotateCcw, Wand2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ShaderPlayground } from "../lib/shader-playground";
import {
  DEFAULT_SHADER_SOURCE,
  shaderPresets,
} from "../lib/shader-presets";

const STORAGE_KEY = "ta.practice.shader-lab.source";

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
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(true);
  const [activePreset, setActivePreset] = useState(shaderPresets[0]?.id ?? "hello");
  const [status, setStatus] = useState("Ready");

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
      const result = playground.compile(code);
      queueMicrotask(() => {
        if (!result.ok) {
          setError(result.error);
          setStatus("Compile error");
        } else {
          setError(null);
          setStatus("Compiled");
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
    // Mount once; compile via explicit Run / preset handlers afterward.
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

  function run(code = source) {
    const playground = playgroundRef.current;
    if (!playground) return;
    const result = playground.compile(code);
    if (!result.ok) {
      setError(result.error);
      setStatus("Compile error");
    } else {
      setError(null);
      setStatus("Compiled");
    }
  }

  function loadPreset(id: string) {
    const preset = shaderPresets.find((p) => p.id === id);
    if (!preset) return;
    setActivePreset(id);
    persist(preset.source);
    run(preset.source);
  }

  function toggleRun() {
    const next = !running;
    setRunning(next);
    playgroundRef.current?.setRunning(next);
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
            <span>Shader Lab</span>
          </div>
          <h1 className="font-display text-3xl tracking-tight">Shader Lab</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Live GLSL fragment practice (WebGL). Uniforms:{" "}
            <code className="text-foreground">u_time</code>,{" "}
            <code className="text-foreground">u_resolution</code>,{" "}
            <code className="text-foreground">u_mouse</code>. Pair with{" "}
            <a
              href="https://thebookofshaders.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-teal-400 hover:underline"
            >
              The Book of Shaders
              <ExternalLink className="size-3" />
            </a>
            .
          </p>
        </div>
        <Badge variant="secondary">{status}</Badge>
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

      <div className="grid gap-4 lg:grid-cols-2">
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
            className="min-h-[24rem] flex-1 resize-y font-mono text-xs leading-relaxed md:text-sm"
          />
          {error ? (
            <pre className="overflow-auto border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive whitespace-pre-wrap">
              {error}
            </pre>
          ) : (
            <p className="text-xs text-muted-foreground">
              Active drill:{" "}
              {shaderPresets.find((p) => p.id === activePreset)?.chapterHint ??
                "custom"}
            </p>
          )}
        </section>

        <section className="flex min-h-[28rem] flex-col gap-2">
          <p className="text-xs text-muted-foreground">
            Preview — move the pointer for <code>u_mouse</code>
          </p>
          <div
            ref={wrapRef}
            className="relative min-h-[24rem] flex-1 overflow-hidden border border-border bg-black"
          >
            <canvas ref={canvasRef} className="absolute inset-0 size-full" />
          </div>
        </section>
      </div>
    </div>
  );
}
