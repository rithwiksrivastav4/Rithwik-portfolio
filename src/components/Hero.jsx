import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, DownloadCloud } from "lucide-react";
import { CONTACT, ROTATING_ROLES } from "../data/portfolioData";
import SplitText from "./animations/SplitText";
import BlurText from "./animations/BlurText";
import MagneticButton from "./ui/MagneticButton";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useHasCoarsePointer } from "../hooks/useHasCoarsePointer";
import { EASE_PREMIUM } from "../lib/motion";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReduced = usePrefersReducedMotion();
  const isCoarsePointer = useHasCoarsePointer();
  const portraitRef = useRef(null);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  const handlePointerMove = (e) => {
    if (prefersReduced || isCoarsePointer || !portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = ((x - 0.5) * 8).toFixed(2);
    const rotateX = ((0.5 - y) * 8).toFixed(2);
    portraitRef.current.style.setProperty("--hero-rx", `${rotateX}deg`);
    portraitRef.current.style.setProperty("--hero-ry", `${rotateY}deg`);
  };

  const resetPointer = () => {
    if (!portraitRef.current) return;
    portraitRef.current.style.setProperty("--hero-rx", "0deg");
    portraitRef.current.style.setProperty("--hero-ry", "0deg");
  };

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100dvh-1rem)] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24 flex flex-col justify-center bg-[var(--bg-main)] border-b border-[var(--border-hairline)]"
    >
      <div className="gutter-x w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-20 items-center">
        {/* Left Column: Open Editorial Hierarchy (58% on Desktop) */}
        <div className="lg:col-span-7 min-w-0 space-y-7 text-left">
          {/* Minimal Availability Line */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text-secondary)]"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" aria-hidden="true" />
            <span>Open to Full-Time Software &amp; Cloud Engineering Roles</span>
          </motion.div>

          {/* Greeting + Large Fluid Manrope H1 + Designation */}
          <div className="space-y-3">
            <BlurText
              tag="p"
              text="Hello, I'm"
              animateBy="words"
              direction="bottom"
              delay={40}
              stepDuration={0.28}
              blur={4}
              distance={10}
              trigger="load"
              className="text-lg sm:text-xl font-medium text-[var(--accent-primary)] tracking-tight justify-start"
            />

            <SplitText
              tag="h1"
              text={CONTACT.name}
              splitType="chars"
              mask={true}
              effect="rise"
              trigger="load"
              delay={24}
              duration={0.68}
              ease="power3.out"
              textAlign="left"
              className="!block text-fluid-h1 font-display font-extrabold text-[var(--text-heading)]"
            />

            {/* Clean Vertical Role Transition (Inter/Manrope, non-mono) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: EASE_PREMIUM }}
              className="pt-1 flex items-center"
            >
              <div className="relative min-h-[2.8rem] flex items-center overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={ROTATING_ROLES[roleIndex]}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.32, ease: EASE_PREMIUM }}
                    className="block text-fluid-subtitle font-display font-bold text-[var(--text-heading)]"
                  >
                    {ROTATING_ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Concise Comfortable Reading Width Bio */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: EASE_PREMIUM }}
            className="text-base sm:text-[1.125rem] text-[var(--text-body)] font-normal leading-[1.7] max-w-[60ch] text-pretty"
          >
            Building full-stack production web applications in{" "}
            <strong className="font-semibold text-[var(--text-heading)]">
              React, Python Django, and Drupal CMS
            </strong>{" "}
            alongside resilient cloud infrastructure and CI/CD automation across{" "}
            <strong className="font-semibold text-[var(--text-heading)]">
              AWS, Azure, Docker, Kubernetes, and Terraform
            </strong>
            .
          </motion.p>

          {/* CTA Action Row */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.44, ease: EASE_PREMIUM }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md font-semibold text-sm text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] transition-colors"
            >
              <span>Explore My Work</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-200"
                aria-hidden="true"
              />
            </MagneticButton>

            <a
              href={CONTACT.resume}
              download
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md font-semibold text-sm text-[var(--text-heading)] border border-[var(--border-hairline)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <DownloadCloud size={16} className="text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <span>Get in Touch</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </motion.div>

          {/* Open Bottom Social & Location Metadata Strip */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.54, ease: EASE_PREMIUM }}
            className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 max-w-[60ch]"
          >
            <div className="flex flex-wrap items-center gap-6">
              {[
                { icon: Github, href: CONTACT.github, label: "GitHub" },
                { icon: Linkedin, href: CONTACT.linkedin, label: "LinkedIn" },
                { icon: Mail, href: `mailto:${CONTACT.email}`, label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-heading)] transition-colors"
                >
                  <s.icon size={16} className="text-[var(--text-muted)]" aria-hidden="true" />
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
            <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider">
              {CONTACT.location}
            </span>
          </motion.div>
        </div>

        {/* Right Column: Prominent Clean Editorial Portrait (42% on Desktop) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.2, ease: EASE_PREMIUM }}
          className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end"
        >
          <figure
            ref={portraitRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPointer}
            style={{
              "--hero-rx": "0deg",
              "--hero-ry": "0deg",
            }}
            className="w-full max-w-[480px] xl:max-w-[540px] [perspective:1200px]"
          >
            <div
              style={{
                transform: "rotateX(var(--hero-rx)) rotateY(var(--hero-ry))",
              }}
              className="relative aspect-[4/4.7] w-full overflow-hidden rounded-lg bg-[var(--bg-alt)] border border-[var(--border-hairline)] transition-transform duration-300 ease-out will-change-transform"
            >
              <img
                src={CONTACT.profileImage}
                alt={`${CONTACT.name} — Software Engineer & Cloud Architect`}
                width={540}
                height={635}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-top select-none"
              />
            </div>
            <figcaption className="mt-3.5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4 text-xs">
              <span className="font-semibold text-[var(--text-heading)]">
                {CONTACT.name}
              </span>
              <span className="font-mono text-[var(--text-muted)] uppercase tracking-wider">
                Full Stack · Cloud · DevOps
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
