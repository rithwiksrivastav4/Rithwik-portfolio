import React from "react";
import { EDUCATION } from "../data/portfolioData";
import SectionHeader from "./ui/SectionHeader";
import AnimatedContent from "./animations/AnimatedContent";

export default function Education() {
  return (
    <section
      id="education"
      tabIndex={-1}
      className="section-space relative bg-[var(--bg-alt)] border-b border-[var(--border-hairline)] outline-none"
    >
      <div className="gutter-x space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 min-w-0">
            <SectionHeader
              index="07"
              eyebrow="Academic Background"
              title="Education &"
              accentTitle="Qualifications"
              animation="float"
            />
          </div>
          <div className="lg:col-span-4 min-w-0">
            <p className="text-base text-[var(--text-secondary)] leading-[1.7] max-w-[44ch]">
              Academic foundation in Computer Science Engineering, physical sciences, and analytical problem-solving.
            </p>
          </div>
        </div>

        {/* Open Hairline-Divided Academic Timeline */}
        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {EDUCATION.map((edu, idx) => (
            <AnimatedContent
              key={edu.school}
              distance={16}
              duration={0.48}
              delay={idx * 0.06}
              trigger="scroll"
              className="py-8 sm:py-10"
            >
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-start">
                <div className="lg:col-span-4 min-w-0 flex flex-wrap lg:flex-col items-baseline lg:items-start justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                    {edu.year}
                  </span>
                  <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {edu.score}
                  </span>
                </div>

                <div className="lg:col-span-8 min-w-0 space-y-2">
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-heading)]">
                    {edu.school}
                  </h3>
                  <div className="text-base font-semibold text-[var(--text-body)]">
                    {edu.degree}
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[62ch]">
                    {edu.details}
                  </p>
                </div>
              </article>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
