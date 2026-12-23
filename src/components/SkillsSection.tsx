/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Code2, Cpu, Layout, Palette, Share2, Sparkles } from "lucide-react";
import { PortfolioData } from "../types";

interface SkillsSectionProps {
  data: PortfolioData;
}

export default function SkillsSection({ data }: SkillsSectionProps) {
  const cards = [
    {
      id: "programming",
      title: "Programming",
      subtitle: "JavaScript",
      description:
        "Building interactive client-side logic and functional web tools using clean, readable JavaScript.",
      icon: Code2,
      variant: "cocoa" as const,
    },
    {
      id: "web-dev",
      title: "Web Development",
      subtitle: "HTML · CSS",
      description:
        "Structuring responsive, accessible web pages with clear visual hierarchy across desktop and mobile.",
      icon: Layout,
      variant: "ivory" as const,
    },
    {
      id: "ai-learning",
      title: "AI & ML Foundations",
      subtitle: "B.Tech AI & ML · IBM Certified",
      description:
        "Focused on Generative AI concepts and hands-on Python development for data science and AI workflows.",
      icon: Cpu,
      variant: "cocoa" as const,
    },
    {
      id: "video-editing",
      title: "Video Editing",
      subtitle: "Digital Content",
      description:
        "Editing engaging short-form and digital videos shaped for startups and online audiences.",
      icon: Sparkles,
      variant: "cocoa" as const,
    },
    {
      id: "logo-design",
      title: "Logo Design",
      subtitle: "Creative Identity",
      description:
        "Designing clean, minimal marks and visual elements that give projects a clear identity.",
      icon: Palette,
      variant: "ivory" as const,
    },
    {
      id: "social-media",
      title: "Social Media Management",
      subtitle: "Startup Experience",
      description:
        "Supporting content consistency and creative ideas to grow startup visibility online.",
      icon: Share2,
      variant: "cocoa" as const,
    },
  ];

  return (
    <section
      id="skills"
      className="bg-[#14090c] py-20 text-[#f5f0d6] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#362026] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#eba294]">Capabilities</p>
            <h2
              className="mt-2 font-display text-4xl font-bold tracking-[0.01em] text-[#f5f0d6] sm:text-5xl md:text-6xl"
              style={{ textWrap: "balance" }}
            >
              Skills &amp; Craft
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#d7cfbe]">
            Combining web development fundamentals with creative media and a
            growing focus on Generative AI.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            const isIvory = card.variant === "ivory";

            return (
              <div
                key={card.id}
                className={`flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-colors duration-200 ${
                  isIvory
                    ? "border-[#f5f0d6] bg-[#f5f0d6] text-[#1a0c10]"
                    : "border-[#362026] bg-[#201115] text-[#f5f0d6] hover:border-[#eba294]/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${
                        isIvory
                          ? "border-[#1a0c10]/15 bg-[#1a0c10] text-[#f5f0d6]"
                          : "border-[#362026] bg-[#14090c] text-[#eba294]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isIvory ? "text-[#5a3c42]" : "text-[#d7cfbe]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-[0.01em] sm:text-3xl">
                    {card.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-mono ${
                      isIvory ? "text-[#5a3c42]" : "text-[#eba294]"
                    }`}
                  >
                    {card.subtitle}
                  </p>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isIvory ? "text-[#5a3c42]" : "text-[#d7cfbe]"
                    }`}
                  >
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {data.technicalSkills.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#362026] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {data.technicalSkills.map((group) => (
              <div key={group.id}>
                <h3 className="text-xs font-medium text-[#eba294]">
                  {group.category}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#f5f0d6]">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
