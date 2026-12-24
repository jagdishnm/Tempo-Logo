// TEMPO logo exploration — every mark is drawn on a 100×100 grid so they can be compared 1:1.
import type { CSSProperties, ReactNode } from "react";

export type MarkProps = { size?: number; fg?: string; bg?: string; style?: CSSProperties };

function Svg({ size = 96, bg, style, children }: MarkProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", background: bg, ...style }}>
      {children}
    </svg>
  );
}

/* ── 01 · THE SWING (final) ───────────────────────────────────────────────
   A T whose stem is a pendulum. Crossbar = the steady beat (structure),
   stem + bob = the swing (momentum). Pivot sits 3u left of the crossbar's
   centre so the swung mass lands on the optical axis. */
export const SWING_ANGLE = -16;
export function SwingStem({ fg, angle = SWING_ANGLE, opacity = 1 }: { fg: string; angle?: number; opacity?: number }) {
  return (
    <g transform={`rotate(${angle} 47 21.5)`} opacity={opacity}>
      <rect x="40" y="20" width="14" height="52" fill={fg} />
      <circle cx="47" cy="76" r="12" fill={fg} />
    </g>
  );
}
export function SwingCrossbar({ fg }: { fg: string }) {
  return <rect x="12" y="14" width="70" height="15" rx="2.5" fill={fg} />;
}
export function SwingMark({ fg = "#101010", ghosts = false, ...p }: MarkProps & { ghosts?: boolean }) {
  return (
    <Svg {...p}>
      <g transform="translate(3 0)">
        {ghosts && <SwingStem fg={fg} angle={16} opacity={0.14} />}
        {ghosts && <SwingStem fg={fg} angle={0} opacity={0.32} />}
        <SwingStem fg={fg} />
        <SwingCrossbar fg={fg} />
      </g>
    </Svg>
  );
}

/* Refinement steps for The Swing */
export function SwingStep({ step, fg = "#101010", ...p }: MarkProps & { step: 1 | 2 | 3 | 4 }) {
  if (step === 1)
    return (
      <Svg {...p}>
        <rect x="14" y="14" width="72" height="16" fill={fg} />
        <rect x="42" y="14" width="16" height="72" fill={fg} />
      </Svg>
    );
  if (step === 2)
    return (
      <Svg {...p}>
        <g transform="rotate(-16 50 22)">
          <rect x="42" y="18" width="16" height="70" fill={fg} />
        </g>
        <rect x="14" y="14" width="72" height="16" fill={fg} />
      </Svg>
    );
  if (step === 3)
    return (
      <Svg {...p}>
        <g transform="rotate(-16 50 22)">
          <rect x="44" y="18" width="12" height="56" fill={fg} />
          <circle cx="50" cy="78" r="10" fill={fg} />
        </g>
        <rect x="14" y="14" width="72" height="16" fill={fg} />
      </Svg>
    );
  return (
    <Svg {...p}>
      <g transform="rotate(-22 50 22)">
        <rect x="43" y="18" width="14" height="52" rx="7" fill={fg} />
        <circle cx="50" cy="76" r="14" fill={fg} />
      </g>
      <rect x="14" y="14" width="72" height="16" rx="8" fill={fg} />
    </Svg>
  );
}

/* ── 02 · ACCELERANDO ── five strokes = five letters; the gaps compress = pace rising */
export function AccelerandoMark({ fg = "#101010", ...p }: MarkProps) {
  const xs = [10, 35, 55, 71, 84];
  return (
    <Svg {...p}>
      {xs.map((x) => (
        <rect key={x} x={x} y="18" width="9" height="64" rx="4.5" fill={fg} />
      ))}
    </Svg>
  );
}

/* ── 03 · FOUR-FOUR ── one shape rotating through a 4/4 bar; the pinwheel emerges */
export function FourFourMark({ fg = "#101010", ...p }: MarkProps) {
  return (
    <Svg {...p}>
      <path d="M47 7 L7 7 A40 40 0 0 0 47 47 Z" fill={fg} />
      <path d="M93 47 L93 7 A40 40 0 0 0 53 47 Z" fill={fg} />
      <path d="M53 93 L93 93 A40 40 0 0 0 53 53 Z" fill={fg} />
      <path d="M7 53 L7 93 A40 40 0 0 0 47 53 Z" fill={fg} />
    </Svg>
  );
}

/* ── 04 · COUNT-IN ── five beats (T·E·M·P·O) arranged so a T emerges */
export function CountInMark({ fg = "#101010", ...p }: MarkProps) {
  const pts = [
    [22, 24],
    [50, 24],
    [78, 24],
    [50, 52],
    [50, 80],
  ];
  return (
    <Svg {...p}>
      {pts.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="10" fill={fg} />
      ))}
    </Svg>
  );
}

/* ── 05 · THE REST ── the silence between beats, held in the gap of a T */
export function RestMark({ fg = "#101010", ...p }: MarkProps) {
  return (
    <Svg {...p}>
      <rect x="12" y="14" width="76" height="16" fill={fg} />
      <rect x="42" y="42" width="16" height="44" fill={fg} />
    </Svg>
  );
}

/* ── 06 · LEVEL E ── the E's arms as three live levels */
export function LevelEMark({ fg = "#101010", ...p }: MarkProps) {
  return (
    <Svg {...p}>
      <rect x="12" y="14" width="16" height="72" fill={fg} />
      <rect x="12" y="14" width="76" height="16" fill={fg} />
      <rect x="12" y="42" width="48" height="16" fill={fg} />
      <rect x="12" y="70" width="64" height="16" fill={fg} />
    </Svg>
  );
}

/* ── 07 · OFF-BEAT ── the bar and the bounce */
export function OffBeatMark({ fg = "#101010", ...p }: MarkProps) {
  return (
    <Svg {...p}>
      <rect x="14" y="14" width="16" height="72" rx="8" fill={fg} />
      <circle cx="66" cy="64" r="21" fill={fg} />
    </Svg>
  );
}

/* ── 08 · STROBE O ── an O photographed mid-roll */
export function StrobeMark({ fg = "#101010", ...p }: MarkProps) {
  return (
    <Svg {...p}>
      <circle cx="24" cy="50" r="18" fill="none" stroke={fg} strokeWidth="5" />
      <circle cx="48" cy="50" r="18" fill="none" stroke={fg} strokeWidth="5" />
      <circle cx="74" cy="50" r="20" fill={fg} />
    </Svg>
  );
}

/* ── 09 · STEP (t+p ligature) */
export function StepMark({ fg = "#101010", ...p }: MarkProps) {
  return (
    <Svg {...p}>
      <rect x="32" y="8" width="14" height="84" fill={fg} />
      <rect x="16" y="26" width="44" height="12" fill={fg} />
      <circle cx="62" cy="62" r="19" fill="none" stroke={fg} strokeWidth="13" />
    </Svg>
  );
}

/* ── 10 · SWEEP (rejected — reads as Wi-Fi) */
export function SweepMark({ fg = "#101010", ...p }: MarkProps) {
  const rs = [18, 34, 50, 66];
  return (
    <Svg {...p}>
      {rs.map((r) => {
        const d = r * Math.SQRT1_2;
        return (
          <path
            key={r}
            d={`M${50 - d} ${86 - d} A${r} ${r} 0 0 1 ${50 + d} ${86 - d}`}
            fill="none"
            stroke={fg}
            strokeWidth="8"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="50" cy="86" r="6" fill={fg} />
    </Svg>
  );
}

/* ── 11 · METRONOME (rejected — the literal baseline) */
export function MetronomeMark({ fg = "#101010", ...p }: MarkProps) {
  return (
    <Svg {...p}>
      <path d="M32 88 L68 88 L58 14 L42 14 Z" fill="none" stroke={fg} strokeWidth="6" strokeLinejoin="round" />
      <line x1="50" y1="76" x2="66" y2="26" stroke={fg} strokeWidth="6" strokeLinecap="round" />
      <circle cx="61" cy="42" r="5" fill={fg} />
    </Svg>
  );
}

/* ── 12 · SWING WORDMARK (typographic) — letters settle from lean to upright */
export function SwingWordmark({ fg = "#101010", size = 64 }: { fg?: string; size?: number }) {
  const letters = ["t", "e", "m", "p", "o"];
  const skews = [-18, -13, -8, -4, 0];
  return (
    <span className="tb-display" style={{ fontSize: size, color: fg, display: "inline-flex", lineHeight: 1, fontWeight: 600, letterSpacing: "-0.03em" }}>
      {letters.map((l, i) => (
        <span key={l} style={{ display: "inline-block", transform: `skewX(${skews[i]}deg)` }}>
          {l}
        </span>
      ))}
    </span>
  );
}

/* ── EXISTING Tempo brand assets (vector paths as shipped on tempo.new) ──
   The wordmark is kept exactly as-is: the brand stays, only the symbol evolves. */
export const WORDMARK_PATHS = [
  "M36.4359 19.7504V7.36839H31.8203V5.40039H43.2149V7.36839H38.5994V19.7504H36.4359Z",
  "M48.0264 19.9343C44.7708 19.9343 42.6484 17.5563 42.6484 14.4813C42.6484 11.3653 44.7914 9.00781 48.0058 9.00781C51.1173 9.00781 53.0748 11.4473 53.0748 14.2353V15.1988H44.7296C44.9974 17.2078 46.3574 18.0893 48.0264 18.0893C49.716 18.0893 50.8082 17.0643 51.1379 16.1418L52.7245 16.9823C52.2712 18.1508 50.8288 19.9343 48.0264 19.9343ZM44.7914 13.4768H50.9319C50.9112 12.1648 49.7984 10.8118 47.9852 10.8118C46.4192 10.8118 45.1417 11.7343 44.7914 13.4768Z",
  "M55.2344 19.7498V9.19231H57.2949V10.5248C57.7894 9.60231 58.9021 9.00781 60.1796 9.00781C61.6014 9.00781 62.7552 9.66381 63.4558 10.6478C63.9916 9.95081 65.0424 9.00781 66.8557 9.00781C69.3077 9.00781 71.0385 10.7708 71.0385 12.9848V19.7498H68.978V13.4768C68.978 11.8983 67.9683 10.9348 66.5878 10.9348C65.166 10.9348 64.1564 11.9803 64.1564 13.4768V19.7498H62.0959V13.4768C62.0959 11.8983 61.1068 10.9348 59.7057 10.9348C58.2839 10.9348 57.2949 11.9803 57.2949 13.4768V19.7498H55.2344Z",
  "M73.508 24.4445V9.1925H75.5686V10.5455C76.2485 9.6435 77.526 9.008 79.1126 9.008C81.9974 9.008 84.2845 11.058 84.2845 14.4815C84.2845 17.659 82.0386 19.9345 79.1126 19.9345C77.526 19.9345 76.1867 19.258 75.5686 18.356V24.4445H73.508ZM75.5273 14.4815C75.5273 16.4085 76.8049 18.028 78.8654 18.028C80.9259 18.028 82.2034 16.429 82.2034 14.4815C82.2034 12.5135 80.9259 10.9145 78.8654 10.9145C76.8049 10.9145 75.5273 12.534 75.5273 14.4815Z",
  "M91.5254 19.9343C88.2698 19.9343 85.9414 17.6383 85.9414 14.4813C85.9414 11.3243 88.2904 9.00781 91.5254 9.00781C94.7604 9.00781 97.1094 11.3243 97.1094 14.4813C97.1094 17.6178 94.781 19.9343 91.5254 19.9343ZM88.0225 14.4813C88.0225 16.5723 89.5679 18.0483 91.5254 18.0483C93.5035 18.0483 95.0283 16.5723 95.0283 14.4813C95.0283 12.3903 93.5035 10.9143 91.5254 10.9143C89.5473 10.9143 88.0225 12.3903 88.0225 14.4813Z",
];
export const CURRENT_ICON_PATH =
  "M5.02564 0C2.25005 0 0 2.23857 0 5V20C0 22.7614 2.25005 25 5.02564 25H20.1026C22.8781 25 25.1282 22.7614 25.1282 20V5C25.1282 2.23857 22.8781 0 20.1026 0H5.02564ZM18.9538 7.4405L20.1026 5.83335H5.02564L6.1745 7.4405H11.6931L11.681 20.3411L12.5014 21.4125L13.3219 20.3411L13.3339 7.4405H18.9538ZM9.76733 17.619L11.1347 19.2262V7.9762H6.55761L7.51504 9.3155H9.77316L9.76733 17.619ZM13.8693 19.2262L15.2313 17.619V9.3155H17.6135L18.5708 7.9762H13.8693V19.2262Z";

/** Existing "Tempo" wordmark. `h` = height of the full 25u line box (cap + descender). */
export function Wordmark({ fg = "#0E0E0E", h = 40 }: { fg?: string; h?: number }) {
  return (
    <svg height={h} width={(h * 66) / 25} viewBox="31.5 0 66 25" style={{ display: "block" }}>
      {WORDMARK_PATHS.map((d) => (
        <path key={d.slice(0, 12)} d={d} fill={fg} />
      ))}
    </svg>
  );
}

/** Current Tempo symbol (folded‑ribbon T in a rounded square) — for the audit. */
export function CurrentMark({ fg = "#F4F1EA", size = 96 }: { fg?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 25.13 25" style={{ display: "block" }}>
      <path d={CURRENT_ICON_PATH} fill={fg} fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
export function CurrentLockup({ fg = "#F4F1EA", h = 40 }: { fg?: string; h?: number }) {
  return (
    <svg height={h} width={(h * 98) / 25} viewBox="0 0 98 25" style={{ display: "block" }}>
      <path d={CURRENT_ICON_PATH} fill={fg} fillRule="evenodd" clipRule="evenodd" />
      {WORDMARK_PATHS.map((d) => (
        <path key={d.slice(0, 12)} d={d} fill={fg} />
      ))}
    </svg>
  );
}

/* ── New lockups: The Swing + the existing wordmark ──
   Same proportions as today's lockup: the symbol box equals the wordmark's line box. */
export function LockupHorizontal({ fg = "#0E0E0E", h = 64 }: { fg?: string; h?: number }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: h * 0.12 }}>
      <SwingMark fg={fg} size={h * 1.18} style={{ marginTop: h * 0.02 }} />
      <Wordmark fg={fg} h={h} />
    </div>
  );
}

export function LockupStacked({ fg = "#0E0E0E", h = 64 }: { fg?: string; h?: number }) {
  return (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: h * 0.1 }}>
      <SwingMark fg={fg} size={h * 1.6} />
      <Wordmark fg={fg} h={h * 0.9} />
    </div>
  );
}

/* App-icon / favicon: same rounded‑square container as today's icon, new symbol inside */
export function AppIcon({ size = 96, bg = "#F4F1EA", fg = "#0E0E0E", radius = 0.2 }: { size?: number; bg?: string; fg?: string; radius?: number }) {
  return (
    <div style={{ width: size, height: size, background: bg, borderRadius: size * radius, display: "grid", placeItems: "center" }}>
      <SwingMark fg={fg} size={size * 0.74} />
    </div>
  );
}
