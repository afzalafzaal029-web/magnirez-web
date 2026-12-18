import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";
import { GithubMark } from "@/components/ui/github-mark";
import { navLinks } from "@/lib/content";
import {
  portfolioUrl,
  releasesUrl,
  repoUrl,
  siteConfig,
} from "@/lib/site-config";

const footerLinkClass =
  "inline-flex items-center gap-1.5 rounded-sm text-[13.5px] text-muted transition-colors duration-150 hover:text-blue-600 dark:hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Brand version={siteConfig.version} />
            <p className="mt-3 text-[13.5px] leading-6 text-muted">
              Native C++20 / FFmpeg C API upscaling for Windows x64 with
              hardware-first encoding, automatic CPU fallback, and atomic output
              replacement.
            </p>
            <p className="mt-4 text-[13px] text-muted">
              Built by{" "}
              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-sm font-medium text-blue-600 underline-offset-4 transition-colors duration-150 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:text-blue-400"
              >
                Afzaal Chandio
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
              Documentation
            </h2>
            <ul className="mt-3 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
              Project
            </h2>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/download" className={footerLinkClass}>
                  Download v{siteConfig.version}
                </Link>
              </li>
              <li>
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  <GithubMark className="size-3.5" />
                  Source repository
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  Releases
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {siteConfig.name} · v{siteConfig.version} ·{" "}
            {siteConfig.platform} · {siteConfig.releaseChannel}
          </p>
          <p>
            SHA-256 hashes and verification commands are on the{" "}
            <Link
              href="/download#verify"
              className="rounded-sm text-blue-600 underline-offset-4 transition-colors duration-150 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:text-blue-400"
            >
              download page
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
