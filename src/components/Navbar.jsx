import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DownloadCloud, Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { CONTACT } from "../data/portfolioData";
import { useActiveSection } from "../hooks/useActiveSection";
import { EASE_PREMIUM } from "../lib/motion";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Tech Stack", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ theme = "light", onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionIds = useMemo(() => ["hero", ...NAV_ITEMS.map((item) => item.href.substring(1))], []);
  const [activeSection, setActiveSection] = useActiveSection(sectionIds, "hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_PREMIUM }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
        scrolled
          ? "bg-[var(--bg-main)]/92 backdrop-blur-md border-[var(--border-hairline)]"
          : "bg-[var(--bg-main)]/75 backdrop-blur-sm border-[var(--border-subtle)]"
      }`}
    >
      <div className="gutter-x h-[72px] flex items-center justify-between gap-4">
        {/* Left Branding */}
        <a
          href="#hero"
          onClick={() => setActiveSection("hero")}
          className="flex items-center gap-3 shrink-0 group py-1 focus-visible:rounded"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#101828] dark:bg-[#F8FAFC] font-display font-extrabold text-xs tracking-tight text-[#FFFFFF] dark:text-[#101828]">
            RS
          </span>
          <span className="flex flex-col">
            <span className="font-display font-bold text-sm tracking-tight text-[var(--text-heading)] leading-tight flex items-center gap-1.5">
              {CONTACT.name}
            </span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] leading-tight">
              Software Engineer
            </span>
          </span>
        </a>

        {/* Open Horizontal Desktop Links */}
        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-6 min-w-0"
        >
          {NAV_ITEMS.map((item) => {
            const id = item.href.substring(1);
            const isActive = activeSection === id;
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                onClick={() => handleNavClick(id)}
                className={`relative py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--text-heading)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-heading)]"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Tablet/Desktop Compact Nav on lg..xl */}
        <nav
          aria-label="Primary compact"
          className="hidden lg:flex xl:hidden items-center gap-4 min-w-0"
        >
          {NAV_ITEMS.slice(0, 6).map((item) => {
            const id = item.href.substring(1);
            const isActive = activeSection === id;
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                onClick={() => handleNavClick(id)}
                className={`relative py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--text-heading)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-heading)]"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-heading)] hover:border-[var(--accent-primary)] transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 text-[13px] font-semibold text-[var(--text-heading)] hover:text-[var(--accent-primary)] transition-colors"
          >
            <span>Hire Me</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <a
            href={CONTACT.resume}
            download
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-[13px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] transition-colors"
          >
            <DownloadCloud size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-heading)]"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#101828]/45 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              aria-label="Mobile navigation drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs bg-[var(--bg-main)] border-l border-[var(--border-hairline)] p-6 flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-md bg-[#101828] dark:bg-[#F8FAFC] flex items-center justify-center font-display font-bold text-white dark:text-[#101828] text-xs">
                      RS
                    </div>
                    <div>
                      <div className="font-display font-bold text-[var(--text-heading)] text-sm">
                        {CONTACT.name}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        Software Engineer
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-md border border-[var(--border-hairline)] text-[var(--text-heading)]"
                  >
                    <X size={18} />
                  </button>
                </div>

                <nav aria-label="Mobile" className="mt-4 flex flex-col divide-y divide-[var(--border-subtle)]">
                  {NAV_ITEMS.map((item) => {
                    const id = item.href.substring(1);
                    const isActive = activeSection === id;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        onClick={() => handleNavClick(id)}
                        className={`py-3 text-sm font-medium transition-colors flex items-center justify-between ${
                          isActive
                            ? "text-[var(--accent-primary)] font-semibold"
                            : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={14} className="text-[var(--text-muted)]" aria-hidden="true" />
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-5 border-t border-[var(--border-hairline)] space-y-2.5">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-md text-xs font-semibold text-[var(--text-heading)] border border-[var(--border-hairline)] hover:border-[var(--accent-primary)]"
                >
                  Hire Me
                </a>
                <a
                  href={CONTACT.resume}
                  download
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-md text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF]"
                >
                  <DownloadCloud size={15} aria-hidden="true" /> Download Resume
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
