/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FormEvent, useState } from "react";
import { Plus, X } from "lucide-react";
import { Project } from "../types";
import { isValidHttpUrl } from "../utils/url";
import ProjectCard from "./ProjectCard";

interface ProjectsSectionProps {
  projects: Project[];
  isAdmin: boolean;
  onAddProject: (project: Project) => Promise<void>;
  onDeleteProject: (id: string) => Promise<void>;
}

export default function ProjectsSection({
  projects,
  isAdmin,
  onAddProject,
  onDeleteProject,
}: ProjectsSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Web Application");
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [link, setLink] = useState("");
  const [technologies, setTechnologies] = useState("JavaScript, HTML, CSS");
  const [description, setDescription] = useState("");
  const [highlightsText, setHighlightsText] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setName("");
    setCategory("Web Application");
    setYear(String(new Date().getFullYear()));
    setLink("");
    setTechnologies("JavaScript, HTML, CSS");
    setDescription("");
    setHighlightsText("");
    setFormError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = name.trim();
    const trimmedCategory = category.trim();
    const trimmedYear = year.trim();
    const trimmedLink = link.trim();
    const trimmedDesc = description.trim();

    if (!trimmedName || !trimmedCategory || !trimmedDesc) {
      setFormError("Please fill in the project title, category, and description.");
      return;
    }

    if (!isValidHttpUrl(trimmedLink)) {
      setFormError("Please enter a valid http:// or https:// project URL.");
      return;
    }

    const techList = technologies
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 10);

    const highlights = highlightsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 8);

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: trimmedName.slice(0, 120),
      category: trimmedCategory.slice(0, 80),
      year: trimmedYear.slice(0, 20) || "2026",
      link: trimmedLink.slice(0, 500),
      description: trimmedDesc.slice(0, 1200),
      technologies: techList.length > 0 ? techList : ["Web"],
      highlights: highlights.length > 0 ? highlights : [trimmedDesc.slice(0, 240)],
      featured: projects.length === 0,
    };

    setSubmitting(true);
    try {
      await onAddProject(newProject);
      resetForm();
      setShowForm(false);
    } catch {
      setFormError("Unable to save the project right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="projects"
      className="bg-[#14090c] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#362026] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#eba294]">Selected Work</p>
            <h2
              className="mt-2 font-display text-4xl font-bold tracking-[0.01em] text-[#f5f0d6] sm:text-5xl md:text-6xl"
              style={{ textWrap: "balance" }}
            >
              Featured Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="max-w-sm text-sm text-[#d7cfbe]">
              Practical web applications built to solve real everyday goals with
              simple, responsive interfaces.
            </p>
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setFormError(null);
                  setShowForm((prev) => !prev);
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#eba294] px-4 py-2 text-xs font-semibold text-[#14090c] transition-colors hover:bg-[#f5f0d6] cursor-pointer whitespace-nowrap"
              >
                {showForm ? (
                  <>
                    <X className="h-4 w-4" />
                    Close Form
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Add Project
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {isAdmin && showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl border border-[#362026] bg-[#201115] p-6 sm:p-8"
          >
            <h3 className="font-display text-2xl font-bold text-[#f5f0d6]">
              Add a New Project
            </h3>
            {formError && (
              <p
                role="alert"
                className="mt-4 rounded-md border border-red-400/40 bg-red-950/50 px-4 py-2.5 text-sm text-red-200"
              >
                {formError}
              </p>
            )}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs text-[#d7cfbe]">
                <span>Project Title</span>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-[#362026] bg-[#14090c] px-3.5 py-2.5 text-sm text-[#f5f0d6] focus:border-[#eba294] focus:outline-none"
                />
              </label>
              <label className="space-y-1.5 text-xs text-[#d7cfbe]">
                <span>Category</span>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-md border border-[#362026] bg-[#14090c] px-3.5 py-2.5 text-sm text-[#f5f0d6] focus:border-[#eba294] focus:outline-none"
                />
              </label>
              <label className="space-y-1.5 text-xs text-[#d7cfbe]">
                <span>Project URL (https://...)</span>
                <input
                  type="url"
                  required
                  maxLength={500}
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full rounded-md border border-[#362026] bg-[#14090c] px-3.5 py-2.5 text-sm text-[#f5f0d6] focus:border-[#eba294] focus:outline-none"
                />
              </label>
              <label className="space-y-1.5 text-xs text-[#d7cfbe]">
                <span>Year</span>
                <input
                  type="text"
                  maxLength={20}
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full rounded-md border border-[#362026] bg-[#14090c] px-3.5 py-2.5 text-sm text-[#f5f0d6] focus:border-[#eba294] focus:outline-none"
                />
              </label>
              <label className="space-y-1.5 text-xs text-[#d7cfbe] sm:col-span-2">
                <span>Technologies (comma separated)</span>
                <input
                  type="text"
                  maxLength={200}
                  value={technologies}
                  onChange={(e) => setTechnologies(e.target.value)}
                  className="w-full rounded-md border border-[#362026] bg-[#14090c] px-3.5 py-2.5 text-sm text-[#f5f0d6] focus:border-[#eba294] focus:outline-none"
                />
              </label>
              <label className="space-y-1.5 text-xs text-[#d7cfbe] sm:col-span-2">
                <span>Short Description</span>
                <textarea
                  rows={3}
                  required
                  maxLength={1200}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-md border border-[#362026] bg-[#14090c] px-3.5 py-2.5 text-sm text-[#f5f0d6] focus:border-[#eba294] focus:outline-none"
                />
              </label>
              <label className="space-y-1.5 text-xs text-[#d7cfbe] sm:col-span-2">
                <span>Key Highlights (one per line, optional)</span>
                <textarea
                  rows={3}
                  maxLength={1200}
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  className="w-full rounded-md border border-[#362026] bg-[#14090c] px-3.5 py-2.5 text-sm text-[#f5f0d6] focus:border-[#eba294] focus:outline-none"
                />
              </label>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[42px] items-center rounded-md bg-[#f5f0d6] px-6 py-2 text-xs font-semibold text-[#14090c] hover:bg-[#eba294] disabled:opacity-50 cursor-pointer"
              >
                {submitting ? "Saving..." : "Save Project"}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
                className="inline-flex min-h-[42px] items-center rounded-md border border-[#362026] px-5 py-2 text-xs font-medium text-[#d7cfbe] hover:border-[#eba294] hover:text-[#f5f0d6] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.length === 0 ? (
            <div className="rounded-2xl border border-[#362026] bg-[#201115] p-10 text-center lg:col-span-2">
              <p className="text-sm text-[#d7cfbe]">
                No projects published yet.
              </p>
            </div>
          ) : (
            projects.map((project, idx) => (
              <div
                key={project.id}
                className={project.featured ? "lg:col-span-2" : ""}
              >
                <ProjectCard
                  project={project}
                  index={idx}
                  isAdmin={isAdmin}
                  onDelete={onDeleteProject}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
