import { Badge } from "@/components/ui/badge";

type SectionPlaceholderProps = {
  title: string;
  description: string;
  phase?: string;
};

export function SectionPlaceholder({
  title,
  description,
  phase,
}: SectionPlaceholderProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6">
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          {phase ? <Badge variant="secondary">{phase}</Badge> : null}
        </div>
        <p className="mb-4 text-sm text-muted-foreground">{description}</p>
        <p className="text-sm text-muted-foreground">
          This section is wired into navigation and routing. Data layer and feature
          implementation arrive in upcoming phases.
        </p>
      </div>
    </div>
  );
}
