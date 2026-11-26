import React from "react";
import { SERVICES } from "../data/portfolioData";
import SectionHeader from "./ui/SectionHeader";
import AnimatedContent from "./animations/AnimatedContent";

function ReactTreeDiagram() {
  return (
    <div className="pt-2 space-y-2.5">
      <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
        <span>Component Architecture</span>
        <span className="text-[var(--accent-primary)] font-semibold">SPA Hierarchy</span>
      </div>
      <div className="flex flex-col items-center gap-2 pt-1">
        <span className="px-3 py-1 rounded border border-[var(--accent-primary)]/50 bg-[var(--accent-soft)] text-xs font-mono font-semibold text-[var(--accent-primary)]">
          &lt;AppShell /&gt;
        </span>
        <svg viewBox="0 0 260 22" className="w-full max-w-[260px] h-5 text-[var(--border-hairline)]" fill="none" aria-hidden="true">
          <path
            d="M130 0 V10 M38 10 H222 M38 10 V22 M130 10 V22 M222 10 V22"
            stroke="currentColor"
            strokeWidth="1.5"
            className="svg-trace-line"
          />
        </svg>
        <div className="grid grid-cols-3 gap-2.5 w-full text-center">
          {["<Hooks />", "<Routes />", "<Motion />"].map((node) => (
            <span
              key={node}
              className="py-1.5 px-2 rounded border border-[var(--border-hairline)] text-[11px] font-mono text-[var(--text-body)] group-hover:border-[var(--accent-primary)]/60 transition-colors"
            >
              {node}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function DjangoApiDiagram() {
  const steps = [
    { label: "Client", sub: "JSON" },
    { label: "DRF API", sub: "Auth", highlight: true },
    { label: "Django", sub: "ORM" },
    { label: "SQL", sub: "PG/MySQL" },
  ];
  return (
    <div className="pt-2 space-y-2.5">
      <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
        <span>Backend Request Flow</span>
        <span className="text-[var(--accent-primary)] font-semibold">REST + ORM</span>
      </div>
      <div className="grid grid-cols-4 gap-2 text-center">
        {steps.map((step) => (
          <div
            key={step.label}
            className={`py-2 px-1.5 rounded border transition-colors ${
              step.highlight
                ? "border-[var(--accent-primary)]/60 bg-[var(--accent-soft)]"
                : "border-[var(--border-hairline)]"
            }`}
          >
            <div className="text-xs font-bold text-[var(--text-heading)]">{step.label}</div>
            <div className="text-[11px] font-mono text-[var(--text-muted)]">{step.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CloudTopologyDiagram() {
  return (
    <div className="pt-2 space-y-2.5">
      <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
        <span>Multi-Cloud Topology</span>
        <span className="text-[var(--accent-primary)] font-semibold">IAM + VPC</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="py-2.5 px-3 rounded border border-[var(--border-hairline)] group-hover:border-[var(--accent-primary)]/50 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-heading)]">AWS Platform</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
          </div>
          <div className="mt-0.5 text-[11px] font-mono text-[var(--text-muted)]">EC2 · EKS · S3 · IAM</div>
        </div>
        <div className="py-2.5 px-3 rounded border border-[var(--border-hairline)] group-hover:border-[var(--accent-primary)]/50 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-heading)]">Microsoft Azure</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
          </div>
          <div className="mt-0.5 text-[11px] font-mono text-[var(--text-muted)]">VNets · AKS · DevOps</div>
        </div>
      </div>
    </div>
  );
}

function PipelineStagesDiagram({ wide = false }) {
  const stages = ["Commit", "Test & Scan", "Containerize", "ArgoCD Sync", "Production"];
  return (
    <div className="pt-2 space-y-3">
      <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
        <span>Automated Release Pipeline</span>
        <span className="text-[var(--accent-primary)] font-semibold">GitOps · Zero-Downtime</span>
      </div>
      <div className={`grid gap-2 ${wide ? "grid-cols-2 sm:grid-cols-5" : "grid-cols-2 sm:grid-cols-4"}`}>
        {(wide ? stages : stages.slice(0, 4)).map((stage, i) => (
          <div
            key={stage}
            className="flex items-center justify-between py-2 px-3 rounded border border-[var(--border-hairline)] text-xs font-mono text-[var(--text-heading)]"
          >
            <span className="text-[10px] text-[var(--text-muted)]">0{i + 1}</span>
            <span className="font-semibold">{stage}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const DIAGRAM_BY_TITLE = {
  "React Development": <ReactTreeDiagram />,
  "Python & Django Development": <DjangoApiDiagram />,
  "Cloud Engineering": <CloudTopologyDiagram />,
  "Deployment Automation": <PipelineStagesDiagram wide={true} />,
};

const TAGS_BY_TITLE = {
  "Software Development": ["OOP Patterns", "Modular Architecture", "Production Code"],
  "Web Development": ["Semantic HTML", "Responsive CSS", "Modern ES6+"],
  "Drupal Development": ["Custom Modules", "Twig Templates", "REST Endpoints"],
  "React Development": ["SPA Architecture", "State Hooks", "Reusable UI"],
  "Python & Django Development": ["REST APIs", "Django ORM", "PostgreSQL"],
  "Cloud Engineering": ["AWS VPC & IAM", "Microsoft Azure", "CloudWatch"],
  "Infrastructure Automation": ["Terraform IaC", "Ansible Playbooks", "Drift Free"],
  "DevOps & Containerization": ["Multi-Stage Docker", "Kubernetes / EKS", "Helm"],
  "API Development & Microservices": ["Gateway Routing", "Auth Services", "Payment Hooks"],
  "Database Design & Optimization": ["PostgreSQL", "MySQL Indexing", "Query Tuning"],
  "Deployment Automation": ["GitHub Actions", "GitLab CI", "ArgoCD GitOps"],
};

export default function Services() {
  return (
    <section
      id="services"
      tabIndex={-1}
      className="section-space relative bg-[var(--bg-main)] border-b border-[var(--border-hairline)] outline-none"
    >
      <div className="gutter-x space-y-14 lg:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 min-w-0">
            <SectionHeader
              index="02"
              eyebrow="Engineering Services & Expertise"
              title="Comprehensive"
              accentTitle="Software & Cloud Solutions"
              animation="float"
            />
          </div>
          <div className="lg:col-span-4 min-w-0">
            <p className="text-base text-[var(--text-secondary)] leading-[1.7] max-w-[44ch]">
              End-to-end capabilities spanning full-stack application development, enterprise CMS platforms, relational databases, cloud infrastructure, and deployment automation.
            </p>
          </div>
        </div>

        {/* Open 2-Column Editorial Expertise Index with Fine Hairline Dividers */}
        <AnimatedContent
          distance={16}
          duration={0.5}
          stagger={0.035}
          className="grid grid-cols-1 lg:grid-cols-2 border-t border-[var(--border-hairline)]"
        >
          {SERVICES.map((service, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            const isLastOdd = idx === SERVICES.length - 1 && SERVICES.length % 2 === 1;
            const customVisual = DIAGRAM_BY_TITLE[service.title];
            const tags = TAGS_BY_TITLE[service.title] || [];

            return (
              <article
                key={service.title}
                className={`group py-8 sm:py-10 border-b border-[var(--border-hairline)] transition-colors ${
                  isLastOdd
                    ? "lg:col-span-2"
                    : idx % 2 === 0
                    ? "lg:pr-10 xl:pr-14 lg:border-r lg:border-[var(--border-hairline)]"
                    : "lg:pl-10 xl:pl-14"
                }`}
              >
                <div className={isLastOdd ? "grid lg:grid-cols-12 gap-6 lg:gap-12 items-start" : "space-y-4"}>
                  <div className={isLastOdd ? "lg:col-span-6 space-y-3" : "space-y-3"}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-semibold tracking-widest text-[var(--accent-primary)]">
                        {indexLabel}
                      </span>
                      <div className="flex flex-wrap gap-3 text-xs font-mono text-[var(--text-muted)]">
                        {tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>

                    <h3 className="text-fluid-h3 font-display font-bold text-[var(--text-heading)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-[15.5px] sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[56ch]">
                      {service.desc}
                    </p>
                  </div>

                  {customVisual && (
                    <div className={isLastOdd ? "lg:col-span-6" : "pt-2"}>
                      {customVisual}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </AnimatedContent>
      </div>
    </section>
  );
}
