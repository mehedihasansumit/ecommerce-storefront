"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { usePathname } from "@/i18n/navigation";

// A thin bar at the top of the screen from the moment a shopper taps a link
// until the next page (or its loading skeleton) shows. Product links prefetch
// only on touch (HoverPrefetchLink), so on a slow phone a tap can sit for a few
// seconds with the old page on screen; the bar shows the tap was taken.
// Client-only: no server work, no requests.

type Phase = "idle" | "start" | "grow" | "done";

/** Navigations faster than this never show the bar (no flash on prefetched pages). */
const SHOW_DELAY_MS = 120;
/** Give up if a navigation never finishes (e.g. network error). */
const GIVE_UP_MS = 20_000;

function Bar() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const [phase, setPhase] = useState<Phase>("idle");
  const pending = useRef(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const clearTimers = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };

    function onClick(e: MouseEvent) {
      // Next's <Link> calls preventDefault() when it takes over the navigation;
      // anything else (new tab, download, external link) is left alone.
      if (!e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const to = new URL(a.href, window.location.href);
      if (to.origin !== window.location.origin) return;
      // Same page (or only the #hash changes): nothing to wait for.
      if (to.pathname === window.location.pathname && to.search === window.location.search) return;

      clearTimers();
      pending.current = true;
      timers.current.push(
        window.setTimeout(() => {
          if (!pending.current) return;
          setPhase("start");
          // Next frame: grow from 0 so the width transition runs.
          requestAnimationFrame(() =>
            requestAnimationFrame(() => setPhase((p) => (p === "start" ? "grow" : p))),
          );
        }, SHOW_DELAY_MS),
        window.setTimeout(() => {
          pending.current = false;
          setPhase("idle");
        }, GIVE_UP_MS),
      );
    }

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimers();
    };
  }, []);

  // The URL changes when the new page (or its loading.tsx skeleton) is shown.
  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPhase((p) => (p === "idle" ? "idle" : "done"));
    timers.current.push(window.setTimeout(() => setPhase("idle"), 450));
  }, [pathname, search]);

  if (phase === "idle") return null;

  const width = phase === "start" ? "0%" : phase === "grow" ? "85%" : "100%";
  const transition =
    phase === "grow"
      ? "width 8s cubic-bezier(0.1, 0.7, 0.2, 1)"
      : phase === "done"
        ? "width 200ms ease-out, opacity 200ms ease-out 200ms"
        : "none";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px]">
      <div
        className="h-full motion-reduce:transition-none"
        style={{
          width,
          transition,
          opacity: phase === "done" ? 0 : 1,
          backgroundColor: "var(--color-primary)",
          boxShadow: "0 0 6px var(--color-primary)",
        }}
      />
    </div>
  );
}

/** Mount once in the storefront layout. */
export function NavigationProgress() {
  // useSearchParams needs a Suspense boundary; the bar has nothing to show meanwhile.
  return (
    <Suspense fallback={null}>
      <Bar />
    </Suspense>
  );
}
