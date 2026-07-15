"use client";

import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { resumeContent } from "@/config/resume";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function ResumeView() {
  return (
    <div className="mx-auto max-w-3xl space-y-10 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-4 border-b pb-8">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Resume
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          {siteConfig.author}
        </h2>
        <p className="text-lg text-muted-foreground">{siteConfig.role}</p>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {resumeContent.summary}
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href={siteConfig.social.email}
            className={cn(buttonVariants({ size: "sm" }), "gap-2")}
          >
            <Mail className="size-4" />
            Email
          </a>
          <a
            href={siteConfig.social.itch}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-2")}
          >
            itch.io
            <ExternalLink className="size-4" />
          </a>
          <Link
            href="/portfolio/"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Portfolio
          </Link>
        </div>
      </header>

      <section className="space-y-4">
        <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          Skills
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {(
            [
              ["Engines", siteConfig.skills.engines],
              ["Art tools", siteConfig.skills.art],
              ["Tech", siteConfig.skills.tech],
              ["Strengths", siteConfig.skills.soft],
            ] as const
          ).map(([label, skills]) => (
            <div key={label} className="space-y-2">
              <p className="text-sm font-medium">{label}</p>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          Experience
        </h3>
        {resumeContent.experience.map((job) => (
          <div key={`${job.title}-${job.org}`} className="space-y-2 border-l-2 pl-4">
            <div>
              <p className="font-medium">{job.title}</p>
              <p className="text-sm text-muted-foreground">
                {job.org} · {job.period}
              </p>
            </div>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          Education & learning
        </h3>
        {resumeContent.education.map((item) => (
          <div key={item.title} className="space-y-2 border-l-2 pl-4">
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-muted-foreground">
                {item.org} · {item.period}
              </p>
            </div>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          Selected projects
        </h3>
        <div className="space-y-3">
          {resumeContent.highlights.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-3 rounded-xl border px-4 py-3 transition-colors hover:bg-muted/40"
            >
              <div>
                <p className="font-medium">{project.title}</p>
                <p className="text-sm text-muted-foreground">{project.detail}</p>
              </div>
              <ExternalLink className="mt-1 size-4 shrink-0 text-muted-foreground" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
