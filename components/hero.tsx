import Link from "next/link";
import { Code2, Download, Layers, Package, ShieldCheck } from "lucide-react";
import {
  hero,
  heroPipeline,
  heroPreviewFacts,
  heroStats,
} from "@/lib/content";

const heroHighlights = [
  { Icon: Code2, label: "C++20 · FFmpeg C API" },
  { Icon: Layers, label: "4,834 audited lines" },
  { Icon: ShieldCheck, label: "20-point verification" },
  { Icon: Package, label: "45.05 MB portable" },
] as const;

export function Hero() {
  return (
    <section id="overview" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <ul
              aria-label="Project summary"
              className="mb-5 flex flex-wrap gap-1.5"
            >
              {heroHighlights.map(({ Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[10.5px] leading-4 text-muted"
                >
                  <Icon
                    className="size-3 shrink-0 text-foreground/70"
                    aria-hidden="true"
                  />
                  {label}
                </li>
              ))}
            </ul>
            <p className="font-mono text-[12px] text-muted">{hero.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-balance sm:text-5xl lg:text-[3.5rem]">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-[16px] leading-7 text-muted sm:text-[17px] sm:leading-8">
              {hero.lead}
            </p>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/download"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Download className="size-4" aria-hidden="true" />
                {hero.primaryCta}
              </Link>
              <Link
                href="/#cli"
                className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {hero.secondaryCta}
              </Link>
            </div>
          </div>

          <aside
            aria-label="Pipeline preview"
            className="min-w-0 rounded-xl border border-border bg-surface p-5 sm:p-6"
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-border pb-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Pipeline preview
              </p>
              <p className="font-mono text-[10.5px] text-muted">360p → 4K</p>
            </div>

            <ol
              aria-label="Input 360p → Probe & Plan → NVENC/QSV/AMF → CPU fallback → Lanczos scale → Atomic MP4/MKV 4K"
              className="mt-4"
            >
              {heroPipeline.map((step, index) => (
                <li
                  key={step.step}
                  className="relative flex gap-3 pb-4 last:pb-0"
                >
                  {index < heroPipeline.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-[10.5px] top-[22px] w-px bg-border"
                    />
                  ) : null}
                  <span
                    aria-hidden="true"
                    className="relative z-10 grid size-[22px] shrink-0 place-items-center rounded-full border border-border bg-surface font-mono text-[9px] text-muted"
                  >
                    {step.step}
                  </span>
                  <span className="pt-0.5 font-mono text-[12.5px] font-medium leading-5 text-foreground">
                    {step.label}
                  </span>
                </li>
              ))}
            </ol>

            <ul className="mt-5 space-y-1.5 border-t border-border pt-4 font-mono text-[11px] text-muted">
              {heroPreviewFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-[6px] size-1 shrink-0 rounded-full bg-muted/60"
                  />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <dl className="mt-14 grid gap-6 border-t border-border pt-6 sm:grid-cols-3 sm:gap-8">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {stat.label}
              </dt>
              <dd className="mt-1.5">
                <span className="block font-mono text-2xl font-semibold tracking-tight text-foreground">
                  {stat.value}
                </span>
                <span className="mt-1 block font-mono text-[11px] text-muted">
                  {stat.detail}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
