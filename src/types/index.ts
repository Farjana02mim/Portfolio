// ============================================================
// PORTFOLIO TYPES
// ============================================================

export interface Project {
  id: string;
  title: string;
  category: 'web' | 'ml' | 'graphics' | 'academic' | 'other';
  categoryLabel: string;
  description: string;
  longDescription: string;
  technologies: string[];
  github?: string;
  githubClient?: string;
  githubServer?: string;
  liveDemo?: string;
  featured?: boolean;
  highlights?: string[];
  badge?: string;
}

export interface SkillItem {
  name: string;
  level: 'Proficient' | 'Developing' | 'Currently Learning' | 'Familiar' | 'Advanced';
  tag: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  skills: SkillItem[];
}

export interface MLConcept {
  name: string;
  category: 'Supervised' | 'Evaluation' | 'Pipeline' | 'Algorithms';
  description: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  period: string;
  category: string;
  description: string;
  skills: string[];
  icon: string;
}

export interface SemesterGrade {
  id: string;
  semester: string;
  shortName: string;
  gpa: number;
  maxGpa: number;
  year: string;
  term: string;
  achievement?: string;
  percentage: number;
  status: 'Completed' | 'Ongoing' | 'Upcoming';
  trend: 'steady' | 'up' | 'down' | 'peak';
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  cgpa?: string;
  location?: string;
  status: string;
  semesterGrades?: SemesterGrade[];
  coursework: string[];
  highlights: string[];
  academicAchievements?: {
    id: string;
    title: string;
    year: string;
    position: string;
    award: string;
    description: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  credentialUrl?: string;
  verified?: boolean;
  skills?: string[];
  isPlaceholder?: boolean;
  image?: string;
}

// Shared by the portfolio (achievementsData) and the resume (extraCurricular)
export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  organization?: string;
  date: string;
  description: string;
  icon: string;
  isPlaceholder: boolean;
  image?: string;
}

export interface DeveloperProfile {
  id: string;
  platform: string;
  username: string;
  url: string;
  description: string;
  icon: string;
  accentColor: string;
  stats?: string;
}

export interface GitHubRepo {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  url: string;
  topics: string[];
  updatedAt: string;
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
  icon: string;
}

export type GalleryCategory =
  | 'certificates'
  | 'batchmates'
  | 'department'
  | 'memories'
  | 'events'
  | 'campus'
  | 'milestones';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  categoryLabel: string;
  date: string;
  location?: string;
  image?: string;
  highlightBadge?: string;
  fit?: 'contain' | 'cover';
  /** Shown first in "All" and in the "Best Picks" tab */
  featured?: boolean;
}

// ============================================================
// RESUME TYPES
// ============================================================

export interface ResumeProject {
  id?: string;
  name: string;
  category?: 'web' | 'ml' | 'graphics' | 'system' | 'other';
  description: string;
  bulletPoints?: string[];
  technologies: string[];
  githubUrl?: string;
  githubClientUrl?: string;
  githubServerUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface AcademicAchievement {
  id?: string;
  title: string;
  year?: string;
  position?: string;
  award?: string;
  description: string;
  date?: string;
  organization?: string;
  image?: string;
}

export interface Certification {
  name: string;
  issuer?: string;
  date?: string;
  url?: string;
  description?: string;
  image?: string;
}

export interface EducationData {
  degree: string;
  department: string;
  institution: string;
  cgpa: string;
  period: string;
  location?: string;
  semesterBreakdown?: Array<{
    semester: string;
    gpa: string;
  }>;
}

export interface ReferenceItem {
  name: string;
  title: string;
  institution: string;
  email?: string;
  phone?: string;
}

export interface ResumeData {
  name: string;
  title: string;
  subtitle?: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  linkedinUsername: string;
  portfolioUrl?: string;
  pdfPath: string;
  hasPdf: boolean;
  photoUrl?: string;
  showPhoto: boolean;
  education: EducationData;
  academicAchievements: AcademicAchievement[];
  skills: {
    programming: string[];
    frontend: string[];
    backend: string[];
    machineLearning: string[];
    tools: string[];
    otherAreas: string[];
  };
  projects: ResumeProject[];
  coursework: string[];
  certifications: Certification[];
  extraCurricular: AchievementItem[];
  references: ReferenceItem[];
  currentlyLearning: string[];
  certificationsNote?: string;
  experienceNote?: string;
}

export type ResumeTheme = 'classic' | 'navy' | 'emerald' | 'monochrome' | 'slate';
export type PageLayoutMode = 'fit-1page' | 'standard-2page';
