"use client";

import {
  Download,
  HardDrive,
  MonitorSmartphone,
  Moon,
  RefreshCw,
  Sun,
  Upload,
} from "lucide-react";
import { useSyncExternalStore } from "react";
import { useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useDatabase } from "@/components/providers/database-provider";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  downloadJson,
  exportDatabase,
  importDatabase,
  readJsonFile,
  settingsRepo,
} from "@/lib/db";
import { SEED_VERSION } from "@/lib/db/seed/curriculum";
import { siteConfig } from "@/config/site";

function useOnline() {
  return useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("online", onStoreChange);
      window.addEventListener("offline", onStoreChange);
      return () => {
        window.removeEventListener("online", onStoreChange);
        window.removeEventListener("offline", onStoreChange);
      };
    },
    () => navigator.onLine,
    () => true,
  );
}

export function SettingsView() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { status, error, reseed } = useDatabase();
  const online = useOnline();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [reseedOpen, setReseedOpen] = useState(false);

  const isDark = (theme === "system" ? resolvedTheme : theme) === "dark";

  const handleExport = async () => {
    try {
      setBusy(true);
      setMessage(null);
      const dump = await exportDatabase();
      const stamp = new Date().toISOString().slice(0, 10);
      downloadJson(`ta-platform-backup-${stamp}.json`, dump);
      setMessage("Backup downloaded successfully.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Export failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleImport = async (file: File | undefined) => {
    if (!file) return;
    try {
      setBusy(true);
      setMessage(null);
      const dump = await readJsonFile(file);
      await importDatabase(dump);
      setMessage("Backup imported. Refresh if stats look stale.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Import failed.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleReseed = async () => {
    try {
      setBusy(true);
      setMessage(null);
      await reseed();
      await settingsRepo.set("seed.restoredAt", new Date().toISOString());
      setReseedOpen(false);
      setMessage("Curriculum seed restored.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Reseed failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 md:px-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Settings</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Theme, local data backup, and curriculum seed controls. Everything stays
          on this device.
        </p>
      </div>

      {status === "error" && error ? (
        <Alert variant="destructive">
          <AlertTitle>Database error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {message ? (
        <Alert>
          <AlertTitle>Status</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      ) : null}

      <section className="space-y-4 rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold">Appearance</h3>
            <p className="text-sm text-muted-foreground">
              Dark mode is the default for long study sessions.
            </p>
          </div>
          <Badge variant="secondary">{isDark ? "Dark" : "Light"}</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={theme === "light" ? "default" : "outline"}
            size="sm"
            onClick={() => setTheme("light")}
          >
            <Sun className="size-4" />
            Light
          </Button>
          <Button
            variant={theme === "dark" ? "default" : "outline"}
            size="sm"
            onClick={() => setTheme("dark")}
          >
            <Moon className="size-4" />
            Dark
          </Button>
          <Button
            variant={theme === "system" ? "default" : "outline"}
            size="sm"
            onClick={() => setTheme("system")}
          >
            System
          </Button>
        </div>
      </section>

      <section className="space-y-4 rounded-xl border bg-card p-5">
        <div className="flex items-start gap-3">
          <HardDrive className="mt-0.5 size-5 text-primary" />
          <div>
            <h3 className="font-semibold">Local data</h3>
            <p className="text-sm text-muted-foreground">
              IndexedDB on this browser is your source of truth. Export regularly until
              optional cloud sync arrives.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button onClick={handleExport} disabled={busy || status !== "ready"}>
            <Download className="size-4" />
            Export backup
          </Button>
          <Button
            variant="outline"
            disabled={busy || status !== "ready"}
            onClick={() => fileRef.current?.click()}
          >
            <Upload className="size-4" />
            Import backup
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(event) => void handleImport(event.target.files?.[0])}
          />
        </div>
      </section>

      <section className="space-y-4 rounded-xl border bg-card p-5">
        <div>
          <h3 className="font-semibold">Curriculum seed</h3>
          <p className="text-sm text-muted-foreground">
            Restore the built-in Technical Artist starter curriculum (roadmap, decks,
            quizzes, interviews, challenges). Seed version {SEED_VERSION}.
          </p>
        </div>
        <Button
          variant="outline"
          disabled={busy || status !== "ready"}
          onClick={() => setReseedOpen(true)}
        >
          <RefreshCw className="size-4" />
          Restore seed content
        </Button>
      </section>

      <section className="space-y-4 rounded-xl border bg-card p-5">
        <div className="flex items-start gap-3">
          <MonitorSmartphone className="mt-0.5 size-5 text-primary" />
          <div>
            <h3 className="font-semibold">Progressive Web App</h3>
            <p className="text-sm text-muted-foreground">
              Install from your browser for an offline desktop/mobile app. Production
              builds register a service worker that caches the app shell.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{online ? "Online" : "Offline"}</Badge>
          <Badge variant="outline">
            {typeof navigator !== "undefined" && "serviceWorker" in navigator
              ? "Service worker supported"
              : "Service worker unavailable"}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Chrome / Edge: look for the install icon in the address bar. iPhone: Share →
          Add to Home Screen. Desktop: Install when prompted.
        </p>
      </section>

      <section className="space-y-3 rounded-xl border bg-card p-5">
        <h3 className="font-semibold">Profile</h3>
        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <Label className="text-muted-foreground">Name</Label>
            <p className="font-medium">{siteConfig.author}</p>
          </div>
          <div>
            <Label className="text-muted-foreground">Role</Label>
            <p className="font-medium">{siteConfig.role}</p>
          </div>
          <div className="sm:col-span-2">
            <Label className="text-muted-foreground">Email</Label>
            <p className="font-medium">{siteConfig.email}</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Database status: {status}. Cloud sync adapter is stubbed for a future phase.
        </p>
      </section>

      <Dialog open={reseedOpen} onOpenChange={setReseedOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Restore seed curriculum?</DialogTitle>
            <DialogDescription>
              This replaces seed tables (portfolio samples, roadmap, courses, notes,
              decks, quizzes, interviews, challenges, resources, and achievements) with
              the built-in curriculum. Your study sessions and custom edits in those
              tables will be overwritten.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setReseedOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => void handleReseed()} disabled={busy}>
              Restore seed
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
