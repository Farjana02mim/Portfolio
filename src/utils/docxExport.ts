import { ResumeData } from '../types';
import { resumeFiles, ResumeMode } from '../data/resumeFiles';

/**
 * Downloads the real Word (.docx) file from /public/resume/.
 *
 * Kept with the same name so any old code that still calls
 * exportResumeToDocx(data) keeps working. The first argument is ignored now,
 * because the .docx files are pre-built (Resume = 1 pages, CV = 1 pages).
 */
export async function exportResumeToDocx(
  _data?: ResumeData,
  mode: ResumeMode = 'resume'
): Promise<void> {
  const file = resumeFiles[mode];
  const link = document.createElement('a');
  link.href = file.docx;
  link.download = file.docxName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/** Convenience helper for the full CV. */
export function exportCvToDocx(): Promise<void> {
  return exportResumeToDocx(undefined, 'cv');
}
