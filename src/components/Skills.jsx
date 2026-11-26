import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { SKILLS_CATEGORIZED } from "../data/portfolioData";
import SectionHeader from "./ui/SectionHeader";
import LogoLoop from "./animations/LogoLoop";
import AnimatedContent from "./animations/AnimatedContent";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function BrandLogo({ name, src, size = 28 }) {
  const [imgError, setImgError] = useState(false);

  if (imgError || !src) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border-hairline)] font-mono text-[11px] font-bold text-[var(--accent-primary)]">
        {name.substring(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <span className="inline-flex h-8 w-8 items-center justify-center shrink-0 dark:rounded dark:bg-slate-100/90 dark:p-1">
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        loading="lazy"
        onError={() => setImgError(true)}
        className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
      />
    </span>
  );
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [marqueePaused, setMarqueePaused] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  const categories = useMemo(() => ["All", ...SKILLS_CATEGORIZED.map((c) => c.category)], []);

  const filteredCategories = useMemo(
    () =>
      selectedCategory === "All"
        ? SKILLS_CATEGORIZED
        : SKILLS_CATEGORIZED.filter((c) => c.category === selectedCategory),
    [selectedCategory]
  );

  const { primaryTrack, infraTrack } = useMemo(() => {
    const appCategories = new Set(["Programming", "Backend", "Frontend", "Database", "Cloud"]);
    const track1 = [];
    const track2 = [];

    SKILLS_CATEGORIZED.forEach((group) => {
      group.skills.forEach((skill) => {
        const entry = { src: skill.logo, title: skill.name, alt: `${skill.name} logo` };
        if (appCategories.has(group.category)) {
          track1.push(entry);
        } else {
          track2.push(entry);
        }
      });
    });

    return { primaryTrack: track1, infraTrack: track2 };
  }, []);

  const renderOpenLogo = (item) => (
    <div className="group flex items-center gap-3 px-2 py-1 select-none">
      <BrandLogo name={item.title} src={item.src} size={26} />
      <span className="text-sm font-semibold text-[var(--text-heading)] whitespace-nowrap group-hover:text-[var(--accent-primary)] transition-colors">
        {item.title}
      </span>
    </div>
  );

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="section-space relative bg-[var(--bg-main)] border-b border-[var(--border-hairline)] outline-none"
    >
      <div className="gutter-x space-y-14">
        {/* Open Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 min-w-0">
            <SectionHeader
              index="03"
              eyebrow="Tech Stack & Ecosystem"
              title="Technical Proficiency &"
              accentTitle="Tool Stack"
              animation="float"
            />
          </div>
          <div className="lg:col-span-4 min-w-0">
            <p className="text-base text-[var(--text-secondary)] leading-[1.7] max-w-[44ch]">
              Structured ecosystem across programming languages, full-stack frameworks, relational databases, cloud platforms, and deployment tooling.
            </p>
          </div>
        </div>

        {/* Full-Width Open Logo Loop (Zero outer frame box) */}
        <div className="border-y border-[var(--border-hairline)] py-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Core Engineering &amp; Cloud Ecosystem
            </span>
            {!prefersReduced && (
              <button
                type="button"
                onClick={() => setMarqueePaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--text-heading)] hover:border-[var(--accent-primary)] transition-colors"
              >
                {marqueePaused ? (
                  <>
                    <Play size={12} className="text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>Resume Motion</span>
                  </>
                ) : (
                  <>
                    <Pause size={12} className="text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>Pause Motion</span>
                  </>
                )}
              </button>
            )}
          </div>

          {prefersReduced ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-y-4 gap-x-6 pt-2">
              {[...primaryTrack, ...infraTrack].map((item) => (
                <div key={item.title} className="flex items-center gap-2.5">
                  <BrandLogo name={item.title} src={item.src} size={22} />
                  <span className="truncate text-xs font-semibold text-[var(--text-heading)]">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              <LogoLoop
                logos={primaryTrack}
                direction="left"
                speed={32}
                hoverSpeed={0}
                paused={marqueePaused}
                gap={36}
                fadeOut={true}
                fadeOutWidth={0.07}
                labels="none"
                scaleOnHover={true}
                renderItem={renderOpenLogo}
                ariaLabel="Application, Database, and Cloud Technologies"
                className="!py-2"
              />
              <LogoLoop
                logos={infraTrack}
                direction="right"
                speed={28}
                hoverSpeed={0}
                paused={marqueePaused}
                gap={36}
                fadeOut={true}
                fadeOutWidth={0.07}
                labels="none"
                scaleOnHover={true}
                renderItem={renderOpenLogo}
                ariaLabel="DevOps, CI/CD, Monitoring, and Scripting Technologies"
                className="!py-2"
              />
            </div>
          )}
        </div>

        {/* Open Category Underline Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border-hairline)]"
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`relative pb-3 text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                  isSelected
                    ? "text-[var(--text-heading)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-heading)]"
                }`}
              >
                <span>{cat}</span>
                {isSelected && (
                  <motion.span
                    layoutId="skillCategoryUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Categorized Open Skill Rows (No Boxed Tiles) */}
        <div className="divide-y divide-[var(--border-hairline)]">
          {filteredCategories.map((group) => (
            <AnimatedContent
              key={group.category}
              distance={14}
              duration={0.45}
              trigger="scroll"
              className="py-8 sm:py-10 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4 min-w-0 flex items-baseline justify-between lg:block space-y-1">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-heading)]">
                  {group.category}
                </h3>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {group.skills.length} {group.skills.length === 1 ? "technology" : "technologies"}
                </span>
              </div>

              <div className="lg:col-span-8 min-w-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-6">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-start gap-3.5"
                  >
                    <BrandLogo name={skill.name} src={skill.logo} size={28} />
                    <div className="min-w-0 space-y-0.5">
                      <div className="font-display font-bold text-base text-[var(--text-heading)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {skill.name}
                      </div>
                      <p className="text-sm text-[var(--text-secondary)] leading-snug">
                        {skill.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
