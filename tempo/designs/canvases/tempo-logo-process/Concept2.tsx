// Full concept treatment, in the order of the reference showcase document:
// concept note · option · breakdown · psychology · Gestalt · construction & placement · visual identity · alternate.
import type { ComponentType, CSSProperties, ReactNode } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";
import { M, Sketch, type Note } from "./marks2";
import type { MK } from "./marks7";

export const horizon2 =
  "radial-gradient(120% 70% at 50% 120%, rgba(255,167,169,.5) 0%, rgba(205,157,250,.22) 32%, rgba(1,1,1,0) 60%), #010101";

export type Concept2 = {
  no: string;
  n: number;
  title: string;
  sub: string;
  note: string;
  Mark: ComponentType<MK>;
  Alt: ComponentType<MK>;
  altNote: string;
  notes: Note[];
  breakdown: [string, string][];
  feeling: string;
  psychology: [string, string][];
  gestalt: [string, string][];
  specs: string[];
};

const bg = (c: string): CSSProperties => ({ background: c, ["--sk-bg" as string]: c });
const Label = ({ t, color = C.muted }: { t: string; color?: string }) => (
  <div className="tb-label" style={{ marginBottom: 12, color }}>
    {t}
  </div>
);

/** Lockup rule: symbol = 1.1 × the wordmark's line box, centred on the cap-height midline; gap = 16u of the symbol grid. */
export function Lockup2({ Mark, h = 44, fg = C.ink, a }: { Mark: ComponentType<MK>; h?: number; fg?: string; a?: string }) {
  const s = h * 1.1;
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: s * 0.16 }}>
      <M size={s}>
        <Mark fg={fg} a={a} />
      </M>
      <Wordmark h={h} fg={fg} />
    </div>
  );
}

function Grid({ Mark }: { Mark: ComponentType<MK> }) {
  const lines = Array.from({ length: 11 }, (_, i) => i * 10);
  return (
    <svg width={300} height={300} viewBox="-5 -5 110 110" style={{ display: "block" }}>
      {lines.map((g) => (
        <g key={g} stroke="#E6CEFC" strokeWidth="0.35">
          <line x1={g} y1="0" x2={g} y2="100" />
          <line x1="0" y1={g} x2="100" y2={g} />
        </g>
      ))}
      <Mark />
      <g stroke={C.accent} strokeWidth="0.45" strokeDasharray="1.6 1.4">
        <line x1="50" y1="-4" x2="50" y2="104" />
        <line x1="-4" y1="50" x2="104" y2="50" />
      </g>
      <rect x="0" y="0" width="100" height="100" fill="none" stroke={C.accent} strokeWidth="0.45" />
    </svg>
  );
}

function Section({ children, top = 36 }: { children: ReactNode; top?: number }) {
  return <div style={{ marginTop: top }}>{children}</div>;
}

export function ConceptBoard2({ d }: { d: Concept2 }) {
  const { Mark, Alt } = d;
  return (
    <Board no={d.no} kicker={`Concept #${d.n} · note · option · breakdown · psychology · Gestalt · construction · visual identity · alternate`} title={d.title} accent={d.sub}>
      {/* Concept note + option */}
      <div style={{ display: "grid", gridTemplateColumns: "440px 1fr 1fr", gap: 24 }}>
        <div style={{ paddingRight: 16 }}>
          <Label t={`Concept note #${d.n}`} />
          <p className="tb-serif" style={{ fontSize: 21, lineHeight: 1.36 }}>
            {d.note}
          </p>
        </div>
        <div style={{ ...bg(C.white), border: `1px solid ${C.line}`, height: 320, display: "grid", placeItems: "center", position: "relative" }}>
          <Lockup2 Mark={Mark} h={62} />
          <span className="tb-label" style={{ position: "absolute", left: 16, top: 14 }}>
            Option #{d.n}
          </span>
        </div>
        <div style={{ ...bg("#010101"), background: horizon2, height: 320, display: "grid", placeItems: "center" }}>
          <M size={180}>
            <Mark fg={C.paper} a={C.signal} />
          </M>
        </div>
      </div>

      {/* Breakdown */}
      <Section>
        <div style={{ display: "grid", gridTemplateColumns: "440px 1fr", gap: 40, alignItems: "center" }}>
          <div style={{ ...bg(C.white), border: `1px solid ${C.line}`, padding: "16px 0 8px", display: "grid", placeItems: "center" }}>
            <Sketch w={420} notes={d.notes}>
              <Mark />
            </Sketch>
          </div>
          <div>
            <Label t={`Breakdown #${d.n}`} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 32 }}>
              {d.breakdown.map(([h, b]) => (
                <div key={h} style={{ padding: "13px 0", borderTop: `1px solid ${C.line}` }}>
                  <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>{h}</div>
                  <div style={{ fontSize: 15, color: C.graphite, marginTop: 4, lineHeight: 1.45 }}>{b}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Psychology + Gestalt */}
      <Section>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div style={{ background: C.night, color: C.paper, padding: 28 }}>
            <Label t="Psychology · what it makes you feel" color="#9A9A9A" />
            <div style={{ fontSize: 13, color: "#9A9A9A" }}>At first glance</div>
            <div style={{ fontSize: 40, letterSpacing: "-0.04em", lineHeight: 1.05, color: C.signal, marginTop: 4 }}>{d.feeling}</div>
            <div style={{ marginTop: 18 }}>
              {d.psychology.map(([h, b]) => (
                <div key={h} style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 14, padding: "11px 0", borderTop: "1px solid #232323", fontSize: 15, lineHeight: 1.45 }}>
                  <span>{h}</span>
                  <span style={{ color: "#BABABA" }}>{b}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: 28 }}>
            <Label t="Gestalt · how the eye puts it together" />
            {d.gestalt.map(([h, b], i) => (
              <div key={h} style={{ display: "grid", gridTemplateColumns: "34px 170px 1fr", padding: "14px 0", borderTop: i ? `1px solid ${C.line}` : "none", alignItems: "baseline" }}>
                <span className="tb-mono" style={{ fontSize: 12, color: C.accent }}>
                  0{i + 1}
                </span>
                <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>{h}</span>
                <span style={{ fontSize: 15, color: C.graphite, lineHeight: 1.45 }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Construction & placement */}
      <Section>
        <Label t="Construction & placement" />
        <div style={{ display: "grid", gridTemplateColumns: "340px 1fr 1fr", gap: 24 }}>
          <div style={{ ...bg(C.white), border: `1px solid ${C.line}`, padding: 20 }}>
            <Grid Mark={Mark} />
            <div style={{ marginTop: 10 }}>
              {d.specs.map((s) => (
                <div key={s} style={{ fontSize: 13, color: C.graphite, lineHeight: 1.45, padding: "5px 0", borderTop: `1px solid ${C.line}` }}>
                  {s}
                </div>
              ))}
            </div>
          </div>
          <div style={{ ...bg(C.white), border: `1px solid ${C.line}`, padding: 20, display: "flex", flexDirection: "column" }}>
            <div className="tb-label">Clear space</div>
            <div style={{ flex: 1, display: "grid", placeItems: "center" }}>
              <div style={{ padding: 26, border: `1px dashed ${C.accent}`, background: "#F2E6FD", position: "relative" }}>
                <div style={{ ...bg(C.white) }}>
                  <Lockup2 Mark={Mark} h={46} />
                </div>
                <span className="tb-mono" style={{ position: "absolute", left: 6, top: 5, fontSize: 10, color: C.accent }}>
                  x
                </span>
              </div>
            </div>
            <div style={{ fontSize: 13, color: C.graphite, lineHeight: 1.5 }}>
              Keep x = half the symbol's height clear on every side. The symbol is 1.1 × the wordmark's line height, centred on the capitals; the gap is 16 units of the symbol's grid.
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 24 }}>
            <div style={{ ...bg(C.white), border: `1px solid ${C.line}`, padding: 20 }}>
              <div className="tb-label">Sizes · on light</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 18, marginTop: 16 }}>
                {[64, 48, 32, 24, 16].map((s) => (
                  <M key={s} size={s}>
                    <Mark />
                  </M>
                ))}
              </div>
            </div>
            <div style={{ ...bg(C.night), padding: 20 }}>
              <div className="tb-label" style={{ color: "#9A9A9A" }}>
                Sizes · on dark
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 18, marginTop: 16 }}>
                {[64, 48, 32, 24, 16].map((s) => (
                  <M key={s} size={s}>
                    <Mark fg={C.paper} a={C.signal} />
                  </M>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Visual identity */}
      <Section>
        <Label t={`Visual identity #${d.n}`} />
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1.1fr", gap: 16 }}>
          <div style={{ ...bg(C.night), height: 190, padding: 18, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ ...bg("#121212"), border: "1px solid #232323", borderRadius: 14, padding: "10px 12px", display: "flex", alignItems: "center" }}>
              <Lockup2 Mark={Mark} h={18} fg={C.paper} a={C.signal} />
              <span style={{ marginLeft: "auto", fontSize: 11, color: "#BABABA" }}>Features · Pricing · Docs</span>
              <span style={{ background: C.paper, color: C.ink, fontSize: 11, padding: "4px 10px", borderRadius: 99, marginLeft: 10 }}>Download</span>
            </div>
            <div style={{ color: C.paper, fontSize: 34, fontWeight: 460, letterSpacing: "-0.05em" }}>design with code</div>
          </div>
          <div style={{ background: C.surface, height: 190, display: "grid", placeItems: "center" }}>
            <div style={{ ...bg(C.paper), width: 96, height: 96, borderRadius: 22, display: "grid", placeItems: "center" }}>
              <M size={66}>
                <Mark fg={C.ink} />
              </M>
            </div>
          </div>
          <div style={{ ...bg(C.signal), height: 190, display: "grid", placeItems: "center" }}>
            <Lockup2 Mark={Mark} h={32} />
          </div>
          <div style={{ ...bg(C.violet), height: 190, display: "grid", placeItems: "center" }}>
            <M size={110}>
              <Mark fg={C.paper} />
            </M>
          </div>
          <div style={{ ...bg(C.paper), border: `1px solid ${C.line}`, height: 190, padding: 18, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <M size={40}>
              <Mark />
            </M>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>Alex Rivera</div>
              <div style={{ fontSize: 12, color: C.muted }}>Design Engineer</div>
              <div className="tb-mono" style={{ fontSize: 10, marginTop: 6, color: C.graphite }}>
                alex@tempo.example
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Alternate */}
      <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "440px 1fr", gap: 40, alignItems: "center", borderTop: `1px solid ${C.line}`, paddingTop: 24 }}>
        <div style={bg(C.paper)}>
          <Label t={`Alternate option #${d.n}`} />
          <Lockup2 Mark={Alt} h={46} />
        </div>
        <p style={{ fontSize: 15, color: C.graphite, lineHeight: 1.5, maxWidth: 640 }}>{d.altNote}</p>
      </div>
    </Board>
  );
}
