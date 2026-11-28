export interface Project {
  title: string;
  description: string;
  techStack: readonly string[];
  githubUrl: string;
  liveUrl: string;
}

export interface ExperienceHighlight {
  label: string;
  detail: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  badge?: string;
  summary?: string;
  highlights: readonly ExperienceHighlight[];
  techStack: readonly string[];
}

export interface LeadershipItem {
  organization: string;
  role: string;
  period: string;
  description: string;
}

export interface ResearchItem {
  title: string;
  venue: string;
  status: string;
  summary: string;
  metrics: readonly { value: string; label: string }[];
  tags: readonly string[];
  githubUrl?: string;
}

export interface CodingProfileStats {
  [key: string]: string;
}

export interface NavItem {
  id: string;
  label: string;
}
