import type { ResumeMode } from "../utils/resumeView";

export type { ResumeMode };

export interface ResumeFileInfo {
  label: string;
  fullLabel: string;
  pages: string;
  description: string;
  pdf: string;
  docx: string;
  pdfName: string;
  docxName: string;
}

/**
 * Files live in /public/resume/. Replace them any time, the site links to these names.
 *  - Resume: concise, 1 pages, best for job / internship applications (ATS friendly)
 *  - CV: complete, 1 pages, every project, certificate and activity
 */
export const resumeFiles: Record<ResumeMode, ResumeFileInfo> = {
  resume: {
    label: "Resume",
    fullLabel: "Resume",
    pages: "1 pages",
    description:
      "Concise and ATS-friendly. Best for internship and job applications.",
    pdf: "/resume/Farjana_Akter_Mim_Resume.pdf",
    docx: "/resume/Farjana_Akter_Mim_Resume.docx",
    pdfName: "Farjana_Akter_Mim_Resume.pdf",
    docxName: "Farjana_Akter_Mim_Resume.docx",
  },
  cv: {
    label: "CV",
    fullLabel: "Curriculum Vitae",
    pages: "1 pages",
    description:
      "Complete record of academics, all projects, certificates, workshops and references.",
    pdf: "/resume/Farjana_Akter_Mim_CV.pdf",
    docx: "/resume/Farjana_Akter_Mim_CV.docx",
    pdfName: "Farjana_Akter_Mim_CV.pdf",
    docxName: "Farjana_Akter_Mim_CV.docx",
  },
};
