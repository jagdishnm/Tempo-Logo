import { Board, C } from "./ui";
import { M } from "./marks2";
import { horizon, Lockup } from "./Concept";
import { concepts } from "./concepts";

const verdict: Record<number, { feel: string; strength: string; watch: string }> = {
  1: { feel: "Rhythmic, human, confident", strength: "The most direct link to the name, with no music note or clock.", watch: "Four dots need the story told once before they mean “beat”." },
  2: { feel: "Crafted, precise, native", strength: "Reads at 16px, repeats into a pattern, and both audiences already know the sign.", watch: "A “#” built from segments sits close to Slack's mark, the rounded alternate most of all. Needs a trademark check." },
  3: { feel: "Disciplined, athletic, in sync", strength: "Shows togetherness literally: every blade parallel.", watch: "Can be read as a leaf or a feather before a boat." },
  4: { feel: "Light, collaborative, directional", strength: "Turns the multiplayer cursor into something warm.", watch: "Arrow clusters are common; detail is lost below 24px." },
};

const next = ["Brand signature & logo narrative", "Construction grid & clear space", "Primary / secondary lockups", "Colour versions & incorrect usage", "Favicon, social, print applications"];

export default function Storyboard8() {
  return (
    <Board no="A5" kicker="Final concepts · choose one to take into brand guidelines" title="Four concepts," accent="one tempo." dark>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        {concepts.map((c) => {
          const v = verdict[c.n];
          return (
            <div key={c.n}>
              <div className="tb-mono" style={{ fontSize: 11, color: "#9A9A9A" }}>
                CONCEPT {c.n}
              </div>
              <div style={{ fontSize: 30, fontWeight: 480, letterSpacing: "-0.05em", marginTop: 4 }}>{c.title.replace(":", "")}</div>
              <div style={{ background: horizon, height: 260, display: "grid", placeItems: "center", marginTop: 14, border: "1px solid #191919" }}>
                <M size={150}>
                  <c.Mark fg={C.paper} accent={C.signal} />
                </M>
              </div>
              <div style={{ background: "#0A0A0A", border: "1px solid #191919", height: 96, display: "grid", placeItems: "center", marginTop: 12 }}>
                <Lockup Mark={c.Mark} h={36} fg={C.paper} accent={C.signal} />
              </div>
              <div style={{ background: C.paper, height: 96, display: "grid", placeItems: "center", marginTop: 12 }}>
                <Lockup Mark={c.Mark} h={36} />
              </div>
              <div style={{ fontSize: 14, marginTop: 16, lineHeight: 1.45 }}>
                <div className="tb-serif" style={{ fontSize: 18, color: C.signal }}>
                  {v.feel}
                </div>
                <div style={{ padding: "10px 0", borderBottom: "1px solid #232323", color: "#D4D4D4" }}>
                  <b style={{ color: C.paper }}>Strength</b> — {v.strength}
                </div>
                <div style={{ padding: "10px 0", color: "#BABABA" }}>
                  <b style={{ color: C.salmon }}>Watch</b> — {v.watch}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 36, borderTop: "1px solid #232323", paddingTop: 24, display: "grid", gridTemplateColumns: "300px 1fr", gap: 32, alignItems: "center" }}>
        <div>
          <div className="tb-label" style={{ color: "#9A9A9A" }}>
            Phase 4 · after selection
          </div>
          <div style={{ fontSize: 26, letterSpacing: "-0.03em", marginTop: 6 }}>Brand guidelines</div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {next.map((n, i) => (
            <span key={n} style={{ border: "1px solid #3A3A3A", borderRadius: 99, padding: "8px 16px", fontSize: 14, color: "#D4D4D4" }}>
              <span className="tb-mono" style={{ color: C.signal, marginRight: 8 }}>
                0{i + 1}
              </span>
              {n}
            </span>
          ))}
        </div>
      </div>
    </Board>
  );
}
