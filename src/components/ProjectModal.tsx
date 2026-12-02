"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolio";
import { EASE_EXPO } from "./MotionProvider";
import { GitHubIcon } from "./SocialIcons";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Editorial Project Detail Modal matching reference frames 00:17–00:20:
 * `← Back` pill, availability badge, `/Category` title suffix, action pills,
 * role/timeline metadata, and high-resolution preview.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm p-3 sm:p-6 md:p-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.38, ease: EASE_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto max-w-[1040px] rounded-3xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-5 sm:p-10 shadow-2xl"
          >
            {/* Top Bar: Back Pill + Availability */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>

              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--accent-status)]"
                  aria-hidden="true"
                />
                {portfolioData.meta.availabilityText}
              </span>
            </div>

            {/* Category Tags & Title */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]">
                    {project.category}
                  </span>
                  {project.isPlaceholder && (
                    <span className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-muted)]">
                      PLACEHOLDER CONTENT
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[var(--text-primary)]"
                >
                  {project.title}{" "}
                  <span className="font-normal text-[var(--text-muted)]">
                    /{project.category}
                  </span>
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {project.fullDescription}
                </p>

                {/* External Action Pills */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-sm font-medium text-[var(--text-on-dark)] transition-colors hover:bg-black"
                    >
                      <span>Live Preview</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub Profile</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Metadata Grid matching frame 00:18 */}
              <div className="lg:col-span-4 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-5 space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Role
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {project.role}
                  </p>
                </div>
                <div className="border-t border-[var(--border-light)] pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Timeline
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {project.timeline}
                  </p>
                </div>
                <div className="border-t border-[var(--border-light)] pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Tech Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Preview Image & Screenshot Gallery */}
            {project.gallery && project.gallery.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.gallery.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)]"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={shot.src}
                        alt={shot.caption}
                        fill
                        sizes="(max-width: 640px) 100vw, 480px"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="px-4 py-2.5 text-xs text-[var(--text-secondary)] border-t border-[var(--border-light)]">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-8 relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)]">
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1040px) 100vw, 960px"
                  className="object-cover"
                />
              </div>
            )}

            {/* Highlights */}
            <div className="mt-8 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Key Notes & Contributions
              </h4>
              <ul className="space-y-2 text-sm sm:text-base text-[var(--text-secondary)]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-primary)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
