// The five marks kept aside. Only the drawings and the icon finish are shared;
// every page is laid out on its own, around its own idea.
import { useId, type ReactNode } from "react";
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
export function PromptArt({ a, b, beat }: { a: string; b: string; beat?: boolean }) {
  return (
    <g strokeLinejoin="round">
      <path d={CURSOR_PLAIN} transform="translate(12 12) scale(54)" fill={a} stroke={a} strokeWidth={0.09} />
      <rect className={beat ? "ts-beat" : undefined} x="55.6" y="71" width="33.4" height="12.8" rx="6.4" fill={b} />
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
export function AllegroArt({ a, b, ob = 1, beat }: { a: string; b: string; ob?: number; beat?: boolean }) {
  const [x1, y1, x2, y2, w] = ALLEGRO_BAR;
  return (
    <g>
      <line className={beat ? "ts-beat" : undefined} x1={x1} y1={y1} x2={x2} y2={y2} stroke={b} strokeWidth={w} strokeLinecap="round" opacity={ob} style={beat ? { animationDelay: "0.3s" } : undefined} />
      <path className={beat ? "ts-beat" : undefined} d={ALLEGRO_FRAME} fill={a} />
    </g>
  );
}
export const allegro: Draw = (f) => <AllegroArt a={f} b={f} ob={0.55} />;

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
export const kit: Draw = () => (
  <g>
    {KIT_HOME.map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <KitPiece i={i} fill={KIT[i]} />
      </g>
    ))}
  </g>
);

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
export const CURVE_L = "M6 22 H24 C38 22 42.5 30 42.5 46 V94";
export const CURVE_R = "M94 22 H76 C62 22 57.5 30 57.5 46 V94";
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
export const bird: Draw = (f) => <BirdSolidArt a={f} b={f} />;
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
            <stop offset="0" stopColor="#232323" />
            <stop offset="1" stopColor="#0E0E0E" />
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
            <stop offset="0" stopColor="#232323" />
            <stop offset="1" stopColor="#0E0E0E" />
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
        <g transform="translate(50 50) scale(0.84) translate(-49.3 -46.7)">
          <PromptArt a={`url(#${g("a")})`} b="#B46CF8" />
        </g>
      </>
    );
  } else if (id === "horizon") {
    // black tile; light along the edge of a dark curve, and its reflection running down from the centre: a T
    art = (
      <>
        <defs>
          <linearGradient id={g("k")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#232323" />
            <stop offset="1" stopColor="#0E0E0E" />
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
          <linearGradient id={g("s")} gradientUnits="userSpaceOnUse" x1="0" y1="57" x2="0" y2="104">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#CD9DFA" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${g("k")})`} />
        <rect width="100" height="100" fill={`url(#${g("h")})`} />
        <g transform="translate(0 -13.8)">
          <circle cx="50" cy="218" r="160" fill="#0A0A0A" />
          <path d="M44 52 H56 V98 A6 6 0 0 1 44 98 Z" fill={`url(#${g("s")})`} />
          <path d="M-37.9 84.3 A120 120 0 0 1 137.9 84.3 A160 160 0 0 0 -37.9 84.3 Z" fill={`url(#${g("a")})`} />
          <path d="M39.5 58.3 L44 58.1 L44 63 Q44 58.4 39.5 58.3 Z M60.5 58.3 L56 58.1 L56 63 Q56 58.4 60.5 58.3 Z" fill={`url(#${g("a")})`} />
        </g>
      </>
    );
  } else if (id === "kit") {
    // black tile; the five parts in their original bright brand colours, as large as the tile allows
    art = (
      <>
        <defs>
          <linearGradient id={g("k")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#232323" />
            <stop offset="1" stopColor="#0E0E0E" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${g("k")})`} />
        <g transform="translate(50 50) scale(0.84) translate(-50 -52)">{size <= 28 ? <KitSmall /> : kit("")}</g>
      </>
    );
  } else if (id === "bird") {
    // black tile; option C of three for now: one bird, a cream wing and a lavender wing
    art = (
      <>
        <defs>
          <linearGradient id={g("k")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#232323" />
            <stop offset="1" stopColor="#0E0E0E" />
          </linearGradient>
          <linearGradient id={g("a")} gradientUnits="userSpaceOnUse" x1="14" y1="14" x2="40" y2="50">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#E6CEFC" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${g("k")})`} />
        <g transform="translate(50 50) scale(0.9) translate(-50 -50)">
          <BirdSolidArt a="#F4F1EA" b="#B46CF8" />
        </g>
      </>
    );
  } else {
    // black tile; a pale frame leaning forward, with one lavender capsule behind it
    art = (
      <>
        <defs>
          <linearGradient id={g("a")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#232323" />
            <stop offset="1" stopColor="#0E0E0E" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${g("a")})`} />
        <g transform="translate(50 50) scale(1) translate(-50 -50)">
          <AllegroArt a="#F4F1EA" b="#B46CF8" />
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
        boxShadow: size > 60 ? "0 18px 36px rgba(1,1,1,.4)" : "0 1px 3px rgba(1,1,1,.3)",
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
        {art}
      </svg>
      <div style={{ position: "absolute", inset: 0, borderRadius: size * 0.225, boxShadow: `inset 0 ${Math.max(1, size / 110)}px 0 rgba(255,255,255,.35), inset 0 0 0 ${Math.max(0.5, size / 160)}px rgba(255,255,255,.14)` }} />
    </div>
  );
}
