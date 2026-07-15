"use client";

import Link from "next/link";
import { ArrowRight, Code2, Sparkles, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const labs = [
  {
    href: "/shader-lab/",
    title: "Shader Lab",
    icon: Sparkles,
    badge: "GLSL · WebGL",
    blurb:
      "Live fragment-shader playground in the spirit of The Book of Shaders — uniforms, shaping, shapes, patterns, noise. Fully offline after first paint.",
    points: [
      "Edit → compile → see pixels update",
      "Presets aligned to Book of Shaders chapters",
      "Mouse + time uniforms for interactive drills",
    ],
  },
  {
    href: "/python-lab/",
    title: "Python Lab",
    icon: Terminal,
    badge: "Pyodide · browser",
    blurb:
      "Run small Technical Artist scripts in the browser: naming audits, JSON LOD reports, regex path scrubbing, texture memory guesses.",
    points: [
      "Presets for pipeline glue work",
      "Stdout captured in-panel",
      "First load needs network (Pyodide); then cache-friendly",
    ],
  },
];

export function PracticeHubView() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:px-6">
      <header className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Code2 className="size-4" />
          Practice Labs
        </div>
        <h1 className="font-display text-3xl tracking-tight md:text-4xl">
          Practice Labs
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Separate hands-on sections for shaders and Python — not just reading.
          Treat them like a whiteboard interview kit: try, break, fix, explain.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {labs.map((lab) => {
          const Icon = lab.icon;
          return (
            <article
              key={lab.href}
              className="flex flex-col gap-4 border border-border/80 bg-card/30 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Icon className="size-5 text-teal-400" />
                  <h2 className="font-display text-xl">{lab.title}</h2>
                </div>
                <Badge variant="secondary">{lab.badge}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{lab.blurb}</p>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {lab.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-teal-400">→</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={lab.href}
                className={cn(buttonVariants(), "mt-auto w-fit gap-2")}
              >
                Open {lab.title}
                <ArrowRight className="size-4" />
              </Link>
            </article>
          );
        })}
      </div>

      <p className="text-sm text-muted-foreground">
        Mentorship tip: after a Book of Shaders chapter or Roda Python section,
        open the matching lab and rebuild the idea from memory before you peek.
      </p>
    </div>
  );
}
