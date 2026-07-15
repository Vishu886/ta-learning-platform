"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { bottomNav, mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useUiStore } from "@/stores/ui.store";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { NavLink } from "./nav-link";

type SidebarProps = {
  className?: string;
  onNavigate?: () => void;
};

export function Sidebar({ className, onNavigate }: SidebarProps) {
  const { sidebarCollapsed, toggleSidebar } = useUiStore();

  return (
    <div
      className={cn(
        "flex h-full flex-col border-r border-sidebar-border bg-sidebar/95 text-sidebar-foreground backdrop-blur-sm",
        sidebarCollapsed ? "w-[72px]" : "w-64",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-14 items-center gap-3 border-b border-sidebar-border px-4",
          sidebarCollapsed && "justify-center px-2",
        )}
      >
        {!sidebarCollapsed && (
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-md bg-signal text-[10px] font-bold tracking-wide text-signal-foreground">
                VT
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-tight">
                  {siteConfig.shortName}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {siteConfig.author}
                </p>
              </div>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          className="shrink-0 text-sidebar-foreground"
          onClick={toggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="size-4" />
          ) : (
            <PanelLeftClose className="size-4" />
          )}
        </Button>
      </div>

      <ScrollArea className="flex-1 px-2 py-3">
        <nav className="space-y-5">
          {mainNav.map((group) => (
            <div key={group.label} className="space-y-1">
              {!sidebarCollapsed && (
                <p className="eyebrow px-3 pb-1">{group.label}</p>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.href}
                    item={item}
                    collapsed={sidebarCollapsed}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      <div className="border-t border-sidebar-border p-2">
        {bottomNav.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            collapsed={sidebarCollapsed}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="border-b border-sidebar-border px-4 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-md bg-signal text-[10px] font-bold tracking-wide text-signal-foreground">
            VT
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight">{siteConfig.name}</p>
            <p className="text-xs text-muted-foreground">{siteConfig.author}</p>
          </div>
        </div>
      </div>
      <ScrollArea className="flex-1 px-2 py-3">
        <nav className="space-y-5">
          {mainNav.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="eyebrow px-3 pb-1">{group.label}</p>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavLink key={item.href} item={item} onNavigate={onNavigate} />
                ))}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>
      <Separator />
      <div className="p-2">
        {bottomNav.map((item) => (
          <NavLink key={item.href} item={item} onNavigate={onNavigate} />
        ))}
      </div>
    </>
  );
}
