import Link from "next/link";
import { Download } from "lucide-react";
import { Brand } from "@/components/brand";
import { MobileNav } from "@/components/mobile-nav";
import { NavLinks } from "@/components/nav-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { GithubMark } from "@/components/ui/github-mark";
import { repoUrl, siteConfig } from "@/lib/site-config";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-6">
        <Brand version={siteConfig.version} />

        <nav
          aria-label="Primary"
          className="hidden h-full items-center gap-1 lg:flex"
        >
          <NavLinks />
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Source repository on GitHub"
            title="Source repository"
            className="hidden size-8 items-center justify-center rounded-md border border-border text-muted transition-colors duration-150 hover:border-foreground/25 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:inline-flex"
          >
            <GithubMark className="size-3.5" />
          </a>
          <ThemeToggle />
          <Link
            href="/download"
            aria-label={`Download ${siteConfig.name} v${siteConfig.version}`}
            title={`Download ${siteConfig.name} v${siteConfig.version}`}
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-2.5 py-1.5 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Download className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Download</span>
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
