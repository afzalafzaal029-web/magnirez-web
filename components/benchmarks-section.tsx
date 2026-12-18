import { Section, SectionHeading } from "@/components/ui/section";
import {
  benchmarkScope,
  executionEnvironment,
  qsvCpuTimeBenchmark,
  qsvOutputBenchmark,
  type BarTone,
} from "@/lib/content";
import { cn } from "@/lib/utils";

const toneClasses: Record<BarTone, string> = {
  primary: "bg-foreground",
  secondary: "bg-foreground/45",
  muted: "bg-muted/40",
};

export function BenchmarksSection() {
  const maxOutputBytes = Math.max(
    ...qsvOutputBenchmark.rows.map((row) => row.bytes),
  );
  const maxTimeSeconds = Math.max(
    ...qsvCpuTimeBenchmark.rows.map((row) => row.seconds),
  );

  return (
    <Section id="benchmarks">
      <SectionHeading
        eyebrow="Benchmarks"
        title="Measured clips, clearly separated from estimates."
        description="Charts use direct runs on two measured 360p → 4K source clips. Full-movie figures are linear extrapolations and are labeled separately."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <figure className="min-w-0 rounded-lg border border-border bg-surface p-5">
          <figcaption>
            <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
              {qsvOutputBenchmark.title}
            </h3>
            <p className="mt-1 font-mono text-[11px] leading-4 text-muted">
              {qsvOutputBenchmark.caption}
            </p>
          </figcaption>

          <ul className="mt-6 space-y-5">
            {qsvOutputBenchmark.rows.map((row) => (
              <li key={row.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-mono text-[12px] font-medium text-foreground">
                      {row.label}
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {row.config}
                    </span>
                  </div>
                  <span className="font-mono text-[11.5px] font-medium text-foreground">
                    {row.valueLabel}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface-2"
                >
                  <div
                    className={cn(
                      "h-full rounded-full",
                      toneClasses[row.tone],
                    )}
                    style={{
                      width: `${((row.bytes / maxOutputBytes) * 100).toFixed(1)}%`,
                    }}
                  />
                </div>
                <p className="mt-1.5 font-mono text-[10.5px] text-muted">
                  {row.sublabel}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-border pt-3 text-[12px] leading-5 text-muted">
            {qsvOutputBenchmark.note}
          </p>
        </figure>

        <figure className="min-w-0 rounded-lg border border-border bg-surface p-5">
          <figcaption>
            <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
              {qsvCpuTimeBenchmark.title}
            </h3>
            <p className="mt-1 font-mono text-[11px] leading-4 text-muted">
              {qsvCpuTimeBenchmark.caption}
            </p>
          </figcaption>

          <ul className="mt-6 space-y-4">
            {qsvCpuTimeBenchmark.rows.map((row) => (
              <li key={row.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-mono text-[12px] font-medium text-foreground">
                      {row.label}
                    </span>
                    <span className="font-mono text-[10.5px] text-muted">
                      {row.encoder}
                    </span>
                  </div>
                  <span className="font-mono text-[11.5px] font-medium text-foreground">
                    {row.valueLabel}
                    {row.ratio ? (
                      <span className="ml-2 font-normal text-muted">
                        {row.ratio}
                      </span>
                    ) : null}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface-2"
                >
                  <div
                    className={cn(
                      "h-full rounded-full",
                      toneClasses[row.tone],
                    )}
                    style={{
                      width: `${((row.seconds / maxTimeSeconds) * 100).toFixed(1)}%`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-border pt-3 text-[12px] leading-5 text-muted">
            {qsvCpuTimeBenchmark.note}
          </p>
        </figure>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <aside className="min-w-0 rounded-lg border border-border bg-surface p-5">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-foreground">
            {benchmarkScope.measured.label}
          </h3>
          <p className="mt-2 text-[13px] leading-6 text-muted">
            {benchmarkScope.measured.body}
          </p>
          <p className="mt-3 border-t border-border pt-3 text-[12px] leading-5 text-muted">
            {benchmarkScope.measured.disclosure}
          </p>
        </aside>

        <aside className="min-w-0 rounded-lg border border-dashed border-border bg-surface-2/50 p-5">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
            {benchmarkScope.estimate.label}
          </h3>
          <p className="mt-2 text-[12.5px] leading-5 text-muted">
            {benchmarkScope.estimate.body}
          </p>
          <dl className="mt-3 divide-y divide-border border-y border-border">
            {benchmarkScope.estimate.rows.map((row) => (
              <div key={row.label} className="py-2.5">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                  {row.label}
                </dt>
                <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 font-mono text-[11.5px] text-muted">
                  <span>Default {row.defaultValue}</span>
                  <span>--fast {row.fastValue}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[11.5px] leading-5 text-muted">
            {benchmarkScope.estimate.note}
          </p>
        </aside>
      </div>

      <div className="mt-12">
        <h3 className="text-lg font-semibold tracking-tight">
          Execution environment &amp; acceleration
        </h3>
        <dl className="mt-4 grid gap-x-10 divide-y divide-border border-y border-border sm:grid-cols-2 sm:divide-y-0">
          {executionEnvironment.map((item) => (
            <div
              key={item.label}
              className="grid gap-1 py-3.5 sm:grid-cols-[8.5rem_1fr] sm:gap-4 sm:border-b sm:border-border"
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                {item.label}
              </dt>
              <dd className="text-[13px] leading-6 text-foreground">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
