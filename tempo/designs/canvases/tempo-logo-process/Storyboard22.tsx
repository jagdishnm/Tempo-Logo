// PREMIUM ROUND — abstract marks from a few custom curves, finished as app icons with depth.
// Hand-built vectors; brand colours only (graphite, cream, lavender, kiwi, salmon).
import { useId, type CSSProperties, type ReactNode } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";

type Draw = (fill: string) => ReactNode;
type Guides = { v: number[]; h: number[]; c?: [number, number, number][] };
type Mk = { name: string; line: string; words: string[]; draw: Draw; guides: Guides };

/* 1 · FLARE — a T drawn in one breath: flat on top, every other edge a curve. */
const flare: Draw = (f) => <path fill={f} d="M10 14 H90 V32 C70 32 60 42 60 60 C60 74 62 82 68 90 H32 C38 82 40 74 40 60 C40 42 30 32 10 32 Z" />;

/* 2 · ECHO — three beats and a stem. The beats fade like an echo. */
const echo: Draw = (f) => (
  <g fill={f}>
    <rect x="8" y="16" width="24" height="18" rx="9" />
    <rect x="38" y="16" width="24" height="18" rx="9" opacity="0.72" />
    <rect x="68" y="16" width="24" height="18" rx="9" opacity="0.44" />
    <rect x="41" y="42" width="18" height="50" rx="9" />
  </g>
);

/* 3 · HORIZON — the glow on tempo.new's horizon, cut into beats that sweep like a metronome. */
const TICKS: [number, number][] = [
  [-80, 42],
  [-60, 46],
  [-40, 51],
  [-20, 57],
  [0, 62],
  [20, 57],
  [40, 51],
  [60, 46],
  [80, 42],
];
const horizonMark: Draw = (f) => (
  <g>
    {TICKS.map(([a, r], i) => {
      const s = Math.sin((a * Math.PI) / 180);
      const c = Math.cos((a * Math.PI) / 180);
      return (
        <line key={a} x1={50 + 25 * s} y1={84 - 25 * c} x2={50 + r * s} y2={84 - r * c} stroke={f} strokeWidth="7.5" strokeLinecap="round" opacity={1 - i * 0.085} />
      );
    })}
    <circle cx="50" cy="84" r="7" fill={f} />
  </g>
);

/* 4 · BETWEEN — design and code as two blocks under one bar; the T is the space they leave. */
const between: Draw = (f) => (
  <g fill={f}>
    <rect x="10" y="10" width="80" height="17" rx="8.5" />
    <path d="M10 38 H34 C40 38 44 42 44 48 V90 H26 C17 90 10 83 10 74 Z" />
    <path d="M90 38 H66 C60 38 56 42 56 48 V90 H74 C83 90 90 83 90 74 Z" opacity="0.72" />
  </g>
);

const MARKS: Mk[] = [
  { name: "Flare", line: "A T drawn in one breath: flat on top, every other edge a curve.", words: ["fluid", "confident", "crafted"], draw: flare, guides: { v: [10, 40, 50, 60, 90], h: [14, 32, 60, 90], c: [[50, 60, 10]] } },
  { name: "Echo", line: "Three beats and a stem. The beats fade like an echo.", words: ["rhythmic", "light", "precise"], draw: echo, guides: { v: [8, 32, 38, 62, 68, 92], h: [16, 34, 42, 92], c: [[20, 25, 9], [50, 25, 9], [80, 25, 9]] } },
  { name: "Horizon", line: "The glow on tempo.new's horizon, cut into beats that sweep like a metronome.", words: ["radiant", "in motion", "optimistic"], draw: horizonMark, guides: { v: [50], h: [84], c: [[50, 84, 25], [50, 84, 62], [50, 84, 42]] } },
  { name: "Between", line: "Design and code as two blocks under one bar. The T is the space they leave.", words: ["balanced", "structural", "calm"], draw: between, guides: { v: [10, 44, 56, 90], h: [10, 27, 38, 90], c: [[26, 74, 16], [74, 74, 16]] } },
];

function Mark({ m, size, color, grad }: { m: Mk; size: number; color?: string; grad?: [string, string] }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>
      {grad && (
        <defs>
          <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1="25" y1="0" x2="75" y2="100">
            <stop offset="0" stopColor={grad[0]} />
            <stop offset="1" stopColor={grad[1]} />
          </linearGradient>
        </defs>
      )}
      {m.draw(grad ? `url(#g${id})` : (color ?? C.ink))}
    </svg>
  );
}

type Skin = "dark" | "cream" | "lavender" | "dusk";
const SKIN: Record<Skin, { bg: string; ring: string; shadow: string; grad?: [string, string]; color?: string }> = {
  dark: { bg: "linear-gradient(180deg, #232323 0%, #101010 100%)", ring: "rgba(255,255,255,.10)", shadow: "0 22px 44px rgba(1,1,1,.55)", grad: ["#FFFFFF", "#CD9DFA"] },
  cream: { bg: "linear-gradient(180deg, #FDFDFD 0%, #F4F1EA 100%)", ring: "rgba(1,1,1,.06)", shadow: "0 18px 36px rgba(1,1,1,.35)", color: "#0E0E0E" },
  lavender: { bg: "linear-gradient(160deg, #B46CF8 0%, #6808C3 100%)", ring: "rgba(255,255,255,.22)", shadow: "0 22px 44px rgba(104,8,195,.4)", grad: ["#FFFFFF", "#E6CEFC"] },
  dusk: { bg: "radial-gradient(120% 80% at 50% 115%, #FF898C 0%, #9B3BF6 34%, #1C1523 68%, #0E0E0E 100%)", ring: "rgba(255,255,255,.12)", shadow: "0 22px 44px rgba(1,1,1,.55)", grad: ["#FFFFFF", "#F2E6FD"] },
};

function Icon({ m, size, skin = "dark" }: { m: Mk; size: number; skin?: Skin }) {
  const s = SKIN[skin];
  const st: CSSProperties = {
    width: size,
    height: size,
    borderRadius: size * 0.225,
    background: s.bg,
    boxShadow: `inset 0 ${Math.max(1, size / 110)}px 0 rgba(255,255,255,.16), inset 0 0 0 ${Math.max(1, size / 130)}px ${s.ring}, ${size > 60 ? s.shadow : "none"}`,
    display: "grid",
    placeItems: "center",
    flex: "none",
  };
  return (
    <div style={st}>
      <Mark m={m} size={size * 0.56} grad={s.grad} color={s.color} />
    </div>
  );
}

function Construction({ m }: { m: Mk }) {
  return (
    <svg width="230" height="230" viewBox="-12 -12 124 124" style={{ display: "block" }}>
      {m.draw("#4D2672")}
      <g stroke="#E6CEFC" strokeWidth="0.4" strokeDasharray="1.6 1.6" fill="none" opacity="0.9">
        {m.guides.v.map((x) => (
          <line key={`v${x}`} x1={x} y1="-10" x2={x} y2="110" />
        ))}
        {m.guides.h.map((y) => (
          <line key={`h${y}`} x1="-10" y1={y} x2="110" y2={y} />
        ))}
        {m.guides.c?.map(([x, y, r]) => (
          <circle key={`c${x}-${y}-${r}`} cx={x} cy={y} r={r} />
        ))}
      </g>
    </svg>
  );
}

export default function Storyboard22() {
  return (
    <Board no="P" kicker="Premium round · abstract marks, finished as icons" title="Fewer shapes." accent="More finish." dark>
      {/* Dock */}
      <div style={{ display: "grid", placeItems: "center", padding: "36px 0 52px" }}>
        <div style={{ display: "flex", gap: 44, padding: 40, borderRadius: 78, background: "linear-gradient(180deg, #232323, #191919)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.08), 0 30px 80px rgba(1,1,1,.6)" }}>
          {MARKS.map((m) => (
            <Icon key={m.name} m={m} size={230} />
          ))}
        </div>
      </div>

      {MARKS.map((m, i) => (
        <div key={m.name} style={{ display: "grid", gridTemplateColumns: "300px 250px 1fr 300px", gap: 32, alignItems: "center", padding: "32px 0", borderTop: "1px solid #191919" }}>
          <div>
            <div className="tb-mono" style={{ fontSize: 11, color: "#787878" }}>
              0{i + 1}
            </div>
            <div style={{ fontSize: 44, letterSpacing: "-0.05em", fontWeight: 460, marginTop: 4 }}>{m.name}</div>
            <p className="tb-serif" style={{ fontSize: 18, color: "#BABABA", lineHeight: 1.3, marginTop: 6 }}>
              {m.line}
            </p>
            <div style={{ marginTop: 14 }}>
              {m.words.map((w) => (
                <div key={w} style={{ fontSize: 14, color: "#9A9A9A", lineHeight: 1.7 }}>
                  {w}
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "#1C1523", height: 250, display: "grid", placeItems: "center" }}>
            <Construction m={m} />
          </div>

          <div>
            <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
              <Icon m={m} size={112} skin="dusk" />
              <Icon m={m} size={112} skin="lavender" />
              <Icon m={m} size={112} skin="cream" />
              <div style={{ width: 112, height: 112, background: C.paper, display: "grid", placeItems: "center", flex: "none" }}>
                <Mark m={m} size={72} color={C.ink} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-end", marginTop: 22 }}>
              {[48, 32, 24, 16].map((s) => (
                <Icon key={s} m={m} size={s} />
              ))}
              <span className="tb-mono" style={{ fontSize: 10, color: "#787878" }}>
                48 · 32 · 24 · 16 px
              </span>
            </div>
          </div>

          <div style={{ display: "grid", gap: 14 }}>
            <div style={{ border: "1px solid #191919", height: 118, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
              <Mark m={m} size={46} grad={["#FFFFFF", "#CD9DFA"]} />
              <Wordmark h={44} fg={C.paper} />
            </div>
            <div style={{ background: C.paper, height: 118, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
              <Mark m={m} size={46} color={C.ink} />
              <Wordmark h={44} fg={C.ink} />
            </div>
          </div>
        </div>
      ))}
    </Board>
  );
}
