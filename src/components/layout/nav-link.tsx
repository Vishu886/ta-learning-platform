"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  item: NavItem;
  collapsed?: boolean;
  onNavigate?: () => void;
};

function normalizePath(path: string): string {
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function NavLink({ item, collapsed, onNavigate }: NavLinkProps) {
  const pathname = usePathname();
  const href = normalizePath(item.href);
  const current = normalizePath(pathname);
  const isActive =
    href === "/"
      ? current === "/" || current === ""
      : current === href || current.startsWith(href);

  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={cn(
        "group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
        "hover:bg-sidebar-accent/80 hover:text-sidebar-accent-foreground",
        isActive
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-sidebar-foreground/75",
        collapsed && "justify-center px-2",
      )}
      title={collapsed ? item.title : undefined}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-signal transition-opacity",
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40",
        )}
      />
      <Icon
        className={cn(
          "size-4 shrink-0 transition-opacity",
          isActive ? "opacity-100 text-signal" : "opacity-70 group-hover:opacity-100",
        )}
      />
      {!collapsed && <span className="truncate">{item.title}</span>}
    </Link>
  );
}
