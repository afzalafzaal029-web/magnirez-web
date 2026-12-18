import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { commandCopyButtonClass } from "@/components/ui/code-style";
import { CommandBlock } from "@/components/ui/command-block";
import { CopyButton } from "@/components/ui/copy-button";
import { HashDisplay } from "@/components/ui/hash-display";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  archiveEntries,
  artifactFacts,
  extractRunCommands,
  faq,
  getFileHashCommands,
  releaseHashes,
  systemRequirements,
  verificationChecklist,
  verificationCommands,
} from "@/lib/content";
import {
  downloadUrl,
  isPlaceholderConfig,
  releasesUrl,
  siteConfig,
} from "@/lib/site-config";

const releaseFacts = [
  { label: "Archive", value: "45.05 MB", detail: "45,050,126 bytes" },
  { label: "Contents", value: "8 files", detail: "exe + 7 FFmpeg DLLs" },
  { label: "Extracted", value: "205.1 MB", detail: "205,085,397 bytes" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function DownloadPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-5 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-sm text-[13px] text-muted transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to overview
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p className="font-mono text-[12px] text-muted">
                Release · Windows x64 · Portable
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Download Magnirez v{siteConfig.version}
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted">
                Portable Windows x64 archive containing the native executable
                and FFmpeg runtime DLLs. No installer and no bundled media.
                Extract it, verify the hash, and run it from PowerShell.
              </p>

              <dl className="mt-8 grid gap-5 border-t border-border pt-5 sm:grid-cols-3">
                {releaseFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-1">
                      <span className="block font-mono text-lg font-semibold text-foreground">
                        {fact.value}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] text-muted">
                        {fact.detail}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-lg border border-border bg-surface p-5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-[13px] font-medium text-foreground">
                  {siteConfig.archiveName}
                </p>
                <span className="font-mono text-[11px] text-muted">
                  v{siteConfig.version}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-muted">
                45.05 MB · 8 files · 205.1 MB extracted
              </p>

              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-blue-600 hover:text-white ${focusRing}`}
              >
                <Download className="size-4" aria-hidden="true" />
                Download .7z
                <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
              </a>
              <a
                href={releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-[13px] font-medium text-foreground transition-colors duration-150 hover:border-foreground/25 ${focusRing}`}
              >
                All releases
                <ArrowUpRight className="size-3.5 text-muted" aria-hidden="true" />
              </a>

              <p className="mt-4 text-[12px] leading-5 text-muted">
                Keep the executable beside the bundled DLLs. Copying the .exe
                alone will not run.
              </p>

              {isPlaceholderConfig ? (
                <p className="mt-4 flex gap-2 border-t border-border pt-3 text-[11.5px] leading-5 text-muted">
                  <AlertTriangle
                    className="mt-0.5 size-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <span>
                    Release links are placeholders. Replace the GitHub URLs in{" "}
                    <code className="font-mono text-foreground">
                      lib/site-config.ts
                    </code>{" "}
                    before publishing.
                  </span>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <Section id="verify">
        <SectionHeading
          eyebrow="Checksums & verification"
          title="Verify, extract, and run."
          description="Compare both SHA-256 values against Get-FileHash, inspect the eight archive files, then extract and run the CLI from PowerShell."
        />

        <div className="mt-8 grid gap-3 lg:grid-cols-2">
          {releaseHashes.map((entry) => (
            <HashDisplay
              key={entry.label}
              hash={entry.hash}
              label={entry.label}
              meta={entry.meta}
            />
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="text-[14px] font-medium text-foreground">
              Get-FileHash
            </h3>
            <p className="mt-1 text-[12.5px] leading-5 text-muted">
              Run from the folder containing the downloaded archive, then again
              after extraction for the executable.
            </p>
            <div className="mt-3">
              <CommandBlock
                code={getFileHashCommands}
                label="PowerShell · Get-FileHash"
              />
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="text-[14px] font-medium text-foreground">
              Extract and run
            </h3>
            <p className="mt-1 text-[12.5px] leading-5 text-muted">
              Extract with 7-Zip or Windows 11 Explorer, then run the commands
              from the extracted folder. The last command uses{" "}
              <span className="font-mono text-foreground">--fast</span> (CRF 20,
              veryfast); explicit{" "}
              <span className="font-mono text-foreground">--crf</span> or{" "}
              <span className="font-mono text-foreground">--speed</span> values
              override it.
            </p>
            <div className="mt-3">
              <CommandBlock
                code={extractRunCommands}
                label="PowerShell · Extract & run"
                expected="--version prints 1.1.0; conversion exits 0."
              />
            </div>
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold tracking-tight">
              Archive contents
            </h3>
            <span className="font-mono text-[11px] text-muted">
              8 files · 205,085,397 bytes extracted
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted">
            The executable plus seven FFmpeg runtime DLLs. avdevice and
            avfilter are packaged for runtime compatibility but are not
            imported by the executable.
          </p>
          <div className="mt-4 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <caption className="sr-only">
                Files in the portable release archive
              </caption>
              <thead>
                <tr className="border-b border-border bg-surface-2">
                  <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                    File
                  </th>
                  <th className="px-4 py-2.5 text-right font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                    Bytes
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                    Imported
                  </th>
                </tr>
              </thead>
              <tbody>
                {archiveEntries.map((entry) => (
                  <tr
                    key={entry.file}
                    className="border-b border-border/70 last:border-0"
                  >
                    <td className="px-4 py-2.5 font-mono text-[12px] text-foreground">
                      {entry.file}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-[12px] text-muted">
                      {entry.bytes.toLocaleString("en-US")}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-[11.5px] text-muted">
                      {entry.imported ? "yes" : "not imported"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="mt-4 rounded-lg border border-border bg-surface-2/50 p-4">
            <h3 className="text-[13px] font-medium text-foreground">
              License &amp; attribution
            </h3>
            <p className="mt-1.5 text-[12.5px] leading-6 text-muted">
              The bundled FFmpeg build is GPLv3-enabled and includes
              LICENSE.txt, but the release archive does not currently ship it.
              Add LICENSE.txt and FFmpeg attribution to the repository release
              before redistributing. This is not legal advice.
            </p>
          </aside>
        </div>

        <div className="mt-12">
          <h3 className="text-lg font-semibold tracking-tight">
            Version block and PE imports
          </h3>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-[#101114] text-zinc-300">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
                <span className="font-mono text-[11px] text-zinc-400">
                  .\video_upscaler.exe --version
                </span>
                <CopyButton
                  value={artifactFacts.versionBlock}
                  label="version block"
                  iconOnly
                  onDark
                  className={commandCopyButtonClass}
                />
              </div>
              <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12px] leading-6 text-zinc-300">
                <code>{artifactFacts.versionBlock}</code>
              </pre>
              <p className="border-t border-white/10 px-4 py-2 font-mono text-[10.5px] text-zinc-500">
                exit 0 · version 1.1.0 from the CMake project definition
              </p>
            </div>

            <div className="min-w-0 rounded-lg border border-border bg-surface p-4">
              <h4 className="text-[14px] font-medium text-foreground">
                PE imports
              </h4>
              <p className="mt-1 text-[12.5px] leading-6 text-muted">
                Five FFmpeg DLLs and three Windows system DLLs.
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
                {artifactFacts.imports.map((entry) => (
                  <li
                    key={entry}
                    className="break-all font-mono text-[11px] text-foreground"
                  >
                    {entry}
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-border pt-3 text-[12px] leading-5 text-muted">
                avdevice-62.dll and avfilter-11.dll are packaged for runtime
                compatibility but are not imported by the executable.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-lg font-semibold tracking-tight">
            Reproducible commands
          </h3>
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            {verificationCommands.map((command) => (
              <CommandBlock
                key={command.id}
                label={command.label}
                code={command.code}
                expected={command.expected}
                className={command.wide ? "lg:col-span-2" : undefined}
              />
            ))}
          </div>
        </div>

        <div className="mt-12">
          <details className="group rounded-lg border border-border bg-surface">
            <summary
              className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-4 py-3.5 text-[14px] font-medium text-foreground [&::-webkit-details-marker]:hidden ${focusRing}`}
            >
              <span>
                20-point verification checklist
                <span className="ml-2 font-mono text-[11px] font-normal text-muted">
                  Code · Measured · Gap
                </span>
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-[16px] font-normal text-muted transition-transform duration-150 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <div className="border-t border-border px-4 py-4">
              <p className="max-w-2xl text-[12.5px] leading-6 text-muted">
                Measured items were observed in direct runs of the release
                binary; code items were confirmed by source inspection;
                documented gaps remain open.
              </p>
              <div className="mt-4 overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[820px] border-collapse text-left">
                  <caption className="sr-only">
                    Functional verification checklist
                  </caption>
                  <thead>
                    <tr className="border-b border-border bg-surface-2">
                      <th className="w-12 px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                        #
                      </th>
                      <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                        Check
                      </th>
                      <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                        Result
                      </th>
                      <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                        Type
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {verificationChecklist.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-border/70 last:border-0"
                      >
                        <td className="px-4 py-3 align-top font-mono text-[11.5px] text-muted">
                          {String(item.id).padStart(2, "0")}
                        </td>
                        <td className="px-4 py-3 align-top">
                          <span className="block text-[13px] font-medium text-foreground">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block font-mono text-[11px] leading-4 text-muted">
                            {item.method}
                          </span>
                        </td>
                        <td className="px-4 py-3 align-top text-[12.5px] leading-5 text-muted">
                          {item.result}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 align-top font-mono text-[11px] text-muted">
                          {item.evidence}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </details>
        </div>
      </Section>

      <Section id="requirements">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="Requirements"
              title="Windows x64, no runtime install."
              description="Hardware encoders are optional. NVENC, QSV, and AMF are probed at runtime, with CPU libx264/libx265 as the guaranteed fallback."
            />
            <dl className="mt-5 divide-y divide-border border-y border-border">
              {systemRequirements.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-4"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    {row.label}
                  </dt>
                  <dd className="text-[13.5px] leading-6 text-foreground">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="min-w-0">
            <SectionHeading
              eyebrow="Portable layout"
              title="Keep the DLLs beside the executable."
              description="The archive extracts to eight files in one folder. Run video_upscaler.exe from that folder or add it to PATH; do not copy the executable alone."
            />
            <ul className="mt-5 space-y-3 border-t border-border pt-5 text-[13px] leading-6 text-muted">
              <li>
                <span className="font-mono text-foreground">--version</span>{" "}
                prints the binary, FFmpeg, library, and compiler versions.
              </li>
              <li>
                <span className="font-mono text-foreground">--dry-run</span>{" "}
                probes an encoder and logs the plan without writing output.
              </li>
              <li>
                <span className="font-mono text-foreground">--fast</span> sets
                CRF 20 and veryfast; explicit flags always take precedence.
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQ" title="Common questions." />
        <div className="mt-6 max-w-3xl divide-y divide-border border-y border-border">
          {faq.map((item) => (
            <details key={item.question} className="group py-4">
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm text-[14px] font-medium text-foreground [&::-webkit-details-marker]:hidden ${focusRing}`}
              >
                {item.question}
                <span
                  className="font-mono text-[16px] font-normal text-muted transition-transform duration-150 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-[13.5px] leading-6 text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#architecture"
            className={`inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2 text-[13px] font-medium text-foreground transition-colors duration-150 hover:border-foreground/25 ${focusRing}`}
          >
            <ArrowLeft className="size-3.5 text-muted" aria-hidden="true" />
            Explore the architecture
          </Link>
          <Link
            href="/#verification"
            className={`inline-flex items-center rounded-md border border-border bg-surface px-3.5 py-2 text-[13px] font-medium text-foreground transition-colors duration-150 hover:border-foreground/25 ${focusRing}`}
          >
            Verification summary
          </Link>
        </div>
      </Section>
    </main>
  );
}
