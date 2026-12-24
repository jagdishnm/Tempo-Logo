// TEMPO logo ideation — every mark is a <g> on a 100×100 grid so it can be annotated, compared and reused.
// Knockouts use real masks (true negative space); hollow details use the --sk-bg CSS variable.
import { useId, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { WORDMARK_PATHS } from "./brand";

const I = "#0E0E0E";
type P = { fg?: string };
const BG: CSSProperties = { fill: "var(--sk-bg, #FFFFFF)" };
const BGS: CSSProperties = { stroke: "var(--sk-bg, #FFFFFF)" };
const uid = (s: string) => s.replace(/[^a-zA-Z0-9_-]/g, "");

/* ── wrappers ───────────────────────────────────────────── */
export function M({ size = 96, children, style }: { size?: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible", ...style }}>
      {children}
    </svg>
  );
}

export type Note = { t: string; x: number; y: number; to: [number, number]; a?: "start" | "end" | "middle" };

/** A sketch cell: mark + hand‑drawn‑style leader annotations, like a designer's ideation sheet. */
export function Sketch({
  caption,
  notes = [],
  children,
  w = 300,
  verdict,
}: {
  caption?: string;
  notes?: Note[];
  children: ReactNode;
  w?: number;
  verdict?: "yes" | "no" | "star";
}) {
  const id = uid(useId());
  return (
    <figure style={{ margin: 0, position: "relative" }}>
      <svg width={w} height={w * 0.72} viewBox="-42 -10 184 132" style={{ display: "block", overflow: "visible" }}>
        <defs>
          <marker id={`a${id}`} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
            <path d="M0 0 L6 3 L0 6" fill="none" stroke="#9A9A9A" strokeWidth="1" />
          </marker>
        </defs>
        {children}
        {notes.map((n) => {
          const a = n.a ?? (n.x < n.to[0] ? "end" : "start");
          const sx = a === "end" ? n.x + 1.5 : a === "start" ? n.x - 1.5 : n.x;
          const sy = a === "middle" ? (n.y < n.to[1] ? n.y + 2 : n.y - 5) : n.y - 1.4;
          const mx = (sx + n.to[0]) / 2;
          return (
            <g key={n.t + n.x}>
              <path
                d={`M${sx} ${sy} Q${mx} ${sy} ${n.to[0]} ${n.to[1]}`}
                fill="none"
                stroke="#9A9A9A"
                strokeWidth="0.45"
                markerEnd={`url(#a${id})`}
              />
              <text x={n.x} y={n.y} textAnchor={a} fontSize="5.6" fill="#3A3A3A" fontFamily="Host Grotesk, Helvetica, sans-serif">
                {n.t}
              </text>
            </g>
          );
        })}
        {verdict === "yes" && <path d="M-40 -4 l4 4 l8 -9" fill="none" stroke="#009A53" strokeWidth="1.6" strokeLinecap="round" />}
        {verdict === "star" && (
          <g>
            <circle cx="-34" cy="-4" r="7" fill="none" stroke="#820AF4" strokeWidth="1.2" />
            <path d="M-37.5 -4 l2.5 2.5 l4.5 -5" fill="none" stroke="#820AF4" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        )}
        {verdict === "no" && <path d="M-39 -9 l9 9 M-30 -9 l-9 9" stroke="#CC5659" strokeWidth="1.4" strokeLinecap="round" />}
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 11, color: "#787878", textAlign: "center", marginTop: 2, fontFamily: "JetBrains Mono, monospace" }}>{caption}</figcaption>
      )}
    </figure>
  );
}

/* ═════════ 01 · CANVAS — Letter T + selection handles ═════════ */
export const HandlesBox = ({ fg = I }: P) => (
  <g>
    <rect x="14" y="22" width="72" height="16" fill={fg} />
    <rect x="42" y="22" width="16" height="62" fill={fg} />
    <rect x="8" y="12" width="84" height="80" fill="none" stroke={fg} strokeWidth="0.9" strokeDasharray="3 2" />
    {[
      [8, 12],
      [92, 12],
      [8, 92],
      [92, 92],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width="8" height="8" style={BG} stroke={fg} strokeWidth="1.6" />
    ))}
  </g>
);
export const HandlesTerminals = ({ fg = I }: P) => (
  <g>
    <rect x="20" y="20" width="60" height="12" fill={fg} />
    <rect x="44" y="26" width="12" height="52" fill={fg} />
    {[
      [8, 18],
      [76, 18],
      [42, 74],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="16" height="16" style={BG} stroke={fg} strokeWidth="5" />
    ))}
  </g>
);
export const HandlesClosure = ({ fg = I }: P) => (
  <g>
    <rect x="18" y="22" width="64" height="18" fill={fg} />
    <rect x="41" y="22" width="18" height="62" fill={fg} />
    {[
      [10, 12],
      [90, 12],
      [10, 92],
      [90, 92],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width="10" height="10" fill={fg} />
    ))}
  </g>
);
export const HandlesDrag = ({ fg = I }: P) => (
  <g>
    <rect x="8" y="16" width="58" height="18" fill={fg} />
    <rect x="28" y="16" width="18" height="70" fill={fg} />
    <rect x="66" y="16" width="22" height="18" fill="none" stroke={fg} strokeWidth="1" strokeDasharray="2.5 2" />
    <rect x="84" y="20" width="10" height="10" style={BG} stroke={fg} strokeWidth="2" />
    <path d="M70 46 l14 0 m-4 -4 l4 4 l-4 4" fill="none" stroke={fg} strokeWidth="2" strokeLinecap="round" />
  </g>
);

/* ═════════ 02 · DESIGNER × ENGINEER — pointer + I‑beam ═════════ */
export const ptr = (x: number, y: number, s: number) =>
  [
    [0, 0],
    [0, 16],
    [4.2, 12.2],
    [7, 18.6],
    [9.6, 17.4],
    [6.9, 11.2],
    [12.4, 11.2],
  ]
    .map(([a, b]) => `${(x + a * s).toFixed(2)},${(y + b * s).toFixed(2)}`)
    .join(" ");

export const IBeam = ({ fg = I }: P) => (
  <g>
    <rect x="24" y="10" width="52" height="13" fill={fg} />
    <rect x="43" y="10" width="14" height="80" fill={fg} />
    <rect x="24" y="77" width="52" height="13" fill={fg} />
  </g>
);
export const IBeamT = ({ fg = I }: P) => (
  <g>
    <rect x="18" y="10" width="64" height="16" fill={fg} />
    <rect x="42" y="10" width="16" height="80" fill={fg} />
    <rect x="24" y="77" width="52" height="13" fill="none" stroke={fg} strokeWidth="0.9" strokeDasharray="2.5 2" />
  </g>
);
export function CursorT({ fg = I, px = 38, py = 44, s = 1.9, stem = [35, 30] as [number, number], r = 0 }: P & { px?: number; py?: number; s?: number; stem?: [number, number]; r?: number }) {
  const id = uid(useId());
  return (
    <g>
      <defs>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120">
          <rect x="-10" y="-10" width="120" height="120" fill="white" />
          <polygon points={ptr(px, py, s)} fill="black" strokeLinejoin="round" />
        </mask>
      </defs>
      <g mask={`url(#m${id})`}>
        <rect x="8" y="10" width="84" height="24" rx={r} fill={fg} />
        <rect x={stem[0]} y="10" width={stem[1]} height="80" rx={r} fill={fg} />
      </g>
    </g>
  );
}
/** Final cursor: the pointer breaks out of the stem's lower edge — legible down to 16px */
export const CursorBreak = ({ fg = I }: P) => <CursorT fg={fg} px={37} py={45} s={2.5} stem={[34, 32]} />;
export const CursorOnT = ({ fg = I }: P) => (
  <g>
    <rect x="10" y="10" width="80" height="22" fill={fg} />
    <rect x="38" y="10" width="24" height="80" fill={fg} />
    <polygon points={ptr(56, 50, 2.6)} fill={fg} style={BGS} strokeWidth="4" strokeLinejoin="round" paintOrder="stroke" />
  </g>
);
export const TwoCursors = ({ fg = I }: P) => (
  <g>
    <polygon points={ptr(10, 18, 3.2)} fill={fg} strokeLinejoin="round" />
    <rect x="60" y="18" width="32" height="10" fill={fg} />
    <rect x="71" y="18" width="10" height="64" fill={fg} />
    <rect x="60" y="72" width="32" height="10" fill={fg} />
  </g>
);

/* ═════════ 03 · SHIP — Run / play / forward ═════════ */
export const PlayTri = ({ fg = I }: P) => <polygon points="26,14 26,86 86,50" fill={fg} />;
export const FlagT = ({ fg = I }: P) => (
  <g>
    <rect x="8" y="10" width="32" height="16" fill={fg} />
    <rect x="24" y="10" width="16" height="82" fill={fg} />
    <polygon points="40,10 40,48 92,29" fill={fg} />
  </g>
);
export function PlayInT({ fg = I }: P) {
  const id = uid(useId());
  return (
    <g>
      <defs>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="white" />
          <polygon points="41,48 41,80 64,64" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#m${id})`}>
        <rect x="8" y="10" width="84" height="28" fill={fg} />
        <rect x="31" y="10" width="38" height="80" fill={fg} />
      </g>
    </g>
  );
}
export const ArrowT = ({ fg = I }: P) => (
  <g>
    <polygon points="8,12 74,12 92,28 74,44 8,44" fill={fg} />
    <rect x="30" y="12" width="24" height="80" fill={fg} />
  </g>
);

/* ═════════ 04 · MERGE — two branches, one source of truth ═════════ */
export const GitGraph = ({ fg = I }: P) => (
  <g fill="none" stroke={fg} strokeWidth="8" strokeLinecap="round">
    <path d="M50 14 V86" />
    <path d="M22 22 V38 Q22 62 50 62" />
    <circle cx="50" cy="14" r="9" fill={fg} stroke="none" />
    <circle cx="22" cy="22" r="9" fill={fg} stroke="none" />
    <circle cx="50" cy="86" r="9" fill={fg} stroke="none" />
  </g>
);
export const TuningFork = ({ fg = I }: P) => (
  <g>
    <path d="M26 8 V36 Q26 58 50 58 Q74 58 74 36 V8" fill="none" stroke={fg} strokeWidth="16" />
    <rect x="42" y="56" width="16" height="36" fill={fg} />
  </g>
);
export const CommitT = ({ fg = I }: P) => (
  <g>
    <path d="M18 24 H82" stroke={fg} strokeWidth="14" />
    <path d="M50 24 V84" stroke={fg} strokeWidth="16" />
    <circle cx="18" cy="24" r="13" fill={fg} />
    <circle cx="82" cy="24" r="13" fill={fg} />
  </g>
);
export const FlowT = ({ fg = I }: P) => (
  <g fill="none" stroke={fg} strokeWidth="18">
    <path d="M6 21 H28 Q50 21 50 43 V94" />
    <path d="M94 21 H72 Q50 21 50 43" />
  </g>
);
export const FlowCommitT = ({ fg = I }: P) => (
  <g>
    <g fill="none" stroke={fg} strokeWidth="18">
      <path d="M6 21 H28 Q50 21 50 43 V94" />
      <path d="M74 21 H72 Q50 21 50 43" />
    </g>
    <circle cx="82" cy="21" r="12" fill={fg} />
  </g>
);

/* ═════════ 05 · ENSEMBLE — radial forms ═════════ */
const Unit = ({ fg, r, c, s }: { fg: string; r: number; c: [number, number, number, number]; s: [number, number, number, number] }) => (
  <g transform={`rotate(${r} 50 50)`}>
    <rect x={c[0]} y={c[1]} width={c[2]} height={c[3]} fill={fg} />
    <rect x={s[0]} y={s[1]} width={s[2]} height={s[3]} fill={fg} />
  </g>
);
export const RadialFrame = ({ fg = I }: P) => (
  <g>
    {[0, 90, 180, 270].map((r) => (
      <Unit key={r} fg={fg} r={r} c={[30, 6, 40, 12]} s={[44, 18, 12, 22]} />
    ))}
  </g>
);
export const Pinwheel = ({ fg = I }: P) => (
  <g>
    {[0, 90, 180, 270].map((r) => (
      <Unit key={r} fg={fg} r={r} c={[46, 6, 42, 13]} s={[61, 19, 13, 25]} />
    ))}
  </g>
);
export const Triad = ({ fg = I }: P) => (
  <g>
    {[0, 120, 240].map((r) => (
      <Unit key={r} fg={fg} r={r} c={[28, 6, 44, 14]} s={[43, 20, 14, 18]} />
    ))}
  </g>
);

/* ═════════ 06 · TEMPO — timeline, beats, playhead ═════════ */
export const Tracks = ({ fg = I }: P) => (
  <g fill={fg}>
    <rect x="10" y="14" width="56" height="9" rx="4.5" />
    <rect x="26" y="30" width="64" height="9" rx="4.5" />
    <rect x="10" y="46" width="40" height="9" rx="4.5" />
    <rect x="34" y="62" width="48" height="9" rx="4.5" />
    <rect x="18" y="78" width="60" height="9" rx="4.5" />
  </g>
);
export const BeatT = ({ fg = I }: P) => (
  <g fill={fg}>
    <rect x="10" y="10" width="80" height="16" />
    {[32, 48, 64, 80].map((y) => (
      <rect key={y} x="42" y={y} width="16" height="10" />
    ))}
  </g>
);
export const PlayheadT = ({ fg = I }: P) => (
  <g>
    <rect x="6" y="18" width="88" height="14" fill={fg} />
    <rect x="44" y="32" width="12" height="60" fill={fg} />
    <polygon points="33,4 67,4 67,28 50,42 33,28" fill={fg} style={BGS} strokeWidth="4" paintOrder="stroke" strokeLinejoin="round" />
    <rect x="15" y="21.5" width="7" height="7" transform="rotate(45 18.5 25)" style={BG} />
    <rect x="78" y="21.5" width="7" height="7" transform="rotate(45 81.5 25)" style={BG} />
  </g>
);
/** Final playhead: the crossbar is one bar of 4/4 — four beats — the playhead marks “now” */
export const PlayheadBeats = ({ fg = I }: P) => (
  <g>
    <polygon points="22,6 78,6 78,24 50,40 22,24" fill={fg} />
    <rect x="44" y="26" width="12" height="68" fill={fg} />
    {[
      [4, 16],
      [24, 12],
      [64, 12],
      [80, 16],
    ].map(([x, w]) => (
      <rect key={x} x={x} y="47" width={w} height="9" fill={fg} />
    ))}
  </g>
);

/* ═════════ 07 · PRODUCTION — layers & components ═════════ */
const tPath = (x: number, y: number) => `M${x} ${y} h80 v20 h-30 v62 h-20 v-62 h-30 z`;
export const LayersOutline = ({ fg = I }: P) => (
  <g fill="none" stroke={fg} strokeWidth="5" strokeLinejoin="miter">
    <path d={tPath(4, 4)} />
    <path d={tPath(16, 16)} />
  </g>
);
export function LayersOverlap({ fg = I }: P) {
  const id = uid(useId());
  return (
    <g>
      <defs>
        <clipPath id={`c${id}`}>
          <path d={tPath(16, 16)} />
        </clipPath>
      </defs>
      <path d={tPath(4, 4)} fill={fg} clipPath={`url(#c${id})`} />
      <g fill="none" stroke={fg} strokeWidth="4">
        <path d={tPath(4, 4)} />
        <path d={tPath(16, 16)} />
      </g>
    </g>
  );
}
export const LayersSolid = ({ fg = I }: P) => (
  <g>
    <path d={tPath(16, 16)} fill={fg} />
    <path d={tPath(4, 4)} style={BG} stroke={fg} strokeWidth="5" />
  </g>
);

/* ═════════ 08 · HUMAN ELEMENT ═════════ */
export const PersonT = ({ fg = I }: P) => (
  <g fill={fg}>
    <circle cx="50" cy="14" r="10" />
    <rect x="12" y="30" width="76" height="16" />
    <rect x="42" y="30" width="16" height="62" />
  </g>
);
export const TwoPeople = ({ fg = I }: P) => (
  <g fill={fg}>
    <circle cx="28" cy="12" r="9" />
    <circle cx="72" cy="12" r="9" />
    <rect x="6" y="26" width="88" height="15" />
    <rect x="21" y="26" width="14" height="66" />
    <rect x="65" y="26" width="14" height="66" />
  </g>
);
export const SplitT = ({ fg = I }: P) => (
  <g>
    <path d="M8 14 H47 V88 H34 V34 H8 Z" fill={fg} />
    <path d="M53 14 H92 V34 H66 V88 H53 Z" fill="none" stroke={fg} strokeWidth="4" />
  </g>
);

/* ═════════ COMBINATIONS (concept × concept) ═════════ */
export const CursorHandles = ({ fg = I }: P) => (
  <g>
    <g transform="translate(10 10) scale(0.8)">
      <CursorBreak fg={fg} />
    </g>
    {[
      [6, 6],
      [94, 6],
      [6, 94],
      [94, 94],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width="8" height="8" fill={fg} />
    ))}
  </g>
);

/* ═════════ WORDMARK INTEGRATIONS (existing Tempo wordmark) ═════════ */
const [, E_, M_, P_, O_] = WORDMARK_PATHS;
const T_ = WORDMARK_PATHS[0];
export function Word({ fg = I, h = 40, children, vb = "31 0 70 25", skipT = false, skipO = false }: P & { h?: number; children?: ReactNode; vb?: string; skipT?: boolean; skipO?: boolean }) {
  const [, , vw, vh] = vb.split(" ").map(Number);
  return (
    <svg height={h} width={(h * vw) / vh} viewBox={vb} style={{ display: "block", overflow: "visible" }}>
      {!skipT && <path d={T_} fill={fg} />}
      {[E_, M_, P_].map((d) => (
        <path key={d.slice(0, 10)} d={d} fill={fg} />
      ))}
      {!skipO && <path d={O_} fill={fg} />}
      {children}
    </svg>
  );
}
/** T crossbar extends across the whole word: a timeline every letter sits on */
export const WordTimeline = ({ fg = I, h = 40 }: P & { h?: number }) => (
  <Word fg={fg} h={h} skipT vb="31 0 68 25">
    <rect x="31.8" y="5.4" width="65.3" height="1.97" fill={fg} />
    <rect x="36.44" y="5.4" width="2.16" height="14.35" fill={fg} />
    <polygon points="90.6,3.2 94.4,3.2 94.4,6 92.5,7.8 90.6,6" fill={fg} />
  </Word>
);
/** The “o” is selected — the brand's selection box lives in the name */
export const WordSelected = ({ fg = I, h = 40, accent = "#A5E6C4" }: P & { h?: number; accent?: string }) => (
  <Word fg={fg} h={h} vb="31 0 69 25">
    <rect x="84.9" y="8" width="13.2" height="12.9" fill="none" stroke={accent} strokeWidth="0.35" />
    {[
      [84.9, 8],
      [98.1, 8],
      [84.9, 20.9],
      [98.1, 20.9],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x - 0.7} y={y - 0.7} width="1.4" height="1.4" fill="var(--sk-bg,#FFFFFF)" stroke={accent} strokeWidth="0.3" />
    ))}
  </Word>
);
/** A live text cursor closes the name: Tempo is typed, not drawn */
export const WordCursor = ({ fg = I, h = 40, accent = "#A5E6C4" }: P & { h?: number; accent?: string }) => (
  <Word fg={fg} h={h} vb="31 0 71 25">
    <rect x="99.6" y="4.6" width="1.1" height="16.8" fill={accent} />
  </Word>
);
/** Symbol replaces the T inside the wordmark (Pe°ple‑style integration) */
export const WordWithSymbol = ({ fg = I, h = 40, Symbol }: P & { h?: number; Symbol: ComponentType<P> }) => (
  <Word fg={fg} h={h} skipT vb="30 0 69 25">
    <g transform="translate(30.5 3.6) scale(0.138 0.179)">
      <Symbol fg={fg} />
    </g>
  </Word>
);
