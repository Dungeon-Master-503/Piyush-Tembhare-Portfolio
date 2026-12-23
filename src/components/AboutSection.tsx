/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { Award, Check, Pencil, X } from "lucide-react";
import { PortfolioData } from "../types";

interface AboutSectionProps {
  data: PortfolioData;
  isAdmin: boolean;
  onUpdateSummary: (summary: string) => Promise<void>;
}

export default function AboutSection({
  data,
  isAdmin,
  onUpdateSummary,
}: AboutSectionProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(data.summary);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(data.summary);
  }, [data.summary]);

  const handleSave = async () => {
    const trimmed = draft.trim();
    if (!trimmed || trimmed.length > 2000) return;
    setSaving(true);
    try {
      await onUpdateSummary(trimmed);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const journeyItems = [
    ...data.experience.map((exp) => ({
      id: exp.id,
      kind: `${exp.company} · ${exp.companyType}`,
      heading: exp.role,
      meta: "Internship Experience",
      bullets: exp.highlights,
    })),
    ...data.education.map((edu) => ({
      id: edu.id,
      kind: edu.institution,
      heading: edu.degree,
      meta: edu.period,
      bullets: [] as string[],
    })),
  ];

  return (
    <section
      id="about"
      className="bg-[#f5f0d6] py-20 text-[#1a0c10] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-[#5a3c42]">
                  Professional Summary
                </p>
                {isAdmin && !editing && (
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    aria-label="Edit summary"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1a0c10]/20 text-[#5a3c42] hover:border-[#1a0c10] hover:text-[#1a0c10] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <h2
                className="mt-2 font-display text-4xl font-bold leading-tight tracking-[0.01em] text-[#1a0c10] sm:text-5xl"
                style={{ textWrap: "balance" }}
              >
                About Me
              </h2>

              {editing ? (
                <div className="mt-4 space-y-3">
                  <textarea
                    rows={6}
                    maxLength={2000}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    aria-label="Edit professional summary"
                    className="w-full rounded-md border border-[#1a0c10]/30 bg-white/80 p-3 text-sm leading-relaxed text-[#1a0c10] focus:border-[#1a0c10] focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={saving || !draft.trim()}
                      onClick={handleSave}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#1a0c10] px-4 text-xs font-semibold text-[#f5f0d6] hover:bg-[#5a3c42] disabled:opacity-50 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(data.summary);
                        setEditing(false);
                      }}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-[#1a0c10]/20 px-3 text-xs font-medium text-[#1a0c10] hover:bg-[#1a0c10]/5 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-base leading-relaxed text-[#5a3c42]">
                  {data.summary}
                </p>
              )}
            </div>

            {data.certifications.length > 0 && (
              <div className="rounded-2xl bg-[#14090c] p-6 text-[#f5f0d6]">
                <div className="flex items-center gap-2 text-xs font-medium text-[#eba294]">
                  <Award className="h-4 w-4" />
                  <span>Certification</span>
                </div>
                <ul className="mt-4 space-y-4">
                  {data.certifications.map((cert) => (
                    <li key={cert.id} className="space-y-1">
                      <h3 className="font-display text-2xl font-bold leading-snug text-[#f5f0d6]">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-mono text-[#d7cfbe]">
                        {cert.issuer} · {cert.status}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 border-t border-[#1a0c10]/15 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold text-[#1a0c10]">
                  Soft Skills
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5a3c42]">
                  {data.softSkills.join(" · ")}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#1a0c10]">
                  Languages
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5a3c42]">
                  {data.languages.join(" · ")}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-b border-[#1a0c10]/15 pb-4">
              <p className="text-xs font-medium text-[#5a3c42]">
                Background Ledger
              </p>
              <h3 className="mt-1 font-display text-3xl font-bold text-[#1a0c10] sm:text-4xl">
                Experience &amp; Education
              </h3>
            </div>

            <ol className="divide-y divide-[#1a0c10]/15">
              {journeyItems.map((item, idx) => (
                <li
                  key={item.id}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-lg font-medium tabular-nums text-[#5a3c42]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="sm:col-span-10 space-y-2">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5a3c42]">
                      <span>{item.kind}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.meta}</span>
                    </div>
                    <h4 className="font-display text-2xl font-bold leading-tight text-[#1a0c10] sm:text-3xl">
                      {item.heading}
                    </h4>
                    {item.bullets.length > 0 && (
                      <ul className="pt-1 space-y-1.5 text-sm leading-relaxed text-[#5a3c42]">
                        {item.bullets.map((bullet, bulletIdx) => (
                          <li key={bulletIdx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1a0c10]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
