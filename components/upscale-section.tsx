import { UpscaleSlider } from "@/components/upscale-slider";
import { Section, SectionHeading } from "@/components/ui/section";
import { upscaleDemo, upscaleFacts } from "@/lib/content";

export function UpscaleSection() {
  return (
    <Section id="upscale">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start lg:gap-12">
        <div className="min-w-0">
          <SectionHeading
            eyebrow={upscaleDemo.eyebrow}
            title={upscaleDemo.title}
            description={upscaleDemo.description}
          />

          <dl className="mt-7 grid gap-4 border-t border-border pt-5 sm:grid-cols-3 sm:gap-5">
            {upscaleFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1">
                  <span className="block font-mono text-lg font-semibold tracking-tight text-foreground">
                    {fact.value}
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] text-muted">
                    {fact.detail}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 text-[12.5px] leading-6 text-muted">
            {upscaleDemo.note}
          </p>
        </div>

        <div className="min-w-0">
          <UpscaleSlider />
        </div>
      </div>
    </Section>
  );
}
