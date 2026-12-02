"use client";

import { motion } from "framer-motion";
import { EASE_EXPO } from "./MotionProvider";

interface SectionHeaderProps {
  label: string;
  watermark: string;
  rightSlot?: React.ReactNode;
  variant?: "light" | "dark";
}

/**
 * Reference-style section heading with an oversized faint background watermark
 * layered behind a crisp `/SECTION` foreground title.
 */
export function SectionHeader({
  label,
  watermark,
  rightSlot,
  variant = "light",
}: SectionHeaderProps) {
  const isDark = variant === "dark";

  return (
    <div className="relative mb-12 md:mb-16 pt-6 overflow-hidden">
      {/* Giant background ghost watermark */}
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none block font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.85] text-[clamp(3.75rem,12vw,9.5rem)] ${
          isDark ? "text-[var(--bg-dark-elevated)]" : "text-[var(--text-watermark)]"
        }`}
      >
        {watermark}
      </span>

      {/* Foreground label row */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: EASE_EXPO }}
        className="relative -mt-6 sm:-mt-10 md:-mt-12 flex flex-wrap items-end justify-between gap-4"
      >
        <h2
          className={`font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[-0.02em] ${
            isDark ? "text-[var(--text-on-dark)]" : "text-[var(--text-primary)]"
          }`}
        >
          {label}
        </h2>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </motion.div>
    </div>
  );
}
