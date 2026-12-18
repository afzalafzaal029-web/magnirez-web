import { CliReference } from "@/components/cli-reference";
import { CliTerminal } from "@/components/cli-terminal";
import { Section, SectionHeading } from "@/components/ui/section";

export function CliSection() {
  return (
    <Section id="cli">
      <SectionHeading
        eyebrow="CLI reference"
        title="Five common commands. All 22 flags."
        description="Select an example to view its command and typical output, then copy it as-is. Logs are abridged for readability."
      />
      <CliTerminal />
      <CliReference />
    </Section>
  );
}
