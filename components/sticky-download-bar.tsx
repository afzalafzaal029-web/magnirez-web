"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, ShieldCheck, X } from "lucide-react";
import { downloadUrl, siteConfig } from "@/lib/site-config";

const STORAGE_KEY = "magnirez:download-bar-dismissed";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function readDismissed(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    // Storage can be unavailable in private or restricted contexts.
    return false;
  }
}

export function StickyDownloadBar() {
  const [dismissed, setDismissed] = useState(readDismissed);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (dismissed) {
      return;
    }

    const hero = document.getElementById("overview");
    const footer = document.querySelector("footer");
    let heroVisible = Boolean(hero);
    let footerVisible = false;

    const sync = () => setVisible(!heroVisible && !footerVisible);

    const heroObserver = hero
      ? new IntersectionObserver(
          ([entry]) => {
            heroVisible = entry.isIntersecting;
            sync();
          },
          { rootMargin: "-64px 0px 0px 0px", threshold: 0 },
        )
      : null;

    const footerObserver = footer
      ? new IntersectionObserver(
          ([entry]) => {
            footerVisible = entry.isIntersecting;
            sync();
          },
          { threshold: 0 },
        )
      : null;

    if (hero) {
      heroObserver?.observe(hero);
    } else {
      heroVisible = false;
    }
    if (footer) {
      footerObserver?.observe(footer);
    }

    return () => {
      heroObserver?.disconnect();
      footerObserver?.disconnect();
    };
  }, [dismissed]);

  function dismiss() {
    setDismissed(true);
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage can be unavailable in private or restricted contexts.
    }
  }

  if (dismissed || !visible) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={`Download ${siteConfig.name} v${siteConfig.version}`}
      className="sticky-bar-enter fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-6 sm:pb-5"
    >
      <div className="mx-auto flex w-full max-w-3xl items-center gap-2 rounded-xl border border-border bg-background/95 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.22)] backdrop-blur sm:gap-3 sm:p-2.5">
        <div className="min-w-0 flex-1 pl-1">
          <p className="truncate font-mono text-[11.5px] font-medium text-foreground">
            {siteConfig.name} v{siteConfig.version}
          </p>
          <p className="hidden truncate font-mono text-[10.5px] text-muted sm:block">
            Windows x64 · portable · 45.05 MB
          </p>
        </div>

        <Link
          href="/download#verify"
          aria-label="Verify Magnirez checksums"
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-2 text-[12.5px] font-medium text-foreground transition-colors duration-150 hover:border-foreground/25 ${focusRing}`}
        >
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Verify</span>
        </Link>

        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-[12.5px] font-medium text-white transition-colors duration-150 hover:bg-blue-700 ${focusRing}`}
        >
          <Download className="size-3.5" aria-hidden="true" />
          <span className="sm:hidden">.7z</span>
          <span className="hidden sm:inline">Download .7z</span>
        </a>

        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss download bar for this session"
          title="Dismiss for this session"
          className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-foreground ${focusRing}`}
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
