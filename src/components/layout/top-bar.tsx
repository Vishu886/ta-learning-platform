"use client";

import { Menu, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { useUiStore } from "@/stores/ui.store";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

type TopBarProps = {
  title?: string;
  description?: string;
};

export function TopBar({ title, description }: TopBarProps) {
  const { setMobileNavOpen } = useUiStore();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const isClient = useIsClient();
  const isDark = (theme === "system" ? resolvedTheme : theme) === "dark";

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border/60 bg-background/70 px-4 backdrop-blur-md md:px-6">
      <Button
        variant="ghost"
        size="icon-sm"
        className="md:hidden"
        onClick={() => setMobileNavOpen(true)}
        aria-label="Open navigation"
      >
        <Menu className="size-4" />
      </Button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-sm font-medium tracking-tight text-foreground/80">
          {title ?? siteConfig.shortName}
        </h1>
        {description ? (
          <p className="truncate text-xs text-muted-foreground">{description}</p>
        ) : null}
      </div>

      <Button
        variant="outline"
        size="sm"
        className="hidden gap-2 border-border/70 text-muted-foreground sm:inline-flex"
        disabled
        aria-label="Global search coming soon"
      >
        <Search className="size-4" />
        <span className="text-xs">Search</span>
        <kbd className="pointer-events-none hidden rounded border border-border/70 bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] lg:inline-block">
          Ctrl K
        </kbd>
      </Button>

      {isClient ? (
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </Button>
      ) : (
        <Button variant="ghost" size="icon-sm" aria-hidden disabled />
      )}

      <Avatar className="size-8">
        <AvatarFallback className="bg-signal/15 text-xs font-semibold text-signal">
          VT
        </AvatarFallback>
      </Avatar>
    </header>
  );
}
