import { commandCopyButtonClass } from "@/components/ui/code-style";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

export function CommandBlock({
  code,
  label,
  expected,
  className,
  compact = false,
}: {
  code: string;
  label?: string;
  expected?: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-[#101114] text-zinc-300",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500">
          {label ?? "PowerShell"}
        </span>
        <CopyButton
          value={code}
          label={label}
          iconOnly
          onDark
          className={commandCopyButtonClass}
        />
      </div>
      <pre
        className={cn(
          "overflow-x-auto whitespace-pre-wrap break-words px-4 font-mono text-[12.5px] leading-6 text-zinc-300",
          compact ? "py-3" : "py-3.5",
        )}
      >
        <code>{code}</code>
      </pre>
      {expected ? (
        <p className="border-t border-white/10 px-4 py-2.5 text-[12.5px] leading-5 text-zinc-400">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
            Expected ·{" "}
          </span>
          {expected}
        </p>
      ) : null}
    </div>
  );
}
