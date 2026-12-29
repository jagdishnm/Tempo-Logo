// The five marks kept aside. Only the drawings and the icon finish are shared;
// every page is laid out on its own, around its own idea.
import { createContext, useContext, useId, type ReactNode } from "react";
import "./board.css";

export const K = {
  night: "#010101",
  deep: "#0A0A0A",
  surface: "#191919",
  ink: "#0E0E0E",
  cream: "#F4F1EA",
  white: "#FFFFFF",
  mint: "#A5E6C4",
  lav: "#9B3BF6",
  lavDeep: "#820AF4",
  lavSoft: "#CD9DFA",
  salmon: "#FF898C",
  g400: "#9A9A9A",
  g500: "#787878",
  g600: "#565656",
  g300: "#BABABA",
  line: "#E3E3E3",
};
export const KIT = ["#9B3BF6", "#FFD55F", "#FF898C", "#A5E6C4", "#34BFFD"];
export const KIT_NAMES: [string, string][] = [
  ["Shape", "lavender"],
  ["Frame", "mustard"],
  ["Run", "salmon"],
  ["Code", "kiwi"],
  ["Curve", "blueberry"],
];

export type Draw = (fill: string) => ReactNode;

/**
 * Optical sizes. An app icon at 32px or smaller cannot hold fine detail, so each tile tells the mark inside it
 * whether it is being drawn small, and the mark then leaves out its smallest parts (a prompt, a handle, a dot grid)
 * and keeps only the shape. This is what stops the 16px and 32px icons from turning to specks.
 */
export const SmallCtx = createContext(false);
export const useSmall = () => useContext(SmallCtx);

/**
 * The lit finish shared by every colour mark: the shape gives off a soft bloom of its own colour, sits on a tight
 * shadow, catches light along its upper-left side, falls into deep lavender shade on the far side, and has a fine
 * bright rim. One filter does all of it, so every mark is lit from the same direction. `off` draws the shape plain,
 * for the one-colour marks beside the wordmark.
 */
export function Lit({ children, bloom = 0.5, shadow = 0.5, shade = 0.42, off }: { children: ReactNode; bloom?: number; shadow?: number; shade?: number; off?: boolean }) {
  const id = `lit${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  if (off) return <>{children}</>;
  return (
    <>
      <filter id={id} filterUnits="userSpaceOnUse" x="-30" y="-30" width="160" height="160" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b0" />
        <feComponentTransfer in="b0" result="bloom">
          <feFuncA type="linear" slope={bloom} />
        </feComponentTransfer>
        <feOffset in="SourceAlpha" dy="3" result="s0" />
        <feGaussianBlur in="s0" stdDeviation="2.2" result="s1" />
        <feComponentTransfer in="s1" result="shadow">
          <feFuncA type="linear" slope={shadow} />
        </feComponentTransfer>
        <feOffset in="SourceAlpha" dx="3" dy="5" result="o1" />
        <feComposite in="SourceAlpha" in2="o1" operator="out" result="e1" />
        <feGaussianBlur in="e1" stdDeviation="2.4" result="e1b" />
        <feComposite in="e1b" in2="SourceAlpha" operator="in" result="e1c" />
        <feFlood floodColor="#FFFFFF" floodOpacity="0.5" result="w" />
        <feComposite in="w" in2="e1c" operator="in" result="sheen" />
        <feOffset in="SourceAlpha" dx="-3" dy="-5" result="o2" />
        <feComposite in="SourceAlpha" in2="o2" operator="out" result="e2" />
        <feGaussianBlur in="e2" stdDeviation="2.4" result="e2b" />
        <feComposite in="e2b" in2="SourceAlpha" operator="in" result="e2c" />
        <feFlood floodColor="#321D43" floodOpacity={shade} result="d" />
        <feComposite in="d" in2="e2c" operator="in" result="shade" />
        <feOffset in="SourceAlpha" dx="0.5" dy="0.7" result="o3" />
        <feComposite in="SourceAlpha" in2="o3" operator="out" result="e3" />
        <feFlood floodColor="#FFFFFF" floodOpacity="0.75" result="w2" />
        <feComposite in="w2" in2="e3" operator="in" result="rim" />
        <feMerge>
          <feMergeNode in="bloom" />
          <feMergeNode in="shadow" />
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="shade" />
          <feMergeNode in="sheen" />
          <feMergeNode in="rim" />
        </feMerge>
      </filter>
      <g filter={`url(#${id})`}>{children}</g>
    </>
  );
}

// PULSE (id "flare"): the dot grid of a design canvas, with a beat travelling across it. Nine dots on an even grid;
// the beat starts bottom-left, and each diagonal row it reaches is smaller than the last by the same ratio
// (1.272, the square root of the golden ratio).
export const PULSE_R = [12.5, 9.83, 7.73, 6.07, 4.78]; // radius by distance from the starting corner
export const PULSE_AT = [22, 50, 78]; // grid lines
/** `fills` and `ops` are indexed by distance from the starting corner (0 to 4). */
export function PulseArt({ fills, ops, beat }: { fills: string[]; ops?: number[]; beat?: boolean }) {
  return (
    <g>
      {PULSE_AT.map((y, r) =>
        PULSE_AT.map((x, c) => {
          const d = c + (2 - r);
          return <circle key={`${x}-${y}`} className={beat ? "ts-beat" : undefined} cx={x} cy={y} r={PULSE_R[d]} fill={fills[d]} opacity={ops ? ops[d] : 1} style={beat ? { animationDelay: `${d * 0.16}s` } : undefined} />;
        }),
      )}
    </g>
  );
}
export const flare: Draw = (f) => <PulseArt fills={[f, f, f, f, f]} />;

// Echo: the bar of the T is three beats, each shorter than the last, like a sound dying away. The beats are
// square-cut and one colour, so they read as one bar in three parts and never as eyes over a nose.
// FUSE (id "echo"): design and code joined into a single shape. Design is the circle, carrying a cursor;
// code is the square block, carrying a chevron. Two circles join them, each tangent to the circle and to one edge
// of the block. Circle radius : block half-side : joining radius = 1.618 : 1 : 0.618 (24 : 14.83 : 9.17).
export const FUSE = {
  big: [35, 65, 24],
  block: [53.17, 17.17, 29.67, 6.5], // x, y, side, corner radius
  joinA: [44.00, 33.08, 9.17],
  joinB: [66.92, 56.00, 9.17],
} as const;
export const FUSE_D = "M41.51 41.90 A9.17 9.17 0 0 0 53.17 33.08 V23.67 A6.5 6.5 0 0 1 59.67 17.17 H76.33 A6.5 6.5 0 0 1 82.83 23.67 V40.33 A6.5 6.5 0 0 1 76.33 46.83 H66.92 A9.17 9.17 0 0 0 58.10 58.49 A24 24 0 1 1 41.51 41.90 Z";
/**
 * DUO (id "echo"): one form in two halves. The left half is round (design: a drawn shape); the right half is square
 * (code: a block). A single easing curve runs between them from top to bottom, so the two halves fit each other
 * exactly. a: the round half, b: the square half. The seam between them is cut away, so it shows the background.
 */
export const DUO_ROUND = "M50 14 C74 32 26 68 50 86 A36 36 0 0 1 50 14 Z";
export const DUO_SQUARE = "M50 14 H79 Q86 14 86 21 V79 Q86 86 79 86 H50 C26 68 74 32 50 14 Z";
export const DUO_SEAM = "M50 14 C74 32 26 68 50 86";
export function DuoArt({ a, b, beat }: { a: string; b: string; beat?: boolean }) {
  const id = `du${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
        <rect width="100" height="100" fill="#fff" />
        <path d={DUO_SEAM} fill="none" stroke="#000" strokeWidth="3" />
      </mask>
      <g mask={`url(#${id})`}>
        <path className={beat ? "ts-beat" : undefined} d={DUO_ROUND} fill={a} />
        <path className={beat ? "ts-beat" : undefined} d={DUO_SQUARE} fill={b} style={beat ? { animationDelay: "0.3s" } : undefined} />
      </g>
    </>
  );
}
// PROMPT was chosen from three literal ways to say "design + code"; BraceArt and SplitArt are the two not chosen, kept unused.
const CURSOR_PLAIN = "M0 0 L1 0.33 L0.53 0.53 L0.33 1 Z";
/**
 * PROMPT (id "echo"): a design cursor, and after it the caret a terminal waits on. Together they read as a prompt.
 * The cursor is 54 units; the caret is the cursor's size divided by 1.618 wide (33.4), and that width divided by
 * 1.618 squared tall (12.8). `beat` makes the caret pulse, for the large drawing.
 */
export function PromptArt({ a, b, beat, mood }: { a: string; b: string; beat?: boolean; mood?: boolean }) {
  const id = `pr${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  if (mood) {
    // flat: a solid cream cursor and a solid lavender caret set straight beside it; no gradient and no finish
    return (
      <g>
        <defs>
          <linearGradient id={`${id}c`} gradientUnits="userSpaceOnUse" x1="13" y1="13" x2="62" y2="62">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.6" stopColor="#F4F1EA" />
            <stop offset="1" stopColor="#E3E3E3" />
          </linearGradient>
          <linearGradient id={`${id}k`} gradientUnits="userSpaceOnUse" x1="51.7" y1="0" x2="89" y2="0">
            <stop offset="0" stopColor="#CD9DFA" />
            <stop offset="1" stopColor="#B46CF8" />
          </linearGradient>
          <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
            <path d={CURSOR_PLAIN} transform="translate(13 13) scale(52)" fill="#fff" stroke="#fff" strokeWidth={0.16} strokeLinejoin="round" />
          </mask>
        </defs>
        <rect width="100" height="100" fill="#F4F1EA" mask={`url(#${id}m)`} />
        <g>
          <rect className={beat ? "ts-bob" : undefined} x="51.7" y="70" width="37.3" height="14.2" rx="7.1" fill="#B46CF8" />
        </g>
      </g>
    );
  }
  return (
    <g strokeLinejoin="round">
      <path d={CURSOR_PLAIN} transform="translate(12 12) scale(54)" fill={a} stroke={a} strokeWidth={0.09} />
      <rect className={beat ? "ts-beat" : undefined} x="52.6" y="70" width="36.4" height="13.9" rx="6.95" fill={b} />
    </g>
  );
}
/** BRACES: a drawn shape held between two code braces. */
export function BraceArt({ a, b }: { a: string; b: string }) {
  const brace = "M32 16 C23 16 23 22 23 30 V40 C23 46 19 50 14 50 C19 50 23 54 23 60 V70 C23 78 23 84 32 84";
  return (
    <g>
      <g fill="none" stroke={b} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round">
        <path d={brace} />
        <path d={brace} transform="translate(100 0) scale(-1 1)" />
      </g>
      <circle cx="50" cy="50" r="15" fill={a} />
    </g>
  );
}
/** SPLIT: one cursor. One wing is solid, the other is written in lines of code. */
export function SplitArt({ a, b }: { a: string; b: string }) {
  const id = `sp${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <g strokeLinejoin="round">
      <clipPath id={id}>
        <path d="M14 14 L86 37.8 L52.2 52.2 Z" />
      </clipPath>
      <path d="M14 14 L52.2 52.2 L37.8 86 Z" fill={a} stroke={a} strokeWidth="5" />
      <g clipPath={`url(#${id})`} fill={b}>
        {[17, 26.5, 36, 45.5].map((y) => (
          <rect key={y} x="10" y={y} width="80" height="6" rx="3" />
        ))}
      </g>
    </g>
  );
}
export const echo: Draw = (f) => <PromptArt a={f} b={f} />;


// ALLEGRO (id "curve"): two shapes. A frame leaning forward 14 degrees, and one capsule trailing behind it on the
// same slant. The frame is a golden rectangle (39.6 x 64) with four equal corners; the gap equals the capsule's width.
export const ALLEGRO_FRAME = "M48.00 26.34 A11 11 0 0 1 58.67 18.00 L75.55 18.00 A11 11 0 0 1 86.23 31.66 L75.76 73.66 A11 11 0 0 1 65.08 82.00 L48.20 82.00 A11 11 0 0 1 37.53 68.34 Z";
export const ALLEGRO_BAR: [number, number, number, number, number] = [29.12, 30.61, 19.45, 69.39, 11.52]; // x1, y1, x2, y2, thickness
/** a: frame, b: trail. */
/**
 * ALLEGRO: three design frames, stacked and leaning forward, each fading softly toward its foot, in lavender, salmon
 * and mustard. The front frame carries the T of Tempo, cut out and leaning with it. With `mono`, the frames are
 * drawn in that colour at three strengths, for use beside the wordmark.
 */
const ALLEGRO_STEP = 14; // how far each frame sits behind the next
// One colour family instead of three: deep lavender at the back, lavender in the middle, cream in front. Each sheet
// runs very slightly from light to deep, top to foot, like satin; there is no shadow and no glow.
const ALLEGRO_STEPS: [number, string, number, string][] = [
  [-2 * ALLEGRO_STEP, "#6808C3", 0.3, "#6808C3"],
  [-ALLEGRO_STEP, "#B46CF8", 0.58, "#B46CF8"],
  [0, "#F4F1EA", 1, "#F4F1EA"],
];
const ALLEGRO_T = "M52.9 38.5 H70.9 M61.9 38.5 V63.5"; // centred on the front frame, 18 across and 25 tall
const ALLEGRO_T_LEAN = "translate(61.9 51) skewX(-14) translate(-61.9 -51)";
export function AllegroArt({ mono, beat, small }: { mono?: string; beat?: boolean; small?: boolean; a?: string; b?: string; ob?: number; mood?: boolean }) {
  const id = `ag${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <g transform="translate(2.1 0)">
      <defs>
        {/* the T, leaning at the frames' own 14 degrees, cut out of the front frame for the one-colour mark */}
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="#fff" />
          <g transform={ALLEGRO_T_LEAN} fill="none" stroke="#000" strokeWidth="7.4" strokeLinecap="round" strokeLinejoin="round">
            <path d={ALLEGRO_T} />
          </g>
        </mask>
        {ALLEGRO_STEPS.map(([dx, col, , deep], i) => (
          <linearGradient key={dx} id={`${id}c${i}`} gradientUnits="userSpaceOnUse" x1="0" y1="18" x2="0" y2="82">
            <stop offset="0" stopColor={col} />
            <stop offset="1" stopColor={deep} />
          </linearGradient>
        ))}
        {/* a clean gap between each frame and the one in front of it, so the three read as separate sheets */}
        <mask id={`${id}g`} maskUnits="userSpaceOnUse" x="-40" y="0" width="160" height="100">
          <rect x="-40" width="160" height="100" fill="#fff" />
          <path d={ALLEGRO_FRAME} transform={`translate(${ALLEGRO_STEP} 0)`} fill="#000" stroke="#000" strokeWidth="5" strokeLinejoin="round" />
        </mask>
      </defs>
      {ALLEGRO_STEPS.map(([dx, , op], i) => (small && i === 0 ? null : (
        <g key={dx} transform={`translate(${dx} 0)`} mask={i === 2 ? (mono ? `url(#${id}m)` : undefined) : `url(#${id}g)`}>
          <path className={beat ? "ts-bob" : undefined} d={ALLEGRO_FRAME} fill={mono ?? `url(#${id}c${i})`} opacity={mono ? op : 1} style={beat ? { animationDelay: `${(2 - i) * 0.18}s` } : undefined} />
        </g>
      )))}
      {/* in colour the T is drawn in ink on the front frame, so it reads at any size; in one colour it is cut out */}
      {!mono && (
        <g className={beat ? "ts-bob" : undefined}>
          <g transform={ALLEGRO_T_LEAN} fill="none" stroke="#0E0E0E" strokeWidth={small ? 10.5 : 7.4} strokeLinecap="round" strokeLinejoin="round">
            <path d={ALLEGRO_T} />
          </g>
        </g>
      )}
    </g>
  );
}
export const allegro: Draw = (f) => <AllegroArt mono={f} />;

// Horizon, enhanced: five rays that widen as they leave the sun, and a half sun that sits on the horizon line.
// [angle, outer radius] on the 100 grid; rays start 24 units from the centre.
export const TICKS: [number, number][] = [
  [-72, 46],
  [-36, 58],
  [0, 66],
  [36, 58],
  [72, 46],
];
/** One tapered ray pointing straight up from (cx, cy): narrow at the base, wide and round at the tip. */
export const rayPath = (cx: number, cy: number, r0: number, r1: number, w0: number, w1: number) =>
  `M${cx - w0 / 2} ${cy - r0} L${cx - w1 / 2} ${cy - r1 + w1 / 2} A${w1 / 2} ${w1 / 2} 0 0 1 ${cx + w1 / 2} ${cy - r1 + w1 / 2} L${cx + w0 / 2} ${cy - r0} A${w0 / 2} ${w0 / 2} 0 0 1 ${cx - w0 / 2} ${cy - r0} Z`;
/* HORIZON — the edge of light along a curve, and its reflection falling straight down from the brightest point.
   Together they are a T: the horizon is the bar, the reflection is the stem. Because it is a letter with a solid
   shape, it holds up in one colour without any glow. */
export const HORIZON_BAR = "M8 53.6 A120 120 0 0 1 92 53.6 L92 63.6 A160 160 0 0 0 8 63.6 Z";
export const horizon: Draw = (f) => (
  <g transform="translate(0 -25)">
    <path d={HORIZON_BAR} fill={f} />
    <path d="M44 57 H56 V98 A6 6 0 0 1 44 98 Z" fill={f} />
    <path d="M39.5 58.3 L44 58.1 L44 63 Q44 58.4 39.5 58.3 Z M60.5 58.3 L56 58.1 L56 63 Q56 58.4 60.5 58.3 Z" fill={f} />
  </g>
);

/** The five parts, with softened corners: nothing in the kit comes to a hard point. */
export function KitPiece({ i, fill }: { i: number; fill: string }) {
  const soft = { fill, stroke: fill, strokeWidth: 7, strokeLinejoin: "round" as const };
  if (i === 0) return <circle r="14" fill={fill} />;
  if (i === 1) return <rect x="-14" y="-14" width="28" height="28" rx="6.5" fill={fill} />;
  if (i === 2) return <polygon points="-10.5,-10.5 10.5,0 -10.5,10.5" {...soft} />;
  if (i === 3)
    return (
      <g fill={fill}>
        <rect x="-14" y="-13" width="28" height="10" rx="5" />
        <rect x="-14" y="3" width="17.3" height="10" rx="5" />
      </g>
    );
  // the curve: one quarter of a disc, with lightly softened corners. Kept clear of half-round ends, which read as Figma.
  return <path d="M-12 -12 H12 V12 A24 24 0 0 1 -12 -12 Z" fill={fill} stroke={fill} strokeWidth="4" strokeLinejoin="round" />;
}
const KIT_HOME: [number, number][] = [
  [18, 20],
  [50, 20],
  [82, 20],
  [50, 52],
  [50, 84],
];
// Each part runs from its colour at the top toward the next deeper brand tone of that colour, and every part deepens
// by about the same small amount, so none looks heavier than its neighbours. KIT_END is where each gradient would
// reach the deep tone: the part itself stops at 14, so a far end means only the first part of the blend shows.
const KIT_DEEP = ["#B46CF8", "#FFD55F", "#FF898C", "#A5E6C4", "#34BFFD"]; // flat: each part is one soft brand tone
const KIT_END = [14, 14, 14, 14, 80];
function KitArt() {
  const id = `kt${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <g>
      <defs>
        {KIT.map((c, i) => (
          <linearGradient key={c} id={`${id}${i}`} gradientUnits="userSpaceOnUse" x1="0" y1="-14" x2="0" y2={KIT_END[i]}>
            <stop offset="0" stopColor={KIT_DEEP[i]} />
            <stop offset="1" stopColor={KIT_DEEP[i]} />
          </linearGradient>
        ))}
      </defs>
      <Lit off>
        {KIT_HOME.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <KitPiece i={i} fill={`url(#${id}${i})`} />
          </g>
        ))}
      </Lit>
    </g>
  );
}
export const kit: Draw = () => <KitArt />;

/** The Kit at small sizes: the five parts merge into two shapes, a bar and a stem, that keep all five colours as blends. */
export function KitSmall() {
  const u = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`ks${u}`} gradientUnits="userSpaceOnUse" x1="4" y1="0" x2="96" y2="0">
          <stop offset="0.1" stopColor={KIT[0]} />
          <stop offset="0.5" stopColor={KIT[1]} />
          <stop offset="0.9" stopColor={KIT[2]} />
        </linearGradient>
        <linearGradient id={`kt${u}`} gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="98">
          <stop offset="0.15" stopColor={KIT[3]} />
          <stop offset="0.9" stopColor={KIT[4]} />
        </linearGradient>
      </defs>
      <rect x="4" y="6" width="92" height="28" rx="11" fill={`url(#ks${u})`} />
      <rect x="35" y="40" width="30" height="58" rx="11" fill={`url(#kt${u})`} />
    </g>
  );
}
export const kitSmall: Draw = () => <KitSmall />;
/** The Kit in two colours: the design parts in cream, the code parts in mint. No multi-colour, so nothing in common with Figma. */
export const kitDuo: Draw = () => (
  <g>
    {KIT_HOME.map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <KitPiece i={i} fill={i < 3 ? "#F4F1EA" : "#A5E6C4"} />
      </g>
    ))}
  </g>
);

/** Any mark as a standalone SVG; `grad` paints it white → lavender. */
export function Mark({ draw, size, color = K.ink, grad }: { draw: Draw; size: number; color?: string; grad?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>
      {grad && (
        <defs>
          <linearGradient id={`m${id}`} gradientUnits="userSpaceOnUse" x1="25" y1="0" x2="75" y2="100">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#CD9DFA" />
          </linearGradient>
        </defs>
      )}
      {draw(grad ? `url(#m${id})` : color)}
    </svg>
  );
}

/** The finished icon: dark surface, top highlight, fine bevelled edge. */
export const DUSK = "radial-gradient(120% 78% at 50% 112%, #FF898C 0%, #9B3BF6 36%, #1C1523 70%, #0E0E0E 100%)";
export function Tile({ size, children, bg }: { size: number; children: ReactNode; bg?: string }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        flex: "none",
        borderRadius: size * 0.225,
        background: bg ?? "linear-gradient(180deg, #232323 0%, #0E0E0E 100%)",
        boxShadow: `inset 0 ${Math.max(1, size / 110)}px 0 rgba(255,255,255,.16), inset 0 0 0 ${Math.max(1, size / 130)}px rgba(255,255,255,.10)${size > 60 ? ", 0 22px 44px rgba(1,1,1,.5)" : ""}`,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}
export const Icon = ({ draw, size, bg }: { draw: Draw; size: number; bg?: string }) => (
  <Tile size={size} bg={bg}>
    <Mark draw={draw} size={size * 0.56} grad />
  </Tile>
);

/** The Curve is its own container: two halves of the icon, divided by the easing curve. */
export function CurveIcon({ size, a = K.cream, b = K.mint, gap = K.ink }: { size: number; a?: string; b?: string; gap?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", flex: "none" }}>
      <defs>
        <clipPath id={`c${id}`}>
          <rect x="4" y="4" width="92" height="92" rx="21" />
        </clipPath>
      </defs>
      <g clipPath={`url(#c${id})`}>
        <path d="M4 4 H96 C31.6 4 68.4 96 4 96 Z" fill={a} />
        <path d="M96 96 H4 C68.4 96 31.6 4 96 4 Z" fill={b} />
        <path d="M4 96 C68.4 96 31.6 4 96 4" fill="none" stroke={gap} strokeWidth="9" />
      </g>
    </svg>
  );
}

/* THE CURVE — a T made of two easing curves. Each band starts flat along the top and eases down into the stem:
   one comes in from the design side, one from the code side, and they run down together. It is a letter, and its
   shape is specific to this idea, so it no longer depends on a ribbon or leaf form. */
export const CURVE_L = "M6 22 H24 C38 22 42.5 30 42.5 46 V91";
export const CURVE_R = "M94 22 H76 C62 22 57.5 30 57.5 46 V91";
export function CurveArt({ a, b }: { a: string; b: string }) {
  return (
    <g fill="none" strokeWidth="12">
      <path d={CURVE_L} stroke={a} />
      <path d={CURVE_R} stroke={b} />
    </g>
  );
}
export const ribbon: Draw = (f) => <CurveArt a={f} b={f} />;

/* ── DOCK-FIRST ICONS ──────────────────────────────────────────────────────────────────────────
   In a real dock the dark tile with a small light mark looked like today's icon and like Terminal.
   These versions use a brand-colour tile and let the mark run large, to the edges where it can. */
// FLOCK (id "bird"): three cursors that add up to one. All three are the same size and point the same way. The two
// followers sit along the leader's own two edges, so the outer edges of all three line up and the group itself
// reads as one large cursor.
// One cursor, tip at (0, 0), drawn in a 1 x 1 box and symmetrical about its diagonal.
export const CURSOR_UNIT = "M0 0 L1 0.33 L0.53 0.53 L0.33 1 Z";
// [tip x, tip y, size]: the leader, then the two followers
export const FLOCK: [number, number, number][] = [
  [15.00, 15.00, 30.00],
  [55.00, 28.20, 30.00],
  [28.20, 55.00, 30.00],
];
/** The large cursor the three small ones add up to: [tip x, tip y, size]. */
export const FLOCK_WHOLE: [number, number, number] = [15.00, 15.00, 70.00];
/** `fills` and `ops` run in the same order as FLOCK. */
export function FlockArt({ fills, ops, beat }: { fills: string[]; ops?: number[]; beat?: boolean; gloss?: boolean }) {
  return (
    <g strokeLinejoin="round">
      {FLOCK.map(([x, y, z], i) => (
        <path
          key={i}
          className={beat ? "ts-beat" : undefined}
          d={CURSOR_UNIT}
          transform={`translate(${x} ${y}) scale(${z})`}
          fill={fills[i]}
          stroke={fills[i]}
          strokeWidth={0.1}
          opacity={ops ? ops[i] : 1}
          style={beat ? { animationDelay: `${i === 0 ? 0 : 0.25}s` } : undefined}
        />
      ))}
    </g>
  );
}
// Three ways to say "a team, moving together", shown side by side for a choice. a: the lead colour, b: the second colour.
/** WINGS: two cursors meeting at one point. Together they are a bird seen from above: the point is its beak, the cursors its wings. */
export function WingsArt({ a, b }: { a: string; b: string }) {
  return (
    <g strokeLinejoin="round">
      <path d={CURSOR_UNIT} transform="translate(48.4 28) scale(-44 44)" fill={a} stroke={a} strokeWidth={0.09} />
      <path d={CURSOR_UNIT} transform="translate(51.6 28) scale(44)" fill={b} stroke={b} strokeWidth={0.09} />
    </g>
  );
}
/** FORMATION: five small pointers flying upward in a V, the leader at the point. */
export function FormationArt({ a, b }: { a: string; b: string }) {
  const arrow = "M0 -0.5 L0.42 0.5 L0 0.26 L-0.42 0.5 Z";
  const at: [number, number, number][] = [
    [50, 24, 24],
    [31, 46, 20],
    [69, 46, 20],
    [14, 68, 16.5],
    [86, 68, 16.5],
  ];
  return (
    <g strokeLinejoin="round">
      {at.map(([x, y, z], i) => (
        <path key={i} d={arrow} transform={`translate(${x} ${y}) scale(${z})`} fill={i === 0 ? a : b} stroke={i === 0 ? a : b} strokeWidth={0.12} />
      ))}
    </g>
  );
}
/** TRAIL: one cursor, with two more close behind it. */
export function TrailArt({ a, b }: { a: string; b: string }) {
  return (
    <g strokeLinejoin="round">
      <path d={CURSOR_UNIT} transform="translate(38 38) scale(48)" fill={b} stroke={b} strokeWidth={0.09} opacity="0.45" />
      <path d={CURSOR_UNIT} transform="translate(26 26) scale(48)" fill={b} stroke={b} strokeWidth={0.09} />
      <path d={CURSOR_UNIT} transform="translate(14 14) scale(48)" fill={a} stroke={a} strokeWidth={0.09} />
    </g>
  );
}
// Three cursor-free ways to say "a team, moving together", all built on birds. a: the lead colour, b: the second colour.
// One distant bird: two raised wings meeting at the body, 1 unit across, drawn as a line.
const GULL = "M-0.5 0.12 Q-0.26 -0.3 0 0.06 Q0.26 -0.3 0.5 0.12";
/** SKEIN: five birds flying in a V, the leader at the point. */
export function SkeinArt({ a, b }: { a: string; b: string }) {
  const at: [number, number, number][] = [
    [50, 26, 28],
    [29, 47, 23],
    [71, 47, 23],
    [12.5, 67, 19],
    [87.5, 67, 19],
  ];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {at.map(([x, y, z], i) => (
        <path key={i} d={GULL} transform={`translate(${x} ${y}) scale(${z})`} stroke={i === 0 ? a : b} strokeWidth={0.17} />
      ))}
    </g>
  );
}
/** PAIR: two birds flying together, one just behind the other. */
export function PairArt({ a, b }: { a: string; b: string }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={GULL} transform="translate(40 38) scale(52)" stroke={a} strokeWidth={0.15} />
      <path d={GULL} transform="translate(62 66) scale(42)" stroke={b} strokeWidth={0.15} />
    </g>
  );
}
/** BIRD: one bird, its two wings in two colours. Each wing is one craft; together they fly. */
export function BirdSolidArt({ a, b }: { a: string; b: string }) {
  const wing = "M48.4 78 Q31 45 8 34 Q33 29 48.4 53 Z";
  return (
    <g strokeLinejoin="round">
      <path d={wing} fill={a} stroke={a} strokeWidth="3" />
      <path d={wing} transform="translate(100 0) scale(-1 1)" fill={b} stroke={b} strokeWidth="3" />
    </g>
  );
}
// Three more inventive cursor-free options for the team mark.
/** FOLD: a bird folded from one sheet, in three facets. a: the lit facet, b: the body in shade, c: the wing. */
export function FoldArt({ a, b, c, oc = 1, ob = 1 }: { a: string; b: string; c?: string; oc?: number; ob?: number }) {
  return (
    <g strokeLinejoin="round" strokeWidth="1.2">
      <polygon points="34,49.2 66,43.4 26,13" fill={c ?? b} stroke={c ?? b} opacity={oc} />
      <polygon points="90,46 52,45 10,58" fill={a} stroke={a} />
      <polygon points="88,48.4 12,60.6 48,72" fill={b} stroke={b} opacity={ob} />
    </g>
  );
}
/** WINGBEAT: four feathers fanning from one pivot. It is a wing, and it is the sweep of a metronome arm. */
export function WingbeatArt({ a, b }: { a: string; b: string }) {
  const px = 22;
  const py = 80;
  const feathers: [number, number, string, number][] = [
    [72, 62, a, 1],
    [51, 60, b, 1],
    [30, 55, b, 0.7],
    [9, 47, b, 0.45],
  ];
  return (
    <g strokeLinecap="round">
      {feathers.map(([deg, len, col, op]) => {
        const r = (deg * Math.PI) / 180;
        return <line key={deg} x1={px + 9 * Math.cos(r)} y1={py - 9 * Math.sin(r)} x2={px + len * Math.cos(r)} y2={py - len * Math.sin(r)} stroke={col} strokeWidth="9.5" opacity={op} />;
      })}
    </g>
  );
}
/** ECHELON: five small chevrons, each a bird in the distance, flying as one large chevron. */
export function EchelonArt({ a, b }: { a: string; b: string }) {
  const chevron = "M-0.3 -0.5 L0.3 0 L-0.3 0.5";
  const at: [number, number, number][] = [
    [80, 50, 23],
    [55, 30.5, 19.5],
    [55, 69.5, 19.5],
    [31, 13, 16.5],
    [31, 87, 16.5],
  ];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {at.map(([x, y, z], i) => (
        <path key={i} d={chevron} transform={`translate(${x} ${y}) scale(${z})`} stroke={i === 0 ? a : b} strokeWidth={0.27} />
      ))}
    </g>
  );
}
// A third set for the team mark: each has a second reading hidden in it.
/** SOAR: a bird seen from below, wings spread and tail down. It is also the letter T. a: wings, b: body and tail. */
export function SoarArt({ a, b }: { a: string; b: string }) {
  return (
    <g strokeLinejoin="round" strokeWidth="2">
      <path d="M6 41 Q28 20 50 31 Q72 20 94 41 Q72 34 57 44 H43 Q28 34 6 41 Z" fill={a} stroke={a} />
      <path d="M43.6 48 H56.4 V79 L50 88 L43.6 79 Z" fill={b} stroke={b} />
    </g>
  );
}
/** BUILD: a bird assembled from the shapes of a design tool: half-disc, circle, triangle, quarter-disc and a bar. */
export function BuildArt({ a, b, mono }: { a: string; b: string; mono?: boolean }) {
  const c = (col: string) => (mono ? a : col);
  return (
    <g>
      <line x1="27" y1="57" x2="9" y2="45" stroke={c("#FF898C")} strokeWidth="9" strokeLinecap="round" opacity={mono ? 0.55 : 1} />
      <path d="M22 52 A26 26 0 0 0 74 52 Z" fill={b} />
      <path d="M32 52 H52 A20 20 0 0 1 32 72 Z" fill={c("#CD9DFA")} opacity={mono ? 0.55 : 1} />
      <circle cx="72" cy="40" r="12" fill={a} />
      <polygon points="84,34.5 95,40 84,45.5" fill={c("#FFD55F")} stroke={c("#FFD55F")} strokeWidth="2" strokeLinejoin="round" opacity={mono ? 0.55 : 1} />
    </g>
  );
}
/** BEAT: one line with a single beat in it. The beat is a bird on the horizon. a: the bird, b: the line. */
export function BeatArt({ a, b }: { a: string; b: string }) {
  return (
    <g fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 60 H24" stroke={b} />
      <path d="M76 60 H94" stroke={b} />
      <path d="M30 60 Q38 26 50 54 Q62 26 70 60" stroke={a} />
    </g>
  );
}
/**
 * SWEEP (id "bird"): the swing of a metronome arm, drawn as light. One arm from a pivot to a bright bob, and behind
 * the bob the trail it has just travelled, thinning to a point and fading out. The bob and the pivot are 1.618 to 1. The arc swings 32 degrees either side of upright. With `mono`
 * set, everything is drawn in that one colour (the arc at reduced strength) for use beside the wordmark.
 */
export const SWEEP = { pivot: [46, 84], bob: [76.74, 34.81], band: "M7.02 40.71 L8.02 39.81 L9.03 38.92 L10.05 38.04 L11.09 37.19 L12.15 36.36 L13.23 35.55 L14.32 34.76 L15.44 33.99 L16.57 33.24 L17.72 32.52 L18.88 31.82 L20.06 31.15 L21.25 30.50 L22.47 29.88 L23.69 29.28 L24.93 28.71 L26.19 28.16 L27.46 27.64 L28.74 27.15 L30.03 26.69 L31.33 26.25 L32.65 25.85 L33.98 25.47 L35.31 25.12 L36.66 24.80 L38.02 24.51 L39.38 24.25 L40.75 24.02 L42.13 23.82 L43.52 23.65 L44.91 23.51 L46.30 23.40 L47.70 23.33 L49.11 23.28 L50.51 23.27 L51.92 23.28 L53.33 23.33 L54.75 23.42 L56.16 23.53 L57.57 23.67 L58.98 23.85 L60.39 24.06 L61.80 24.30 L63.20 24.58 L64.60 24.88 L65.99 25.22 L67.38 25.59 L68.76 26.00 L70.14 26.43 L71.51 26.90 L72.87 27.40 L74.22 27.93 L75.56 28.49 L76.89 29.08 L78.21 29.71 L79.52 30.36 L73.95 39.27 L72.98 38.53 L71.98 37.82 L70.96 37.12 L69.93 36.46 L68.87 35.81 L67.80 35.19 L66.72 34.59 L65.61 34.02 L64.50 33.48 L63.36 32.96 L62.21 32.46 L61.05 32.00 L59.88 31.56 L58.69 31.14 L57.49 30.76 L56.28 30.40 L55.06 30.07 L53.83 29.77 L52.59 29.50 L51.34 29.26 L50.08 29.05 L48.82 28.87 L47.55 28.72 L46.28 28.60 L45.00 28.51 L43.71 28.45 L42.43 28.42 L41.14 28.42 L39.85 28.46 L38.56 28.52 L37.26 28.62 L35.97 28.75 L34.68 28.90 L33.40 29.09 L32.11 29.32 L30.83 29.57 L29.56 29.85 L28.29 30.17 L27.02 30.52 L25.77 30.90 L24.52 31.30 L23.28 31.75 L22.05 32.22 L20.83 32.72 L19.62 33.25 L18.43 33.81 L17.24 34.41 L16.08 35.03 L14.92 35.68 L13.78 36.37 L12.66 37.08 L11.56 37.82 L10.48 38.59 L9.41 39.39 L8.37 40.22 L7.36 41.08 Z", from: 7.02, to: 76.74 } as const;
/**
 * BEATS (id "bird"): three beats make the T. Three overlapping discs, each a little smaller than the last and each
 * fading softly toward its foot, form the bar; one stem stands under them. Three lavenders, deep to pale, on a cream
 * stem. With `mono`, everything is drawn in that colour, the beats at three strengths.
 */
const SWEEP_DISCS: [number, number, number, string, number][] = [
  [27, 31, 16, "#34BFFD", 1],
  [51, 31, 14.19, "#A5E6C4", 0.72],
  [71.57, 31, 12.58, "#FFD55F", 0.48],
];
export function SweepArt({ mono, beat }: { mono?: string; beat?: boolean }) {
  const id = `sw${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <g>
      {!mono && (
        <defs>
          {SWEEP_DISCS.map(([cx, cy, r, col], i) => (
            <linearGradient key={cx} id={`${id}${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={cy - r} x2="0" y2={cy + r}>
              <stop offset="0" stopColor={col} />
              <stop offset="1" stopColor={["#34BFFD", "#A5E6C4", "#FFD55F"][i]} />
            </linearGradient>
          ))}
        </defs>
      )}
      <Lit off>
        <rect x="40.6" y="44" width="14" height="45.2" rx="7" fill={mono ?? "#F4F1EA"} />
      </Lit>
      {SWEEP_DISCS.map(([cx, cy, r, , op], i) => (
        <Lit key={cx} off>
        <circle className={beat ? "ts-bob" : undefined} cx={cx} cy={cy} r={r} fill={mono ?? `url(#${id}${i})`} opacity={mono ? op : 1} style={beat ? { animationDelay: `${i * 0.2}s` } : undefined} />
        </Lit>
      ))}
    </g>
  );
}
export const bird: Draw = (f) => <SweepArt mono={f} />;
export const FLOCK_COLORS = ["#F4F1EA", "#B46CF8", "#B46CF8"];

export type BoldId = "flare" | "echo" | "horizon" | "kit" | "curve" | "bird";
export function BoldIcon({ id, size }: { id: BoldId; size: number }) {
  const u = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const g = (n: string) => `b${n}${u}`;
  let art: ReactNode = null;
  if (id === "flare") {
    // black tile; nine dots, white where the beat starts, deepening through lavender as it travels
    art = (
      <>
        <defs>
          <linearGradient id={g("k")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#161616" />
            <stop offset="1" stopColor="#161616" />
          </linearGradient>
          <linearGradient id={g("a")} gradientUnits="userSpaceOnUse" x1="50" y1="8" x2="50" y2="94">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.45" stopColor="#E6CEFC" />
            <stop offset="1" stopColor="#9B3BF6" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${g("k")})`} />
        <g transform="translate(50 50) scale(0.82) translate(-48 -52)">
          <PulseArt fills={["#FFFFFF", "#E6CEFC", "#CD9DFA", "#9B3BF6", "#6808C3"]} />
        </g>
      </>
    );
  } else if (id === "echo") {
    // black tile; a white-to-pale-lavender cursor and a lavender caret
    art = (
      <>
        <defs>
          <linearGradient id={g("k")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#161616" />
            <stop offset="1" stopColor="#161616" />
          </linearGradient>
          <linearGradient id={g("a")} gradientUnits="userSpaceOnUse" x1="20" y1="14" x2="50" y2="86">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#E6CEFC" />
          </linearGradient>
          <linearGradient id={g("b")} gradientUnits="userSpaceOnUse" x1="86" y1="14" x2="50" y2="86">
            <stop offset="0" stopColor="#B46CF8" />
            <stop offset="1" stopColor="#6808C3" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${g("k")})`} />
        <g transform="translate(50 50) scale(0.84) translate(-48.9 -46.5)">
          <PromptArt a="#FFFFFF" b="#FFFFFF" mood />
        </g>
      </>
    );
  } else if (id === "horizon") {
    // black tile; light along the edge of a dark curve, and its reflection running down from the centre: a T
    art = (
      <>
        <defs>
          <linearGradient id={g("k")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#161616" />
            <stop offset="1" stopColor="#161616" />
          </linearGradient>
          <radialGradient id={g("h")} gradientUnits="userSpaceOnUse" cx="50" cy="52" r="46">
            <stop offset="0" stopColor="#FF898C" stopOpacity="0.5" />
            <stop offset="0.5" stopColor="#9B3BF6" stopOpacity="0.28" />
            <stop offset="1" stopColor="#9B3BF6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={g("a")} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0">
            <stop offset="0" stopColor="#B46CF8" />
            <stop offset="0.26" stopColor="#FF898C" />
            <stop offset="0.4" stopColor="#FFFFFF" />
            <stop offset="0.6" stopColor="#FFFFFF" />
            <stop offset="0.74" stopColor="#FF898C" />
            <stop offset="1" stopColor="#B46CF8" />
          </linearGradient>
          <linearGradient id={g("s")} gradientUnits="userSpaceOnUse" x1="0" y1="57" x2="0" y2="108">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#CD9DFA" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${g("k")})`} />
        <rect width="100" height="100" fill={`url(#${g("h")})`} />
        <g transform="translate(0 -15.8)">
          <circle cx="50" cy="218" r="160" fill="#0A0A0A" />
          {/* the ground under the light is the canvas. Its dot grid is fine and even, centred on the stem, brightest
              where the light lands and fading as it runs down and out to the sides. */}
          {size > 32 &&
            [73, 81, 89, 97, 105, 113].map((y, row) =>
            [14, 22, 30, 38, 46, 54].map((dx, col) =>
              [50 - dx, 50 + dx].map((x) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="0.8" fill="#F4F1EA" opacity={Math.max(0.07, 0.5 - row * 0.075 - col * 0.035)} />
              )),
            ),
          )}
          <Lit bloom={0.45} shadow={0.25} shade={0.18}>
          <path d="M44 52 H56 V101.8 A6 6 0 0 1 44 101.8 Z" fill={`url(#${g("s")})`} />
          <path d="M-37.9 84.3 A120 120 0 0 1 137.9 84.3 A160 160 0 0 0 -37.9 84.3 Z" fill={`url(#${g("a")})`} />
          <path d="M39.5 58.3 L44 58.1 L44 63 Q44 58.4 39.5 58.3 Z M60.5 58.3 L56 58.1 L56 63 Q56 58.4 60.5 58.3 Z" fill={`url(#${g("a")})`} />
          </Lit>
        </g>
      </>
    );
  } else if (id === "kit") {
    // black tile; the five parts in their original bright brand colours, as large as the tile allows
    art = (
      <>
        <defs>
          <linearGradient id={g("k")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#161616" />
            <stop offset="1" stopColor="#161616" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${g("k")})`} />
        <g transform="translate(50 50) scale(0.84) translate(-50 -52)">{size <= 28 ? <KitSmall /> : kit("")}</g>
      </>
    );
  } else if (id === "bird") {
    // black tile; the metronome's sweep in light: a fading lavender-to-salmon arc, a white bob, and its arm
    art = (
      <>
        <defs>
          <linearGradient id={g("k")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#161616" />
            <stop offset="1" stopColor="#161616" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${g("k")})`} />
        <g transform="translate(50 50) scale(0.98) translate(-47.6 -52.1)">
          <SweepArt />
        </g>
      </>
    );
  } else {
    // black tile; a pale frame leaning forward, with one lavender capsule behind it
    art = (
      <>
        <defs>
          <linearGradient id={g("a")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#161616" />
            <stop offset="1" stopColor="#161616" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${g("a")})`} />
        <g transform="translate(50 50) scale(1) translate(-50 -50)">
          <AllegroArt small={size <= 32} />
        </g>
      </>
    );
  }
  return (
    <div
      style={{
        width: size,
        height: size,
        flex: "none",
        position: "relative",
        borderRadius: size * 0.225,
        overflow: "hidden",
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
        <SmallCtx.Provider value={size <= 32}>{art}</SmallCtx.Provider>
      </svg>
    </div>
  );
}
