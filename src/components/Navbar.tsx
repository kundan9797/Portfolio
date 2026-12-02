"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

/**
 * Sticky editorial top bar matching the Dribbble reference:
 * Left availability pill, center bracket-counted nav links, right dark pill CTA.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--bg-primary)]/90 backdrop-blur-md border-b border-[var(--border-light)]/70">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 sm:px-8 py-4">
        {/* Availability Status Pill */}
        <a
          href="#contact"
          className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-[var(--text-primary)]"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {portfolioData.meta.isAvailable && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-status)] opacity-70" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-status)]" />
          </span>
          <span className="truncate max-w-[180px] sm:max-w-none">
            {portfolioData.meta.availabilityText}
          </span>
        </a>

        {/* Center Navigation Links (Desktop) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {portfolioData.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex items-baseline gap-1 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap"
            >
              <span>{item.label}</span>
              {item.count && (
                <span className="font-mono text-[11px] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-primary)]">
                  [{item.count}]
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* Right Primary CTA + Mobile/Tablet Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className="group hidden sm:inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--text-on-dark)] whitespace-nowrap transition-transform duration-200 hover:bg-black active:scale-[0.98]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[var(--border-light)] bg-[var(--bg-surface)] px-4 py-4"
        >
          <ul className="flex flex-col gap-1">
            {portfolioData.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  <span>{item.label}</span>
                  {item.count && (
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      [{item.count}]
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-2.5 text-sm font-medium text-[var(--text-on-dark)]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
