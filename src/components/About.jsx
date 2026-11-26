import React from "react";
import { Check } from "lucide-react";
import { STATS, CONTACT } from "../data/portfolioData";
import SectionHeader from "./ui/SectionHeader";
import AnimatedContent from "./animations/AnimatedContent";

const VALUE_PILLARS = [
  {
    index: "01",
    title: "Full Stack Software Engineering",
    desc: "Building dynamic user interfaces with React.js and backend API microservices with Python (Django) & Drupal CMS with PostgreSQL & MySQL databases.",
    highlights: ["React.js SPA Development", "Python Django REST APIs", "Drupal Module Customization"],
  },
  {
    index: "02",
    title: "Cloud Infrastructure & IaC",
    desc: "Automating cloud infrastructure provisioning across AWS & Azure using modular Terraform templates and Ansible configuration management.",
    highlights: ["AWS & Azure Cloud Services", "Modular Infrastructure as Code", "Ansible Automation Playbooks"],
  },
  {
    index: "03",
    title: "DevOps & Containerization",
    desc: "Containerizing microservices with multi-stage Docker builds, orchestrating workloads on Kubernetes (EKS), and syncing with GitOps ArgoCD.",
    highlights: ["Kubernetes Cluster Management", "Docker Multi-stage Builds", "GitOps ArgoCD Pipelines"],
  },
];

export default function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="section-space relative bg-[var(--bg-alt)] border-b border-[var(--border-hairline)] outline-none"
    >
      <div className="gutter-x space-y-16 lg:space-y-20">
        {/* Open Editorial Top Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-5 min-w-0">
            <SectionHeader
              index="01"
              eyebrow="About Me & Engineering Focus"
              title="Full Stack Engineering &"
              accentTitle="Cloud Operations"
              animation="float"
            />
          </div>

          <AnimatedContent distance={16} duration={0.5} trigger="scroll" className="lg:col-span-7 min-w-0 space-y-6">
            <p className="text-lg sm:text-xl text-[var(--text-heading)] font-medium leading-[1.65] max-w-[62ch] text-pretty">
              {CONTACT.bio}
            </p>
            <p className="text-base text-[var(--text-secondary)] leading-[1.7] max-w-[62ch] text-pretty">
              Focused on reliable, maintainable architectures — from interactive frontend interfaces and RESTful APIs to repeatable Terraform infrastructure, Docker containerization, and automated CI/CD release workflows.
            </p>
          </AnimatedContent>
        </div>

        {/* Open Multi-Column Typographic Statistics (No Boxes) */}
        <AnimatedContent
          distance={14}
          duration={0.5}
          stagger={0.05}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-y border-[var(--border-hairline)] divide-y sm:divide-y-0 lg:divide-x divide-[var(--border-hairline)]"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="py-7 sm:py-8 px-2 sm:px-5 first:pl-0 flex flex-col justify-between gap-2"
            >
              <div className="text-fluid-stat font-display font-extrabold tabular-nums text-[var(--text-heading)]">
                <span>{stat.value}</span>
                <span className="text-[var(--accent-primary)]">{stat.suffix}</span>
              </div>
              <div className="text-sm font-medium text-[var(--text-secondary)]">
                {stat.label}
              </div>
            </div>
          ))}
        </AnimatedContent>

        {/* Open Hairline-Divided Value Pillars (No Cards) */}
        <AnimatedContent
          distance={18}
          duration={0.55}
          stagger={0.07}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-[var(--border-hairline)]"
        >
          {VALUE_PILLARS.map((pillar, i) => (
            <div
              key={pillar.title}
              className={`flex flex-col justify-between space-y-6 ${
                i === 0
                  ? "md:pr-8 xl:pr-12"
                  : i === VALUE_PILLARS.length - 1
                  ? "md:pl-8 xl:pl-12"
                  : "md:px-8 xl:px-12"
              }`}
            >
              <div className="space-y-3">
                <span className="block font-mono text-xs font-semibold tracking-widest text-[var(--accent-primary)]">
                  {pillar.index}
                </span>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-heading)]">
                  {pillar.title}
                </h3>
                <p className="text-[15px] sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[46ch]">
                  {pillar.desc}
                </p>
              </div>

              <ul className="pt-4 border-t border-[var(--border-subtle)] space-y-2">
                {pillar.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-body)]"
                  >
                    <Check size={15} className="text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
