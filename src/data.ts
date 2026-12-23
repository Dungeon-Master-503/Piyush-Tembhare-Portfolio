/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortfolioData } from "./types";

export const LEGACY_PROJECT_IDS = new Set(["the-kitchen", "cafe-eden", "legacy-1", "legacy-2"]);
export const LEGACY_PROJECT_NAMES = new Set([
  "the kitchen",
  "the kitchen café",
  "the kitchen cafe",
  "cafe eden",
  "café eden",
  "cafe eden tumsar",
  "café eden tumsar",
]);

export const initialPortfolioData: PortfolioData = {
  schemaVersion: 2,
  name: "Piyush Rajendra Tembhare",
  title: "Aspiring Generative AI Engineer | B.Tech AI & ML Student",
  location: "Pune, Maharashtra, India",
  phone: "+91 9404631699",
  email: "ptembhare503@gmail.com",
  linkedin: "https://www.linkedin.com/in/piyush-tembhare",
  portfolioUrl: "https://piyush-tembhare-portfolio.vercel.app/",
  summary:
    "First-year B.Tech student specializing in Artificial Intelligence and Machine Learning, with a strong interest in Generative AI. Skilled in JavaScript, HTML, CSS, video editing, and logo design. Experienced in building web projects and managing social media content. Eager to develop practical AI skills and contribute to innovative projects.",
  education: [
    {
      id: "edu-btech",
      degree: "Bachelor of Technology – Artificial Intelligence and Machine Learning",
      institution: "Navsahyadri College of Engineering, Pune",
      period: "First Year | Academic Year 2026–2027",
    },
    {
      id: "edu-hsc",
      degree: "Higher Secondary Education (12th Grade)",
      institution: "Completed",
      period: "Completed",
    },
  ],
  experience: [
    {
      id: "exp-regacore",
      role: "Social Media and Video Editing Intern",
      company: "Regacore",
      companyType: "Startup",
      highlights: [
        "Managed social media content and supported the startup’s online presence.",
        "Edited videos for social media and digital content.",
        "Contributed creative ideas for engaging visual content.",
      ],
    },
  ],
  projects: [
    {
      id: "momentum-habit-tracker",
      name: "Momentum – Habit Tracker",
      category: "Web Application",
      description:
        "A web-based habit tracker built to help users monitor daily goals and review monthly progress.",
      highlights: [
        "Developed a web-based habit tracker to help users monitor daily goals.",
        "Implemented application logic using JavaScript.",
        "Designed the interface and page structure using HTML and CSS.",
        "Added monthly reporting to help users review their progress.",
      ],
      technologies: ["JavaScript", "HTML", "CSS"],
      link: "https://momentum.us.cc",
      year: "2026",
      featured: true,
    },
  ],
  technicalSkills: [
    {
      id: "skill-programming",
      category: "Programming",
      items: ["JavaScript"],
      description:
        "Writing interactive client-side application logic and building functional browser tools from the ground up.",
    },
    {
      id: "skill-web",
      category: "Web Development",
      items: ["HTML", "CSS"],
      description:
        "Structuring clean, semantic pages and responsive layouts focused on clarity, hierarchy, and readability.",
    },
    {
      id: "skill-design",
      category: "Creative Design",
      items: ["Logo Design", "Video Editing"],
      description:
        "Crafting distinctive visual identities and editing crisp digital videos tailored for online audiences.",
    },
    {
      id: "skill-other",
      category: "Other",
      items: ["Social Media Management"],
      description:
        "Planning and supporting engaging content calendars to strengthen startup visibility and audience connection.",
    },
  ],
  certifications: [
    {
      id: "cert-ibm",
      title: "Python for Data Science & AI: Hands-On Development",
      issuer: "IBM",
      status: "Completed",
    },
  ],
  softSkills: ["Creativity", "Open-mindedness", "Intercultural Fluency"],
  languages: ["English", "Hindi"],
};
