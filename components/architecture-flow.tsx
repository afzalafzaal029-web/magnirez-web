"use client";

import { useState } from "react";
import {
  architectureBranches,
  architectureChain,
  type ArchitectureNode,
} from "@/lib/content";
import { cn } from "@/lib/utils";

function NodeButton({
  node,
  active,
  onSelect,
  showResponsibility = false,
  describedBy,
}: {
  node: ArchitectureNode;
  active: boolean;
  onSelect: () => void;
  showResponsibility?: boolean;
  describedBy?: string;
}) {
  return (
    <button
      type="button"
      tabIndex={0}
      onClick={onSelect}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      aria-describedby={describedBy}
      className={cn(
        "group relative flex w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        active
          ? "border-foreground/40 bg-surface-2"
          : "border-border bg-surface hover:border-foreground/25",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mt-1.5 size-1.5 shrink-0 rounded-full border transition-colors duration-150",
          active
            ? "border-foreground bg-foreground"
            : "border-muted/50 bg-transparent",
        )}
      />
      <span className="min-w-0 flex-1">
        <span className="block break-words font-mono text-[12px] font-medium leading-5 text-foreground">
          {node.file}
        </span>
        <span className="mt-0.5 block text-[11px] leading-4 text-muted">
          {node.role}
        </span>
        {showResponsibility && active ? (
          <span className="mt-2 block border-t border-border pt-1.5 text-[11.5px] leading-5 text-foreground">
            {node.responsibility}
          </span>
        ) : null}
      </span>

      <span
        role="tooltip"
        aria-hidden="true"
        className="pointer-events-none invisible absolute left-1/2 top-full z-30 mt-1.5 w-max max-w-[12rem] -translate-x-1/2 rounded-md border border-border bg-foreground px-2 py-1 text-center font-mono text-[10.5px] leading-4 text-background opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus:visible group-focus:opacity-100 max-md:hidden"
      >
        {node.brief}
      </span>
    </button>
  );
}

export function ArchitectureFlow() {
  const allNodes = [...architectureChain, ...architectureBranches];
  const [activeId, setActiveId] = useState<string>("pipeline");
  const activeNode =
    allNodes.find((node) => node.id === activeId) ?? architectureChain[2];

  const selectNode = (node: ArchitectureNode) => () => setActiveId(node.id);

  return (
    <div className="mt-8">
      <p className="mb-4 font-mono text-[11px] text-muted md:hidden">
        Tap any module to see its responsibility.
      </p>

      {/* Desktop: vertical entry chain fanning out to a four-column module grid. */}
      <div className="hidden md:block">
        <ol
          aria-label="Entry chain: main.cpp to cli.cpp to pipeline.cpp"
          className="mx-auto w-full max-w-[260px]"
        >
          {architectureChain.map((node, index) => (
            <li key={node.id}>
              <NodeButton
                node={node}
                active={activeId === node.id}
                onSelect={selectNode(node)}
                describedBy="architecture-detail"
              />
              {index < architectureChain.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="flex h-7 items-center justify-center font-mono text-xs text-muted"
                >
                  ↓
                </span>
              ) : null}
            </li>
          ))}
        </ol>

        <div aria-hidden="true" className="relative mx-auto h-8 w-full">
          <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-border" />
          <span className="absolute left-[12.5%] right-[12.5%] top-4 h-px bg-border" />
          {[12.5, 37.5, 62.5, 87.5].map((position) => (
            <span
              key={position}
              style={{ left: `${position}%` }}
              className="absolute top-4 h-4 w-px -translate-x-1/2 bg-border"
            />
          ))}
        </div>

        <ol
          aria-label="Modules orchestrated by pipeline.cpp"
          className="grid grid-cols-4 gap-3"
        >
          {architectureBranches.map((node) => (
            <li key={node.id}>
              <NodeButton
                node={node}
                active={activeId === node.id}
                onSelect={selectNode(node)}
                describedBy="architecture-detail"
              />
            </li>
          ))}
        </ol>

        <div
          id="architecture-detail"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="mt-5 rounded-lg border border-border bg-surface-2/60 px-4 py-3"
        >
          <p className="text-[12.5px] leading-5 text-muted">
            <span className="font-mono font-medium text-foreground">
              {activeNode.file}
            </span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            {activeNode.responsibility}
          </p>
        </div>
      </div>

      {/* Mobile: vertical stepper with inline responsibility for the active node. */}
      <div className="md:hidden">
        <ol className="relative ml-3 space-y-2 border-l border-border pl-5">
          {architectureChain.map((node) => (
            <li key={node.id} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-5 top-4 size-1.5 -translate-x-1/2 rounded-full border",
                  activeId === node.id
                    ? "border-foreground bg-foreground"
                    : "border-border bg-background",
                )}
              />
              <NodeButton
                node={node}
                active={activeId === node.id}
                onSelect={selectNode(node)}
                showResponsibility
              />
            </li>
          ))}
          <li className="relative pt-2">
            <span
              aria-hidden="true"
              className="absolute -left-5 top-4 size-1.5 -translate-x-1/2 rounded-full border border-border bg-background"
            />
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
              pipeline.cpp fans out to
            </p>
            <ol className="mt-2 space-y-2">
              {architectureBranches.map((node) => (
                <li key={node.id}>
                  <NodeButton
                    node={node}
                    active={activeId === node.id}
                    onSelect={selectNode(node)}
                    showResponsibility
                  />
                </li>
              ))}
            </ol>
          </li>
        </ol>
      </div>
    </div>
  );
}
