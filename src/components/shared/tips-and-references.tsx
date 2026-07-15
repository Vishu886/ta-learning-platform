import type { TipTrick, Reference } from "@/lib/curriculum";

export function TipsAndReferences({
  tips,
  references,
  compact = false,
}: {
  tips?: TipTrick[];
  references?: Reference[];
  compact?: boolean;
}) {
  const hasTips = tips && tips.length > 0;
  const hasRefs = references && references.length > 0;
  if (!hasTips && !hasRefs) return null;

  return (
    <div className={compact ? "space-y-3" : "space-y-5"}>
      {hasTips ? (
        <section className="space-y-3">
          <h4 className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Tips & tricks
          </h4>
          <ul className="space-y-3">
            {tips.map((item) => (
              <li
                key={item.tip}
                className="rounded-xl border border-border/70 bg-muted/20 px-4 py-3"
              >
                <p className="text-sm font-medium text-foreground">{item.tip}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.why}</p>
                {item.references.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-xs text-teal-300/90">
                    {item.references.map((ref) => (
                      <li key={ref.url ?? ref.title}>
                        {ref.url ? (
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noreferrer"
                            className="underline-offset-2 hover:underline"
                          >
                            {ref.title}
                          </a>
                        ) : (
                          ref.title
                        )}
                        {ref.author ? ` — ${ref.author}` : ""}
                        <span className="text-muted-foreground"> ({ref.type})</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {hasRefs ? (
        <section className="space-y-2">
          <h4 className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            References
          </h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {references.map((ref) => (
              <li key={ref.url ?? ref.title}>
                {ref.url ? (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-teal-300/90 underline-offset-2 hover:underline"
                  >
                    {ref.title}
                  </a>
                ) : (
                  <span>{ref.title}</span>
                )}
                {ref.author ? ` — ${ref.author}` : ""}
                <span className="text-xs"> ({ref.type})</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
