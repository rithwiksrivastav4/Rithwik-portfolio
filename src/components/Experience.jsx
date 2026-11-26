import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE } from "../data/portfolioData";
import SectionHeader from "./ui/SectionHeader";
import AnimatedContent from "./animations/AnimatedContent";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const timelineRef = useRef(null);
  const progressLineRef = useRef(null);

  useEffect(() => {
    const container = timelineRef.current;
    const progressEl = progressLineRef.current;
    if (!container || !progressEl) return undefined;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        progressEl,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 75%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      tabIndex={-1}
      className="section-space relative bg-[var(--bg-alt)] border-b border-[var(--border-hairline)] outline-none"
    >
      <div className="gutter-x space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 min-w-0">
            <SectionHeader
              index="04"
              eyebrow="Work History & Career Timeline"
              title="Professional Software &"
              accentTitle="DevOps Experience"
              animation="float"
            />
          </div>
          <div className="lg:col-span-4 min-w-0">
            <p className="text-base text-[var(--text-secondary)] leading-[1.7] max-w-[44ch]">
              Production experience across full-stack software development, enterprise Drupal CMS, Python Django microservices, and multi-cloud infrastructure operations.
            </p>
          </div>
        </div>

        {/* Open Chronological Timeline */}
        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          {/* Background track line */}
          <div
            className="absolute left-1.5 sm:left-3 top-2 bottom-2 w-px bg-[var(--border-hairline)]"
            aria-hidden="true"
          />
          {/* Scroll-driven active progress line */}
          <div
            ref={progressLineRef}
            className="absolute left-1.5 sm:left-3 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[var(--accent-primary)] origin-top"
            aria-hidden="true"
          />

          <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {EXPERIENCE.map((item, index) => {
              const isCurrent = index === 0;
              return (
                <AnimatedContent
                  key={item.company + index}
                  distance={18}
                  duration={0.5}
                  delay={index * 0.06}
                  trigger="scroll"
                  className="relative py-10 sm:py-12"
                >
                  {/* Timeline node marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[23px] sm:-left-[35px] top-11 sm:top-13 h-3 w-3 rounded-full border-2 border-[var(--bg-alt)] ${
                      isCurrent
                        ? "bg-emerald-600 dark:bg-emerald-400"
                        : "bg-[var(--accent-primary)]"
                    }`}
                  />

                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                    {/* Left Column: Employment Period, Status & Location */}
                    <div className="lg:col-span-4 min-w-0 space-y-2.5">
                      <div className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                        {item.duration}
                      </div>
                      <div className="text-sm font-medium text-[var(--text-secondary)]">
                        {item.location}
                      </div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isCurrent
                              ? "bg-emerald-600 dark:bg-emerald-400"
                              : "bg-[var(--text-muted)]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item.status}</span>
                      </div>
                    </div>

                    {/* Right Column: Role Details, Contributions & Stack */}
                    <div className="lg:col-span-8 min-w-0 space-y-5">
                      <div className="space-y-1">
                        <h3 className="text-fluid-h3 font-display font-bold text-[var(--text-heading)]">
                          {item.role}
                        </h3>
                        <p className="text-base font-semibold text-[var(--accent-primary)]">
                          {item.company}
                        </p>
                      </div>

                      <ul className="space-y-3 text-base text-[var(--text-body)] leading-[1.7] max-w-[65ch]">
                        {item.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span
                              className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-mono text-[var(--text-muted)]">
                        {item.tech.map((t, i) => (
                          <span key={t} className="inline-flex items-center gap-2">
                            <span>{t}</span>
                            {i < item.tech.length - 1 && (
                              <span className="text-[var(--border-hairline)]" aria-hidden="true">
                                /
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </AnimatedContent>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
