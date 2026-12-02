import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { footer } = portfolioData;

  return (
    <footer className="border-t border-[var(--border-light)] py-8 bg-[var(--bg-primary)]">
      <div className="mx-auto flex max-w-[1280px] flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-8 text-xs sm:text-sm text-[var(--text-muted)]">
        <p>
          © {new Date().getFullYear()} {footer.copyrightName}. {footer.locationNote}.
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:underline"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
