
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FileText,
  Download,
  Eye,
  ExternalLink,
  Sparkles,
  FileDown,
  Maximize2,
  GraduationCap,
  FolderGit2,
  Award,
  Trophy,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { ResumeData } from "../types";
import { resumeData as defaultResumeData } from "../data/resumeData";
import { resumeFiles, ResumeMode } from "../data/resumeFiles";
import { ResumeModeToggle } from "./ResumeModeToggle";
import { LinkedinIcon } from "./BrandIcons";

interface ResumeSectionProps {
  isDark?: boolean;
  onOpenModal?: (mode?: ResumeMode) => void;
  data?: ResumeData;
}

export function ResumeSection({
  isDark = true,
  onOpenModal,
  data = defaultResumeData,
}: ResumeSectionProps) {
  const [mode, setMode] = useState<ResumeMode>("resume");

  // Get the selected PDF and Word files.
  const files = resumeFiles[mode];

  // Open selected PDF.
  const handleView = () => {
    if (onOpenModal) {
      onOpenModal(mode);
    } else {
      window.open(files.pdf, "_blank", "noopener,noreferrer");
    }
  };

  const card = isDark
    ? "bg-slate-950/80 border-slate-800/90 shadow-xl shadow-black/30"
    : "bg-white border-slate-200 shadow-lg";

  const muted = isDark ? "text-slate-400" : "text-slate-500";

  // Statistics
  const stats = useMemo(
    () => [
      {
        icon: GraduationCap,
        value: data.education.cgpa.split("/")[0].trim(),
        label: "CGPA",
      },
      {
        icon: Award,
        value: String(data.academicAchievements.length),
        label: "Merit Scholarships",
      },
      {
        icon: FolderGit2,
        value: String(data.projects.length),
        label: "Projects",
      },
      {
        icon: ShieldCheck,
        value: String(data.certifications.length),
        label: "Certifications",
      },
      {
        icon: Trophy,
        value: String(data.extraCurricular.length),
        label: "Activities",
      },
    ],
    [data]
  );

  return (
    <section
      id="resume"
      className={`relative scroll-mt-16 overflow-hidden py-16 sm:py-24 ${
        isDark ? "text-slate-100" : "text-slate-900"
      }`}
    >
      {/* Ambient light */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ===== HEADING ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-3xl space-y-3 text-center"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-400 backdrop-blur-md">
            <FileText size={13} />
            <span>Resume &amp; CV</span>
          </div>

          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            My Resume &amp; CV
          </h2>

          <p
            className={`text-sm leading-relaxed sm:text-base ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Choose the concise Resume for applications, or the complete CV
            with every project, certificate and activity. Both are available
            in PDF and Word.
          </p>
        </motion.div>

        {/* ===== STATS ===== */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className={`flex items-center gap-3 rounded-2xl border p-3.5 backdrop-blur-xl ${card}`}
            >
              <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-2 text-blue-400">
                <s.icon size={16} />
              </div>

              <div className="min-w-0">
                <div className="font-display text-lg font-bold leading-none">
                  {s.value}
                </div>

                <div className={`mt-1 truncate text-[11px] ${muted}`}>
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* ===== MODE SWITCH ===== */}
        <div className="mb-5 flex justify-center">
          <ResumeModeToggle
            mode={mode}
            onChange={setMode}
            isDark={isDark}
            layoutId="section-mode-pill"
          />
        </div>

        {/* ===== DOWNLOAD CARD ===== */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 max-w-4xl"
        >
          <div
            className={`flex flex-col items-stretch justify-between gap-5 rounded-2xl border p-4 backdrop-blur-xl sm:flex-row sm:items-center sm:p-5 ${card}`}
          >
            <div className="flex items-center gap-3.5 text-left">
              <div className="shrink-0 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400">
                <FileText size={22} />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-sm font-bold sm:text-base">
                      {files.fullLabel}
                    </h3>

                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                      <CheckCircle2 size={10} />
                      ATS-Ready
                    </span>
                  </div>

                  <p className={`mt-0.5 max-w-md text-xs ${muted}`}>
                    {files.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">

              {/* View */}
              <button
                id="resume-view-btn"
                onClick={handleView}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:flex-initial sm:text-sm"
              >
                <Eye size={14} />
                <span>View</span>
              </button>

              {/* PDF Download */}
              <a
                id="resume-download-pdf-btn"
                key={`pdf-${mode}`}
                href={files.pdf}
                download={files.pdfName}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:flex-initial sm:text-sm"
              >
                <Download size={14} />
                <span>PDF</span>
              </a>

              {/* Word Download */}
              <a
                id="resume-download-docx-btn"
                key={`word-${mode}`}
                href={files.docx}
                download={files.docxName}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:flex-initial sm:text-sm ${
                  isDark
                    ? "border-slate-700 bg-slate-900/70 text-slate-200 hover:border-slate-600 hover:text-white"
                    : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <FileDown size={14} className="text-blue-400" />
                <span>Word</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* ===== PDF PREVIEW ===== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl"
        >
          <div className="relative rounded-3xl border border-slate-200/80 bg-gradient-to-b from-slate-300/30 via-slate-400/20 to-slate-500/20 p-3 shadow-2xl backdrop-blur-xl sm:p-4 dark:border-slate-800/80 dark:from-slate-800/60 dark:via-slate-900/60 dark:to-slate-950/60">

            {/* PDF Toolbar */}
            <div className="mb-3 flex items-center justify-between border-b border-slate-300/50 px-3 py-2 pb-3 font-mono text-xs text-slate-400 dark:border-slate-800/70">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />

                <AnimatePresence mode="wait">
                  <motion.span
                    key={mode}
                    initial={{ opacity: 0, x: 5 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -5 }}
                    className="ml-2 hidden font-medium sm:inline"
                  >
                    {files.pdfName}
                  </motion.span>
                </AnimatePresence>
              </div>

              <button
                onClick={handleView}
                aria-label="Open fullscreen PDF preview"
                className="flex cursor-pointer items-center gap-1 text-[11px] transition-colors hover:text-blue-400"
              >
                <Maximize2 size={12} />
                <span>Fullscreen</span>
              </button>
            </div>

            {/* Actual PDF Preview */}
            <AnimatePresence mode="wait">
              <motion.div
                key={files.pdf}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden rounded-xl bg-white"
              >
                <iframe
                  src={`${files.pdf}#toolbar=0&navpanes=0`}
                  title={files.fullLabel}
                  className="block h-[750px] w-full border-0 bg-white sm:h-[950px]"
                  loading="lazy"
                />
              </motion.div>
            </AnimatePresence>

          </div>
        </motion.div>

        {/* ===== CTA ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className={`mx-auto mt-12 max-w-3xl space-y-4 rounded-3xl border p-6 text-center backdrop-blur-xl sm:p-8 ${card}`}
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <Sparkles size={12} />
            <span>Connect &amp; Explore</span>
          </div>

          <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Want to collaborate or discuss an opportunity?
          </h3>

          <p
            className={`mx-auto max-w-xl text-xs leading-relaxed sm:text-sm ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Download the Resume or CV, browse my code on GitHub, or connect
            with me on LinkedIn. I am open to internships and project collaborations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">

            {/* Download Resume */}
            <a
              href={resumeFiles.resume.pdf}
              download={resumeFiles.resume.pdfName}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-xs font-semibold text-white shadow-md shadow-blue-600/25 transition-all hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm"
            >
              <Download size={15} />
              <span>Download Resume</span>
            </a>

            {/* Download CV */}
            <a
              href={resumeFiles.cv.pdf}
              download={resumeFiles.cv.pdfName}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-6 py-3 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm ${
                isDark
                  ? "border-slate-800 bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white"
                  : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
              }`}
            >
              <FileText size={15} className="text-blue-400" />
              <span>Download CV</span>
            </a>

            {/* LinkedIn */}
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Farjana Akter Mim on LinkedIn (opens in new tab)"
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-6 py-3 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm ${
                isDark
                  ? "border-slate-800 bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white"
                  : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
              }`}
            >
              <LinkedinIcon size={15} className="text-blue-400" />
              <span>LinkedIn</span>
              <ExternalLink size={13} className="text-slate-400" />
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
