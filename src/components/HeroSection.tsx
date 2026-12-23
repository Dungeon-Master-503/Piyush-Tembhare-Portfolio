/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ArrowDownRight, ArrowUpRight, Check, Pencil, X } from "lucide-react";
import { PortfolioData } from "../types";
import RotatingSeal from "./RotatingSeal";

interface HeroSectionProps {
  data: PortfolioData;
  isAdmin: boolean;
  onUpdateName: (name: string) => Promise<void>;
}

export default function HeroSection({
  data,
  isAdmin,
  onUpdateName,
}: HeroSectionProps) {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(data.name);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNameDraft(data.name);
  }, [data.name]);

  const handleSaveName = async () => {
    const trimmed = nameDraft.trim();
    if (!trimmed || trimmed.length > 120) return;
    setSaving(true);
    try {
      await onUpdateName(trimmed);
      setEditingName(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#14090c] pt-10 pb-16 md:pt-14 md:pb-24"
    >
      <div className="grain-overlay absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-[#eba294]/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#362026] pb-5 text-xs text-[#d7cfbe]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{data.title}</span>
            <span aria-hidden="true" className="text-[#eba294]">
              /
            </span>
            <span>{data.location}</span>
          </div>
          <div className="flex items-center gap-4 font-mono tabular-nums text-[#f5f0d6]">
            <span>B.Tech AI &amp; ML</span>
            <span aria-hidden="true" className="text-[#eba294]">
              ·
            </span>
            <span>2026–2027</span>
          </div>
        </div>

        <div className="mt-8 md:mt-10">
          <p className="mb-2 text-sm font-medium text-[#f5f0d6]">
            Selected work &amp; profile
          </p>
          <h1
            className="font-display font-bold leading-[0.86] tracking-[-0.02em] text-[#eba294] uppercase select-none"
            style={{ fontSize: "clamp(4.4rem, 16vw, 13.5rem)" }}
          >
            Portfolio
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:mt-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="space-y-4">
              {editingName ? (
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={nameDraft}
                    maxLength={120}
                    onChange={(e) => setNameDraft(e.target.value)}
                    aria-label="Edit display name"
                    className="min-w-[240px] flex-1 rounded-md border border-[#eba294] bg-[#201115] px-3.5 py-2 font-display text-2xl font-bold text-[#f5f0d6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eba294]"
                  />
                  <button
                    type="button"
                    onClick={handleSaveName}
                    disabled={saving || !nameDraft.trim()}
                    aria-label="Save name"
                    className="inline-flex h-11 items-center gap-1.5 rounded-md bg-[#eba294] px-4 text-xs font-semibold text-[#14090c] hover:bg-[#f5f0d6] disabled:opacity-50 cursor-pointer"
                  >
                    <Check className="h-4 w-4" />
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNameDraft(data.name);
                      setEditingName(false);
                    }}
                    aria-label="Cancel name edit"
                    className="inline-flex h-11 items-center gap-1.5 rounded-md border border-[#362026] px-3 text-xs font-medium text-[#d7cfbe] hover:border-[#eba294] hover:text-[#f5f0d6] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <h2
                    className="font-display text-3xl font-bold tracking-[0.01em] text-[#f5f0d6] sm:text-4xl md:text-5xl"
                    style={{ textWrap: "balance" }}
                  >
                    {data.name}
                  </h2>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => setEditingName(true)}
                      aria-label="Edit name"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#362026] text-[#d7cfbe] transition-colors hover:border-[#eba294] hover:text-[#eba294] cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}

              <p className="max-w-2xl text-base leading-relaxed text-[#d7cfbe] sm:text-lg">
                {data.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#f5f0d6] px-6 py-3 text-sm font-semibold text-[#14090c] transition-colors hover:bg-[#eba294] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eba294] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14090c] whitespace-nowrap"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#eba294]/50 bg-transparent px-6 py-3 text-sm font-semibold text-[#f5f0d6] transition-colors hover:border-[#eba294] hover:bg-[#201115] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eba294] whitespace-nowrap"
              >
                Get in Touch
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#362026] bg-[#201115] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-start justify-between gap-4 border-b border-[#362026] pb-6">
              <div>
                <p className="text-xs font-medium text-[#eba294]">
                  Profile Overview
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#f5f0d6]">
                  {data.location}
                </p>
              </div>
              <div className="shrink-0">
                <RotatingSeal
                  variant="dark"
                  size={84}
                  text="OPEN TO WORK · PUNE INDIA · "
                />
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div className="border-b border-[#362026]/80 pb-3 sm:border-b-0 sm:pb-0">
                <dt className="text-xs text-[#d7cfbe]">Current Study</dt>
                <dd className="mt-1 font-medium text-[#f5f0d6]">
                  B.Tech AI &amp; ML
                </dd>
                <dd className="text-xs text-[#d7cfbe]">
                  Navsahyadri College, Pune
                </dd>
              </div>
              <div className="border-b border-[#362026]/80 pb-3 sm:border-b-0 sm:pb-0">
                <dt className="text-xs text-[#d7cfbe]">Certification</dt>
                <dd className="mt-1 font-medium text-[#f5f0d6]">
                  IBM Python for AI
                </dd>
                <dd className="text-xs text-[#d7cfbe]">Completed</dd>
              </div>
              <div>
                <dt className="text-xs text-[#d7cfbe]">Core Focus</dt>
                <dd className="mt-1 font-medium text-[#f5f0d6]">
                  Generative AI &amp; Web
                </dd>
                <dd className="text-xs text-[#d7cfbe]">
                  JavaScript, HTML, CSS
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#d7cfbe]">Experience</dt>
                <dd className="mt-1 font-medium text-[#f5f0d6]">Regacore</dd>
                <dd className="text-xs text-[#d7cfbe]">
                  Social Media &amp; Video Intern
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
