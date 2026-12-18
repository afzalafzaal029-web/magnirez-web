"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { CopyButton } from "@/components/ui/copy-button";
import { cliExamples, type CliLogKind } from "@/lib/content";
import { cn } from "@/lib/utils";

const logStyles: Record<CliLogKind, string> = {
  info: "text-zinc-400",
  warning: "text-amber-300",
  error: "text-rose-400",
  success: "text-zinc-200",
  debug: "text-zinc-500",
};

const logPrefix: Record<CliLogKind, string> = {
  info: "·",
  warning: "!",
  error: "×",
  success: "✓",
  debug: "›",
};

export function CliTerminal() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const example = cliExamples[active];

  function activate(index: number, focus = false) {
    const bounded = (index + cliExamples.length) % cliExamples.length;
    setActive(bounded);
    if (focus) {
      const node = tabRefs.current[bounded];
      node?.focus();
      node?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        activate(active + 1, true);
        break;
      case "ArrowLeft":
        event.preventDefault();
        activate(active - 1, true);
        break;
      case "Home":
        event.preventDefault();
        activate(0, true);
        break;
      case "End":
        event.preventDefault();
        activate(cliExamples.length - 1, true);
        break;
      default:
        break;
    }
  }

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label="CLI examples"
        aria-orientation="horizontal"
        onKeyDown={handleKeyDown}
        className="tab-scroll -mx-1 flex gap-1 overflow-x-auto border-b border-border px-1"
      >
        {cliExamples.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`cli-tab-${item.id}`}
              aria-selected={selected}
              aria-controls="cli-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => activate(index)}
              className={cn(
                "-mb-px shrink-0 whitespace-nowrap border-b-2 px-3 py-2 font-mono text-[12px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600",
                selected
                  ? "border-blue-600 text-foreground"
                  : "border-transparent text-muted hover:text-foreground",
              )}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      <div
        id="cli-panel"
        role="tabpanel"
        aria-labelledby={`cli-tab-${example.id}`}
        className="mt-5 overflow-hidden rounded-lg border border-border bg-[#101114] text-zinc-300"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-[11px] text-zinc-400">
              PowerShell
            </span>
            <span className="font-mono text-[10.5px] text-zinc-500">
              Magnirez {example.encoder}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
            Example output
          </span>
        </div>

        <div className="flex items-start gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <span
            className="mt-0.5 shrink-0 select-none font-mono text-[12px] text-zinc-500"
            aria-hidden="true"
          >
            PS&gt;
          </span>
          <code className="min-w-0 flex-1 break-all whitespace-pre-wrap font-mono text-[12px] leading-6 text-zinc-100 sm:text-[12.5px]">
            {example.command}
          </code>
          <CopyButton
            value={example.command}
            label={example.title}
            iconOnly
            onDark
            className="shrink-0 border-white/15 bg-white/5 text-zinc-400 hover:border-white/30 hover:text-zinc-100"
          />
        </div>

        <div className="px-4 py-4">
          <h3 className="text-[13px] font-medium text-zinc-100">
            {example.title}
          </h3>
          <p className="mt-1 text-[12.5px] leading-5 text-zinc-400">
            {example.description}
          </p>

          <div className="mt-3.5 space-y-0.5 font-mono text-[11.5px] leading-6 sm:text-[12px]">
            {example.logs.map((line, index) => (
              <div key={`${line.kind}-${index}`} className="flex gap-2">
                <span
                  className={cn(
                    "w-3 shrink-0 select-none text-center",
                    logStyles[line.kind],
                  )}
                  aria-hidden="true"
                >
                  {logPrefix[line.kind]}
                </span>
                <span
                  className={cn(
                    "min-w-0 break-words",
                    logStyles[line.kind],
                  )}
                >
                  {line.text}
                </span>
              </div>
            ))}
            <div className="flex gap-2 pt-0.5">
              <span className="w-3 shrink-0" aria-hidden="true" />
              <span className="terminal-cursor text-zinc-500" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 max-w-3xl text-[12.5px] leading-6 text-muted">
        {example.footnote}
      </p>
    </div>
  );
}
