/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface MarqueeDividerProps {
  items: string[];
  variant?: "blush" | "ivory" | "cocoa";
}

export default function MarqueeDivider({
  items,
  variant = "blush",
}: MarqueeDividerProps) {
  const styles = {
    blush: "bg-[#eba294] text-[#14090c] border-y border-[#14090c]/15",
    ivory: "bg-[#f5f0d6] text-[#14090c] border-y border-[#14090c]/10",
    cocoa: "bg-[#201115] text-[#f5f0d6] border-y border-[#362026]",
  }[variant];

  const loop = [...items, ...items];

  return (
    <div
      className={`relative w-full overflow-hidden py-3.5 select-none ${styles}`}
      aria-hidden="true"
    >
      <div className="animate-editorial-marquee items-center gap-8">
        {loop.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-8 font-display text-lg font-bold tracking-[0.06em] uppercase md:text-xl"
          >
            <span>{item}</span>
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-current opacity-70" />
          </span>
        ))}
      </div>
    </div>
  );
}
