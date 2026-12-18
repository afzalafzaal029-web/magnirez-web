import { ArchitectureFlow } from "@/components/architecture-flow";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  backendSemantics,
  engineeringDecisions,
  moduleRows,
} from "@/lib/content";

export function ArchitectureSection() {
  return (
    <Section id="architecture">
      <SectionHeading
        eyebrow="Architecture"
        title="One packet loop, explicit planning, atomic output."
        description="main.cpp collects Windows arguments, cli.cpp validates the plan, and pipeline.cpp orchestrates the media modules through a single packet loop."
      />

      <ArchitectureFlow />

      <div className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold tracking-tight">
            Module inventory
          </h3>
          <p className="font-mono text-[11px] text-muted">
            11 .cpp · 12 .hpp · CMake · 4,834 lines
          </p>
        </div>
        <div className="mt-4 hidden overflow-x-auto rounded-lg border border-border sm:block">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">
              Source modules with line counts and responsibilities
            </caption>
            <thead>
              <tr className="border-b border-border bg-surface-2">
                <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Module
                </th>
                <th className="px-4 py-2.5 text-right font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Lines
                </th>
                <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Responsibility
                </th>
              </tr>
            </thead>
            <tbody>
              {moduleRows.map((module) => (
                <tr
                  key={module.file}
                  className="border-b border-border/70 last:border-0"
                >
                  <td className="whitespace-nowrap px-4 py-3 align-top font-mono text-[12.5px] font-medium text-foreground">
                    {module.file}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right align-top font-mono text-[12.5px] text-muted">
                    {module.lines.toLocaleString("en-US")}
                  </td>
                  <td className="px-4 py-3 align-top text-[13px] leading-6 text-muted">
                    {module.responsibility}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-border bg-surface-2/60">
                <td className="px-4 py-3 align-top font-mono text-[12px] font-medium text-foreground">
                  Total · 11 .cpp
                </td>
                <td className="px-4 py-3 text-right align-top font-mono text-[12.5px] font-medium text-foreground">
                  3,839
                </td>
                <td className="px-4 py-3 align-top text-[12.5px] leading-5 text-muted">
                  12 headers add 762 lines; CMakeLists.txt adds 233. Combined
                  audited source and build total: 4,834 lines.
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="mt-4 space-y-2 sm:hidden">
          {moduleRows.map((module) => (
            <article
              key={module.file}
              className="rounded-lg border border-border bg-surface p-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="min-w-0 break-all font-mono text-[12.5px] font-medium text-foreground">
                  {module.file}
                </h4>
                <span className="shrink-0 font-mono text-[11.5px] text-muted">
                  {module.lines.toLocaleString("en-US")} lines
                </span>
              </div>
              <p className="mt-2 text-[12.5px] leading-5 text-muted">
                {module.responsibility}
              </p>
            </article>
          ))}
          <div className="rounded-lg border border-border bg-surface-2/60 p-4">
            <p className="font-mono text-[12px] font-medium leading-5 text-foreground">
              Total · 11 .cpp = 3,839 lines
            </p>
            <p className="mt-1.5 text-[12px] leading-5 text-muted">
              12 headers add 762 lines; CMakeLists.txt adds 233. Combined
              audited source and build total: 4,834 lines.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-14">
        <h3 className="text-lg font-semibold tracking-tight">
          Key engineering decisions
        </h3>
        <div className="mt-5 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {engineeringDecisions.map((decision) => (
            <article
              key={decision.title}
              className="border-t border-border pt-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h4 className="text-[14.5px] font-medium text-foreground">
                  {decision.title}
                </h4>
                <span className="font-mono text-[11px] text-muted">
                  {decision.ref}
                </span>
              </div>
              <p className="mt-2 text-[13.5px] leading-6 text-muted">
                {decision.body}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h3 className="text-lg font-semibold tracking-tight">
          Backend-specific CRF semantics
        </h3>
        <div className="mt-4 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <caption className="sr-only">
              How --speed and --crf map onto each encoder backend
            </caption>
            <thead>
              <tr className="border-b border-border bg-surface-2">
                <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Backend
                </th>
                <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Speed mapping
                </th>
                <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Quality control
                </th>
                <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Additional options
                </th>
              </tr>
            </thead>
            <tbody>
              {backendSemantics.map((row) => (
                <tr
                  key={row.backend}
                  className="border-b border-border/70 last:border-0"
                >
                  <td className="whitespace-nowrap px-4 py-3 align-top font-mono text-[12.5px] font-medium text-foreground">
                    {row.backend}
                  </td>
                  <td className="px-4 py-3 align-top text-[12.5px] leading-5 text-muted">
                    {row.speed}
                  </td>
                  <td className="px-4 py-3 align-top font-mono text-[12px] leading-5 text-foreground">
                    {row.quality}
                  </td>
                  <td className="px-4 py-3 align-top text-[12.5px] leading-5 text-muted">
                    {row.extra}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12.5px] leading-6 text-muted">
          The numeric CRF is mapped to each backend&apos;s own quality control;
          it is not a cross-backend or cross-codec quality guarantee.
        </p>
      </div>
    </Section>
  );
}
