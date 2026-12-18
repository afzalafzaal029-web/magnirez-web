import { Section, SectionHeading } from "@/components/ui/section";
import { limitations } from "@/lib/content";

export function LimitationsSection() {
  return (
    <Section id="limitations">
      <SectionHeading
        eyebrow="Limitations"
        title="Scope and known gaps."
        description="The tool is deliberately narrow. These are the documented boundaries and packaging gaps."
      />

      <dl className="mt-8 divide-y divide-border border-y border-border">
        {limitations.map((item) => (
          <div
            key={item.title}
            className="grid gap-1.5 py-5 sm:grid-cols-[17rem_1fr] sm:gap-6"
          >
            <dt className="text-[14px] font-medium text-foreground">
              {item.title}
            </dt>
            <dd className="text-[13.5px] leading-6 text-muted">
              {item.body}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
