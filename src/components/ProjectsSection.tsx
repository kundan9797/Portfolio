"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { ProjectModal } from "./ProjectModal";
import { EASE_EXPO } from "./MotionProvider";
import { GitHubIcon } from "./SocialIcons";

type FilterOption = "All" | "Internship" | "Project";

/**
 * Selected Work Section replicating reference frames 00:05–00:07:
 * Ghosted PORTFOLIO watermark, filter tabs, View All pill, and 2-column card grid
 * with thumbnail zoom hover and full editorial Detail Modal.
 */
export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = portfolioData.projects.filter((project) =>
    filter === "All" ? true : project.category === filter
  );

  const filterTabs: FilterOption[] = ["All", "Internship", "Project"];

  return (
    <section id="work" className="py-16 sm:py-24 border-t border-[var(--border-light)]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <SectionHeader
          label={portfolioData.projectsSection.sectionLabel}
          watermark={portfolioData.projectsSection.watermark}
        />

        {/* Filter Bar + View All Pill */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-5"
          >
            {filterTabs.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab)}
                  className={`text-sm transition-colors pb-1 border-b-2 ${
                    isActive
                      ? "border-[var(--text-primary)] font-semibold text-[var(--text-primary)]"
                      : "border-transparent font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab === "Project" ? "Personal" : tab}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setFilter("All")}
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
          >
            <span>{portfolioData.projectsSection.viewAllLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* 2-Column Project Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: EASE_EXPO,
              }}
              className="group flex flex-col rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-4 sm:p-5 transition-all duration-300 hover:border-[var(--text-primary)]/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
            >
              {/* Clickable Card Preview Area */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="text-left focus-visible:rounded-xl"
                aria-label={`Open details for ${project.title}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--bg-subtle)]">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Top-left Category Tag matching reference */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-md bg-[#171717]/85 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
                      {project.category}
                    </span>
                    {project.isPlaceholder && (
                      <span className="rounded-md bg-white/90 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-primary)] backdrop-blur-sm">
                        Placeholder
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-5 font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-black">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.shortDescription}
                </p>
              </button>

              {/* Footer Row: Tech Tags + Quick Links */}
              <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-light)] text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live site`}
                      className="inline-flex h-8 items-center gap-1 rounded-full bg-[var(--text-primary)] px-3 text-xs font-medium text-white transition-colors hover:bg-black"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex h-8 items-center gap-1 rounded-full bg-[var(--text-primary)] px-3 text-xs font-medium text-white transition-colors hover:bg-black"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
