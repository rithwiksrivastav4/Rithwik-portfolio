import React from "react";
import { ACHIEVEMENTS } from "../data/portfolioData";
import AnimatedContent from "./animations/AnimatedContent";
import ScrollFloat from "./animations/ScrollFloat";

export default function Achievements() {
  return (
    <section
      aria-labelledby="impact-heading"
      className="section-space relative bg-[var(--bg-alt)] border-b border-[var(--border-hairline)]"
    >
      <div className="gutter-x space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-8">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-3 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
              <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
              <span>Proven Delivery</span>
            </span>
            <ScrollFloat
              tag="h2"
              effect="float"
              splitBy="words"
              stagger={0.035}
              animationDuration={0.7}
              containerClassName="text-fluid-h2 font-display font-extrabold text-[var(--text-heading)]"
            >
              Operational Impact & Metrics
            </ScrollFloat>
          </div>
          <p className="text-base text-[var(--text-secondary)] max-w-[42ch] leading-relaxed">
            Production delivery across web engineering platforms, multi-cloud infrastructure, and containerized workloads.
          </p>
        </div>

        {/* Clean Unboxed Typographic Figures */}
        <AnimatedContent
          distance={16}
          duration={0.5}
          stagger={0.05}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-8"
        >
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.label}
              className="space-y-2 border-l border-[var(--border-hairline)] pl-5"
            >
              <div className="text-fluid-stat font-display font-extrabold tabular-nums text-[var(--text-heading)]">
                <span>{item.value}</span>
                <span className="text-[var(--accent-primary)] text-2xl sm:text-3xl font-bold">
                  {item.suffix}
                </span>
              </div>
              <div className="text-sm font-medium text-[var(--text-secondary)]">
                {item.label}
              </div>
            </div>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
