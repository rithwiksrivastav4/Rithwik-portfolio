import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Github,
  ExternalLink,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Orbit,
  ArrowUpRight,
} from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import SectionHeader from "./ui/SectionHeader";
import CircularGallery from "./animations/CircularGallery";
import AnimatedContent from "./animations/AnimatedContent";
import ScrollFloat from "./animations/ScrollFloat";
import ProjectCaseStudyModal from "./ui/ProjectCaseStudyModal";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const SPOTLIGHT_SLUGS = [
  "drupal-shoc-sadc",
  "multicloud-terraform-iac",
  "python-microservices-platform",
];

export default function Projects() {
  const prefersReduced = usePrefersReducedMotion();
  const galleryRef = useRef(null);
  const trackRef = useRef(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [viewMode, setViewMode] = useState("gallery");
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const spotlightProjects = useMemo(() => {
    const selected = SPOTLIGHT_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(Boolean);
    return selected.length ? selected : PROJECTS.slice(0, 3);
  }, []);

  const galleryItems = useMemo(
    () =>
      PROJECTS.map((project, index) => ({
        image: project.previewImage,
        text: project.title,
        alt: project.previewAlt || project.title,
        description: project.desc,
        index,
        project,
      })),
    []
  );

  const activeProject = PROJECTS[activeIdx % PROJECTS.length] || PROJECTS[0];
  const showInteractiveGallery = viewMode === "gallery" && webglSupported && !prefersReduced && !isMobile;

  const scrollToSlide = (targetIdx) => {
    const nextIdx = ((targetIdx % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    setActiveIdx(nextIdx);
    const track = trackRef.current;
    if (!track) return;
    const slideEl = track.children[nextIdx];
    if (slideEl && typeof slideEl.scrollIntoView === "function") {
      slideEl.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  return (
    <div id="projects" tabIndex={-1} className="outline-none">
      {/* Part A: Full-Width Alternating Editorial Case Studies */}
      <section className="section-space relative bg-[var(--bg-main)] border-b border-[var(--border-hairline)]">
        <div className="gutter-x space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 min-w-0">
              <SectionHeader
                index="05"
                eyebrow="Selected Engineering Work"
                title="Production Work &"
                accentTitle="Case Studies"
                animation="float"
              />
            </div>
            <div className="lg:col-span-4 min-w-0">
              <p className="text-base text-[var(--text-secondary)] leading-[1.7] max-w-[44ch]">
                Demonstrated software engineering projects spanning enterprise Drupal CMS builds, multi-cloud Terraform automation, and Python microservices.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {spotlightProjects.map((project, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <AnimatedContent
                  key={project.slug || project.title}
                  distance={20}
                  duration={0.55}
                  trigger="scroll"
                  className="py-12 lg:py-16"
                >
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    {/* Narrative Column */}
                    <div
                      className={`lg:col-span-6 min-w-0 space-y-6 ${
                        reverse ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-semibold uppercase tracking-[0.12em]">
                        <span className="text-[var(--accent-primary)]">
                          0{idx + 1} · {project.category}
                        </span>
                        <span className="text-[var(--border-hairline)]">/</span>
                        <span className="text-[var(--text-muted)]">{project.status}</span>
                      </div>

                      <h3 className="text-fluid-h3 font-display font-bold text-[var(--text-heading)]">
                        {project.title}
                      </h3>

                      <p className="text-base text-[var(--text-body)] leading-[1.7] max-w-[60ch]">
                        {project.desc}
                      </p>

                      {project.highlights?.length > 0 && (
                        <ul className="space-y-2 pt-1">
                          {project.highlights.slice(0, 3).map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                            >
                              <Check size={15} className="mt-1 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-[var(--text-muted)] pt-1">
                        {project.tags.map((t, i) => (
                          <span key={t} className="inline-flex items-center gap-2">
                            <span>{t}</span>
                            {i < project.tags.length - 1 && (
                              <span className="text-[var(--border-hairline)]" aria-hidden="true">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-semibold text-xs sm:text-sm text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] transition-colors"
                        >
                          <span>Read Case Study</span>
                          <ArrowUpRight
                            size={15}
                            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                            aria-hidden="true"
                          />
                        </button>

                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--text-heading)] hover:text-[var(--accent-primary)] transition-colors"
                        >
                          <Github size={15} aria-hidden="true" />
                          <span>Source Code</span>
                        </a>

                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                          >
                            <span>Live Reference</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Architecture Diagram Column */}
                    <div
                      className={`lg:col-span-6 min-w-0 ${
                        reverse ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect architecture and case study for ${project.title}`}
                        className="group block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-alt)] text-left"
                      >
                        <img
                          src={project.previewImage}
                          alt={project.previewAlt || project.title}
                          width={1200}
                          height={750}
                          loading="lazy"
                          className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                      </button>
                    </div>
                  </article>
                </AnimatedContent>
              );
            })}
          </div>
        </div>
      </section>

      {/* Part B: Edge-to-Edge Dark Navy Signature Circular Gallery Showcase */}
      <section className="dark-feature-section section-space relative border-b border-[var(--border-hairline)]">
        <div className="gutter-x space-y-10">
          {/* Gallery Header & Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                <span className="h-px w-6 bg-[#93C5FD]/60" aria-hidden="true" />
                <span>Interactive Project Archive</span>
              </div>
              <ScrollFloat
                tag="h2"
                effect="float"
                splitBy="words"
                stagger={0.035}
                animationDuration={0.7}
                containerClassName="text-fluid-h2 font-display font-extrabold text-[#F8FAFC]"
              >
                Explore All Eight Systems
              </ScrollFloat>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {showInteractiveGallery && (
                <div className="inline-flex items-center gap-2 border border-[var(--border-hairline)] rounded-md p-1">
                  <button
                    type="button"
                    onClick={() => galleryRef.current?.prev()}
                    aria-label="Previous project in gallery"
                    className="p-2 rounded text-[#F8FAFC] hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="px-2 text-xs font-mono font-semibold tabular-nums text-[#D1D5DB]">
                    {String(activeIdx + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => galleryRef.current?.next()}
                    aria-label="Next project in gallery"
                    className="p-2 rounded text-[#F8FAFC] hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}

              {webglSupported && !prefersReduced && !isMobile && (
                <div className="inline-flex items-center border border-[var(--border-hairline)] rounded-md p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode("gallery")}
                    aria-pressed={viewMode === "gallery"}
                    className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                      viewMode === "gallery"
                        ? "bg-white text-[#101828]"
                        : "text-[#D1D5DB] hover:text-white"
                    }`}
                  >
                    <Orbit size={14} aria-hidden="true" />
                    <span>Circular Gallery</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    aria-pressed={viewMode === "grid"}
                    className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                      viewMode === "grid"
                        ? "bg-white text-[#101828]"
                        : "text-[#D1D5DB] hover:text-white"
                    }`}
                  >
                    <LayoutGrid size={14} aria-hidden="true" />
                    <span>Index Grid</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {showInteractiveGallery ? (
          <div className="mt-8 space-y-8">
            {/* Full-Width Unboxed Curved WebGL2 Gallery Surface */}
            <div className="relative w-full h-[360px] sm:h-[430px] lg:h-[520px]">
              <CircularGallery
                ref={galleryRef}
                items={galleryItems}
                bend={1.65}
                textColor="#F8FAFC"
                ringColor="#93C5FD"
                font='700 26px "Manrope", "Inter", system-ui, sans-serif'
                borderRadius={0.04}
                scrollSpeed={1.7}
                scrollEase={0.06}
                itemSize={0.96}
                itemAspect={1.58}
                gap={0.2}
                wave={0.2}
                fadeEdges={0.08}
                shadow={0.25}
                autoScroll={0}
                onActiveChange={(idx) => setActiveIdx(idx)}
                onItemClick={(item) => setSelectedProject(item.project)}
                onUnsupported={() => setWebglSupported(false)}
              />
            </div>

            {/* Active Project Description Directly Below Gallery */}
            {activeProject && (
              <div className="gutter-x">
                <div className="pt-8 border-t border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-2.5 max-w-[65ch]">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-semibold text-[#93C5FD]">
                      <span>{activeProject.status}</span>
                      <span className="text-white/25">/</span>
                      <span className="text-[#9CA3AF]">{activeProject.category}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#F8FAFC]">
                      {activeProject.title}
                    </h3>
                    <p className="text-base text-[#D1D5DB] leading-[1.65]">
                      {activeProject.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeProject)}
                      className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors"
                    >
                      <span>Open Case Study</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] hover:border-[#93C5FD] px-4 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>Repository</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : viewMode === "grid" && !isMobile ? (
          /* Editorial Unboxed Multi-Column Index on #101828 */
          <div className="gutter-x mt-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[var(--border-hairline)]">
              {PROJECTS.map((p, idx) => (
                <article
                  key={p.slug || p.title}
                  className="py-8 md:px-6 border-b border-[var(--border-hairline)] flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(p)}
                      aria-label={`Open case study for ${p.title}`}
                      className="group block w-full overflow-hidden rounded-md border border-[var(--border-hairline)] text-left"
                    >
                      <img
                        src={p.previewImage}
                        alt={p.previewAlt || p.title}
                        width={1200}
                        height={750}
                        loading="lazy"
                        className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>
                    <div className="space-y-1.5">
                      <div className="text-xs font-mono font-semibold text-[#93C5FD]">
                        0{idx + 1} · {p.status}
                      </div>
                      <h3 className="text-lg font-display font-bold text-[#F8FAFC]">
                        {p.title}
                      </h3>
                      <p className="text-sm text-[#D1D5DB] leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(p)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD] hover:text-white transition-colors"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D1D5DB] hover:text-white transition-colors"
                    >
                      <Github size={14} aria-hidden="true" />
                      <span>Repo</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          /* Accessible Horizontal Scroll-Snap Mobile & Reduced-Motion Carousel */
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Engineering Projects Carousel"
            className="gutter-x mt-8 space-y-6"
          >
            <div aria-live="polite" className="visually-hidden">
              {`Showing project ${activeIdx + 1} of ${PROJECTS.length}: ${activeProject?.title}`}
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIdx - 1)}
                  aria-label="Previous slide"
                  className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-[var(--border-hairline)] text-[#F8FAFC] hover:border-[#93C5FD]"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIdx + 1)}
                  aria-label="Next slide"
                  className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-[var(--border-hairline)] text-[#F8FAFC] hover:border-[#93C5FD]"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose a project slide">
                {PROJECTS.map((p, i) => (
                  <button
                    key={p.slug || p.title}
                    type="button"
                    role="tab"
                    aria-selected={activeIdx === i}
                    aria-current={activeIdx === i ? "true" : undefined}
                    aria-label={`Project ${i + 1}: ${p.title}`}
                    onClick={() => scrollToSlide(i)}
                    className={`h-2 rounded-full transition-all ${
                      activeIdx === i ? "w-6 bg-[#93C5FD]" : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div
              ref={trackRef}
              id="project-carousel-track"
              className="snap-gallery-track gap-6 pb-2"
            >
              {PROJECTS.map((p, idx) => (
                <article
                  key={p.slug || p.title}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${PROJECTS.length}`}
                  className="w-[88%] sm:w-[70%] shrink-0 snap-center space-y-4"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(p)}
                    aria-label={`Open case study for ${p.title}`}
                    className="block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] text-left"
                  >
                    <img
                      src={p.previewImage}
                      alt={p.previewAlt || p.title}
                      width={1200}
                      height={750}
                      loading="lazy"
                      className="w-full h-auto object-cover"
                    />
                  </button>
                  <div className="space-y-1.5">
                    <div className="text-xs font-mono text-[#93C5FD]">
                      0{idx + 1} · {p.status}
                    </div>
                    <h3 className="text-xl font-display font-bold text-[#F8FAFC]">
                      {p.title}
                    </h3>
                    <p className="text-sm text-[#D1D5DB] leading-relaxed line-clamp-2">
                      {p.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      <ProjectCaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
