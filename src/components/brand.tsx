import * as React from "react";

/**
 * The netbook mark: a rounded teal tile with a folded-sheet "N" glyph,
 * reproduced as inline SVG so nothing depends on a remote asset.
 */
export function NetbookMark({
  size = 30,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden
    >
      <rect width="32" height="32" rx="9" fill="#00BBCC" />
      <path
        d="M9.5 23V9l13 14V9"
        stroke="#fff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NetbookLogo({
  size = 30,
  tone = "dark",
  className = "",
}: {
  size?: number;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <NetbookMark size={size} />
      <span
        className={`text-[19px] leading-none font-bold tracking-tight ${
          tone === "light" ? "text-white" : "text-body"
        }`}
      >
        netbook
      </span>
    </span>
  );
}

/**
 * The oversized yellow wordmark from the sign-in screen.
 */
export function NetbookWordmark({
  className = "",
  size = "text-[92px]",
}: {
  className?: string;
  size?: string;
}) {
  return (
    <span
      className={`font-extrabold tracking-tight text-accent ${size} ${className}`}
      style={{ letterSpacing: "-0.03em" }}
    >
      netbook
    </span>
  );
}
