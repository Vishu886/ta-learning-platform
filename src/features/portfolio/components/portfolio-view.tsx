"use client";

import { useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Code2,
  ExternalLink,
  Search,
} from "lucide-react";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { portfolioRepo, type PortfolioItem } from "@/lib/db";
import { cn } from "@/lib/utils";

function ProjectVisual({ item }: { item: PortfolioItem }) {
  const hue =
    item.category.toLowerCase().includes("vfx") ||
    item.category.toLowerCase().includes("shader")
      ? "from-emerald-500/30 via-teal-500/10"
      : "from-sky-500/25 via-cyan-500/10";

  return (
    <div
      className={cn(
        "relative aspect-[16/10] overflow-hidden border-b bg-gradient-to-br to-background",
        hue,
      )}
    >
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:18px_18px]" />
      <div className="absolute inset-0 flex items-end p-5">
        <p className="font-display text-3xl tracking-tight text-foreground/90 md:text-4xl">
          {item.title}
        </p>
      </div>
    </div>
  );
}

function ProjectDetail({
  item,
  onBack,
}: {
  item: PortfolioItem;
  onBack: () => void;
}) {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 md:px-6">
      <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
        <ArrowLeft className="size-4" />
        All projects
      </Button>

      <article className="overflow-hidden rounded-2xl border bg-card">
        <ProjectVisual item={item} />
        <div className="space-y-6 p-6 md:p-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{item.category}</Badge>
              {item.featured ? <Badge>Featured</Badge> : null}
            </div>
            <h2 className="font-display text-3xl tracking-tight md:text-4xl">
              {item.title}
            </h2>
            <p className="text-base text-muted-foreground">{item.summary}</p>
          </div>

          <p className="text-sm leading-relaxed text-foreground/90">
            {item.description}
          </p>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold">Skills used</h3>
            <div className="flex flex-wrap gap-2">
              {item.skills.map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {item.lessonsLearned.length > 0 ? (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold">Lessons learned</h3>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {item.lessonsLearned.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-2">
            {item.liveUrl ? (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button>
                  Live demo
                  <ExternalLink className="size-4" />
                </Button>
              </a>
            ) : null}
            {item.githubUrl ? (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="outline">
                  <Code2 className="size-4" />
                  GitHub
                </Button>
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </div>
  );
}

export function PortfolioView() {
  const { status } = useDatabase();
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("id");
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const items = useLiveQuery(async () => {
    if (status !== "ready") return undefined;
    return portfolioRepo.list();
  }, [status]);

  const categories = useMemo(() => {
    if (!items) return ["All"];
    return ["All", ...Array.from(new Set(items.map((item) => item.category)))];
  }, [items]);

  const filtered = useMemo(() => {
    if (!items) return [];
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const categoryOk = category === "All" || item.category === category;
      const queryOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.skills.some((skill) => skill.toLowerCase().includes(q));
      return categoryOk && queryOk;
    });
  }, [items, category, query]);

  if (status === "loading" || items === undefined) {
    return (
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (selectedId) {
    const selected = items.find((item) => item.id === selectedId);
    if (selected) {
      return (
        <ProjectDetail
          item={selected}
          onBack={() => router.push("/portfolio/")}
        />
      );
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Selected work
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          Portfolio
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
          Real-time environments, shaders, and VFX prototypes. Filter by category or
          search skills — every project includes lessons learned from production craft.
        </p>
      </header>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={category === cat ? "default" : "outline"}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
        <div className="relative w-full md:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search skills or titles"
            className="pl-8"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={`/portfolio/?id=${item.id}`}
            className="group overflow-hidden rounded-2xl border bg-card transition-colors hover:border-foreground/20"
          >
            <ProjectVisual item={item} />
            <div className="space-y-3 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{item.category}</Badge>
                {item.featured ? <Badge variant="outline">Featured</Badge> : null}
              </div>
              <h3 className="font-display text-2xl tracking-tight transition-colors group-hover:text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">{item.summary}</p>
              <div className="flex flex-wrap gap-1.5">
                {item.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border px-2 py-0.5 text-[11px] text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground">No projects match this filter.</p>
      ) : null}
    </div>
  );
}
