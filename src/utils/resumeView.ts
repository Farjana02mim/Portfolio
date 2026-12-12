import { ResumeData } from "../types/index";

export type ResumeMode = "resume" | "cv";

/** Projects shown on the concise Resume (the CV shows everything). */
export const RESUME_PROJECT_IDS = [
  "christie-inspired-auction-platform",
  "zap-shift",
  "art-gallery",
  "pet-adoption",
  "tuition-bd",
  "rainfall-prediction",
  "computer-graphics",
  "university-management",
];

/** Activities shown on the concise Resume (the CV shows everything). */
export const RESUME_ACTIVITY_IDS = [
  "robotics-iot-poster",
  "jstu-iupc-2025",
  "jstu-iupc-2026-top-girls",
  "july-uprising-day-2024",
  "ndf-bd-debate-2025",
  "jstu-seminar-2026-competitive-programming",
  "grameenphone-academy-genai-prompt-engineering-2026",
  "begum-khaleda-zia-5km-marathon-2026",
];

export interface ProjectView {
  key: string;
  name: string;
  technologies: string[];
  bullets: string[];
  liveUrl?: string;
  clientUrl?: string;
  serverUrl?: string;
  repoUrl?: string;
}

export interface CertificationView {
  key: string;
  name: string;
  issuer?: string;
  date?: string;
  description?: string;
}

export interface ActivityView {
  key: string;
  title: string;
  organization?: string;
  date?: string;
  description?: string;
}

export interface ActivityGroup {
  title: string;
  items: ActivityView[];
}

export interface SkillRow {
  label: string;
  items: string[];
}

export interface ResumeView {
  mode: ResumeMode;
  skillRows: SkillRow[];
  projects: ProjectView[];
  certifications: CertificationView[];
  activityGroups: ActivityGroup[];
  coursework: string[];
  showReferences: boolean;
  showCurrentlyLearning: boolean;
}

/** First sentence of a long description, capped in length (cut at a natural break, no "…"). */
export function shortText(text: string | undefined, max = 190): string | undefined {
  if (!text) return undefined;
  const clean = text.replace(/\s+/g, " ").trim();
  const firstSentence = clean.split(/(?<=[.!?])\s+/)[0] || clean;
  if (firstSentence.length <= max) return firstSentence;
  const cut = firstSentence.slice(0, max);
  const breakAt = Math.max(cut.lastIndexOf(", "), cut.lastIndexOf(" "));
  const base = (breakAt > max * 0.6 ? cut.slice(0, breakAt) : cut).replace(/[,;:\s]+$/, "");
  return base + ".";
}

/** Removes noisy suffixes such as "— Certificate of Participation" from titles. */
export function cleanTitle(title: string): string {
  return title
    .replace(/\s+—\s+Certificate of Participation$/i, "")
    .replace(/\s+—\s+Participation Certificate$/i, " — Participation");
}

const unique = (arr: string[]) => Array.from(new Set(arr));

function toProjectView(p: ResumeData["projects"][number], maxBullets?: number): ProjectView {
  const bullets =
    p.bulletPoints && p.bulletPoints.length > 0 ? p.bulletPoints : [p.description];
  return {
    key: p.id || p.name,
    name: p.name,
    technologies: p.technologies,
    bullets: maxBullets ? bullets.slice(0, maxBullets) : bullets,
    liveUrl: p.liveUrl || undefined,
    clientUrl: p.githubClientUrl || undefined,
    serverUrl: p.githubServerUrl || undefined,
    repoUrl:
      !p.githubClientUrl && !p.githubServerUrl ? p.githubUrl || undefined : undefined,
  };
}

const ACTIVITY_GROUP_BY_CATEGORY: Record<string, string> = {
  "Programming Contest": "Competitions & Presentations",
  "Conference Presentation": "Competitions & Presentations",
  "Media & Culture": "Competitions & Presentations",
  "Public Speaking": "Competitions & Presentations",
  "Technical Workshop": "Workshops, Seminars & Webinars",
  Workshop: "Workshops, Seminars & Webinars",
  Seminar: "Workshops, Seminars & Webinars",
  Webinar: "Workshops, Seminars & Webinars",
  Course: "Online Courses",
  Sports: "Sports & Community",
};

const GROUP_ORDER = [
  "Competitions & Presentations",
  "Workshops, Seminars & Webinars",
  "Online Courses",
  "Sports & Community",
  "Other Activities",
];

export function getResumeView(data: ResumeData, mode: ResumeMode): ResumeView {
  const isCv = mode === "cv";
  const s = data.skills;

  // ---------- Skills ----------
  const skillRows: SkillRow[] = isCv
    ? [
        { label: "Programming Languages", items: s.programming },
        { label: "Frontend Development", items: s.frontend },
        { label: "Backend & Databases", items: s.backend },
        { label: "Machine Learning & Data", items: s.machineLearning },
        { label: "Tools & Platforms", items: s.tools },
        { label: "Core CS & Specialized Areas", items: s.otherAreas },
      ]
    : [
        { label: "Languages", items: s.programming },
        { label: "Web Development", items: unique([...s.frontend, ...s.backend]) },
        { label: "Machine Learning & Data", items: s.machineLearning },
        { label: "Tools", items: s.tools },
        { label: "Core CS & Embedded", items: s.otherAreas },
      ];

  // ---------- Projects ----------
  let projects: ProjectView[];
  if (isCv) {
    projects = data.projects.map((p) => toProjectView(p));
  } else {
    projects = RESUME_PROJECT_IDS.map((id) => data.projects.find((p) => p.id === id))
      .filter((p): p is ResumeData["projects"][number] => Boolean(p))
      .map((p) => toProjectView(p, 2));

    const embedded = data.projects.filter((p) => p.category === "embedded");
    if (embedded.length > 0) {
      projects.push({
        key: "embedded-group",
        name: "Arduino & Embedded Systems Projects",
        technologies: ["Arduino", "C++", "Assembly Language", "Digital Electronics"],
        bullets: [
          "Built Arduino-based hardware projects including an obstacle-avoiding robot, stepper motor controller, seven-segment display, logic gates, LDR light sensor, and traffic-light controller.",
          "Wrote assembly language programs covering arithmetic, loops, conditionals, and I/O to understand processor-level instruction flow.",
        ],
        repoUrl: data.github,
      });
    }
  }

  // ---------- Certifications ----------
  const certifications: CertificationView[] = data.certifications.map((c, i) => ({
    key: `${c.name}-${i}`,
    name: c.name,
    issuer: c.issuer,
    date: c.date,
    description: isCv ? shortText(c.description, 240) : undefined,
  }));

  // ---------- Activities ----------
  const toActivity = (a: ResumeData["extraCurricular"][number]): ActivityView => ({
    key: a.id,
    title: cleanTitle(a.title),
    organization: a.organization,
    date: a.date,
    description: isCv ? shortText(a.description, 230) : undefined,
  });

  let activityGroups: ActivityGroup[];
  if (isCv) {
    const map = new Map<string, ActivityView[]>();
    data.extraCurricular.forEach((a) => {
      const g = ACTIVITY_GROUP_BY_CATEGORY[a.category] || "Other Activities";
      if (!map.has(g)) map.set(g, []);
      map.get(g)!.push(toActivity(a));
    });
    activityGroups = GROUP_ORDER.filter((g) => map.has(g)).map((g) => ({
      title: g,
      items: map.get(g)!,
    }));
  } else {
    const items = RESUME_ACTIVITY_IDS.map((id) =>
      data.extraCurricular.find((a) => a.id === id)
    )
      .filter((a): a is ResumeData["extraCurricular"][number] => Boolean(a))
      .map(toActivity);
    activityGroups = [{ title: "", items }];
  }

  return {
    mode,
    skillRows,
    projects,
    certifications,
    activityGroups,
    coursework: isCv ? data.coursework : data.coursework.slice(0, 9),
    showReferences: isCv,
    showCurrentlyLearning: isCv,
  };
}
