// Round 3 — marks built from ONE constructive idea (the lesson from the competitor audit),
// not "letter T + a prop". All on the same 100×100 grid.
import { useId } from "react";

const I = "#0E0E0E";
export type MP = { fg?: string; accent?: string; small?: boolean; colors?: string[] };
const uid = (s: string) => s.replace(/[^a-zA-Z0-9_-]/g, "");

/* ── A · SPLIT ─ the T is the gutter between the panes of the app:
   toolbar on top, design pane left, code pane right. The T is found, not drawn. */
export function Split({ fg = I, accent, small = false }: MP) {
  const id = uid(useId());
  const code = accent ?? fg;
  return (
    <g>
      <defs>
        <clipPath id={`s${id}`}>
          <rect x="6" y="6" width="88" height="88" rx="11" />
        </clipPath>
      </defs>
      <g clipPath={`url(#s${id})`}>
        <rect x="6" y="6" width="88" height="18" fill={fg} />
        <rect x="6" y="40" width="36" height="54" fill={fg} />
        {small ? (
          <rect x="58" y="40" width="36" height="54" fill={code} />
        ) : (
          [
            [40, 36],
            [55, 22],
            [70, 30],
            [85, 16],
          ].map(([y, w]) => <rect key={y} x="58" y={y} width={w} height="9" fill={code} />)
        )}
      </g>
    </g>
  );
}

/* ── B · KIT ─ five primitives, five letters, five tokens.
   Shape · frame · run · code · curve assemble into a T. */
export const KIT_COLORS = ["#9B3BF6", "#FFD55F", "#FF898C", "#A5E6C4", "#34BFFD"];
export function Kit({ fg = I, colors }: MP) {
  const c = colors ?? [fg, fg, fg, fg, fg];
  return (
    <g>
      <circle cx="18" cy="20" r="14" fill={c[0]} />
      <rect x="36" y="6" width="28" height="28" fill={c[1]} />
      <polygon points="68,6 96,20 68,34" fill={c[2]} />
      <g fill={c[3]}>
        <rect x="36" y="38" width="28" height="6" />
        <rect x="36" y="49" width="18" height="6" />
        <rect x="36" y="60" width="24" height="6" />
      </g>
      <path d="M36 70 H64 V98 A28 28 0 0 1 36 70 Z" fill={c[4]} />
    </g>
  );
}

/* ── C · GENERIC <T> ─ the crossbar ends in angle brackets.
   A designer reads a resize handle (↔). An engineer reads <T>, the generic type. */
export function Generic({ fg = I, accent }: MP) {
  const b = accent ?? fg;
  return (
    <g>
      <rect x="14" y="20" width="72" height="12" fill={fg} />
      <rect x="43" y="26" width="14" height="68" fill={fg} />
      <g fill="none" stroke={b} strokeWidth="12" strokeLinejoin="miter">
        <path d="M28 6 L10 26 L28 46" />
        <path d="M72 6 L90 26 L72 46" />
      </g>
    </g>
  );
}

/* ── D · PIXEL → VECTOR ─ one inner corner is a pixel staircase, the other a smooth curve.
   "Control every pixel" on the left, resolved by code on the right. */
export function PixelVector({ fg = I, accent }: MP) {
  const p = accent ?? fg;
  return (
    <g>
      <rect x="8" y="10" width="84" height="20" fill={fg} />
      <rect x="40" y="30" width="20" height="62" fill={fg} />
      <path d="M60 30 H84 Q60 30 60 54 Z" fill={fg} />
      <g fill={p}>
        <rect x="16" y="30" width="24" height="6" />
        <rect x="22" y="36" width="18" height="6" />
        <rect x="28" y="42" width="12" height="6" />
        <rect x="34" y="48" width="6" height="6" />
      </g>
    </g>
  );
}

/* ── Competitor schematics ─ simplified sketches for analysis only, NOT the real logos. */
const G = "#9A9A9A";
export const Schem: Record<string, () => JSX.Element> = {
  Figma: () => (
    <g fill={G}>
      <path d="M50 14 H40 A12 12 0 0 0 40 38 H50 Z" />
      <path d="M50 14 H60 A12 12 0 0 1 60 38 H50 Z" />
      <path d="M50 38 H40 A12 12 0 0 0 40 62 H50 Z" />
      <circle cx="62" cy="50" r="12" />
      <path d="M50 62 H40 A12 12 0 0 0 50 86 Z" />
    </g>
  ),
  Framer: () => (
    <g fill={G}>
      <polygon points="24,12 76,12 76,38 50,38" />
      <polygon points="24,38 50,38 76,64 50,64 50,90 24,64" />
    </g>
  ),
  Sketch: () => (
    <g fill="none" stroke={G} strokeWidth="5" strokeLinejoin="round">
      <polygon points="18,40 34,18 66,18 82,40 50,86" />
      <path d="M18 40 H82 M34 18 L50 86 L66 18" />
    </g>
  ),
  Webflow: () => <path d="M12 30 L28 70 L46 40 L58 70 L90 30" fill="none" stroke={G} strokeWidth="11" strokeLinejoin="round" strokeLinecap="round" />,
  Vercel: () => <polygon points="50,18 90,84 10,84" fill={G} />,
  Linear: () => (
    <g>
      <circle cx="50" cy="50" r="36" fill={G} />
      <g stroke="var(--sk-bg,#FFFFFF)" strokeWidth="5">
        <path d="M10 46 L54 90 M12 62 L38 88 M14 30 L70 86" />
      </g>
    </g>
  ),
  Notion: () => (
    <g fill="none" stroke={G}>
      <rect x="18" y="16" width="64" height="68" rx="8" strokeWidth="6" />
      <path d="M38 68 V34 L62 68 V34" strokeWidth="8" strokeLinejoin="bevel" />
    </g>
  ),
  Cursor: () => (
    <g fill="none" stroke={G} strokeWidth="5" strokeLinejoin="round">
      <polygon points="50,12 84,31 84,69 50,88 16,69 16,31" />
      <path d="M16 31 L84 31 L50 88 M50 50 L84 31" />
    </g>
  ),
};
