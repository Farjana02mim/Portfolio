import { motion } from "motion/react";
import { resumeFiles, ResumeMode } from "../data/resumeFiles";

interface ResumeModeToggleProps {
  mode: ResumeMode;
  onChange: (mode: ResumeMode) => void;
  isDark?: boolean;
  /** Needed when two toggles are on screen at once so their animations do not clash. */
  layoutId?: string;
  size?: "sm" | "md";
}

const MODES: ResumeMode[] = ["resume", "cv"];

export function ResumeModeToggle({
  mode,
  onChange,
  isDark = true,
  layoutId = "resume-mode-pill",
  size = "md",
}: ResumeModeToggleProps) {
  return (
    <div
      role="tablist"
      aria-label="Choose document type"
      className={`inline-flex items-center rounded-full border p-1 ${
        isDark
          ? "border-slate-800 bg-slate-900/70"
          : "border-slate-200 bg-slate-100"
      }`}
    >
      {MODES.map((m) => {
        const active = mode === m;
        return (
          <button
            key={m}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(m)}
            className={`relative rounded-full font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer ${
              size === "sm" ? "px-3.5 py-1 text-xs" : "px-5 py-1.5 text-sm"
            } ${
              active
                ? "text-white"
                : isDark
                  ? "text-slate-400 hover:text-slate-200"
                  : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-600/30"
              />
            )}
            <span className="relative z-10">
              {resumeFiles[m].label}
              <span
                className={`ml-1.5 text-[10px] font-medium ${
                  active ? "text-blue-100" : "opacity-70"
                }`}
              >
                {resumeFiles[m].pages}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
