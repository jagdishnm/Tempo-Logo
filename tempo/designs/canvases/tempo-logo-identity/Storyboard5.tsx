import { Board, C } from "./ui";
import { AccelerandoMark, FourFourMark, SwingCrossbar, SwingMark, SwingStem, SwingStep } from "./marks";

const steps = [
  { s: 1 as const, t: "v1 · Static T", n: "Baseline. Trustworthy, but says nothing about time." },
  { s: 2 as const, t: "v2 · The swing", n: "Stem released 16° from a top pivot. Movement appears — but it reads as a broken T." },
  { s: 3 as const, t: "v3 · Add the beat", n: "A weighted bob turns ‘broken’ into ‘pendulum’. Meaning locks in." },
  { s: 4 as const, t: "v4 · Too soft", n: "Rounded everything + 22° swing = playful toy. Lost precision. Rolled back." },
];

function Construction() {
  const grid = Array.from({ length: 11 }, (_, i) => i * 10);
  return (
    <svg width={520} height={520} viewBox="-4 -4 108 108" style={{ background: C.white, display: "block" }}>
      {grid.map((g) => (
        <g key={g}>
          <line x1={g} y1="0" x2={g} y2="100" stroke="#E3E3E3" strokeWidth="0.25" />
          <line x1="0" y1={g} x2="100" y2={g} stroke="#E3E3E3" strokeWidth="0.25" />
        </g>
      ))}
      <g transform="translate(3 0)">
        <SwingStem fg={C.ink} angle={16} opacity={0.06} />
        <SwingStem fg={C.ink} angle={0} opacity={0.1} />
        <SwingStem fg={C.ink} />
        <SwingCrossbar fg={C.ink} />
        {/* axes */}
        <line x1="47" y1="4" x2="47" y2="98" stroke={C.accent} strokeWidth="0.35" strokeDasharray="1.2 1.2" />
        <line x1="47" y1="21.5" x2="63.5" y2="79.2" stroke={C.accent} strokeWidth="0.35" strokeDasharray="1.2 1.2" />
        <path d="M47 51.5 A30 30 0 0 0 55.27 50.34" fill="none" stroke={C.accent} strokeWidth="0.5" />
        <text x="57" y="49" fontSize="3" fill={C.accent} fontFamily="JetBrains Mono">16°</text>
        <circle cx="47" cy="21.5" r="1.6" fill={C.paper} stroke={C.accent} strokeWidth="0.5" />
        <circle cx="62" cy="73.9" r="12" fill="none" stroke={C.lilac} strokeWidth="0.4" />
        <text x="47" y="10" fontSize="2.6" fill={C.accent} fontFamily="JetBrains Mono" textAnchor="middle">pivot · 3u left of centre</text>
      </g>
      <line x1="-1" y1="14" x2="-1" y2="29" stroke={C.graphite} strokeWidth="0.3" />
      <text x="1" y="23" fontSize="2.6" fill={C.graphite} fontFamily="JetBrains Mono">15u</text>
      <text x="100" y="98" textAnchor="end" fontSize="2.6" fill={C.graphite} fontFamily="JetBrains Mono">bob ⌀24 · stem 14</text>
    </svg>
  );
}

export default function Storyboard5() {
  return (
    <Board no="05" kicker="Refinement · The Swing" title="Iterate until it" accent="feels inevitable.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 1, background: C.line, border: `1px solid ${C.line}` }}>
        {steps.map((st) => (
          <div key={st.s} style={{ background: C.white, padding: 20 }}>
            <div style={{ display: "grid", placeItems: "center", height: 180 }}>
              <SwingStep step={st.s} size={140} />
            </div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{st.t}</div>
            <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.45, marginTop: 4 }}>{st.n}</p>
          </div>
        ))}
        <div style={{ background: C.ink, color: C.paper, padding: 20 }}>
          <div style={{ display: "grid", placeItems: "center", height: 180 }}>
            <SwingMark size={140} fg={C.paper} />
          </div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>
            v5 · Final <span style={{ color: C.signal }}>●</span>
          </div>
          <p style={{ fontSize: 13, color: "#BABABA", lineHeight: 1.45, marginTop: 4 }}>
            Precise crossbar, human bob. Swing back to 16°. Pivot offset for optical balance.
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "520px 1fr", gap: 48, marginTop: 40 }}>
        <div>
          <Construction />
          <div className="tb-label" style={{ marginTop: 10 }}>
            Construction on 100u grid · ghost stems show the full swing
          </div>
        </div>
        <div>
          <div className="tb-label" style={{ marginBottom: 14 }}>
            Optical corrections
          </div>
          {[
            ["Crossbar 15u vs stem 14u", "Horizontals look heavier than verticals; the crossbar is drawn 1u thicker so both feel equal."],
            ["Bob ⌀24 = 1.7× stem", "Below 1.5× the bob vanishes at 16px; above 2× it becomes a lollipop. 1.7× keeps ‘pendulum’ legible."],
            ["16° swing", "10° reads as a mistake, 22°+ reads as falling. 16° is clearly intentional and still a T."],
            ["Pivot 3u left", "The swung bob pulls mass right; shifting the pivot re‑centres the mark’s visual centre of gravity."],
            ["2.5u corner radius on crossbar only", "Softens the silhouette at large sizes without diluting precision; invisible at favicon size."],
          ].map(([h, b]) => (
            <div key={h} style={{ display: "grid", gridTemplateColumns: "230px 1fr", gap: 16, padding: "12px 0", borderBottom: `1px solid ${C.line}` }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{h}</span>
              <span style={{ fontSize: 14, color: C.graphite, lineHeight: 1.5 }}>{b}</span>
            </div>
          ))}

          <div className="tb-label" style={{ marginTop: 28, marginBottom: 12 }}>
            Scale test · 96 / 48 / 32 / 24 / 16 px
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 28, background: C.white, padding: 24, border: `1px solid ${C.line}` }}>
            {[96, 48, 32, 24, 16].map((s) => (
              <div key={s} style={{ textAlign: "center" }}>
                <SwingMark size={s} />
                <div className="tb-mono" style={{ fontSize: 10, color: C.muted, marginTop: 6 }}>
                  {s}
                </div>
              </div>
            ))}
            <div style={{ width: 1, alignSelf: "stretch", background: C.line, margin: "0 8px" }} />
            {[96, 48, 32, 24, 16].map((s) => (
              <div key={`d${s}`} style={{ textAlign: "center" }}>
                <div style={{ background: C.ink, padding: 2 }}>
                  <SwingMark size={s} fg={C.paper} />
                </div>
                <div className="tb-mono" style={{ fontSize: 10, color: C.muted, marginTop: 6 }}>
                  {s}
                </div>
              </div>
            ))}
          </div>

          <div className="tb-label" style={{ marginTop: 28, marginBottom: 12 }}>
            Shortlisted alternates, refined as supporting devices
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={{ background: C.lilac, padding: 20, display: "flex", gap: 16, alignItems: "center" }}>
              <AccelerandoMark size={72} />
              <span style={{ fontSize: 13, lineHeight: 1.45 }}>
                <b>Accelerando → rhythm device.</b> Dividers, chart rhythm, section openers.
              </span>
            </div>
            <div style={{ background: C.ink, color: C.paper, padding: 20, display: "flex", gap: 16, alignItems: "center" }}>
              <FourFourMark size={72} fg={C.signal} />
              <span style={{ fontSize: 13, lineHeight: 1.45 }}>
                <b>Four‑Four → motion language.</b> Loader, beat indicator, sync state.
              </span>
            </div>
          </div>
        </div>
      </div>
    </Board>
  );
}
