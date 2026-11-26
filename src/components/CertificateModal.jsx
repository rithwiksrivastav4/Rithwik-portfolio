import React, { useEffect, useId, useRef } from "react";
import { X, Award } from "lucide-react";

export default function CertificateModal({ certificate, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (certificate) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
    return undefined;
  }, [certificate]);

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

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onPointerDown={(e) => {
        if (dialogRef.current) pressedOutsideRef.current = isOutside(e, dialogRef.current);
      }}
      onPointerUp={(e) => {
        if (dialogRef.current && pressedOutsideRef.current && isOutside(e, dialogRef.current)) {
          dialogRef.current.close();
        }
        pressedOutsideRef.current = false;
      }}
      className="portfolio-dialog w-full max-w-3xl rounded-lg text-left outline-none"
    >
      {certificate && (
        <div className="relative overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-main)] p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--border-hairline)] shrink-0">
                <Award size={20} />
              </div>
              <div className="min-w-0">
                <h1 id={titleId} className="text-lg sm:text-xl font-display font-bold text-[var(--text-heading)] truncate">
                  {certificate.name}
                </h1>
                <p className="text-xs text-[var(--accent-primary)] font-mono font-semibold">
                  {certificate.category}
                </p>
              </div>
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close certificate preview"
              className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-zinc-800 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 max-h-[62dvh] flex items-center justify-center p-2">
            <img
              src={certificate.src}
              alt={`${certificate.name} certificate`}
              className="max-h-[58dvh] w-auto object-contain rounded-xl shadow-sm"
            />
          </div>

          <div className="flex items-center justify-between pt-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span>Verified Credential Document</span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="px-4 py-2 rounded-md bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-sans font-semibold text-xs shadow-sm transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
