// Round 6 — Letter T + the human element. Each mark is drawn from keyword cues on the mind map
// (face, two people, top view, framing fingers, clap, blink…), the way the reference sheets work.
import type { ReactNode } from "react";
import { ptr } from "./marks2";
import { WORDMARK_PATHS } from "./brand";

const I = "#0E0E0E";
export type P6 = { fg?: string; a?: string };

const T = ({ fg }: { fg: string }) => (
  <g fill={fg}>
    <rect x="8" y="12" width="84" height="16" />
    <rect x="42" y="12" width="16" height="80" />
  </g>
);

/* ── A · T + two people = a face (also: two people at one table, seen from above) ── */
export const FaceT = ({ fg = I, a }: P6) => (
  <g>
    <T fg={fg} />
    <circle cx="25" cy="48" r="9" fill={a ?? fg} />
    <circle cx="75" cy="48" r="9" fill={a ?? fg} />
  </g>
);
export const FaceInward = ({ fg = I, a }: P6) => (
  <g>
    <T fg={fg} />
    <circle cx="31" cy="46" r="7" fill={a ?? fg} />
    <circle cx="69" cy="46" r="7" fill={a ?? fg} />
  </g>
);
export const FaceWink = ({ fg = I, a }: P6) => (
  <g>
    <T fg={fg} />
    <circle cx="25" cy="48" r="9" fill={fg} />
    <rect x="65" y="44" width="20" height="7" fill={a ?? fg} />
  </g>
);
export const FaceMixed = ({ fg = I, a }: P6) => (
  <g>
    <T fg={fg} />
    <circle cx="25" cy="48" r="9" fill={fg} />
    <rect x="67" y="40" width="16" height="16" fill={a ?? fg} />
  </g>
);
export const FaceCursors = ({ fg = I, a }: P6) => (
  <g>
    <T fg={fg} />
    <polygon points={ptr(17, 37, 1.25)} fill={fg} />
    <g fill={a ?? fg}>
      <rect x="68" y="37" width="14" height="4" />
      <rect x="73" y="37" width="4" height="22" />
      <rect x="68" y="55" width="14" height="4" />
    </g>
  </g>
);

/* ── B · T + one person ── */
export const PersonUnder = ({ fg = I, a }: P6) => (
  <g>
    <rect x="10" y="10" width="80" height="15" fill={fg} />
    <circle cx="50" cy="41" r="10" fill={a ?? fg} />
    <rect x="42" y="56" width="16" height="36" fill={fg} />
  </g>
);
export const Conductor = ({ fg = I, a }: P6) => (
  <g>
    <circle cx="50" cy="15" r="9" fill={fg} />
    <rect x="14" y="30" width="72" height="13" fill={fg} />
    <rect x="43" y="30" width="14" height="62" fill={fg} />
    <line x1="85" y1="33" x2="97" y2="8" stroke={a ?? fg} strokeWidth="4.5" strokeLinecap="round" />
  </g>
);
export const OpenArms = ({ fg = I }: P6) => (
  <g fill={fg}>
    <circle cx="50" cy="14" r="10" />
    <rect x="12" y="30" width="76" height="16" />
    <rect x="42" y="30" width="16" height="62" />
  </g>
);
export const Pair = ({ fg = I }: P6) => (
  <g fill={fg}>
    <circle cx="28" cy="12" r="9" />
    <circle cx="72" cy="12" r="9" />
    <rect x="6" y="26" width="88" height="15" />
    <rect x="21" y="26" width="14" height="66" />
    <rect x="65" y="26" width="14" height="66" />
  </g>
);

/* ── C · framing fingers = frame corners = brackets ── */
export const Viewfinder = ({ fg = I, a }: P6) => (
  <g fill="none" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 52 V15 H52" stroke={fg} />
    <path d="M85 48 V85 H48" stroke={a ?? fg} />
  </g>
);
export const ViewfinderT = ({ fg = I, a }: P6) => (
  <g>
    <g fill="none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" stroke={a ?? fg}>
      <path d="M10 34 V10 H34" />
      <path d="M90 66 V90 H66" />
    </g>
    <rect x="28" y="30" width="44" height="11" fill={fg} />
    <rect x="44" y="30" width="12" height="42" fill={fg} />
  </g>
);
export const TwoHands = ({ fg = I, a }: P6) => (
  <g fill="none" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22 H40 V88" stroke={fg} />
    <path d="M88 22 H60 V88" stroke={a ?? fg} />
  </g>
);

/* ── D · the beat, made by people ── */
export const Clap = ({ fg = I, a }: P6) => (
  <g fill="none" strokeLinecap="round">
    <path d="M24 88 L45 40" stroke={fg} strokeWidth="17" />
    <path d="M76 88 L55 40" stroke={fg} strokeWidth="17" />
    <g stroke={a ?? fg} strokeWidth="5.5">
      <path d="M50 6 V18" />
      <path d="M28 12 L34 22" />
      <path d="M72 12 L66 22" />
    </g>
  </g>
);

/* ── Wordmark integrations (existing "Tempo" wordmark) ── */
export function Word({ fg = I, h = 48, children, skipT = false }: { fg?: string; h?: number; children?: ReactNode; skipT?: boolean }) {
  return (
    <svg height={h} width={(h * 70) / 25} viewBox="30 0 70 25" style={{ display: "block", overflow: "visible" }}>
      {WORDMARK_PATHS.map((d, i) => (skipT && i === 0 ? null : <path key={d.slice(0, 10)} d={d} fill={fg} />))}
      {children}
    </svg>
  );
}
/** two heads on the shoulders of the “m”: two people, side by side, in the middle of the name */
export const WordPeople = ({ fg = I, a, h = 48 }: P6 & { h?: number }) => (
  <Word fg={fg} h={h}>
    <circle cx="59.7" cy="5.9" r="1.75" fill={a ?? fg} />
    <circle cx="66.8" cy="5.9" r="1.75" fill={a ?? fg} />
  </Word>
);
/** the T of the wordmark gets its two eyes */
export const WordFace = ({ fg = I, a, h = 48 }: P6 & { h?: number }) => (
  <Word fg={fg} h={h}>
    <circle cx="33.6" cy="10.6" r="1.25" fill={a ?? fg} />
    <circle cx="41.4" cy="10.6" r="1.25" fill={a ?? fg} />
  </Word>
);
/** the “o” looks back */
export const WordO = ({ fg = I, a, h = 48 }: P6 & { h?: number }) => (
  <Word fg={fg} h={h}>
    <circle cx="90.2" cy="14" r="0.85" fill={a ?? fg} />
    <circle cx="93" cy="14" r="0.85" fill={a ?? fg} />
  </Word>
);
