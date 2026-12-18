"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/content";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.map((link) => link.href.split("#")[1] ?? "");

export function NavLinks({
  variant = "desktop",
  onNavigate,
}: {
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      if (pathname !== "/") {
        setActiveId(null);
        return;
      }

      const offset = 96;
      let current: string | null = null;
      for (const id of sectionIds) {
        if (!id) {
          continue;
        }
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveId(current);
    }

    update();
    if (pathname !== "/") {
      return;
    }

    let frame = 0;
    const handleScroll = () => {
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    window.addEventListener("hashchange", update);
    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", update);
    };
  }, [pathname]);

  return (
    <>
      {navLinks.map((link) => {
        const id = link.href.split("#")[1];
        const isActive = pathname === "/" && activeId === id;

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={isActive ? "location" : undefined}
            className={cn(
              "transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              variant === "desktop"
                ? "relative inline-flex h-14 items-center px-2.5 text-[13px]"
                : "flex items-center justify-between rounded-md px-2 py-2.5 text-sm hover:bg-surface-2",
              isActive ? "text-foreground" : "text-muted hover:text-foreground",
            )}
          >
            {link.label}
            {variant === "desktop" ? (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-2 bottom-0 h-0.5 transition-colors duration-150",
                  isActive ? "bg-blue-600" : "bg-transparent",
                )}
              />
            ) : (
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 rounded-full transition-colors duration-150",
                  isActive ? "bg-blue-600" : "bg-transparent",
                )}
              />
            )}
          </Link>
        );
      })}
    </>
  );
}
