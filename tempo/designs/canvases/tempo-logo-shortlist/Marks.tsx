// The six marks added after the first five: three with character, and three brought back from earlier rounds.
import { CURSOR_UNIT, CURVE_L, CURVE_R, useSmall } from "./shared";

/** WINK: Tempo's T as a face. The T is the brow and nose; a dot and a caret are the eyes, one winking; the smile is the light from tempo.new. */
export function WinkArt() {
  // Flat: a cream T for the brow and nose, lavender eyes (a dot and a caret), and a salmon smile. No gradient, no finish.
  return (
    <g transform="translate(0 2.8)">
      <rect x="17" y="12" width="66" height="12" rx="6" fill="#F4F1EA" />
      <rect x="44" y="12" width="12" height="40.8" rx="6" fill="#F4F1EA" />
      <circle cx="30" cy="38.4" r="6" fill="#B46CF8" />
      <g transform="rotate(-7 70 38.4)">
        <rect x="62" y="35" width="16" height="6.8" rx="3.4" fill="#B46CF8" />
      </g>
      <path d="M21.7 64 Q50 91 78.3 64" fill="none" stroke="#FF898C" strokeWidth="9.4" strokeLinecap="round" />
    </g>
  );
}
/** SQUASH: Tempo's T, bouncing. A tall T on the way down, and the same T squashed wide as it lands on the beat. */
export function SquashArt() {
  return (
    <g>
      <g fill="#B46CF8" opacity="0.38">
        <rect x="35" y="4" width="30" height="8" rx="4" />
        <rect x="45.5" y="4" width="9" height="44" rx="4.5" />
      </g>
      <ellipse cx="50" cy="91" rx="31" ry="3.2" fill="#6808C3" opacity="0.7" />
      <rect x="35" y="54" width="30" height="33" rx="11" fill="#F4F1EA" />
      <rect x="7" y="52" width="86" height="16" rx="8" fill="#F4F1EA" />
      <g stroke="#B46CF8" strokeWidth="3" strokeLinecap="round">
        <line x1="24" y1="84" x2="15" y2="79" />
        <line x1="76" y1="84" x2="85" y2="79" />
      </g>
    </g>
  );
}
/** BUDDY: Tempo's T, with eyes, in the light of tempo.new. It looks where you are going. */
export function BuddyArt() {
  const small = useSmall();
  // Flat: a cream T, ink eyes with a cream glint, and a lavender cursor beside it. No glow, no gradient, no finish.
  return (
    <g>
      {/* head 76 x 29 (1 : 1.618 squared); the stem is as wide as the head is tall; 70 tall, centred */}
      <rect x="35.5" y="40" width="29" height="45" rx="14.5" fill="#F4F1EA" />
      <rect x="12" y="15" width="76" height="29" rx="14.5" fill="#F4F1EA" />
      <circle cx="36" cy="29.5" r="6.4" fill="#0E0E0E" />
      <circle cx="64" cy="29.5" r="6.4" fill="#0E0E0E" />
      <circle cx="38.2" cy="27.5" r="2" fill="#F4F1EA" />
      <circle cx="66.2" cy="27.5" r="2" fill="#F4F1EA" />
      {/* a teammate on a shared canvas always has a cursor: Buddy's is lavender, beside it */}
      {!small && <path d={CURSOR_UNIT} transform="translate(70 56) scale(19)" fill="#B46CF8" stroke="#B46CF8" strokeWidth={0.14} strokeLinejoin="round" />}
    </g>
  );
}

/**
 * FUSE: a design circle and a code block, fused. Flat, two solid colours. The circle and the block are close to the
 * same size (46 and 38 across) and sit corner to corner; the lavender of the circle flows up a short neck and holds
 * the block's corner, so the two read as one object in two materials. The block carries the prompt, in ink.
 */
export function FuseBack() {
  const small = useSmall();
  return (
    <g>
      <path d="M41.16 45.5 A8 8 0 0 0 52 38.02 V48 H61.98 A8 8 0 0 0 54.5 58.84 A23 23 0 1 1 41.16 45.5 Z" fill="#9B3BF6" />
      <path d="M52 19 A9 9 0 0 1 61 10 H81 A9 9 0 0 1 90 19 V39 A9 9 0 0 1 81 48 H52 Z" fill="#F4F1EA" />
      {!small && (
        <g fill="none" stroke="#0E0E0E" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M61.5 21 L69.5 29 L61.5 37" />
          <path d="M73.5 37 H81" />
        </g>
      )}
    </g>
  );
}
/** PULSE: the dot grid of a canvas, with the T of Tempo lit up in it. The lit dots fade a little down the stem; the rest stay dim. */
export function PulseBack() {
  const at = [22, 50, 78];
  const lit: [number, number, number][] = [
    [0, 0, 1],
    [1, 0, 1],
    [2, 0, 1],
    [1, 1, 1],
    [1, 2, 1],
  ];
  const isLit = (c: number, r: number) => lit.find(([x, y]) => x === c && y === r);
  return (
    <g>
      {/* flat: five cream dots lit, four small lavender dots unlit. No shadow, no shading, no glow. */}
      {at.map((y, r) =>
        at.map((x, c) =>
          isLit(c, r) ? (
            <circle key={`${x}-${y}`} className="ts-beat" cx={x} cy={y} r="11.5" fill="#F4F1EA" style={{ animationDelay: `${(c + r) * 0.14}s` }} />
          ) : (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4.4" fill="#9B3BF6" />
          ),
        ),
      )}
    </g>
  );
}
/** THE CURVE: two easing curves, cream for design and lavender for code, that make a T. Flat: one solid colour each, no gradient and no finish. */
export function CurveBack() {
  const small = useSmall();
  return (
    <g transform="translate(0 -6.5)" fill="none" strokeWidth="12" strokeLinecap="round">
      <path d={CURVE_L} stroke="#F4F1EA" />
      <path d={CURVE_R} stroke="#9B3BF6" />
      {/* each curve starts at a path node, the small square a vector editor puts on an anchor point */}
      {!small && (
        <>
          <rect x="2.9" y="18.9" width="6.2" height="6.2" fill="#0E0E0E" stroke="none" />
          <rect x="90.9" y="18.9" width="6.2" height="6.2" fill="#0E0E0E" stroke="none" />
        </>
      )}
    </g>
  );
}
