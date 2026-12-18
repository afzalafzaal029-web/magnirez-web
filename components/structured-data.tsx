import { safeExternalUrl, siteConfig } from "@/lib/site-config";

export function StructuredData() {
  const downloadUrl = safeExternalUrl(siteConfig.downloadUrl);
  const repoUrl = safeExternalUrl(siteConfig.repoUrl);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    applicationCategory: "MultimediaApplication",
    applicationSubCategory: "Video Upscaler",
    operatingSystem: "Windows 10, Windows 11 (x64)",
    softwareVersion: siteConfig.version,
    description:
      "Windows x64 CLI built directly on FFmpeg C APIs. Hardware-first NVENC/QSV/AMF encoding with automatic CPU fallback, Lanczos scaling, atomic output, and documented benchmarks.",
    fileSize: `${siteConfig.archiveBytes} bytes`,
    downloadUrl: downloadUrl ?? undefined,
    url: repoUrl ?? undefined,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Native C++20 FFmpeg C API pipeline with zero subprocess calls",
      "Hardware-first NVENC, QSV, and AMF encoder probing with CPU fallback",
      "CPU decode with libswscale Lanczos scaling",
      "Audio stream copy and AAC fallback with swresample",
      "Subtitle stream copy with unsupported-stream warnings",
      "Atomic output replacement and +faststart muxing",
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Static, locally-built JSON only. Escape "<" so the payload cannot
      // terminate the script element or inject markup.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
