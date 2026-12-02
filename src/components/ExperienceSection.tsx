"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { EASE_EXPO } from "./MotionProvider";

/**
 * Full-bleed Dark Experience Section replicating reference frames 00:11–00:14:
 * Charcoal `#1E1E1E` surface, subtle watermark, hairline dividers, and sibling
 * dimming when hovering an active timeline row.
 */
export function ExperienceSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="dark-section bg-[var(--bg-dark)] text-[var(--text-on-dark)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <SectionHeader
          variant="dark"
          label={experience.sectionLabel}
          watermark={experience.watermark}
          rightSlot={
            <span className="font-mono text-xs sm:text-sm text-[var(--text-on-dark-muted)]">
              {experience.summaryBadge}
            </span>
          }
        />

        <div className="border-t border-[var(--border-dark)]">
          {experience.items.map((item, idx) => {
            const isDimmed = hoveredId !== null && hoveredId !== item.id;
            const isActive = hoveredId === item.id;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EASE_EXPO,
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHoveredId(item.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") setHoveredId(null);
                }}
                className={`relative border-b border-[var(--border-dark)] py-7 sm:py-9 transition-opacity duration-300 ${
                  isDimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
                  {/* Left: Organization & Role */}
                  <div className="md:col-span-5">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-on-dark)]">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-on-dark-muted)]">
                      {item.role}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[var(--text-on-dark-muted)]/80">
                      {item.location}
                    </p>
                  </div>

                  {/* Middle: Summary & Bullet Highlights */}
                  <div className="md:col-span-4 space-y-2">
                    <p className="text-sm leading-relaxed text-[var(--text-on-dark)]/90">
                      {item.summary}
                    </p>
                    <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-on-dark-muted)]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--text-on-dark-muted)]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Period / Status + Floating Highlight Badge on Hover */}
                  <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-3">
                    <span className="font-mono text-xs sm:text-sm text-[var(--text-on-dark-muted)]">
                      {item.period}
                    </span>

                    {item.relatedProjectIds && item.relatedProjectIds.length > 0 && (
                      <span
                        className={`inline-flex rounded-xl border border-white/15 bg-[var(--bg-dark-elevated)] px-3 py-1.5 text-xs font-medium text-white transition-all duration-300 ${
                          isActive
                            ? "opacity-100 -rotate-2 translate-y-0"
                            : "opacity-80 rotate-0"
                        }`}
                      >
                        {item.relatedProjectIds
                          .map(
                            (pid) =>
                              portfolioData.projects
                                .find((p) => p.id === pid)
                                ?.title.split(" — ")[0] ?? pid
                          )
                          .join(" • ")}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
