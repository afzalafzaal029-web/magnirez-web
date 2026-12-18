import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { commandCopyButtonClass } from "@/components/ui/code-style";
import { CopyButton } from "@/components/ui/copy-button";
import { Section, SectionHeading } from "@/components/ui/section";
import { artifactFacts, versionSnippet } from "@/lib/content";

export function VerificationSection() {
  return (
    <Section id="verification">
      <SectionHeading
        eyebrow="Verification & release integrity"
        title="Build facts at a glance."
        description="A compact summary of the shipped binary. Full SHA-256 hashes, archive contents, Get-FileHash commands, and the verification checklist are on the download page."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-[#101114] text-zinc-300">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
            <span className="font-mono text-[11px] text-zinc-400">
              .\video_upscaler.exe --version
            </span>
            <CopyButton
              value={versionSnippet}
              label="version block"
              iconOnly
              onDark
              className={commandCopyButtonClass}
            />
          </div>
          <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12px] leading-6 text-zinc-300">
            <code>{versionSnippet}</code>
          </pre>
          <p className="border-t border-white/10 px-4 py-2 font-mono text-[10.5px] text-zinc-500">
            exit 0 · version 1.1.0 from the CMake project definition
          </p>
        </div>

        <div className="flex min-w-0 flex-col rounded-lg border border-border bg-surface p-5">
          <h3 className="text-[14px] font-medium text-foreground">
            PE imports summary
          </h3>
          <p className="mt-1 text-[12.5px] leading-5 text-muted">
            5 FFmpeg DLLs and 3 Windows system DLLs linked at runtime.
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {artifactFacts.imports.map((entry) => (
              <li
                key={entry}
                className="rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[10.5px] text-muted"
              >
                {entry}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] leading-5 text-muted">
            avdevice-62.dll and avfilter-11.dll are packaged for runtime
            compatibility but are not imported by the executable.
          </p>

          <div className="mt-auto border-t border-border pt-4">
            <Link
              href="/download#verify"
              className="inline-flex items-center gap-1.5 rounded-sm text-[13px] font-medium text-blue-600 underline-offset-4 transition-colors duration-150 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:text-blue-400"
            >
              View checksums &amp; reproduce commands
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
