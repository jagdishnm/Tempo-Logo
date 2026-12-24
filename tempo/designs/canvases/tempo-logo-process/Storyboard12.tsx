// THE CURVE — the logo is an easing curve: the one object where design, code and time already meet.
// Designers drag its handles, engineers type its four numbers, and it is literally tempo:
// how something moves through time. The mark is live: it changes tempo, and eases with its own curve.
import { useEffect, useId, useState, type CSSProperties } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";

const NIGHT = "#010101";
type Tempo = { name: string; x1: number; x2: number };
const TEMPOS: Tempo[] = [
  { name: "Largo", x1: 0.3, x2: 0.7 },
  { name: "Andante", x1: 0.5, x2: 0.5 },
  { name: "Allegro", x1: 0.7, x2: 0.3 },
  { name: "Presto", x1: 1, x2: 0 },
];
const BRAND = TEMPOS[2];
const css = (t: Tempo) => `cubic-bezier(${t.x1}, 0, ${t.x2}, 1)`;

const geo = ({ x1, x2 }: Tempo) => {
  const a = +(4 + 92 * x1).toFixed(1);
  const b = +(4 + 92 * x2).toFixed(1);
  return {
    a,
    b,
    curve: `M4 96 C${a} 96 ${b} 4 96 4`,
    top: `M4 4 H96 C${b} 4 ${a} 96 4 96 Z`,
    bottom: `M96 96 H4 C${a} 96 ${b} 4 96 4 Z`,
  };
};

function Curve({ t = BRAND, size = 96, design = C.paper, code = C.signal, gap = NIGHT, live = false }: { t?: Tempo; size?: number; design?: string; code?: string; gap?: string; live?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const g = geo(t);
  const st = (d: string): CSSProperties => (live ? ({ d: `path("${d}")`, transition: `d 1s ${css(t)}` } as CSSProperties) : {});
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
      <defs>
        <clipPath id={`k${id}`}>
          <rect x="4" y="4" width="92" height="92" rx="21" />
        </clipPath>
      </defs>
      <g clipPath={`url(#k${id})`}>
        <path d={g.top} style={st(g.top)} fill={design} />
        <path d={g.bottom} style={st(g.bottom)} fill={code} />
        <path d={g.curve} style={st(g.curve)} fill="none" stroke={gap} strokeWidth="9" />
      </g>
    </svg>
  );
}

function Construction({ t = BRAND, size = 240 }: { t?: Tempo; size?: number }) {
  const g = geo(t);
  return (
    <svg width={size} height={size} viewBox="-6 -6 112 112" style={{ display: "block" }}>
      <rect x="4" y="4" width="92" height="92" fill="none" stroke="#3A3A3A" strokeWidth="1" />
      <line x1="4" y1="96" x2={g.a} y2="96" stroke={C.signal} strokeWidth="1.4" />
      <line x1="96" y1="4" x2={g.b} y2="4" stroke={C.signal} strokeWidth="1.4" />
      <path d={g.curve} fill="none" stroke={C.paper} strokeWidth="3.5" />
      <circle cx={g.a} cy="96" r="4.5" fill={C.signal} />
      <circle cx={g.b} cy="4" r="4.5" fill={C.signal} />
      <rect x="0.5" y="92.5" width="7" height="7" fill={NIGHT} stroke={C.paper} strokeWidth="1.4" />
      <rect x="92.5" y="0.5" width="7" height="7" fill={NIGHT} stroke={C.paper} strokeWidth="1.4" />
    </svg>
  );
}

function Runner({ t, color = C.signal }: { t: Tempo; color?: string }) {
  return (
    <div style={{ position: "relative", height: 14, background: "#191919", borderRadius: 99 }}>
      <div className="tb-run" style={{ position: "absolute", top: 0, width: 14, height: 14, borderRadius: 99, background: color, animationTimingFunction: css(t) }} />
    </div>
  );
}

const Label = ({ children }: { children: string }) => (
  <div className="tb-label" style={{ color: "#9A9A9A", marginBottom: 12 }}>
    {children}
  </div>
);

export default function Storyboard12() {
  const [i, setI] = useState(2);
  useEffect(() => {
    const h = setInterval(() => setI((v) => (v + 1) % TEMPOS.length), 2400);
    return () => clearInterval(h);
  }, []);
  const now = TEMPOS[i];

  return (
    <Board no="07" kicker="The big idea" title="The logo is" accent="a tempo." dark>
      {/* Hero: the live mark */}
      <div style={{ display: "grid", gridTemplateColumns: "520px 1fr", gap: 56, alignItems: "center" }}>
        <div style={{ background: "#0A0A0A", border: "1px solid #191919", height: 520, display: "grid", placeItems: "center", position: "relative" }}>
          <Curve t={now} size={320} live />
          <div style={{ position: "absolute", left: 22, bottom: 18, right: 22, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 26, letterSpacing: "-0.03em" }}>{now.name}</span>
            <span className="tb-mono" style={{ fontSize: 13, color: C.signal }}>
              {css(now)}
            </span>
          </div>
          <span className="tb-label" style={{ position: "absolute", left: 22, top: 18, color: "#787878" }}>
            Live · changes tempo every beat
          </span>
        </div>
        <div>
          <p style={{ fontSize: 46, lineHeight: 1.05, letterSpacing: "-0.045em", fontWeight: 460 }}>
            There is one object where design, code and time already meet: <span style={{ color: C.signal }}>the easing curve.</span>
          </p>
          <div style={{ marginTop: 32 }}>
            {[
              ["Designers", "drag its two handles."],
              ["Engineers", "type its four numbers."],
              ["And it is tempo itself:", "how a thing moves through time."],
            ].map(([a, b]) => (
              <div key={a} style={{ fontSize: 24, letterSpacing: "-0.02em", padding: "14px 0", borderTop: "1px solid #232323" }}>
                <span style={{ color: C.paper }}>{a} </span>
                <span className="tb-serif" style={{ color: "#BABABA" }}>
                  {b}
                </span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 16, color: "#9A9A9A", marginTop: 20, lineHeight: 1.5, maxWidth: 560 }}>
            The mark is two halves of one square — design and code — and the line that separates them is that curve. Change the curve and the logo changes tempo.
          </p>
        </div>
      </div>

      {/* Three readings */}
      <div style={{ marginTop: 48 }}>
        <Label>One mark, three readings</Label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          <div style={{ background: "#0A0A0A", border: "1px solid #191919", padding: 24 }}>
            <div style={{ height: 240, display: "grid", placeItems: "center" }}>
              <Curve size={200} gap="#0A0A0A" />
            </div>
            <div style={{ fontSize: 22, letterSpacing: "-0.03em", marginTop: 12 }}>1 · Two equal halves</div>
            <p style={{ fontSize: 14, color: "#BABABA", marginTop: 6, lineHeight: 1.45 }}>
              Design in cream, code in mint. Turn one half 180° and it is the other: neither comes first. <i>Symmetry, similarity.</i>
            </p>
          </div>
          <div style={{ background: "#0A0A0A", border: "1px solid #191919", padding: 24 }}>
            <div style={{ height: 240, display: "grid", placeItems: "center" }}>
              <Construction />
            </div>
            <div style={{ fontSize: 22, letterSpacing: "-0.03em", marginTop: 12 }}>2 · The gap is a curve</div>
            <p style={{ fontSize: 14, color: "#BABABA", marginTop: 6, lineHeight: 1.45 }}>
              Nothing is drawn there. The eye finds the easing curve in the space between the halves, handles and all. <i>Figure–ground, continuity.</i>
            </p>
          </div>
          <div style={{ background: "#0A0A0A", border: "1px solid #191919", padding: 24 }}>
            <div style={{ height: 240, display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
              <div className="tb-mono" style={{ fontSize: 15, color: C.paper, lineHeight: 1.7 }}>
                <span style={{ color: "#787878" }}>:root {"{"}</span>
                <br />
                &nbsp;&nbsp;--tempo: <span style={{ color: C.signal }}>{css(BRAND)}</span>;
                <br />
                <span style={{ color: "#787878" }}>{"}"}</span>
              </div>
              <Runner t={BRAND} />
              <Runner t={BRAND} color={C.paper} />
            </div>
            <div style={{ fontSize: 22, letterSpacing: "-0.03em", marginTop: 12 }}>3 · The curve is the brand's motion</div>
            <p style={{ fontSize: 14, color: "#BABABA", marginTop: 6, lineHeight: 1.45 }}>
              The logo is a working value. Every transition in the product and on the site can ease with the curve drawn in the mark.
            </p>
          </div>
        </div>
      </div>

      {/* Tempo family */}
      <div style={{ marginTop: 48 }}>
        <Label>One logo, four tempos</Label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {TEMPOS.map((t) => (
            <div key={t.name} style={{ border: "1px solid #191919", padding: 20 }}>
              <div style={{ display: "grid", placeItems: "center", height: 150 }}>
                <Curve t={t} size={120} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", margin: "10px 0 12px" }}>
                <span style={{ fontSize: 20, letterSpacing: "-0.03em" }}>
                  {t.name}
                  {t === BRAND ? " · primary" : ""}
                </span>
                <span className="tb-mono" style={{ fontSize: 10, color: "#9A9A9A" }}>
                  {t.x1}, 0, {t.x2}, 1
                </span>
              </div>
              <Runner t={t} />
            </div>
          ))}
        </div>
      </div>

      {/* On the brand */}
      <div style={{ marginTop: 48 }}>
        <Label>With the existing wordmark</Label>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.2fr 1fr", gap: 16 }}>
          <div style={{ border: "1px solid #191919", height: 170, display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
            <Curve size={64} />
            <Wordmark h={56} fg={C.paper} />
          </div>
          <div style={{ background: C.paper, height: 170, display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
            <Curve size={64} design={C.ink} code={C.ink} gap={C.paper} />
            <Wordmark h={56} fg={C.ink} />
          </div>
          <div style={{ border: "1px solid #191919", height: 170, padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 14 }}>
              {[64, 32, 16].map((s) => (
                <Curve key={s} size={s} />
              ))}
              <span className="tb-mono" style={{ fontSize: 10, color: "#787878" }}>
                64 · 32 · 16 px
              </span>
            </div>
            <div style={{ background: "#121212", border: "1px solid #232323", borderRadius: 12, padding: "8px 10px", display: "flex", alignItems: "center", gap: 8 }}>
              <Curve size={20} gap="#121212" />
              <Wordmark h={17} fg={C.paper} />
              <span style={{ marginLeft: "auto", background: C.paper, color: C.ink, fontSize: 11, padding: "4px 10px", borderRadius: 99 }}>Download</span>
            </div>
          </div>
        </div>
      </div>
    </Board>
  );
}
