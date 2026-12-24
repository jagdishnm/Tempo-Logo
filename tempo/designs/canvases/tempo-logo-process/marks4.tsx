// Round 4 — symbols abstracted from real-world scenes where "tempo" actually happens
// (the technique in the reference file: photo of people from above → nine dots).
// Everything is on a 100×100 grid.
const I = "#0E0E0E";
export type MP = { fg?: string; accent?: string };

/* ══ 1 · THE DOWNBEAT ══ a conductor's four beat points, sized by their stress
   (4/4 accent pattern: strong · weak · medium · weak). Positions: down, left, right, up. */
export const Downbeat = ({ fg = I, accent }: MP) => (
  <g>
    <circle cx="50" cy="72" r="18" fill={accent ?? fg} />
    <circle cx="19" cy="46" r="9" fill={fg} />
    <circle cx="80" cy="44" r="13" fill={fg} />
    <circle cx="50" cy="17" r="9" fill={fg} />
  </g>
);
export const DownbeatLine = ({ fg = I, accent }: MP) => (
  <g>
    <path d="M50 17 L50 72 Q26 72 19 46 Q50 70 80 44 Q72 22 50 17" fill="none" stroke={fg} strokeWidth="3" />
    <Downbeat fg={fg} accent={accent} />
  </g>
);
export const DownbeatRings = ({ fg = I }: MP) => (
  <g>
    <circle cx="50" cy="72" r="18" fill={fg} />
    <circle cx="19" cy="46" r="7" fill="none" stroke={fg} strokeWidth="4" />
    <circle cx="80" cy="44" r="13" fill={fg} />
    <circle cx="50" cy="17" r="7" fill="none" stroke={fg} strokeWidth="4" />
  </g>
);

/* ══ 2 · WARP & WEFT ══ two vertical strands (design) and two horizontal strands (code),
   woven over–under. The result is also "#": the frame tool in design, the hash in code. */
export const Weave = ({ fg = I, accent, r = 0 }: MP & { r?: number }) => {
  const h = accent ?? fg;
  return (
    <g>
      {/* warp (vertical) */}
      <rect x="28" y="8" width="14" height="16" rx={r} fill={fg} />
      <rect x="28" y="46" width="14" height="46" rx={r} fill={fg} />
      <rect x="58" y="8" width="14" height="46" rx={r} fill={fg} />
      <rect x="58" y="76" width="14" height="16" rx={r} fill={fg} />
      {/* weft (horizontal) */}
      <rect x="8" y="28" width="46" height="14" rx={r} fill={h} />
      <rect x="76" y="28" width="16" height="14" rx={r} fill={h} />
      <rect x="8" y="58" width="16" height="14" rx={r} fill={h} />
      <rect x="46" y="58" width="46" height="14" rx={r} fill={h} />
    </g>
  );
};
export const WeaveDiamond = (p: MP) => (
  <g transform="rotate(45 50 50) translate(9 9) scale(0.82)">
    <Weave {...p} />
  </g>
);
export const WeaveRound = (p: MP) => <Weave {...p} r={7} />;

/* ══ 3 · IN STROKE ══ a rowing crew seen from above: one shell, oars alternating sides,
   every blade at the same angle. Stroke rate is literally the crew's tempo. */
const oar = (y: number, side: 1 | -1, fill: string, len = 34, rot = 22) => (
  <rect key={y} x={side === 1 ? 52 : 48 - len} y={y - 4} width={len} height="8" rx="4" fill={fill} transform={`rotate(${side * rot} 50 ${y})`} />
);
export const InStroke = ({ fg = I, accent }: MP) => (
  <g>
    <path d="M50 2 Q59 50 50 98 Q41 50 50 2 Z" fill={fg} />
    {oar(20, 1, accent ?? fg)}
    {oar(38, -1, fg)}
    {oar(56, 1, accent ?? fg)}
    {oar(74, -1, fg)}
  </g>
);
export const InStrokeFlat = ({ fg = I }: MP) => (
  <g>
    <rect x="46" y="4" width="8" height="92" rx="4" fill={fg} />
    {oar(20, 1, fg, 36, 0)}
    {oar(38, -1, fg, 28, 0)}
    {oar(56, 1, fg, 30, 0)}
    {oar(74, -1, fg, 36, 0)}
  </g>
);

/* ══ 4 · FORMATION ══ geese fly in a V and take turns leading. Seen from above, each bird
   is the shape of a cursor: five people on one canvas, heading the same way. */
const dart = (cx: number, cy: number, s: number, fill: string) => (
  <polygon
    key={`${cx}-${cy}`}
    points={`${cx},${cy - s} ${cx + s * 0.82},${cy + s} ${cx},${cy + s * 0.45} ${cx - s * 0.82},${cy + s}`}
    fill={fill}
  />
);
export const Formation = ({ fg = I, accent }: MP) => (
  <g transform="rotate(-20 50 50) translate(5 4) scale(0.9)">
    {dart(50, 20, 17, accent ?? fg)}
    {dart(31, 50, 15, fg)}
    {dart(69, 50, 15, fg)}
    {dart(13, 80, 13, fg)}
    {dart(87, 80, 13, fg)}
  </g>
);
export const FormationThree = ({ fg = I }: MP) => (
  <g>
    {dart(50, 24, 20, fg)}
    {dart(22, 66, 20, fg)}
    {dart(78, 66, 20, fg)}
  </g>
);

/* ══ Inspiration diagrams ══ simple line drawings of the real scene (stand-ins for photos) */
const L = "#565656";
export const SceneConductor = () => (
  <g fill="none" stroke={L} strokeWidth="1.6">
    <path d="M50 12 L50 74" strokeDasharray="4 3" />
    <path d="M50 74 Q30 78 18 50" strokeDasharray="4 3" />
    <path d="M18 50 Q50 76 82 48" strokeDasharray="4 3" />
    <path d="M82 48 Q76 22 50 12" strokeDasharray="4 3" />
    {[
      [50, 74, "1"],
      [18, 50, "2"],
      [82, 48, "3"],
      [50, 12, "4"],
    ].map(([x, y, n]) => (
      <g key={n as string}>
        <circle cx={x as number} cy={y as number} r="6" fill="#FFFFFF" />
        <text x={x as number} y={(y as number) + 2.6} textAnchor="middle" fontSize="7" fill={L} stroke="none" fontFamily="JetBrains Mono, monospace">
          {n}
        </text>
      </g>
    ))}
  </g>
);
export const SceneLoom = () => (
  <g>
    {[20, 35, 50, 65, 80].map((x) => (
      <line key={x} x1={x} y1="8" x2={x} y2="92" stroke="#BABABA" strokeWidth="6" />
    ))}
    {[20, 35, 50, 65, 80].map((y, i) => (
      <line key={y} x1="5" y1={y} x2="95" y2={y} stroke={L} strokeWidth="6" strokeDasharray="15 15" strokeDashoffset={i % 2 ? 2.5 : 17.5} />
    ))}
  </g>
);
export const SceneCrew = () => (
  <g fill="none" stroke={L} strokeWidth="1.6">
    <path d="M50 2 Q57 50 50 98 Q43 50 50 2 Z" />
    {[16, 26, 36, 46, 56, 66, 76, 86].map((y, i) => (
      <g key={y}>
        <circle cx="50" cy={y} r="2.6" fill={L} stroke="none" />
        <line x1="50" y1={y} x2={i % 2 ? 14 : 86} y2={y + 12} />
      </g>
    ))}
  </g>
);
export const SceneFlock = () => (
  <g fill="none" stroke={L} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {[
      [50, 14],
      [36, 32],
      [64, 32],
      [22, 50],
      [78, 50],
      [8, 68],
      [92, 68],
    ].map(([x, y]) => (
      <path key={`${x}-${y}`} d={`M${x - 7} ${y + 5} Q${x - 3} ${y - 1} ${x} ${y + 3} Q${x + 3} ${y - 1} ${x + 7} ${y + 5}`} />
    ))}
  </g>
);
