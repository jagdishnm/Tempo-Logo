// Round 5 — each mark fuses three things into ONE form: the letter T, a design sign and a code sign.
// `d` colours the design reading, `c` colours the code reading, `fg` everything else.
import type { CSSProperties } from "react";
import { CursorBreak } from "./marks2";
import { PixelVector, Split } from "./marks3";

const I = "#0E0E0E";
export type P5 = { fg?: string; d?: string; c?: string };
const BG: CSSProperties = { fill: "var(--sk-bg, #FFFFFF)" };

/* 1 · BRACKET T — two square brackets back to back "][" with the feet removed.
   Each half is also a frame corner. The gap between them is the text caret. */
export const BracketT = ({ fg = I, d, c }: P5) => (
  <g>
    <path d="M8 12 H46 V92 H30 V30 H8 Z" fill={d ?? fg} />
    <path d="M92 12 H54 V92 H70 V30 H92 Z" fill={c ?? fg} />
  </g>
);

/* 2 · BRACE T — a curly brace turned on its side: the brace that opens every block of code
   and the dimension brace designers use to mark a measurement. Its point becomes the stem. */
export const BraceT = ({ fg = I, d, c }: P5) => {
  const arm = d ?? c ?? fg;
  return (
    <g fill="none" strokeWidth="13">
      <path d="M50 44 V94" stroke={fg} />
      <path d="M9 8 Q9 27 27 27 H36 Q50 27 50 46" stroke={arm} />
      <path d="M91 8 Q91 27 73 27 H64 Q50 27 50 46" stroke={arm} />
    </g>
  );
};

/* 3 · HANDLE T — the crossbar is a bezier handle (anchor + two control points),
   the stem is a text cursor with its foot. */
export const HandleT = ({ fg = I, d, c }: P5) => (
  <g>
    <rect x="44" y="20" width="12" height="70" fill={c ?? fg} />
    <rect x="30" y="82" width="40" height="10" fill={c ?? fg} />
    <rect x="12" y="17" width="76" height="6" fill={d ?? fg} />
    <circle cx="12" cy="20" r="10" fill={d ?? fg} />
    <circle cx="88" cy="20" r="10" fill={d ?? fg} />
    <rect x="39" y="9" width="22" height="22" fill={d ?? fg} />
  </g>
);

/* 4 · NIB T — the stem is a pen-tool nib; the slit in the nib is the text caret. */
export const NibT = ({ fg = I, d, c }: P5) => (
  <g>
    <rect x="8" y="10" width="84" height="16" fill={fg} />
    <polygon points="28,26 72,26 72,54 50,96 28,54" fill={d ?? fg} />
    <rect x="47" y="50" width="6" height="46" style={c ? undefined : BG} fill={c} />
    <circle cx="50" cy="50" r="7" style={c ? undefined : BG} fill={c} />
  </g>
);

/* 5 · INDENT T — a selected layer on top, an indented block of code below. */
export const IndentT = ({ fg = I, d, c }: P5) => (
  <g>
    <rect x="8" y="10" width="84" height="16" fill={d ?? fg} />
    {[
      [34, 22],
      [48, 14],
      [62, 22],
      [76, 10],
    ].map(([y, w]) => (
      <rect key={y} x="39" y={y} width={w} height="10" fill={c ?? fg} />
    ))}
  </g>
);

/* 6–8 · carried over from earlier rounds because they told the story accurately */
export const SplitT = ({ fg = I, d, c }: P5) => <Split fg={d ?? fg} accent={c ?? fg} />;
export const PixelT = ({ fg = I, d }: P5) => <PixelVector fg={fg} accent={d ?? fg} />;
export const PointerT = ({ fg = I }: P5) => <CursorBreak fg={fg} />;
