"use client";

import Link from "next/link";
import { ArrowRight, Code2, Sparkles, Terminal } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const labs = [
  {
    href: "/shader-lab/",
    title: "Shader Lab",
    icon: Sparkles,
    meta: "GLSL · WebGL · offline",
    blurb:
      "Live fragment-shader playground in the spirit of The Book of Shaders — uniforms, shaping, shapes, patterns, noise.",
  },
  {
    href: "/python-lab/",
    title: "Python Lab",
    icon: Terminal,
    meta: "Pyodide · pipeline drills",
    blurb:
      "Run Technical Artist scripts in the browser: naming audits, JSON LOD reports, regex path scrubbing, texture budgets.",
  },
];

export function PracticeHubView() {
  return (
    <div className="relative mx-auto max-w-5xl space-y-12 px-4 py-10 md:px-6 md:py-14">
      <header className="animate-in fade-in slide-in-from-bottom-2 space-y-4 duration-500">
        <div className="flex items-center gap-2">
          <Code2 className="size-4 text-signal" />
          <p className="eyebrow">Hands-on</p>
        </div>
        <h1 className="font-display text-4xl tracking-tight md:text-5xl">
          Practice Labs
        </h1>
        <p className="max-w-xl text-muted-foreground">
          Whiteboard-style drills for shaders and Python. Try, break, fix,
          explain — then take it back to Mentor.
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-2">
        {labs.map((lab) => {
          const Icon = lab.icon;
          return (
            <article
              key={lab.href}
              className="group flex flex-col gap-5 border-b border-border/60 pb-8"
            >
              <div className="flex items-center gap-3">
                <Icon className="size-5 text-signal" />
                <div>
                  <h2 className="font-display text-2xl tracking-tight">
                    {lab.title}
                  </h2>
                  <p className="eyebrow mt-1">{lab.meta}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {lab.blurb}
              </p>
              <Link
                href={lab.href}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "mt-auto w-fit gap-2 group-hover:border-signal/50",
                )}
              >
                Open {lab.title}
                <ArrowRight className="size-4" />
              </Link>
            </article>
          );
        })}
      </div>

      <p className="max-w-2xl text-sm text-muted-foreground">
        Mentorship tip: after a Book of Shaders chapter or Roda Python section,
        rebuild the idea here from memory before you peek at the solution.
      </p>
    </div>
  );
}
