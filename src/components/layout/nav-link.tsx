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
        "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        isActive
          ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
          : "text-sidebar-foreground/80",
        collapsed && "justify-center px-2",
      )}
      title={collapsed ? item.title : undefined}
    >
      <Icon className="size-4 shrink-0 opacity-80 group-hover:opacity-100" />
      {!collapsed && <span className="truncate">{item.title}</span>}
    </Link>
  );
}
