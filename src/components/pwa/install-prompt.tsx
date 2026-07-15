"use client";

import { useSyncExternalStore } from "react";
import { Download, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

let deferredPrompt: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function subscribeInstallPrompt(onStoreChange: () => void) {
  listeners.add(onStoreChange);

  const onBeforeInstall = (event: Event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    listeners.forEach((listener) => listener());
  };

  window.addEventListener("beforeinstallprompt", onBeforeInstall);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("beforeinstallprompt", onBeforeInstall);
  };
}

function getDeferredPrompt() {
  return deferredPrompt;
}

function getServerDeferredPrompt() {
  return null;
}

function subscribeStandalone(onStoreChange: () => void) {
  const media = window.matchMedia("(display-mode: standalone)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getStandaloneSnapshot() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in navigator &&
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  );
}

export function InstallPrompt() {
  const [dismissed, setDismissed] = useState(false);
  const deferred = useSyncExternalStore(
    subscribeInstallPrompt,
    getDeferredPrompt,
    getServerDeferredPrompt,
  );
  const isStandalone = useSyncExternalStore(
    subscribeStandalone,
    getStandaloneSnapshot,
    () => false,
  );

  if (isStandalone || dismissed || !deferred) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 max-w-sm rounded-xl border bg-card p-4 shadow-lg">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">Install TA Platform</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Add to your device for offline access and a full-screen study workspace.
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Dismiss install prompt"
          onClick={() => setDismissed(true)}
        >
          <X className="size-4" />
        </Button>
      </div>
      <Button
        size="sm"
        className="w-full"
        onClick={async () => {
          await deferred.prompt();
          await deferred.userChoice;
          deferredPrompt = null;
          listeners.forEach((listener) => listener());
        }}
      >
        <Download className="size-4" />
        Install app
      </Button>
    </div>
  );
}
