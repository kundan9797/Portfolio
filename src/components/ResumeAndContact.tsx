"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, FileText, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { EASE_EXPO } from "./MotionProvider";

/**
 * Resume Download Strip + Editorial Contact Section matching reference frames 00:15–00:16.
 * Uses a mailto: fallback form (zero external backend required for static Vercel deploy).
 */
export function ResumeAndContact() {
  const { resume, contact } = portfolioData;
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      {/* Resume Download Strip */}
      <section
        id="resume"
        className="py-14 sm:py-20 border-b border-[var(--border-light)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, ease: EASE_EXPO }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-6 sm:p-10"
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{resume.sectionLabel}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {resume.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {resume.description}
              </p>
              <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                {resume.lastUpdated}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={resume.fileUrl}
                download={resume.fileName}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--text-primary)] px-6 py-3.5 text-sm font-medium text-[var(--text-on-dark)] transition-all duration-200 hover:bg-black active:scale-[0.98]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Editorial Contact CTA & Form */}
      <section id="contact" className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.65, ease: EASE_EXPO }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent-status)]"
                aria-hidden="true"
              />
              {contact.availabilityText}
            </span>

            <h2 className="mt-6 font-display text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[var(--text-primary)]">
              {contact.headline}
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-xl mx-auto">
              {contact.subtext}
            </p>
          </motion.div>

          {/* Contact Form + Direct Socials */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-4xl mx-auto">
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter / Collaborator Name"
                  className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about a software role, project, or collaboration..."
                  className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-3 text-sm font-medium text-[var(--text-on-dark)] transition-all duration-200 hover:bg-black active:scale-[0.98]"
                >
                  <span>Send via Email</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>

                {submittedNotice && (
                  <p role="status" className="text-xs font-medium text-[var(--text-secondary)]">
                    Opening your email client with a pre-filled draft.
                  </p>
                )}
              </div>
            </form>

            {/* Direct Channels & Placeholders */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Direct Email
                </p>
                <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] px-3.5 py-2.5">
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{contact.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--text-primary)]"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[var(--accent-status)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                {contact.emailIsPlaceholder && (
                  <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)]">
                    [PLACEHOLDER: Replace email in src/data/portfolio.ts]
                  </p>
                )}
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
                  Profiles
                </p>
                <ul className="space-y-2.5">
                  {contact.socials.map((social) => {
                    const isExternal = social.href.startsWith("http");
                    return (
                      <li key={social.name}>
                        <a
                          href={social.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          className="group flex items-center justify-between rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] px-4 py-3 text-sm transition-colors hover:border-[var(--text-primary)]"
                        >
                          <div>
                            <span className="font-semibold text-[var(--text-primary)]">
                              {social.name}
                            </span>
                            <p className="text-xs text-[var(--text-muted)]">
                              {social.handle}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 text-[var(--text-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
