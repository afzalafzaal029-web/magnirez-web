import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

const title = `Download Magnirez v${siteConfig.version} — Windows x64 Portable`;
const description = `Download the portable Magnirez ${siteConfig.version} archive for Windows x64: native C++20/FFmpeg 4K/8K upscaling with hardware-first encoding, automatic CPU fallback, and published SHA-256 hashes.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/download",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: "/download",
    title,
    description:
      "Magnirez, Portable Windows x64 release with NVENC/QSV/AMF probing, CPU fallback, Lanczos scaling, and atomic output.",
  },
  twitter: {
    card: "summary",
    title,
    description:
      "Magnirez, Portable Windows x64 release with NVENC/QSV/AMF probing, CPU fallback, Lanczos scaling, and atomic output.",
  },
};

export default function DownloadLayout({ children }: LayoutProps<"/download">) {
  return children;
}
