import { CopyButton } from "@/components/ui/copy-button";

export function HashDisplay({
  hash,
  label,
  meta,
}: {
  hash: string;
  label: string;
  meta?: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-mono text-[12.5px] font-medium text-foreground">
            {label}
          </span>
          {meta ? (
            <span className="font-mono text-[11px] text-muted">{meta}</span>
          ) : null}
        </div>
        <CopyButton value={hash} label={`SHA-256 for ${label}`} />
      </div>
      <p className="mt-3 break-all font-mono text-[11.5px] leading-5 text-muted">
        {hash}
      </p>
    </div>
  );
}
