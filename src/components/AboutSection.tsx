"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, MapPin, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { EASE_EXPO } from "./MotionProvider";

/**
 * About & Skills Section:
 * 1. Editorial Bio, Education card (GHRCEM Pune, CGPA 8.8/10), Languages & Interests
 * 2. Reference-style `/SERVICE` dark-inverting interactive skills rows:
 *    - Desktop (mouse/trackpad, >=1024px): expands smoothly on cursor hover
 *    - Phone & Tablet (touch or <1024px): expands on click/tap
 */
export function AboutSection() {
  const { about } = portfolioData;
  const [activeSkillId, setActiveSkillId] = useState<string>("");
  const [canHover, setCanHover] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)"
    );
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <>
      {/* About & Education */}
      <section id="about" className="py-16 sm:py-24 border-t border-[var(--border-light)]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionHeader
            label={about.sectionLabel}
            watermark={about.watermark}
            rightSlot={
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--text-primary)]" aria-hidden="true" />
                {about.location}
              </span>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Bio + Languages + Interests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE_EXPO }}
              className="lg:col-span-7 flex flex-col justify-between gap-8"
            >
              <p className="text-lg sm:text-xl leading-relaxed text-[var(--text-primary)] font-normal">
                {about.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[var(--border-light)]">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
                    Languages
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {about.languages.map((lang) => (
                      <li
                        key={lang.name}
                        className="rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {lang.name}{" "}
                        <span className="text-[var(--text-muted)]">• {lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
                    Focus & Interests
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {about.interests.map((interest) => (
                      <li
                        key={interest}
                        className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_EXPO }}
              className="lg:col-span-5"
            >
              <div className="h-full rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[var(--text-primary)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-on-dark)]">
                    CGPA {about.education.cgpa}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Education • {about.education.status}
                  </p>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {about.education.degree}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                    {about.education.institution}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {about.education.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Accordion (Replicating Reference's /SERVICE Dark-Invert Pattern) */}
      <section id="skills" className="py-16 sm:py-24 border-t border-[var(--border-light)]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionHeader
            label={about.skillsSectionLabel}
            watermark={about.skillsWatermark}
          />

          <div
            className="border-t border-[var(--border-light)]"
            onMouseLeave={() => {
              if (canHover) setActiveSkillId("");
            }}
          >
            {about.skillCategories.map((category) => {
              const isOpen = activeSkillId === category.id;
              return (
                <div
                  key={category.id}
                  onPointerEnter={(e) => {
                    if (canHover && e.pointerType === "mouse") {
                      setActiveSkillId(category.id);
                    }
                  }}
                  className="border-b border-[var(--border-light)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveSkillId(isOpen ? "" : category.id)
                    }
                    className={`w-full text-left px-4 sm:px-8 py-6 md:py-0 md:h-[156px] flex flex-col justify-center overflow-hidden transition-colors duration-200 ${
                      isOpen
                        ? "bg-[var(--text-primary)] text-[var(--text-on-dark)]"
                        : "bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                    }`}
                  >
                    {/* Desktop fixed-height layout (zero vertical shift -> zero hover flutter) */}
                    <div className="hidden md:grid md:grid-cols-12 md:items-center md:gap-6 w-full">
                      <div className="md:col-span-6 pr-2">
                        <span className="block font-display text-2xl lg:text-3xl font-bold uppercase tracking-[-0.02em]">
                          {category.title}
                        </span>
                        {isOpen ? (
                          <p className="mt-2 text-xs lg:text-sm leading-relaxed text-[var(--text-on-dark-muted)] line-clamp-2">
                            {category.summary}
                          </p>
                        ) : (
                          <p className="mt-1.5 font-mono text-xs text-[var(--text-muted)]">
                            {category.previewTag}
                          </p>
                        )}
                      </div>

                      <div className="md:col-span-5">
                        {isOpen ? (
                          <div className="flex flex-wrap gap-1.5">
                            {category.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {canHover ? "Hover" : "Click"} to inspect{" "}
                            {category.skills.length} skills
                          </span>
                        )}
                      </div>

                      <div className="md:col-span-1 flex justify-end">
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                            isOpen
                              ? "bg-white/10 text-white"
                              : "text-[var(--text-primary)]"
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <X className="h-5 w-5" />
                          ) : (
                            <ArrowUpRight className="h-5 w-5" />
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Mobile tap-to-expand layout (<768px) */}
                    <div className="md:hidden w-full">
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-display text-xl font-bold uppercase tracking-[-0.02em]">
                          {category.title}
                        </span>
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                            isOpen
                              ? "bg-white/10 text-white"
                              : "text-[var(--text-primary)]"
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <X className="h-4 w-4" />
                          ) : (
                            <ArrowUpRight className="h-4 w-4" />
                          )}
                        </span>
                      </div>

                      {isOpen && (
                        <div className="mt-4 space-y-3">
                          <p className="text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
                            {category.summary}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {category.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
