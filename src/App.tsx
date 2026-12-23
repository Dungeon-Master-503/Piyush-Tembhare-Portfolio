/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { Lock, Menu, X } from "lucide-react";
import {
  auth,
  db,
  handleFirestoreError,
  isAuthorizedAdmin,
  OperationType,
} from "./firebase";
import {
  initialPortfolioData,
  LEGACY_PROJECT_IDS,
  LEGACY_PROJECT_NAMES,
} from "./data";
import { PortfolioData, Project } from "./types";
import { safeExternalUrl } from "./utils/url";
import HeroSection from "./components/HeroSection";
import MarqueeDivider from "./components/MarqueeDivider";
import ProjectsSection from "./components/ProjectsSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ContactSection from "./components/ContactSection";
import AdminModal from "./components/AdminModal";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function normalizeProject(raw: unknown, index: number): Project | null {
  if (!raw || typeof raw !== "object") return null;
  const p = raw as Record<string, unknown>;

  const name = asString(p.name, asString(p.title)).trim();
  const id = asString(p.id, `proj-${index}`).trim();

  if (
    LEGACY_PROJECT_IDS.has(id.toLowerCase()) ||
    LEGACY_PROJECT_NAMES.has(name.toLowerCase())
  ) {
    return null;
  }

  if (!name) return null;

  const link = asString(p.link, asString(p.url, asString(p.liveUrl, asString(p.href)))).trim();
  const description = asString(p.description, asString(p.summary)).trim();
  const category = asString(p.category, "Web Application").trim() || "Web Application";
  const year = asString(p.year, "2026").trim() || "2026";
  const highlights = asStringArray(p.highlights ?? p.features);
  const technologies = asStringArray(p.technologies ?? p.techStack ?? p.tags);

  return {
    id: id || `proj-${index}`,
    name,
    category,
    description,
    highlights,
    technologies: technologies.length > 0 ? technologies : ["Web"],
    link,
    year,
    featured: typeof p.featured === "boolean" ? p.featured : index === 0,
  };
}

function normalizePortfolio(raw: Record<string, unknown>): PortfolioData {
  const incomingProjects = Array.isArray(raw.projects) ? raw.projects : [];
  const normalizedProjects = incomingProjects
    .map((proj, idx) => normalizeProject(proj, idx))
    .filter((proj): proj is Project => proj !== null);

  if (raw.schemaVersion !== 2) {
    return {
      ...initialPortfolioData,
      projects:
        normalizedProjects.length > 0
          ? normalizedProjects
          : initialPortfolioData.projects,
    };
  }

  const education = Array.isArray(raw.education)
    ? raw.education
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
        .map((item, idx) => ({
          id: asString(item.id, `edu-${idx}`),
          degree: asString(item.degree),
          institution: asString(item.institution),
          period: asString(item.period),
        }))
        .filter((item) => item.degree.trim().length > 0)
    : [];

  const experience = Array.isArray(raw.experience)
    ? raw.experience
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
        .map((item, idx) => ({
          id: asString(item.id, `exp-${idx}`),
          role: asString(item.role),
          company: asString(item.company),
          companyType: asString(item.companyType),
          highlights: asStringArray(item.highlights),
        }))
        .filter((item) => item.role.trim().length > 0)
    : [];

  const technicalSkills = Array.isArray(raw.technicalSkills)
    ? raw.technicalSkills
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
        .map((item, idx) => ({
          id: asString(item.id, `skill-${idx}`),
          category: asString(item.category),
          items: asStringArray(item.items),
          description: asString(item.description),
        }))
        .filter((item) => item.category.trim().length > 0)
    : [];

  const certifications = Array.isArray(raw.certifications)
    ? raw.certifications
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
        .map((item, idx) => ({
          id: asString(item.id, `cert-${idx}`),
          title: asString(item.title),
          issuer: asString(item.issuer),
          status: asString(item.status),
        }))
        .filter((item) => item.title.trim().length > 0)
    : [];

  const softSkills = asStringArray(raw.softSkills);
  const languages = asStringArray(raw.languages);

  return {
    ...initialPortfolioData,
    name: asString(raw.name, initialPortfolioData.name) || initialPortfolioData.name,
    title: asString(raw.title, initialPortfolioData.title) || initialPortfolioData.title,
    location: asString(raw.location, initialPortfolioData.location) || initialPortfolioData.location,
    phone: asString(raw.phone, initialPortfolioData.phone) || initialPortfolioData.phone,
    email: asString(raw.email, initialPortfolioData.email) || initialPortfolioData.email,
    linkedin: asString(raw.linkedin, initialPortfolioData.linkedin) || initialPortfolioData.linkedin,
    portfolioUrl: asString(raw.portfolioUrl, initialPortfolioData.portfolioUrl) || initialPortfolioData.portfolioUrl,
    summary: asString(raw.summary, initialPortfolioData.summary) || initialPortfolioData.summary,
    projects:
      normalizedProjects.length > 0
        ? normalizedProjects
        : initialPortfolioData.projects,
    education: education.length > 0 ? education : initialPortfolioData.education,
    experience: experience.length > 0 ? experience : initialPortfolioData.experience,
    technicalSkills:
      technicalSkills.length > 0 ? technicalSkills : initialPortfolioData.technicalSkills,
    certifications:
      certifications.length > 0 ? certifications : initialPortfolioData.certifications,
    softSkills: softSkills.length > 0 ? softSkills : initialPortfolioData.softSkills,
    languages: languages.length > 0 ? languages : initialPortfolioData.languages,
  };
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(initialPortfolioData);
  const [user, setUser] = useState<User | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const isAdmin = isAuthorizedAdmin(user?.email, user?.emailVerified);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const portfolioRef = doc(db, "portfolio", "data");
    const unsubscribe = onSnapshot(
      portfolioRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          setData(initialPortfolioData);
          return;
        }
        const raw = snapshot.data() as Record<string, unknown>;
        setData(normalizePortfolio(raw));
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.GET, "portfolio/data");
        } catch {
          // Structured context already logged; fall back to local defaults
        }
      }
    );
    return () => unsubscribe();
  }, []);

  const persistUpdate = async (next: PortfolioData) => {
    if (!isAdmin) return;
    const previous = data;
    setSaveError(null);
    setData(next);
    try {
      await setDoc(doc(db, "portfolio", "data"), {
        schemaVersion: 2,
        name: next.name,
        title: next.title,
        location: next.location,
        phone: next.phone,
        email: next.email,
        linkedin: next.linkedin,
        portfolioUrl: next.portfolioUrl,
        summary: next.summary,
        education: next.education,
        experience: next.experience,
        projects: next.projects,
        technicalSkills: next.technicalSkills,
        certifications: next.certifications,
        softSkills: next.softSkills,
        languages: next.languages,
      });
    } catch (error) {
      setData(previous);
      setSaveError("Changes could not be saved. Please check your connection and try again.");
      try {
        handleFirestoreError(error, OperationType.UPDATE, "portfolio/data");
      } catch {
        // Error already logged
      }
      throw error;
    }
  };

  const handleUpdateName = async (name: string) => {
    await persistUpdate({ ...data, name });
  };

  const handleUpdateSummary = async (summary: string) => {
    await persistUpdate({ ...data, summary });
  };

  const handleAddProject = async (project: Project) => {
    await persistUpdate({
      ...data,
      projects: [project, ...data.projects],
    });
  };

  const handleDeleteProject = async (id: string) => {
    await persistUpdate({
      ...data,
      projects: data.projects.filter((proj) => proj.id !== id),
    });
  };

  const linkedinHref = safeExternalUrl(data.linkedin);
  const portfolioHref = safeExternalUrl(data.portfolioUrl);

  return (
    <div className="min-h-screen bg-[#14090c] text-[#f5f0d6]">
      <header className="sticky top-0 z-40 border-b border-[#362026] bg-[#14090c]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-[0.04em] text-[#f5f0d6] uppercase whitespace-nowrap shrink-0 hover:text-[#eba294] transition-colors"
          >
            Piyush Tembhare
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#d7cfbe]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#eba294] whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex min-h-[38px] items-center rounded-md bg-[#f5f0d6] px-4 py-2 text-xs font-semibold text-[#14090c] transition-colors hover:bg-[#eba294] whitespace-nowrap shrink-0"
            >
              Get in Touch
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#362026] text-[#f5f0d6] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#362026] bg-[#14090c] px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 text-sm font-medium text-[#f5f0d6] hover:text-[#eba294]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {saveError && (
        <div
          role="alert"
          className="border-b border-red-400/30 bg-red-950/90 px-5 py-3 text-center text-xs font-medium text-red-100"
        >
          {saveError}
          <button
            type="button"
            onClick={() => setSaveError(null)}
            className="ml-3 underline hover:text-white cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <main>
        <HeroSection
          data={data}
          isAdmin={isAdmin}
          onUpdateName={handleUpdateName}
        />

        <MarqueeDivider
          variant="blush"
          items={[
            "Generative AI",
            "B.Tech AI & ML",
            "JavaScript",
            "HTML & CSS",
            "Video Editing",
            "Logo Design",
          ]}
        />

        <ProjectsSection
          projects={data.projects}
          isAdmin={isAdmin}
          onAddProject={handleAddProject}
          onDeleteProject={handleDeleteProject}
        />

        <AboutSection
          data={data}
          isAdmin={isAdmin}
          onUpdateSummary={handleUpdateSummary}
        />

        <SkillsSection data={data} />

        <ContactSection data={data} />
      </main>

      <footer className="border-t border-[#362026] bg-[#14090c] py-8 text-xs text-[#d7cfbe]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <p>
            © {new Date().getFullYear()} {data.name}. {data.location}.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {linkedinHref !== "#" && (
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#eba294] transition-colors"
              >
                LinkedIn
              </a>
            )}
            {portfolioHref !== "#" && (
              <a
                href={portfolioHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#eba294] transition-colors"
              >
                Portfolio
              </a>
            )}
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#d7cfbe] hover:text-[#eba294] transition-colors cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" />
              {isAdmin ? "Owner Inbox" : "Owner"}
            </button>
          </div>
        </div>
      </footer>

      <AdminModal
        isOpen={adminOpen}
        isAdmin={isAdmin}
        userEmail={user?.email ?? null}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
}
