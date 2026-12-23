/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from "lucide-react";

interface RotatingSealProps {
  text?: string;
  href?: string;
  variant?: "dark" | "light" | "blush";
  size?: number;
}

export default function RotatingSeal({
  text = "AVAILABLE FOR PROJECTS · PUNE, INDIA · ",
  href = "#contact",
  variant = "dark",
  size = 120,
}: RotatingSealProps) {
  const palette = {
    dark: {
      ring: "border-[#362026] bg-[#201115] text-[#f5f0d6]",
      svgFill: "#eba294",
      arrow: "text-[#f5f0d6]",
    },
    light: {
      ring: "border-[#1a0c10]/20 bg-[#f5f0d6] text-[#1a0c10]",
      svgFill: "#1a0c10",
      arrow: "text-[#1a0c10]",
    },
    blush: {
      ring: "border-[#1a0c10]/25 bg-[#eba294] text-[#1a0c10]",
      svgFill: "#1a0c10",
      arrow: "text-[#1a0c10]",
    },
  }[variant];

  const id = `seal-path-${variant}-${size}`;

  return (
    <a
      href={href}
      aria-label="Jump to contact section"
      style={{ width: size, height: size }}
      className={`group relative inline-flex items-center justify-center rounded-full border transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eba294] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14090c] ${palette.ring}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="animate-seal-spin h-full w-full p-1"
        aria-hidden="true"
      >
        <defs>
          <path
            id={id}
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill={palette.svgFill}
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="2.4"
          className="font-mono uppercase"
        >
          <textPath href={`#${id}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span
        className={`absolute flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${palette.arrow}`}
      >
        <ArrowUpRight className="h-5 w-5" />
      </span>
    </a>
  );
}
