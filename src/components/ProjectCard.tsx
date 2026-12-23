/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ArrowUpRight, Check, Trash2 } from "lucide-react";
import { Project } from "../types";
import { safeExternalUrl } from "../utils/url";

interface ProjectCardProps {
  project: Project;
  index: number;
  isAdmin: boolean;
  onDelete: (id: string) => Promise<void>;
}

const HABIT_DAYS = [
  true, true, true, false, true, true, true,
  true, false, true, true, true, true, false,
  true, true, true, true, false, true, true,
  true, true, true, true, true, false, true,
];

export default function ProjectCard({
  project,
  index,
  isAdmin,
  onDelete,
}: ProjectCardProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const isLight = index % 2 === 0;
  const rawLink = typeof project.link === "string" ? project.link : "";
  const href = safeExternalUrl(rawLink);
  const highlights = Array.isArray(project.highlights) ? project.highlights : [];
  const technologies = Array.isArray(project.technologies) ? project.technologies : [];
  const displayIndex = String(index + 1).padStart(2, "0");
  const isMomentum = project.id === "momentum-habit-tracker";

  const surfaceClass = isLight
    ? "bg-[#f5f0d6] text-[#1a0c10] border-[#1a0c10]/10"
    : "bg-[#201115] text-[#f5f0d6] border-[#362026]";

  const mutedClass = isLight ? "text-[#5a3c42]" : "text-[#d7cfbe]";
  const ruleClass = isLight ? "border-[#1a0c10]/15" : "border-[#362026]";
  const buttonClass = isLight
    ? "bg-[#1a0c10] text-[#f5f0d6] hover:bg-[#eba294] hover:text-[#1a0c10]"
    : "bg-[#f5f0d6] text-[#1a0c10] hover:bg-[#eba294]";

  const handleConfirmDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(project.id);
    } finally {
      setDeleting(false);
      setConfirmDelete(false);
    }
  };

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-colors duration-200 ${surfaceClass}`}
    >
      <div
        className={`grid h-full gap-8 ${
          project.featured ? "lg:grid-cols-12 lg:items-stretch" : "grid-cols-1"
        }`}
      >
        <div
          className={`flex flex-col justify-between gap-6 ${
            project.featured ? "lg:col-span-7" : ""
          }`}
        >
          <div>
            <div
              className={`flex flex-wrap items-center justify-between gap-3 border-b pb-4 text-xs ${ruleClass}`}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono font-medium tabular-nums text-[#d98676]">
                  {displayIndex}
                </span>
                <span className={mutedClass}>{project.category}</span>
                <span aria-hidden="true" className={mutedClass}>
                  ·
                </span>
                <span className={`font-mono tabular-nums ${mutedClass}`}>
                  {project.year}
                </span>
              </div>

              {isAdmin && (
                <div className="flex items-center gap-2">
                  {confirmDelete ? (
                    <>
                      <button
                        type="button"
                        disabled={deleting}
                        onClick={handleConfirmDelete}
                        className="inline-flex min-h-[32px] items-center gap-1 rounded-md bg-red-600 px-2.5 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className={`inline-flex min-h-[32px] items-center rounded-md border px-2.5 text-xs font-medium cursor-pointer ${ruleClass}`}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      aria-label={`Remove ${project.name}`}
                      className={`inline-flex min-h-[32px] items-center gap-1 rounded-md border px-2.5 text-xs transition-colors hover:border-red-500 hover:text-red-500 cursor-pointer ${ruleClass} ${mutedClass}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  )}
                </div>
              )}
            </div>

            <h3
              className="mt-5 font-display text-3xl font-bold leading-tight tracking-[0.01em] sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              {project.name}
            </h3>

            <p className={`mt-3 text-sm leading-relaxed sm:text-base ${mutedClass}`}>
              {project.description}
            </p>

            {highlights.length > 0 && (
              <ul className={`mt-5 space-y-2 text-sm ${mutedClass}`}>
                {highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d98676]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div
            className={`flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${ruleClass}`}
          >
            <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono ${mutedClass}`}>
              {technologies.map((tech, idx) => (
                <span key={`${tech}-${idx}`} className="flex items-center gap-2.5">
                  <span>{tech}</span>
                  {idx < technologies.length - 1 && (
                    <span aria-hidden="true">/</span>
                  )}
                </span>
              ))}
            </div>

            {href !== "#" && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-md px-5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eba294] ${buttonClass}`}
              >
                Visit Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {project.featured && (
          <div
            className={`flex flex-col justify-between rounded-xl border p-5 sm:p-6 lg:col-span-5 ${
              isLight
                ? "border-[#1a0c10]/15 bg-[#14090c] text-[#f5f0d6]"
                : "border-[#362026] bg-[#14090c] text-[#f5f0d6]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#362026] pb-3">
                <span className="font-mono text-xs text-[#eba294]">
                  {isMomentum ? "Monthly Progress Preview" : "Project Snapshot"}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#d7cfbe]">
                  {project.year}
                </span>
              </div>

              {isMomentum ? (
                <div className="mt-5 space-y-5">
                  <div className="grid grid-cols-7 gap-1.5" aria-hidden="true">
                    {HABIT_DAYS.map((done, idx) => (
                      <div
                        key={idx}
                        className={`aspect-square rounded-[4px] ${
                          done ? "bg-[#eba294]" : "bg-[#2a171c]"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-3 border-t border-[#362026] pt-4">
                    <div>
                      <p className="font-mono text-xs text-[#d7cfbe]">Goals</p>
                      <p className="mt-0.5 font-display text-2xl font-bold tabular-nums text-[#f5f0d6]">
                        Daily
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[#d7cfbe]">Report</p>
                      <p className="mt-0.5 font-display text-2xl font-bold tabular-nums text-[#eba294]">
                        Monthly
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[#d7cfbe]">Stack</p>
                      <p className="mt-0.5 font-display text-2xl font-bold text-[#f5f0d6]">
                        JS/Web
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-5 text-sm leading-relaxed text-[#d7cfbe]">
                  Built with {technologies.length > 0 ? technologies.join(", ") : "modern web technologies"} for a clear,
                  responsive user experience.
                </p>
              )}
            </div>

            {href !== "#" && (
              <div className="mt-6 flex items-center justify-between border-t border-[#362026] pt-3 text-xs text-[#d7cfbe]">
                <span>Live Link</span>
                <span className="truncate font-mono text-[#eba294] max-w-[180px]">
                  {rawLink.replace(/^https?:\/\//, "")}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
