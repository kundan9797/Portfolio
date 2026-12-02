"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { EASE_EXPO } from "./MotionProvider";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

function getSocialIcon(name: string) {
  switch (name.toLowerCase()) {
    case "github":
      return <GitHubIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4" />;
    default:
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

/**
 * Hero Section matching the Dribbble reference composition:
 * - Split outlined + solid oversized display typography
 * - Centered overlapping portrait with grayscale-to-tone hover transition & soft fade
 * - Bottom-left role, intro & CTA pills; bottom-right social link stack
 */
export function Hero() {
  const { hero, contact } = portfolioData;

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 md:pt-14 md:pb-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Giant Split Display Typography */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_EXPO }}
          className="relative z-10 text-center"
        >
          <h1 className="font-display font-extrabold uppercase tracking-[-0.035em] leading-[0.92] text-[clamp(2.5rem,9.2vw,8rem)] flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6">
            <span className="hero-outline-text select-none">
              {hero.displayLeft}
            </span>
            <span className="text-[var(--text-primary)]">{hero.displayRight}</span>
          </h1>
        </motion.div>

        {/* Overlapping Center Portrait + Flanking Asymmetric Columns */}
        <div className="relative mt-6 lg:mt-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 items-end gap-8 lg:gap-6">
          {/* Bottom-Left: Role, Intro, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_EXPO }}
            className="order-2 lg:order-1 lg:col-span-4 z-20 flex flex-col items-start gap-4"
          >
            <div>
              <p className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {hero.role}
              </p>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-sm">
                {hero.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={hero.primaryCta.href}
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-sm font-medium text-[var(--text-on-dark)] transition-all duration-200 hover:bg-black active:scale-[0.98]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={hero.secondaryCta.href}
                download={
                  hero.secondaryCta.isDownload
                    ? portfolioData.resume.fileName
                    : undefined
                }
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>
          </motion.div>

          {/* Center: Portrait Overlapping Giant Headline */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.06, ease: EASE_EXPO }}
            className="order-1 md:col-span-2 lg:order-2 lg:col-span-4 lg:-mt-10 flex justify-center"
          >
            <div className="relative w-[240px] sm:w-[290px] lg:w-full max-w-[330px] aspect-[5/6] overflow-hidden rounded-t-3xl">
              <Image
                src={hero.portraitSrc}
                alt={hero.portraitAlt}
                fill
                priority
                sizes="(max-width: 768px) 280px, 330px"
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
              />
              {/* Soft edge & bottom fade into canvas matching Dribbble reference */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/65 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[var(--bg-primary)]/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[var(--bg-primary)] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[var(--bg-primary)] to-transparent"
              />
            </div>
          </motion.div>

          {/* Bottom-Right: Social Links Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_EXPO }}
            className="order-3 lg:col-span-4 z-20 flex md:justify-end"
          >
            <ul
              aria-label="Social links"
              className="flex flex-wrap md:flex-col gap-3 md:gap-2.5 w-full md:w-auto"
            >
              {contact.socials.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors group-hover:border-[var(--text-primary)]">
                        {getSocialIcon(social.name)}
                      </span>
                      <span>{social.name}</span>
                      {social.isPlaceholder && (
                        <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                          PLACEHOLDER
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
