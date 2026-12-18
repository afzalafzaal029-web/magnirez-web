import Link from "next/link";

export function Brand({
  version,
  onNavigate,
}: {
  version: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="Magnirez home"
      className="flex items-baseline gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span className="font-mono text-[15px] font-semibold tracking-tight text-foreground">
        Magnirez
      </span>
      <span className="font-mono text-[11px] text-muted">v{version}</span>
    </Link>
  );
}
