"use client";

/**
 * Lazy-load Pyodide from jsDelivr for in-browser Python.
 * First run needs network; later visits may hit HTTP cache.
 */

export type PyodideLike = {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (opts: { batched: (text: string) => void }) => void;
  setStderr: (opts: { batched: (text: string) => void }) => void;
};

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideLike>;
  }
}

const PYODIDE_VERSION = "0.27.5";
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

let loading: Promise<PyodideLike> | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-pyodide="${PYODIDE_VERSION}"]`,
    );
    if (existing) {
      if (window.loadPyodide) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () =>
        reject(new Error("Failed to load Pyodide script.")),
      );
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.dataset.pyodide = PYODIDE_VERSION;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Pyodide script."));
    document.head.appendChild(script);
  });
}

export async function getPyodide(): Promise<PyodideLike> {
  if (!loading) {
    loading = (async () => {
      await loadScript(`${INDEX_URL}pyodide.js`);
      if (!window.loadPyodide) {
        throw new Error("Pyodide loader missing after script load.");
      }
      return window.loadPyodide({ indexURL: INDEX_URL });
    })().catch((error) => {
      loading = null;
      throw error;
    });
  }
  return loading;
}
