"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "ogl-pwa-dismissed";
const INSTALLED_KEY = "ogl-pwa-installed";

/**
 * Compulsory PWA layer:
 *  1. Registers the service worker (offline support + static caching).
 *  2. Shows a persistent install banner until the app is installed.
 *     "Dismiss" only snoozes for 3 days — it reappears until installed,
 *     and on browsers with beforeinstallprompt it opens the native install dialog.
 */
export default function PwaManager() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [standalone, setStandalone] = useState(true);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setStandalone(isStandalone);

    // 1. service worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    // 2. install banner logic
    if (isStandalone || localStorage.getItem(INSTALLED_KEY) === "1") return;

    const snoozedAt = Number(localStorage.getItem(DISMISS_KEY) ?? 0);
    const snoozeOver = Date.now() - snoozedAt > 3 * 24 * 3600 * 1000;

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setVisible(true);
    };
    const onInstalled = () => {
      localStorage.setItem(INSTALLED_KEY, "1");
      setVisible(false);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    // iOS Safari (no beforeinstallprompt): show manual instructions after snooze
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (!("beforeinstallprompt" in window) && isIOS && snoozeOver) {
      const t = setTimeout(() => setVisible(true), 4000);
      return () => {
        clearTimeout(t);
        window.removeEventListener("beforeinstallprompt", onPrompt);
        window.removeEventListener("appinstalled", onInstalled);
      };
    }
    // Chromium browsers: banner shows when the browser fires beforeinstallprompt.
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (deferred) {
      await deferred.prompt();
      const { outcome } = await deferred.userChoice;
      if (outcome === "accepted") localStorage.setItem(INSTALLED_KEY, "1");
      setVisible(false);
      setDeferred(null);
    }
  };

  const snooze = () => {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setVisible(false);
  };

  if (standalone || !visible) return null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

  return (
    <div className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-md">
      <div className="flex items-start gap-3 rounded-2xl border border-gold/50 bg-navy px-4 py-3 text-white shadow-xl">
        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
          <Download size={20} className="text-gold" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-bold">Install Oke Ogun Learn</p>
          {isIOS ? (
            <p className="mt-0.5 text-xs text-white/75">
              Tap the <strong>Share</strong> icon in Safari, then choose{" "}
              <strong>Add to Home Screen</strong> to install the app.
            </p>
          ) : (
            <p className="mt-0.5 text-xs text-white/75">
              Works offline · faster practice · opens like a real app on your phone.
            </p>
          )}
          <div className="mt-2 flex gap-2">
            {!isIOS && (
              <button
                onClick={install}
                className="rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-navy transition hover:brightness-105"
              >
                Install app
              </button>
            )}
            <button
              onClick={snooze}
              className="flex items-center gap-1 rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold text-white/80 transition hover:bg-white/10"
            >
              <X size={12} /> Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
