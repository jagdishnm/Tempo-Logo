import type { ComponentType } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";
import { M } from "./marks2";
import { horizon2 } from "./Concept2";
import { DrawnFaceT, PointerHandT, TimeOutT, type M8 } from "./marks8";
import people from "./sketches/people.png";
import hands from "./sketches/hands.png";
import rhythm from "./sketches/rhythm.png";
import creatures from "./sketches/creatures.png";

const sheets: [string, string, string][] = [
  ["T made of people", people, "Shared arms, a face, a plank carried overhead, a high‑five, a child on shoulders."],
  ["T made of hands", hands, "The time‑out sign, framing fingers, a pointing hand, two fists on one bar."],
  ["T made of rhythm", rhythm, "Crossed drumsticks, a pendulum, a see‑saw, a hammer mid‑swing, a spinning top."],
  ["T made of creatures", creatures, "A woodpecker on a post, two birds on one perch, a bird shaped like a cursor."],
];

const picks: { name: string; Mark: ComponentType<M8>; line: string; reads: string[]; watch: string }[] = [
  {
    name: "The Pointing Hand",
    Mark: PointerHandT,
    line: "A T that is a hand, pointing.",
    reads: ["Letter T", "A hand: made by people, by hand", "The pointing‑hand cursor: the sign that something on screen is real and clickable"],
    watch: "It points right, so it also says “next”; check that is wanted.",
  },
  {
    name: "Time",
    Mark: TimeOutT,
    line: "Two hands make the one sign that means time.",
    reads: ["Letter T", "Two hands: a designer's and an engineer's", "The T‑for‑time gesture, known everywhere"],
    watch: "In sport the gesture means “pause”, the opposite of momentum.",
  },
  {
    name: "Two Ways of Seeing",
    Mark: DrawnFaceT,
    line: "One face, a round eye and a square eye.",
    reads: ["Letter T: brow and nose", "A face, smiling", "Round eye for design, square eye for code"],
    watch: "The smile makes it a character; it may be too playful for some uses.",
  },
];

export default function Storyboard20() {
  return (
    <Board no="08b" kicker="Logo ideation 4.0 · drawn, not built" title="Forty‑eight sketches," accent="three picked.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {sheets.map(([t, src, cap]) => (
          <div key={t} style={{ background: C.white, border: `1px solid ${C.line}`, padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <span style={{ fontSize: 22, letterSpacing: "-0.03em", fontWeight: 500 }}>{t}</span>
              <span className="tb-mono" style={{ fontSize: 10, color: C.muted }}>
                12 SKETCHES
              </span>
            </div>
            <img src={src} alt={t} style={{ width: "100%", display: "block" }} />
            <p style={{ fontSize: 13, color: C.graphite, marginTop: 8 }}>{cap}</p>
          </div>
        ))}
      </div>

      <div className="tb-label" style={{ marginTop: 44, marginBottom: 14 }}>
        Three picked and redrawn as vectors
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {picks.map((p) => (
          <div key={p.name}>
            <div style={{ background: C.white, border: `1px solid ${C.line}`, height: 320, display: "grid", placeItems: "center" }}>
              <M size={230}>
                <p.Mark />
              </M>
            </div>
            <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-0.04em", marginTop: 14 }}>{p.name}</div>
            <p className="tb-serif" style={{ fontSize: 19, color: C.accent, marginTop: 2 }}>
              {p.line}
            </p>
            <div style={{ marginTop: 10 }}>
              {p.reads.map((r, i) => (
                <div key={r} style={{ display: "grid", gridTemplateColumns: "26px 1fr", padding: "7px 0", borderTop: `1px solid ${C.line}`, fontSize: 14, lineHeight: 1.4 }}>
                  <span className="tb-mono" style={{ fontSize: 11, color: C.accent }}>
                    0{i + 1}
                  </span>
                  {r}
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
              <div style={{ background: horizon2, height: 150, display: "grid", placeItems: "center" }}>
                <M size={96}>
                  <p.Mark fg={C.paper} a={C.signal} />
                </M>
              </div>
              <div style={{ background: C.paper, border: `1px solid ${C.line}`, height: 150, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <M size={44}>
                  <p.Mark />
                </M>
                <Wordmark h={36} />
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, marginTop: 12 }}>
              {[48, 32, 16].map((s) => (
                <div key={s} style={{ width: s, height: s, borderRadius: s * 0.22, background: C.night, display: "grid", placeItems: "center" }}>
                  <M size={s * 0.74}>
                    <p.Mark fg={C.paper} a={C.signal} />
                  </M>
                </div>
              ))}
              <span className="tb-mono" style={{ fontSize: 10, color: C.muted }}>
                48 · 32 · 16 px
              </span>
            </div>
            <p style={{ fontSize: 13, color: C.graphite, marginTop: 12, lineHeight: 1.45 }}>
              <b style={{ color: "#CC5659" }}>Watch</b> — {p.watch}
            </p>
          </div>
        ))}
      </div>
    </Board>
  );
}
