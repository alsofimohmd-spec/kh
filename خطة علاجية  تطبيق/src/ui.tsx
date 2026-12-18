import type { ReactNode } from "react";
import { ar } from "./data";

/* ——— شعار الدفتر: كتاب مفتوح فوقه نجمة ——— */
export function Logo({ size = 46 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M6 16c8-4 16-4 26 2v34c-10-6-18-6-26-2z"
        fill="#fffdf8"
        stroke="#16324f"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M58 16c-8-4-16-4-26 2v34c10-6 18-6 26-2z"
        fill="#fffdf8"
        stroke="#16324f"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M32 18v34" stroke="#16324f" strokeWidth="3" strokeLinecap="round" />
      <path d="M12 27h12M12 35h10M40 27h12M42 35h10" stroke="#0e8f96" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M32 2l3.6 7.6L44 10.8l-6 5.7 1.6 8.2L32 20.9l-7.6 3.8L26 16.5l-6-5.7 8.4-1.2z"
        fill="#ffc53d"
        stroke="#16324f"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Tape({
  color = "#ffc53d",
  side = "left",
}: {
  color?: string;
  side?: "left" | "right" | "center";
}) {
  const style: React.CSSProperties = { background: color };
  if (side === "left") style.right = 18;
  else if (side === "right") style.left = 18;
  else {
    style.left = "50%";
    style.transform = "translateX(-50%)";
  }
  return <span className="tape" style={style} aria-hidden="true" />;
}

export function PaperCard({
  children,
  className = "",
  tape,
  tilt = 0,
  as: As = "div",
}: {
  children: ReactNode;
  className?: string;
  tape?: string;
  tilt?: number;
  as?: "div" | "section" | "article" | "li";
}) {
  return (
    <As
      className={`paper-card p-5 sm:p-6 ${className}`}
      style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined }}
    >
      {tape && <Tape color={tape} />}
      {children}
    </As>
  );
}

export function SectionTitle({
  kicker,
  title,
  color = "#0e8f96",
}: {
  kicker?: string;
  title: string;
  color?: string;
}) {
  return (
    <div className="mb-5">
      {kicker && (
        <div
          className="mb-1 font-display text-xs font-bold tracking-[0.25em]"
          style={{ color }}
        >
          {kicker}
        </div>
      )}
      <h2 className="font-display text-2xl leading-tight font-extrabold sm:text-3xl">{title}</h2>
      <div className="mt-2 h-[3px] w-24 rounded-full" style={{ background: color }} />
    </div>
  );
}

export function NumBadge({
  n,
  color = "#0e8f96",
  size = 44,
}: {
  n: number | string;
  color?: string;
  size?: number;
}) {
  return (
    <span
      className="font-display inline-flex shrink-0 items-center justify-center rounded-full border-[3px] border-ink font-extrabold text-ink"
      style={{ width: size, height: size, background: color, fontSize: size * 0.46, boxShadow: "0 3px 0 #16324f" }}
    >
      {typeof n === "number" ? ar(n) : n}
    </span>
  );
}

export function Star({ className = "", size = 26 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.6l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.7 6.1 20.8l1.2-6.6L2.5 9.6l6.6-.9z"
        fill="#ffc53d"
        stroke="#16324f"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Btn({
  children,
  onClick,
  color = "#0e8f96",
  textColor = "#fffdf8",
  className = "",
  type = "button",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  color?: string;
  textColor?: string;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-kid px-5 py-2.5 text-base font-bold disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
      style={{ background: color, color: textColor }}
    >
      {children}
    </button>
  );
}

/* شريط إتقان يقارن الأداء الحالي بالمستهدف */
export function Meter({
  label,
  value,
  target,
  color = "#0e8f96",
  sub,
}: {
  label: string;
  value: number;
  target?: number;
  color?: string;
  sub?: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <span className="font-display text-sm font-bold">{label}</span>
        <span className="font-display text-sm font-extrabold" style={{ color }}>
          {ar(Math.round(value))}٪
        </span>
      </div>
      <div className="relative h-4 overflow-hidden rounded-full border-2 border-ink bg-paper-deep">
        <div
          className="h-full rounded-full transition-[width] duration-700"
          style={{ width: `${Math.max(3, Math.min(100, value))}%`, background: color }}
        />
        {target !== undefined && (
          <span
            className="absolute top-0 h-full w-[3px] bg-ink/70"
            style={{ right: `calc(${target}% - 1.5px)` }}
            title={`المستهدف ${target}٪`}
          />
        )}
      </div>
      {sub && <p className="mt-1 text-xs text-ink-soft">{sub}</p>}
    </div>
  );
}

export function Stamp({ text, color = "#2e9e5b" }: { text: string; color?: string }) {
  return (
    <span className="stamp px-3 py-1 text-xs font-bold" style={{ color }}>
      {text}
    </span>
  );
}
