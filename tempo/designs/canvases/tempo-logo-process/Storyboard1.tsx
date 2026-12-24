import type { ReactNode } from "react";
import { Board, C } from "./ui";

function Card({ label, children, dark = false }: { label: string; children: ReactNode; dark?: boolean }) {
  return (
    <div style={{ background: dark ? C.night : C.white, color: dark ? C.paper : C.ink, border: dark ? "none" : `1px solid ${C.line}`, padding: 28 }}>
      <div className="tb-label" style={{ color: dark ? "#9A9A9A" : C.muted, marginBottom: 14 }}>
        {label}
      </div>
      {children}
    </div>
  );
}

const Note = ({ children }: { children: ReactNode }) => (
  <div style={{ fontSize: 13, color: C.graphite, borderLeft: `2px solid ${C.accent}`, paddingLeft: 10, marginTop: 10, lineHeight: 1.45 }}>{children}</div>
);

const values: [string, string][] = [
  ["Craft is our religion", "Every pixel is placed by hand. Detail is not a phase at the end; it is the work."],
  ["Real is our material", "We design with production components, not pictures of them."],
  ["Momentum is our nature", "No handoff, no waiting. Ideas keep moving until they are merged."],
  ["Together is our method", "Designers and engineers in one file, one branch, one review."],
];

export default function Storyboard1() {
  return (
    <Board no="01" kicker="Phase 1 · Ethos — drafted from tempo.new, to be corrected by the team" title="Who is" accent="Tempo?">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card label="Vision">
          <p style={{ fontSize: 30, lineHeight: 1.15, letterSpacing: "-0.03em" }}>
            A world where <span style={{ background: "#E6CEFC" }}>the design is the product</span> — and nothing is lost between an idea and production.
          </p>
          <Note>“the design is the product” — one artefact, not a mockup and a build.</Note>
        </Card>
        <Card label="Mission">
          <p style={{ fontSize: 30, lineHeight: 1.15, letterSpacing: "-0.03em" }}>
            To let designers and engineers build on <span style={{ background: "#D4F2E1" }}>the same real code</span>,{" "}
            <span style={{ background: "#FFF4D7" }}>at the same pace</span>, from first sketch to merged PR.
          </p>
          <Note>“the same real code” — the USP: the only canvas that works directly with production code.</Note>
          <Note>“at the same pace” — the meaning of the name. Tempo is shared time, not speed.</Note>
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr 1fr", gap: 20, marginTop: 20 }}>
        <Card label="Core values">
          {values.map(([h, b]) => (
            <div key={h} style={{ padding: "12px 0", borderTop: `1px solid ${C.line}` }}>
              <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-0.03em" }}>{h}</div>
              <div style={{ fontSize: 14, color: C.graphite, marginTop: 4, lineHeight: 1.45 }}>{b}</div>
            </div>
          ))}
        </Card>

        <Card label="Persona · archetype" dark>
          <p style={{ fontSize: 40, letterSpacing: "-0.04em", lineHeight: 1 }}>
            Tempo is a <span style={{ color: C.signal }}>Maker.</span>
          </p>
          <div className="tb-mono" style={{ fontSize: 13, marginTop: 16, color: C.lilac }}>
            THE CREATOR + THE MAGICIAN
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.5, color: "#C7C7C7", marginTop: 12 }}>
            The Creator's obsession with craft and building things that last, joined with the Magician's trick of making a hard transformation — design into
            code — look effortless.
          </p>
          <div className="tb-label" style={{ color: "#9A9A9A", marginTop: 22, marginBottom: 8 }}>
            Voice / tone
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {["Direct", "Hands‑on", "Confident", "A little irreverent"].map((v) => (
              <span key={v} style={{ border: "1px solid #3A3A3A", borderRadius: 99, padding: "5px 12px", fontSize: 14 }}>
                {v}
              </span>
            ))}
          </div>
        </Card>

        <Card label="What animal represents Tempo?">
          <p style={{ fontSize: 40, letterSpacing: "-0.04em", lineHeight: 1 }}>The weaver bird.</p>
          <p className="tb-serif" style={{ fontSize: 19, color: C.accent, marginTop: 10, lineHeight: 1.25 }}>
            An architect that builds the real thing, strand by strand — no blueprint, no handoff.
          </p>
          {[
            ["Creator", "Builds intricate, lasting structures by hand."],
            ["Magician", "Turns loose strands into architecture."],
            ["Real material", "Works directly in what the nest is made of."],
            ["Colony", "Builds beside others, in rhythm."],
          ].map(([h, b]) => (
            <div key={h} style={{ display: "grid", gridTemplateColumns: "110px 1fr", padding: "8px 0", borderTop: `1px solid ${C.line}`, fontSize: 14, marginTop: 4 }}>
              <b>{h}</b>
              <span style={{ color: C.graphite }}>{b}</span>
            </div>
          ))}
        </Card>
      </div>
    </Board>
  );
}
