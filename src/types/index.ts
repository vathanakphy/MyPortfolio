import React from 'react';
import { type LucideProps } from "lucide-react";

export interface NavLink {
  href: string;
  label: string;
  isPageLink?: boolean;
}

export interface TechStackItem {
  icon: React.ReactElement<LucideProps>;
  name: string;
}

export interface Project {
  title: string;
  icon: React.ReactElement<LucideProps>;
  overview: string;
  highlights: string[];
  stack: { [key: string]: string[] };
  contribution: string[];
  projectType: string;
  startDate: string; // Format: "Mon YYYY" e.g., "Jan 2024"
  endDate?: string;  // Format: "Mon YYYY" or "Present"
  academicYear?: string; // e.g., "Year 1", "Year 2"
  demo?: string;
  codeUrl?: string;
  frontendUrl?: string;
  backendUrl?: string;
  adminAccess?: { email: string; password: string };
  inProgress?: boolean;
  gameFile?: string;
  youtubeVideoId?: string;
  screenshots?: string[];
}

export interface Achievement {
  title: string;
  issuer: string;
  date: string;
  certificateUrl?: string;
}

export interface VolunteerExperience {
  role: string;
  organization: string;
  period: string;
  description: string;
  imageUrls: string[]; 
  certificateUrl?: string; 
}

export interface ContactInfo {
  icon: React.ReactElement<LucideProps>;
  text: string;
  href: string;
}

export interface EducationAchievement {
  title: string;
  description: string;
  slides: {
    url: string;
    caption: string;
  }[];
}

export interface EducationDetails {
  degree: string;
  university: string;
  period: string;
  description: string;
  certificateUrl: string;
  achievements: EducationAchievement[];
}

export interface EducationSlide {
  url: string;
  caption: string;
}

export type MilestoneType = 'award' | 'academic' | 'volunteer' | 'hackathon' | 'leadership';

export interface EducationMilestone {
  title: string;
  description: string;
  slides: EducationSlide[];
  certificateUrl?: string;
  type: MilestoneType;
}

export interface EducationStage {
  title: string;
  institution: string;
  period: string;
  milestones: EducationMilestone[];
}

export interface EducationJourney {
  mainTitle: string;
  mainDescription: string;
  stages: EducationStage[];
}

export type LearningResourceType =
  | 'slides'
  | 'report'
  | 'assignment'
  | 'lab'
  | 'presentation'
  | 'code'
  | 'certificate'
  | 'image'
  | 'video'
  | 'packet-tracer'
  | 'external';

export type LearningDisplayMode =
  | 'pdf'
  | 'google-slides'
  | 'image'
  | 'video'
  | 'youtube'
  | 'code'
  | 'external';

export interface LearningResource {
  id?: string;
  title: string;
  type: LearningResourceType;
  description?: string;
  url?: string;
  previewUrl?: string;
  displayMode?: LearningDisplayMode;
  downloadable?: boolean;
  published?: boolean;
  isPrivate?: boolean;
}

export interface LearningMemorySlide {
  url: string;
  caption: string;
}

export type LearningMemoryCategory =
  | 'Classes'
  | 'Teamwork'
  | 'Presentations'
  | 'Events'
  | 'Campus life'
  | 'Academic showcases'
  | 'Internship memories';

export interface LearningMemoryGroup {
  id: string;
  title: string;
  category: LearningMemoryCategory | string;
  description?: string;
  year?: number;
  term?: number;
  slides: LearningMemorySlide[];
}

export interface LearningAssignment {
  title: string;
  description?: string;
  resources?: LearningResource[];
}

export interface LearningRelatedProject {
  title: string;
  description?: string;
  url?: string;
  codeUrl?: string;
}

export interface LearningCourse {
  id: string;
  name: string;
  code?: string;
  isInternship?: boolean;
  description?: string;
  skills?: string[];
  technologies?: string[];
  assignments?: (string | LearningAssignment)[];
  projects?: (string | LearningRelatedProject)[];
  memories?: LearningMemorySlide[];
  resources?: LearningResource[];
}

export interface LearningTerm {
  id: string;
  termNumber: number;
  name: string;
  duration?: string;
  period?: string;
  courses: LearningCourse[];
}

export interface LearningYear {
  id: string;
  yearNumber: number;
  title: string;
  subtitle: string;
  duration?: string;
  period?: string;
  description?: string;
  terms: LearningTerm[];
}

export interface LearningInternship {
  id: string;
  title: string;
  year?: number;
  term?: number;
  period?: string;
  duration?: string;
  organization?: string;
  role?: string;
  description?: string;
  responsibilities?: string[];
  skillsDeveloped?: string[];
  technologies?: string[];
  report?: LearningResource;
  finalPresentation?: LearningResource;
  certificate?: LearningResource;
  resources?: LearningResource[];
  memories?: LearningMemorySlide[];
}

export interface LearningArchiveData {
  title: string;
  subtitle: string;
  description?: string;
  studyPeriod?: string;
  learningAreas?: string[];
  years: LearningYear[];
  internships?: LearningInternship[];
  memories?: LearningMemoryGroup[];
}
