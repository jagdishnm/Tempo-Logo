// The four concepts taken forward, on one shared signature: { fg, a }.
// `a` is the accent (code) colour; when it is absent the mark is single-colour.
import { useId } from "react";
import { Kit, KIT_COLORS } from "./marks3";
import { FaceMixed, FaceT, PersonUnder } from "./marks6";

const I = "#0E0E0E";
export type MK = { fg?: string; a?: string };

/* 1 · Two Ways of Seeing */
export const Face = (p: MK) => <FaceMixed {...p} />;
export const FaceAlt = (p: MK) => <FaceT {...p} />;

/* 2 · The Maker */
export const Maker = (p: MK) => <PersonUnder {...p} />;
export const MakerAlt = ({ fg = I, a }: MK) => (
  <g>
    <rect x="8" y="14" width="84" height="22" rx="11" fill={fg} />
    <rect x="41" y="44" width="18" height="48" fill={a ?? fg} />
  </g>
);

/* 3 · The Kit — colour is part of the idea, so the accent switches on all five brand colours */
export const KitMark = ({ fg = I, a }: MK) => (a ? <Kit colors={KIT_COLORS} /> : <Kit fg={fg} />);
export const KitAlt = ({ fg = I, a }: MK) => {
  const c = a ? KIT_COLORS : [fg, fg, fg, fg, fg];
  return (
    <g>
      <circle cx="18" cy="20" r="14" fill={c[0]} />
      <rect x="36" y="6" width="28" height="28" fill={c[1]} />
      <polygon points="68,6 96,20 68,34" fill={c[2]} />
      <rect x="36" y="38" width="28" height="60" fill={c[3]} />
    </g>
  );
};

/* 4 · The Curve — two halves of one square; the gap between them is an easing curve */
function CurveBase({ fg = I, a, x1, x2 }: MK & { x1: number; x2: number }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const p = +(4 + 92 * x1).toFixed(1);
  const q = +(4 + 92 * x2).toFixed(1);
  return (
    <g>
      <defs>
        <clipPath id={`cv${id}`}>
          <rect x="4" y="4" width="92" height="92" rx="21" />
        </clipPath>
      </defs>
      <g clipPath={`url(#cv${id})`}>
        <path d={`M4 4 H96 C${q} 4 ${p} 96 4 96 Z`} fill={fg} />
        <path d={`M96 96 H4 C${p} 96 ${q} 4 96 4 Z`} fill={a ?? fg} />
        <path d={`M4 96 C${p} 96 ${q} 4 96 4`} fill="none" strokeWidth="9" style={{ stroke: "var(--sk-bg, #FFFFFF)" }} />
      </g>
    </g>
  );
}
export const CurveMark = (p: MK) => <CurveBase {...p} x1={0.7} x2={0.3} />;
export const CurveAlt = (p: MK) => <CurveBase {...p} x1={1} x2={0} />;
