"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyToClipboard, cn } from "@/lib/utils";

export function CopyButton({
  value,
  label,
  className,
  iconOnly = false,
  onDark = false,
}: {
  value: string;
  label?: string;
  className?: string;
  iconOnly?: boolean;
  onDark?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      const ok = await copyToClipboard(value);
      if (!ok) {
        return;
      }
      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard failures leave the button in its default state.
    }
  }

  const accessibleLabel = copied
    ? "Copied to clipboard"
    : label
      ? `Copy ${label}`
      : "Copy to clipboard";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={accessibleLabel}
      title={accessibleLabel}
      className={cn(
        "relative inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1 font-mono text-[11px] text-muted transition-colors duration-150 hover:border-foreground/25 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
        onDark
          ? "focus-visible:ring-offset-[#101114]"
          : "focus-visible:ring-offset-background",
        iconOnly && "size-7 px-0 py-0",
        copied && "text-foreground",
        className,
      )}
    >
      {copied ? (
        <Check className="size-3.5" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5" aria-hidden="true" />
      )}
      {iconOnly ? null : <span>{copied ? "Copied" : "Copy"}</span>}
      {iconOnly && copied ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-full z-20 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded border border-border bg-foreground px-1.5 py-0.5 font-mono text-[10px] leading-3 text-background shadow-sm"
        >
          Copied
        </span>
      ) : null}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}
