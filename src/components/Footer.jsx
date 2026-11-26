import React from "react";
import { ArrowUp } from "lucide-react";
import { CONTACT } from "../data/portfolioData";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export default function Footer() {
  const prefersReduced = usePrefersReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer className="relative bg-[var(--bg-main)] py-12">
      <div className="gutter-x space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[var(--border-hairline)]">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#101828] dark:bg-[#F8FAFC] font-display font-extrabold text-xs text-white dark:text-[#101828]">
              RS
            </span>
            <div>
              <div className="font-display font-bold text-sm text-[var(--text-heading)]">
                {CONTACT.name}
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                {CONTACT.title}
              </p>
            </div>
          </div>

          {/* Footer Navigation */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[var(--text-secondary)]"
          >
            {[
              { label: "About", href: "#about" },
              { label: "Services", href: "#services" },
              { label: "Skills", href: "#skills" },
              { label: "Experience", href: "#experience" },
              { label: "Projects", href: "#projects" },
              { label: "Certificates", href: "#certificates" },
              { label: "Education", href: "#education" },
              { label: "Contact", href: "#contact" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative hover:text-[var(--text-heading)] transition-colors after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-[var(--accent-primary)] after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-heading)] hover:text-[var(--accent-primary)] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[var(--text-muted)] gap-3">
          <div>
            © {new Date().getFullYear()} {CONTACT.name}. All rights reserved.
          </div>
          <div>
            Full Stack Software Engineering &amp; Cloud Infrastructure
          </div>
        </div>
      </div>
    </footer>
  );
}
