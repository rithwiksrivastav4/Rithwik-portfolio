import React, { useMemo, useState } from "react";
import { Award, Eye, ArrowUpRight } from "lucide-react";
import { CERTIFICATES } from "../data/portfolioData";
import CertificateModal from "./CertificateModal";
import SectionHeader from "./ui/SectionHeader";
import AnimatedList from "./animations/AnimatedList";
import AnimatedContent from "./animations/AnimatedContent";

function getCategoryLogo(category) {
  const lower = String(category || "").toLowerCase();
  if (lower.includes("aws")) return "/logos/aws.svg";
  if (lower.includes("python")) return "/logos/python.svg";
  if (lower.includes("mysql") || lower.includes("sql") || lower.includes("database")) return "/logos/mysql.svg";
  return null;
}

export default function Certificates({ theme = "light" }) {
  const [selectedCert, setSelectedCert] = useState(null);
  const [previewIndex, setPreviewIndex] = useState(0);

  const listItems = useMemo(
    () =>
      CERTIFICATES.map((cert, index) => {
        const brandLogo = getCategoryLogo(cert.category);
        return {
          id: cert.name,
          title: cert.name,
          description: cert.category,
          meta: `0${index + 1}`,
          cert,
          icon: brandLogo ? (
            <img src={brandLogo} alt="" className="h-5 w-5 object-contain" />
          ) : (
            <Award size={18} className="text-[var(--accent-primary)]" />
          ),
        };
      }),
    []
  );

  const activeCert = CERTIFICATES[previewIndex] || CERTIFICATES[0];

  return (
    <section
      id="certificates"
      tabIndex={-1}
      className="section-space relative bg-[var(--bg-main)] border-b border-[var(--border-hairline)] outline-none"
    >
      <div className="gutter-x space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 min-w-0">
            <SectionHeader
              index="06"
              eyebrow="Credentials & Verification"
              title="Verified Industry"
              accentTitle="Certifications"
              animation="float"
            />
          </div>
          <div className="lg:col-span-4 min-w-0">
            <p className="text-base text-[var(--text-secondary)] leading-[1.7] max-w-[44ch]">
              Technical credentials across AWS cloud architecture, Python programming, algorithms, MySQL, and relational databases. Select any item to inspect the certificate.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border-t border-[var(--border-hairline)] pt-10">
          {/* Open Hairline-Separated Certificate Index */}
          <AnimatedContent distance={16} duration={0.5} trigger="scroll" className="lg:col-span-6 min-w-0">
            <AnimatedList
              items={listItems}
              initialSelectedIndex={0}
              selectOnHover={true}
              enableArrowNavigation={true}
              animation="slide"
              animateOnce={true}
              stagger={0.045}
              showGradients={true}
              fadeSize={28}
              frame={false}
              gap={0}
              theme={theme}
              accentColor={theme === "dark" ? "#93C5FD" : "#1D4ED8"}
              maxHeight={500}
              width="100%"
              ariaLabel="Verified Certifications List"
              itemClassName="border-b border-[var(--border-hairline)] py-4 px-2"
              onActiveChange={(_item, idx) => setPreviewIndex(idx)}
              onItemSelect={(item) => setSelectedCert(item.cert)}
              renderItem={(item, idx) => (
                <>
                  <span className="font-mono text-xs font-semibold text-[var(--text-muted)] w-6 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex h-8 w-8 flex-none items-center justify-center dark:rounded dark:bg-slate-100/90 dark:p-1">
                    {item.icon}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="truncate text-base font-display font-bold text-[var(--text-heading)]">
                      {item.title}
                    </span>
                    <span className="truncate text-xs font-mono text-[var(--text-muted)]">
                      {item.description}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] shrink-0">
                    <span>Inspect</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </>
              )}
            />
          </AnimatedContent>

          {/* Open Certificate Inspector on Right */}
          <AnimatedContent
            distance={18}
            duration={0.55}
            delay={0.06}
            trigger="scroll"
            className="lg:col-span-6 min-w-0 lg:border-l lg:border-[var(--border-hairline)] lg:pl-12 space-y-6"
          >
            {activeCert && (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                      {activeCert.category}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-heading)]">
                      {activeCert.name}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 shrink-0">
                    Verified
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(activeCert)}
                  aria-label={`Open full resolution certificate for ${activeCert.name}`}
                  className="group relative block w-full overflow-hidden rounded-md border border-[var(--border-hairline)] bg-[var(--bg-alt)] aspect-[16/11]"
                >
                  <img
                    src={activeCert.src}
                    alt={`${activeCert.name} certificate`}
                    loading="lazy"
                    className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </button>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    Credential {previewIndex + 1} of {CERTIFICATES.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(activeCert)}
                    className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    <Eye size={14} aria-hidden="true" />
                    <span>Open Full Preview</span>
                  </button>
                </div>
              </>
            )}
          </AnimatedContent>
        </div>
      </div>

      <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
}
