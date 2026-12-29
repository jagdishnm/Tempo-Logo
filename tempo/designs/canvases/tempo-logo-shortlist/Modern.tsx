// THE MODERN SET — five marks drawn the way current identity work is drawn: flat, one colour, built from squares,
// quarter circles and straight lines on a grid, with the gaps doing as much work as the shapes. No gloss, no glow.
// Each art takes the colour it is drawn in, so the same drawing serves the dark tile, the light page and the lockup.
import { useId, type ReactNode } from "react";
import { SmallCtx, useSmall } from "./shared";

/**
 * ARCH (shown as "Select"): the T built from two primitives, an arch and a quarter round, and shown the way Tempo's
 * canvas shows a layer you have clicked: inside a selection box with a handle on each corner.
 */
export function ArchArt({ c, box }: { c: string; box?: string }) {
  const small = useSmall();
  const shape = (
    <>
      <path d="M10 42 V36 A22 22 0 0 1 32 14 H68 A22 22 0 0 1 90 36 V42 Z" />
      <path d="M36 46 H64 V90 A28 28 0 0 1 36 62 Z" />
    </>
  );
  if (small)
    return (
      <g transform="translate(0 -2)" fill={c}>
        {shape}
      </g>
    );
  return (
    <g>
      <g transform="translate(50 50) scale(0.74) translate(-50 -52)" fill={c}>
        <path d="M10 42 V36 A22 22 0 0 1 32 14 H68 A22 22 0 0 1 90 36 V42 Z" />
        <path d="M36 46 H64 V90 A28 28 0 0 1 36 62 Z" />
      </g>
      <rect x="12" y="13" width="76" height="74" fill="none" stroke={box ?? c} strokeWidth="2.2" />
      {[
        [12, 13],
        [88, 13],
        [12, 87],
        [88, 87],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 4.5} y={y - 4.5} width="9" height="9" fill={c} />
      ))}
    </g>
  );
}
/**
 * FLOW: a solid T whose right arm does not stop: it turns the corner and pours down into the stem, ending in a
 * point where the two curves meet. The left arm stays square. One side is built, the other is moving.
 */
export function FlowArt({ c }: { c: string }) {
  const id = `fl${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const small = useSmall();
  return (
    <g transform="translate(0 -2)" fill={c}>
      {/* the square arm is the code side: a prompt chevron is cut out of it */}
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
        <rect width="100" height="100" fill="#fff" />
        <path d="M19.6 20.8 L25.8 27 L19.6 33.2" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </mask>
      <path d="M10 14 H64 A26 26 0 0 1 90 40 H88 A26 26 0 0 0 62 66 V90 H36 V40 H10 Z" mask={small ? undefined : `url(#${id})`} />
    </g>
  );
}
/** SPARK: a bar and two quarter rounds inside a soft square. The space they leave is a spark, and it is a T. */
export function SparkArt({ c }: { c: string }) {
  const id = `sp${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <g>
      <clipPath id={id}>
        <rect x="10" y="10" width="80" height="80" rx="18" />
      </clipPath>
      <g clipPath={`url(#${id})`} fill={c}>
        <path d="M10 10 H90 V29 H56.5 Q51.2 26.5 50 15 Q48.8 26.5 43.5 29 H10 Z" />
        <path d="M10 33 A37 57 0 0 1 47 90 H10 Z" />
        <path d="M90 33 A37 57 0 0 0 53 90 H90 Z" />
      </g>
    </g>
  );
}
/**
 * MERGE: a pull request, drawn as its graph. Two branches, design and code, each start at a node and meet on one
 * line; the line runs down to the merged node. The graph is a T.
 */
export function MergeArt({ c, node }: { c: string; node?: string }) {
  const id = `mg${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const small = useSmall();
  return (
    <g transform="translate(0 -4)">
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
        <rect width="100" height="100" fill="#fff" />
        <circle cx="19" cy="26" r="5.2" fill="#000" />
        <circle cx="81" cy="26" r="5.2" fill="#000" />
        <circle cx="50" cy="82" r="5.2" fill="#000" />
      </mask>
      <g mask={small ? undefined : `url(#${id})`} fill={c} stroke={c}>
        <path d="M19 26 H81 M50 26 V82" fill="none" strokeWidth={small ? 15 : 9} strokeLinecap="round" />
        <circle cx="19" cy="26" r={small ? 15 : 12} stroke="none" />
        <circle cx="81" cy="26" r={small ? 15 : 12} stroke="none" />
        <circle cx="50" cy="82" r={small ? 15 : 12} stroke="none" fill={node ?? c} />
      </g>
    </g>
  );
}
/** OFFBEAT: the T cut down the middle, and one half set a beat lower than the other. */
export function OffbeatArt({ c }: { c: string }) {
  const id = `of${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const small = useSmall();
  return (
    <g transform="translate(0 -4)" fill={c}>
      {/* left pane: the canvas, marked with a design cursor. right pane: code, marked with a prompt. Each sign sits in the middle of its arm. */}
      <mask id={`${id}a`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
        <rect width="100" height="100" fill="#fff" />
        <path d="M0 0 L1 0.33 L0.53 0.53 L0.33 1 Z" transform="translate(18.6 22.4) scale(12.5)" fill="#000" stroke="#000" strokeWidth={0.12} strokeLinejoin="round" />
      </mask>
      <mask id={`${id}b`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
        <rect width="100" height="100" fill="#fff" />
        <path d="M69.5 23 L74.8 28.3 L69.5 33.6 M77.6 33.6 H83.6" fill="none" stroke="#000" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </mask>
      <path d="M12 30 A14 14 0 0 1 26 16 H48 V84 H34 V40 H12 Z" mask={small ? undefined : `url(#${id}a)`} />
      <path d="M88 30 A14 14 0 0 0 74 16 H52 V84 H66 V40 H88 Z" transform="translate(0 8)" mask={small ? undefined : `url(#${id}b)`} />
    </g>
  );
}

/** The flat app icon: a plain near-black tile, the mark in cream at 72%, the same visual size as the other rows. */
export function FlatTile({ size, children }: { size: number; children: ReactNode }) {
  return (
    <div style={{ width: size, height: size, flex: "none", borderRadius: size * 0.225, overflow: "hidden", background: "#161616" }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
        <g transform="translate(50 50) scale(0.72) translate(-50 -50)">
          <SmallCtx.Provider value={size <= 32}>{children}</SmallCtx.Provider>
        </g>
      </svg>
    </div>
  );
}

export type Guides = { v?: number[]; h?: number[]; c?: [number, number, number][]; d?: [number, number, number, number][] };
/** The mark at full size with the lines and circles it was built on, the way a construction sheet shows it. */
export function Construct({ size, line, guides, children }: { size: number; line: string; guides: Guides; children: ReactNode }) {
  const g = { stroke: line, strokeWidth: 0.25, fill: "none" } as const;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>
      {children}
      {guides.v?.map((x) => <line key={`v${x}`} x1={x} y1={-60} x2={x} y2={160} {...g} />)}
      {guides.h?.map((y) => <line key={`h${y}`} x1={-90} y1={y} x2={190} y2={y} {...g} />)}
      {guides.d?.map(([x1, y1, x2, y2]) => <line key={`d${x1}-${y1}-${x2}`} x1={x1} y1={y1} x2={x2} y2={y2} {...g} />)}
      {guides.c?.map(([cx, cy, r]) => <circle key={`c${cx}-${cy}-${r}`} cx={cx} cy={cy} r={r} {...g} strokeDasharray="1.2 1.2" />)}
    </svg>
  );
}
