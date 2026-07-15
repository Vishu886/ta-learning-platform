import type { Metadata } from "next";
import Link from "next/link";
import { WifiOff } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Offline",
};

export default function OfflinePage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="rounded-full border bg-muted/40 p-4">
        <WifiOff className="size-8 text-muted-foreground" />
      </div>
      <h2 className="text-2xl font-semibold tracking-tight">You&apos;re offline</h2>
      <p className="text-sm text-muted-foreground">
        {siteConfig.shortName} still works with your local IndexedDB data. Reconnect
        anytime to sync new app shell updates.
      </p>
      <Link href="/" className={cn(buttonVariants(), "mt-2")}>
        Back to home
      </Link>
    </div>
  );
}
