// THE KIT FAMILY, SECOND ROUND — four ideas that start from The Kit (a T made of plain coloured parts) and then
// leave it behind. Each one says something specific about the product instead of only spelling the letter.
// All flat: one soft brand tone per part, no gradient and no finish.

import { useSmall } from "./shared";
const LAV = "#B46CF8";
const MUS = "#FFD55F";
const SAL = "#FF898C";
const MINT = "#A5E6C4";
const BLUE = "#34BFFD";
const CREAM = "#F4F1EA";

/**
 * WORKSPACE: Tempo's own screen, reduced to three shapes. A panel down each side, and the canvas between and above
 * them. The canvas is the T. Two colours only, with generous gaps, so it stays calm.
 */
export function WorkspaceArt() {
  return (
    <g>
      <path d="M17 12 H83 A7 7 0 0 1 90 19 V29 A7 7 0 0 1 83 36 H62 V81 A7 7 0 0 1 55 88 H45 A7 7 0 0 1 38 81 V36 H17 A7 7 0 0 1 10 29 V19 A7 7 0 0 1 17 12 Z" fill={CREAM} />
      <rect x="10" y="43" width="21" height="45" rx="7" fill={LAV} />
      <rect x="69" y="43" width="21" height="45" rx="7" fill={LAV} />
    </g>
  );
}
/**
 * TABS: Tempo's tab bar. Three tabs across the top (a canvas, a doc, an issue), and the one in the middle is open:
 * it runs straight down into its page. The open tab and its page are the stem; the row of tabs is the bar.
 */
export function TabsArt() {
  return (
    <g transform="translate(0 -3)">
      <path d="M10 39 V25 A9 9 0 0 1 19 16 H27 A9 9 0 0 1 36 25 V39 Z" fill={LAV} />
      <path d="M64 39 V25 A9 9 0 0 1 73 16 H81 A9 9 0 0 1 90 25 V39 Z" fill={BLUE} />
      <path d="M38 25 A9 9 0 0 1 47 16 H53 A9 9 0 0 1 62 25 V81 A9 9 0 0 1 53 90 H47 A9 9 0 0 1 38 81 Z" fill={MUS} />
    </g>
  );
}
/**
 * RENDER: one T, half in pixels and half drawn. The left side is built square by square, the way code builds it;
 * the right side is the same shape as one smooth curve, the way a designer draws it.
 */
export function RenderArt() {
  // The colours run in diagonal bands from the top-left corner, in one fixed order, so the pixels read as a
  // sequence instead of confetti.
  const px: [number, number, string][] = [
    [26, 14, LAV],
    [14, 26, LAV],
    [38, 14, SAL],
    [26, 26, SAL],
    [38, 26, MUS],
    [38, 38, MINT],
    [38, 50, BLUE],
    [38, 62, LAV],
    [38, 74, SAL],
  ];
  // Larger in the tile and centred on it; the gap between the two halves is the same 2 units as between pixels.
  return (
    <g transform="translate(50 50) scale(1.15) translate(-50 -49)">
      {px.map(([x, y, c]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" rx="2.4" fill={c} />
      ))}
      <path d="M50 14 H70 A16 16 0 0 1 86 30 V36 H60 V84 H50 Z" fill={CREAM} />
    </g>
  );
}
/**
 * SOURCE: what Tempo is, in one picture. The bar is a design frame on the canvas, with a couple of shapes in it.
 * The stem is the code that frame is made of: four lines of it, in syntax colours. Design on top, standing on its code.
 */
export function SourceArt() {
  const small = useSmall();
  return (
    <g transform="translate(0 -1)">
      <rect x="10" y="12" width="80" height="28" rx="8" fill={LAV} />
      {!small && (
        <>
          <circle cx="27" cy="26" r="6.5" fill={CREAM} />
          <rect x="40" y="19.5" width="13" height="13" rx="3" fill={CREAM} />
        </>
      )}
      <rect x="37" y="45" width="26" height="8" rx="4" fill={MINT} />
      <rect x="37" y="57" width="17" height="8" rx="4" fill={BLUE} />
      <rect x="37" y="69" width="26" height="8" rx="4" fill={MUS} />
      <rect x="37" y="81" width="12" height="8" rx="4" fill={SAL} />
    </g>
  );
}
