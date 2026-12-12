
import { useEffect, useRef, useState } from "react";
import { X, Download, Printer, FileDown, FileText } from "lucide-react";
import { ResumeData } from "../types";
import { resumeData as defaultResumeData } from "../data/resumeData";
import { resumeFiles, ResumeMode } from "../data/resumeFiles";
import { ResumeModeToggle } from "./ResumeModeToggle";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark?: boolean;
  data?: ResumeData;
  /** Which tab to open on. Defaults to the concise Resume. */
  initialMode?: ResumeMode;
}

export function ResumeModal({
  isOpen,
  onClose,
  isDark = true,
  data = defaultResumeData,
  initialMode = "resume",
}: ResumeModalProps) {
  const [mode, setMode] = useState<ResumeMode>(initialMode);

  const closeRef = useRef<HTMLButtonElement>(null);
  const pdfFrameRef = useRef<HTMLIFrameElement>(null);

  // Select the correct PDF and Word files.
  const files = resumeFiles[mode];

  // Re-open on the requested tab.
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
    }
  }, [isOpen, initialMode]);

  // ESC to close + lock page scroll while open.
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  // Print the currently selected PDF only.
  const handlePrint = () => {
    const frame = pdfFrameRef.current;

    if (!frame) return;

    try {
      frame.contentWindow?.focus();
      frame.contentWindow?.print();
    } catch (error) {
      console.error("Unable to print PDF:", error);
      window.open(files.pdf, "_blank", "noopener,noreferrer");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">

      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Resume and CV preview"
        className={`relative z-10 flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border shadow-2xl ${
          isDark
            ? "border-slate-800 bg-slate-950 text-slate-100"
            : "border-slate-300 bg-slate-100 text-slate-900"
        }`}
      >

        {/* Toolbar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5 ${
            isDark
              ? "border-slate-800 bg-slate-900/90"
              : "border-slate-200 bg-white"
          }`}
        >

          {/* Title and Toggle */}
          <div className="flex items-center gap-3">

            <div className="hidden rounded-xl border border-blue-500/20 bg-blue-500/10 p-2 text-blue-400 sm:block">
              <FileText size={18} />
            </div>

            <div className="hidden min-w-0 sm:block">
              <span className="block truncate text-sm font-bold">
                {data.name}
              </span>

              <span
                className={`block text-[11px] ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {files.fullLabel}
              </span>
            </div>

            <ResumeModeToggle
              mode={mode}
              onChange={setMode}
              isDark={isDark}
              size="sm"
              layoutId="modal-mode-pill"
            />

          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">

            {/* Download PDF */}
            <a
              key={`pdf-${mode}`}
              href={files.pdf}
              download={files.pdfName}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-sky-600 px-3 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              title={`Download ${files.fullLabel} PDF`}
            >
              <Download size={14} />
              <span>PDF</span>
            </a>

            {/* Download Word */}
            <a
              key={`word-${mode}`}
              href={files.docx}
              download={files.docxName}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-blue-700 px-3 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              title={`Download ${files.fullLabel} Word`}
            >
              <FileDown size={14} className="text-blue-200" />
              <span>Word</span>
            </a>

            {/* Print Selected PDF */}
            <button
              onClick={handlePrint}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isDark
                  ? "border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                  : "border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
              title={`Print ${files.fullLabel}`}
            >
              <Printer size={14} />
              <span className="hidden sm:inline">Print</span>
            </button>

            {/* Close */}
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close preview"
              className={`cursor-pointer rounded-xl border p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isDark
                  ? "border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white"
                  : "border-slate-300 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <X size={16} />
            </button>

          </div>
        </div>

        {/* PDF Preview */}
        <div className="min-h-0 flex-1 overflow-hidden p-3 sm:p-6">

          <iframe
            key={files.pdf}
            ref={pdfFrameRef}
            src={`${files.pdf}#toolbar=0&navpanes=0`}
            title={files.fullLabel}
            className="mx-auto h-full min-h-[650px] w-full max-w-[820px] rounded-lg border-0 bg-white"
          />

        </div>

      </div>
    </div>
  );
}
