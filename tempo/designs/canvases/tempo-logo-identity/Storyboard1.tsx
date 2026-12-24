import { Board, C, Tag } from "./ui";

const territories = [
  { k: "Rhythm", w: "beat · pulse · repetition · groove", q: "Things that repeat become things you can trust." },
  { k: "Momentum", w: "pace · acceleration · progression", q: "Forward is a direction, not a speed." },
  { k: "Harmony", w: "sync · ensemble · coordination", q: "Many people, one tempo." },
  { k: "Precision", w: "timing · consistency · craft", q: "Exactly on the beat, every time." },
  { k: "Human", w: "feel · swing · expression", q: "A metronome keeps time. A musician gives it life." },
];

const sliders: [string, string, number][] = [
  ["Calm", "Energetic", 0.68],
  ["Playful", "Serious", 0.55],
  ["Organic", "Geometric", 0.7],
  ["Static", "Kinetic", 0.82],
  ["Mass", "Exclusive", 0.4],
  ["Classic", "Progressive", 0.72],
];

export default function Storyboard1() {
  return (
    <Board no="01" kicker="Brief & Strategy" title="What does" accent="tempo feel like?">
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 64 }}>
        <div>
          <p style={{ fontSize: 30, lineHeight: 1.2, letterSpacing: "-0.02em", fontWeight: 500, maxWidth: 640 }}>
            Tempo is not speed. It is <span className="tb-serif" style={{ fontSize: 36 }}>controlled momentum</span> — the pace
            at which a team designs, builds and ships together. The mark has to feel like a{" "}
            <span style={{ color: C.accent }}>steady beat with a forward swing</span>.
          </p>

          <div className="tb-label" style={{ marginTop: 48, marginBottom: 16 }}>
            Conceptual territories
          </div>
          <div style={{ borderTop: `1px solid ${C.line}` }}>
            {territories.map((t, i) => (
              <div
                key={t.k}
                style={{
                  display: "grid",
                  gridTemplateColumns: "40px 160px 1fr",
                  padding: "16px 0",
                  borderBottom: `1px solid ${C.line}`,
                  alignItems: "baseline",
                }}
              >
                <span className="tb-mono" style={{ fontSize: 12, color: C.muted }}>
                  0{i + 1}
                </span>
                <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>{t.k}</span>
                <span>
                  <span className="tb-mono" style={{ fontSize: 12, color: C.muted }}>
                    {t.w}
                  </span>
                  <br />
                  <span className="tb-serif" style={{ fontSize: 20 }}>
                    “{t.q}”
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ background: C.ink, color: C.paper, padding: 32, borderRadius: 4 }}>
            <div className="tb-label" style={{ color: "#9A9A9A" }}>
              Emotional target · first 300ms
            </div>
            <p style={{ fontSize: 40, lineHeight: 1, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 16 }}>
              Assured <span className="tb-serif" style={{ color: C.signal }}>momentum.</span>
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.5, color: "#C7C7C7", marginTop: 12 }}>
              Structure you can trust (stable horizontals, a firm grid) carrying a single gesture of movement (one
              deliberate diagonal). Energy that is directed, never chaotic.
            </p>
          </div>

          <div className="tb-label" style={{ marginTop: 32, marginBottom: 14 }}>
            Personality spectrum
          </div>
          {sliders.map(([a, b, v]) => (
            <div key={a} style={{ display: "grid", gridTemplateColumns: "90px 1fr 90px", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <span style={{ fontSize: 13, color: C.muted }}>{a}</span>
              <div style={{ position: "relative", height: 2, background: C.mist }}>
                <div
                  style={{
                    position: "absolute",
                    left: `${v * 100}%`,
                    top: -6,
                    width: 14,
                    height: 14,
                    marginLeft: -7,
                    borderRadius: 99,
                    background: C.ink,
                  }}
                />
              </div>
              <span style={{ fontSize: 13, textAlign: "right" }}>{b}</span>
            </div>
          ))}

          <div className="tb-label" style={{ marginTop: 28, marginBottom: 12 }}>
            Design principles
          </div>
          <ol style={{ margin: 0, paddingLeft: 20, fontSize: 15, lineHeight: 1.7 }}>
            <li><b>One idea, one gesture.</b> A single act of motion, not a blur of speed lines.</li>
            <li><b>Black & white first.</b> Colour is earned, never a crutch.</li>
            <li><b>Survives 16px.</b> Favicon, avatar, dock — the mark must still swing.</li>
            <li><b>Rewards a second look.</b> Gestalt depth beneath an instant read.</li>
          </ol>

          <div className="tb-label" style={{ marginTop: 28, marginBottom: 12 }}>
            Avoid
          </div>
          <div>
            {["music notes", "clock faces", "speed lines", "stopwatches", "gradients as idea", "loading spinners", "Wi‑Fi arcs"].map((x) => (
              <Tag key={x} color={C.accent}>
                ✕ {x}
              </Tag>
            ))}
          </div>
        </div>
      </div>
    </Board>
  );
}
