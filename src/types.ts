/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  link: string;
  year: string;
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyType: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
  description: string;
}

export interface PortfolioData {
  schemaVersion?: number;
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  portfolioUrl: string;
  summary: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: Project[];
  technicalSkills: SkillGroup[];
  certifications: CertificationItem[];
  softSkills: string[];
  languages: string[];
}
