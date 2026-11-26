import React, { useEffect, useId, useRef } from "react";
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  Layers,
  AlertCircle,
  Cpu,
  ArrowRight,
  Wrench,
} from "lucide-react";

export default function ProjectCaseStudyModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }

    return undefined;
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose?.();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const handlePointerDown = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    pressedOutsideRef.current = isOutside(e, dialog);
  };

  const handlePointerUp = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pressedOutsideRef.current && isOutside(e, dialog)) {
      dialog.close();
    }
    pressedOutsideRef.current = false;
  };

  const study = project?.caseStudy;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="portfolio-dialog w-full max-w-4xl rounded-3xl text-left outline-none"
    >
      {project && (
        <div className="relative flex max-h-[88dvh] flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-slate-900 dark:text-slate-100 shadow-2xl">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-zinc-800 px-6 py-5 sm:px-8">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded border border-blue-200 dark:border-blue-800/70 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-blue-700 dark:text-blue-300">
                  {project.status}
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {project.category}
                </span>
              </div>
              <h1 id={titleId} className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {project.title}
              </h1>
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project case study"
              className="shrink-0 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 p-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto px-6 py-6 sm:px-8 space-y-8">
            {/* Project Preview Diagram */}
            {project.previewImage && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900">
                <img
                  src={project.previewImage}
                  alt={project.previewAlt || project.title}
                  width={1200}
                  height={750}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            {/* Overview & Problem Statement */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/60 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                  <Layers size={14} /> Project Overview
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.desc}
                </p>
              </div>

              {study?.problemStatement && (
                <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/60 p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                    <AlertCircle size={14} /> Problem Statement
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {study.problemStatement}
                  </p>
                </div>
              )}
            </div>

            {/* Architecture Flow Diagram */}
            {study?.architectureSteps?.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  <Cpu size={14} className="text-blue-700 dark:text-blue-300" /> System Architecture
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {study.architectureSteps.map((step, idx) => (
                    <div
                      key={step.stage}
                      className="relative rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono font-semibold text-blue-700 dark:text-blue-300">
                        <span>0{idx + 1} • {step.stage}</span>
                        {idx < study.architectureSteps.length - 1 && (
                          <ArrowRight size={13} className="hidden lg:inline text-slate-400" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-xs font-semibold leading-snug text-slate-800 dark:text-slate-200">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technical Responsibilities & Implementation */}
            <div className="grid gap-6 md:grid-cols-2">
              {study?.responsibilities?.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <Wrench size={14} className="text-blue-700 dark:text-blue-300" /> Technical Responsibilities
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                    {study.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700 dark:bg-blue-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-5">
                {study?.implementation && (
                  <div className="space-y-2">
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Implementation Approach
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {study.implementation}
                    </p>
                  </div>
                )}

                {project.highlights?.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Results &amp; Deliverables
                    </div>
                    <ul className="space-y-2">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Technology Stack */}
            <div className="space-y-2.5 border-t border-slate-200 dark:border-zinc-800 pt-5">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Technology Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-3 py-1 text-xs font-mono font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/50 px-6 py-4 sm:px-8">
            <div className="flex flex-wrap items-center gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] hover:bg-[#1E40AF] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors"
                >
                  <Github size={15} />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-blue-500 px-4 py-2 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors"
                >
                  <ExternalLink size={15} />
                  <span>Project Link</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
