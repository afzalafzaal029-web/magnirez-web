import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex flex-1 items-center justify-center px-5 py-32"
    >
      <div className="max-w-md text-center">
        <span className="mx-auto grid size-11 place-items-center rounded-lg border border-border bg-surface text-muted">
          <FileQuestion className="size-5" aria-hidden="true" />
        </span>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          404 · not found
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">
          That route does not exist.
        </h1>
        <p className="mt-2 text-[14px] leading-6 text-muted">
          The page may have moved. The documentation and release download are
          still available.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to overview
        </Link>
      </div>
    </main>
  );
}
