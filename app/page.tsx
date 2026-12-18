import { ArchitectureSection } from "@/components/architecture-section";
import { BenchmarksSection } from "@/components/benchmarks-section";
import { CliSection } from "@/components/cli-section";
import { Hero } from "@/components/hero";
import { LimitationsSection } from "@/components/limitations-section";
import { VerificationSection } from "@/components/verification-section";

export default function HomePage() {
  return (
    <main id="main-content" className="flex-1">
      <Hero />
      <ArchitectureSection />
      <CliSection />
      <BenchmarksSection />
      <VerificationSection />
      <LimitationsSection />
    </main>
  );
}
