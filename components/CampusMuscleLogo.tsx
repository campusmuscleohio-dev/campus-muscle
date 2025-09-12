// Text-based header logo for Campus Muscle
// - Pure text (no images) using Tailwind classes
// - Responsive sizing, optional stacked layout, optional tagline
// - Drop this component anywhere in your header
//
// Usage examples:
//   <CampusMuscleLogo />
//   <CampusMuscleLogo size="lg" />
//   <CampusMuscleLogo stacked showTagline={false} />
//   <CampusMuscleLogo monochrome className="text-black" />
//
// Optional: set brand fonts via CSS/next/font for a stronger wordmark look
//   e.g., Anton or Bebas Neue for the wordmark, Inter/SF Pro for the tagline.
//   Keep colors aligned with brand: Red #D73A2F, Dark #0F1115.

import React from "react";

// Small helper to join class names
function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export type LogoSize = "sm" | "md" | "lg";

interface Props {
  size?: LogoSize;          // overall scale
  stacked?: boolean;        // put MUSCLE under CAMPUS
  showTagline?: boolean;    // show the pill tagline
  monochrome?: boolean;     // use currentColor for everything
  className?: string;       // custom wrapper classes
}

const sizeMap: Record<LogoSize, { word: string; tag: string; gap: string } > = {
  sm: { word: "text-2xl md:text-3xl", tag: "text-[10px] md:text-xs", gap: "gap-1" },
  md: { word: "text-4xl md:text-5xl", tag: "text-xs md:text-sm", gap: "gap-1.5" },
  lg: { word: "text-5xl md:text-6xl", tag: "text-sm md:text-base", gap: "gap-2" },
};

export default function CampusMuscleLogo({
  size = "md",
  stacked = false,
  showTagline = true,
  monochrome = false,
  className,
}: Props) {
  const s = sizeMap[size];

  // Brand colors
  const red = "text-[#D73A2F]";        // Brand Red
  const dark = "text-[#0F1115]";       // Brand Dark (nearly black)
  const darkBorder = "border-[#0F1115]";

  const wordBase = cx(
    s.word,
    "uppercase font-black leading-none tracking-tight",
    // If you add a custom display font, place a class like `font-display` here
  );

  return (
    <div
      className={cx(
        "inline-flex select-none",
        stacked ? "flex-col items-start" : "items-end",
        className,
      )}
      aria-label="Campus Muscle — Student Owned & Operated"
      title="Campus Muscle"
    >
      <div className={cx("flex", s.gap, stacked ? "flex-col items-start" : "items-end")}>        
        <span className={cx(wordBase, monochrome ? "text-current" : red)}>CAMPUS</span>
        {!stacked && <span className="sr-only"> </span>}
        <span className={cx(wordBase, monochrome ? "text-current" : dark)}>MUSCLE</span>
      </div>

      {showTagline && (
        <span
          className={cx(
            "mt-1 inline-flex items-center rounded-xl border px-2 py-0.5 font-semibold uppercase tracking-wide",
            monochrome ? "text-current border-current" : cx(dark, darkBorder),
            s.tag,
          )}
        >
          Student Owned &amp; Operated
        </span>
      )}
    </div>
  );
}