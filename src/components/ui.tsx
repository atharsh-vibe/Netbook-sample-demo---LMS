import * as React from "react";

/* ------------------------------------------------------------------ */
/* Buttons                                                            */
/* ------------------------------------------------------------------ */

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "dark" | "ghost" | "danger" | "soft";
  size?: "sm" | "md" | "lg";
  full?: boolean;
};

const BUTTON_VARIANTS: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-dark shadow-[0_1px_2px_rgba(16,24,40,0.08)]",
  outline:
    "bg-white text-brand border border-brand hover:bg-brand-soft",
  dark: "bg-ink text-white hover:bg-[#262626]",
  ghost: "bg-transparent text-muted hover:bg-line",
  danger: "bg-white text-[#e5484d] border border-[#e5484d] hover:bg-[#fff5f5]",
  soft: "bg-brand-soft text-brand hover:bg-brand-active",
};

const BUTTON_SIZES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-3.5 text-[13px] gap-1.5 rounded-lg",
  md: "h-11 px-5 text-[14px] gap-2 rounded-[10px]",
  lg: "h-12 px-6 text-[15px] gap-2 rounded-[10px]",
};

export function Button({
  variant = "primary",
  size = "md",
  full,
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      className={`inline-flex shrink-0 items-center justify-center font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-50 ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${full ? "w-full" : ""} ${className}`}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Surfaces                                                           */
/* ------------------------------------------------------------------ */

export function Card({
  className = "",
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={`rounded-card border border-line bg-white shadow-card-sm ${className}`}
    />
  );
}

export function SectionHeading({
  title,
  action,
  className = "",
}: {
  title: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-end justify-between gap-4 ${className}`}>
      <h2 className="text-[19px] font-semibold text-body">{title}</h2>
      {action}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stat card                                                          */
/* ------------------------------------------------------------------ */

export type StatTone = "orange" | "blue" | "green" | "red";

const STAT_TONES: Record<StatTone, { bg: string; fg: string }> = {
  orange: { bg: "bg-[#fff6e6]", fg: "text-stat-orange" },
  blue: { bg: "bg-stat-blue", fg: "text-[#2b9fd6]" },
  green: { bg: "bg-stat-green", fg: "text-[#1f9d6b]" },
  red: { bg: "bg-stat-red", fg: "text-[#e05561]" },
};

export function StatCard({
  value,
  label,
  icon,
  tone = "blue",
}: {
  value: React.ReactNode;
  label: React.ReactNode;
  icon?: React.ReactNode;
  tone?: StatTone;
}) {
  const t = STAT_TONES[tone];
  return (
    <div className="flex min-w-0 flex-1 items-center gap-4 rounded-card border border-line bg-white px-5 py-4 shadow-card-sm">
      {icon ? (
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${t.bg} ${t.fg}`}
        >
          {icon}
        </span>
      ) : null}
      <div className="min-w-0">
        <div className="truncate text-[22px] leading-7 font-semibold text-body">
          {value}
        </div>
        <div className="text-[13px] leading-5 text-muted">{label}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Form primitives                                                    */
/* ------------------------------------------------------------------ */

export function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      {label ? (
        <span className="mb-1.5 block text-[13px] font-semibold text-body">
          {label}
        </span>
      ) : null}
      {children}
      {hint ? (
        <span className="mt-1.5 block text-[12px] leading-5 text-faint">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

const CONTROL =
  "w-full rounded-[10px] border border-[#dfe3e8] bg-white px-3.5 text-[14px] text-body placeholder:text-[#b6bfc7] outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15";

export function Input({
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...rest} className={`${CONTROL} h-11 ${className}`} />;
}

export function Textarea({
  className = "",
  ...rest
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...rest}
      className={`${CONTROL} resize-none py-3 leading-6 ${className}`}
    />
  );
}

export function Select({
  className = "",
  children,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...rest}
        className={`${CONTROL} h-11 appearance-none pr-9 ${className}`}
      >
        {children}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-faint"
      >
        <path
          d="M6 8l4 4 4-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function Checkbox({
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="checkbox"
      {...rest}
      className={`h-[18px] w-[18px] shrink-0 cursor-pointer appearance-none rounded-[5px] border border-[#cfd6dd] bg-white transition checked:border-brand checked:bg-brand focus-visible:ring-2 focus-visible:ring-brand/30 ${className}`}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='white' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 8.5l3 3 6-7'/%3E%3C/svg%3E\")",
        backgroundSize: "11px",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Data display                                                       */
/* ------------------------------------------------------------------ */

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "brand" | "green" | "amber" | "red" | "dark";
  className?: string;
}) {
  const tones = {
    neutral: "bg-line text-muted",
    brand: "bg-brand-soft text-brand",
    green: "bg-stat-green text-[#1f9d6b]",
    amber: "bg-[#fff6e6] text-[#b87700]",
    red: "bg-stat-red text-[#d0454f]",
    dark: "bg-ink text-white",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function ProgressBar({
  value,
  tone = "progress",
  className = "",
}: {
  value: number;
  tone?: "progress" | "brand";
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      className={`h-[3px] w-full overflow-hidden rounded-full bg-track ${className}`}
    >
      <div
        className={`h-full rounded-full ${tone === "progress" ? "bg-progress" : "bg-brand"}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function Avatar({
  name,
  size = 40,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4c6ef5] to-[#1c7ed6] font-semibold text-white ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Table                                                              */
/* ------------------------------------------------------------------ */

export function Table({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-x-auto rounded-card border border-line bg-white shadow-card-sm ${className}`}
    >
      <table className="w-full border-collapse text-left">{children}</table>
    </div>
  );
}

export function Th({
  children,
  className = "",
  ...rest
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      {...rest}
      className={`border-b border-line bg-[#fafbfc] px-4 py-3.5 text-[12px] font-semibold tracking-wide text-muted uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </th>
  );
}

export function Td({
  children,
  className = "",
  ...rest
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      {...rest}
      className={`border-b border-line px-4 py-3 align-middle text-[13.5px] text-body ${className}`}
    >
      {children}
    </td>
  );
}

/* ------------------------------------------------------------------ */
/* Pagination                                                         */
/* ------------------------------------------------------------------ */

export function Pagination({
  total = "Total 185 items",
  page = 1,
}: {
  total?: string;
  page?: number;
}) {
  const nums = [1, 4, 5, 6, 7, 8, 50];
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 px-1 py-4">
      <span className="text-[13px] text-muted">{total}</span>
      <div className="flex items-center gap-1.5">
        <PageButton label="‹" aria-label="Previous page" />
        {nums.map((n, i) => (
          <React.Fragment key={n}>
            {i === 1 ? (
              <span className="px-1 text-[13px] text-faint">…</span>
            ) : null}
            <PageButton
              label={String(n)}
              active={n === page}
              aria-label={`Page ${n}`}
            />
            {i === 5 ? (
              <span className="px-1 text-[13px] text-faint">…</span>
            ) : null}
          </React.Fragment>
        ))}
        <PageButton label="›" aria-label="Next page" />
        <div className="ml-3 flex h-9 items-center gap-2 rounded-lg border border-[#dfe3e8] px-3 text-[13px] text-muted">
          10/Page
        </div>
      </div>
    </div>
  );
}

function PageButton({
  label,
  active,
  ...rest
}: { label: string; active?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...rest}
      className={`h-9 min-w-9 rounded-lg border px-2 text-[13px] font-medium transition ${
        active
          ? "border-brand bg-brand text-white"
          : "border-[#dfe3e8] bg-white text-muted hover:bg-line"
      }`}
    >
      {label}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Tabs                                                               */
/* ------------------------------------------------------------------ */

export function Tabs({
  items,
  active,
  className = "",
}: {
  items: { id: string; label: string }[];
  active: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-1 rounded-xl bg-line p-1 ${className}`}
    >
      {items.map((it) => (
        <span
          key={it.id}
          className={`rounded-lg px-4 py-2 text-[13.5px] font-semibold whitespace-nowrap transition ${
            it.id === active
              ? "bg-white text-brand shadow-card-sm"
              : "text-muted"
          }`}
        >
          {it.label}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Misc                                                               */
/* ------------------------------------------------------------------ */

export function ToolbarDivider() {
  return <span className="h-5 w-px bg-line" />;
}

export function KebabButton() {
  return (
    <button
      type="button"
      aria-label="More actions"
      className="flex h-8 w-8 items-center justify-center rounded-lg text-faint transition hover:bg-line hover:text-muted"
    >
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
        <circle cx="10" cy="4" r="1.5" fill="currentColor" />
        <circle cx="10" cy="10" r="1.5" fill="currentColor" />
        <circle cx="10" cy="16" r="1.5" fill="currentColor" />
      </svg>
    </button>
  );
}

export function Thumbnail({
  label,
  tone = 0,
  className = "",
}: {
  label: string;
  tone?: number;
  className?: string;
}) {
  const palettes = [
    ["#3b4a6b", "#7c8fb5"],
    ["#5b2333", "#c08497"],
    ["#1f4d3d", "#6ec2a3"],
    ["#5c4416", "#e0b25f"],
    ["#2b3a63", "#5f7ac4"],
    ["#4a2140", "#c06fb8"],
  ];
  const [a, b] = palettes[tone % palettes.length];
  return (
    <span
      aria-hidden
      className={`flex h-11 w-16 items-center justify-center overflow-hidden rounded-lg text-[9px] leading-[11px] font-semibold text-white/90 ${className}`}
      style={{
        background: `linear-gradient(135deg, ${a} 0%, ${b} 100%)`,
      }}
    >
      <span className="px-1.5 text-center">{label}</span>
    </span>
  );
}
