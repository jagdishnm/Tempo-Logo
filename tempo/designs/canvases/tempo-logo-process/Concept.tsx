import type { ComponentType } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";
import { M, Sketch, type Note } from "./marks2";
import type { MP } from "./marks4";

export const horizon =
  "radial-gradient(120% 70% at 50% 120%, rgba(255,167,169,.5) 0%, rgba(205,157,250,.22) 32%, rgba(1,1,1,0) 60%), #010101";

export type ConceptData = {
  no: string;
  n: number;
  title: string;
  sub: string;
  note: string;
  Mark: ComponentType<MP>;
  Alt: ComponentType<MP>;
  altNote: string;
  notes: Note[];
  breakdown: [string, string][];
};

const Label = ({ t, dark = false }: { t: string; dark?: boolean }) => (
  <div className="tb-label" style={{ marginBottom: 12, color: dark ? "#9A9A9A" : C.muted }}>
    {t}
  </div>
);

export function Lockup({ Mark, h = 44, fg = C.ink, accent }: { Mark: ComponentType<MP>; h?: number; fg?: string; accent?: string }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: h * 0.22 }}>
      <M size={h * 1.1}>
        <Mark fg={fg} accent={accent} />
      </M>
      <Wordmark h={h} fg={fg} />
    </div>
  );
}

export function ConceptBoard({ d }: { d: ConceptData }) {
  const { Mark, Alt } = d;
  return (
    <Board no={d.no} kicker={`Concept note #${d.n} · option · breakdown · visual identity · alternate`} title={d.title} accent={d.sub}>
      <div style={{ display: "grid", gridTemplateColumns: "440px 1fr", gap: 40 }}>
        <div>
          <Label t={`Concept note #${d.n}`} />
          <p className="tb-serif" style={{ fontSize: 22, lineHeight: 1.35 }}>
            {d.note}
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ background: C.white, border: `1px solid ${C.line}`, height: 300, display: "grid", placeItems: "center", position: "relative" }}>
            <Lockup Mark={Mark} h={64} />
            <span className="tb-label" style={{ position: "absolute", left: 16, top: 14 }}>
              Option #{d.n}
            </span>
          </div>
          <div style={{ background: horizon, height: 300, display: "grid", placeItems: "center" }}>
            <M size={170}>
              <Mark fg={C.paper} accent={C.signal} />
            </M>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "440px 1fr", gap: 40, marginTop: 36, alignItems: "center" }}>
        <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: "16px 0 8px", display: "grid", placeItems: "center" }}>
          <Sketch w={420} notes={d.notes}>
            <Mark />
          </Sketch>
        </div>
        <div>
          <Label t={`Breakdown #${d.n}`} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 32 }}>
            {d.breakdown.map(([h, b]) => (
              <div key={h} style={{ padding: "14px 0", borderTop: `1px solid ${C.line}` }}>
                <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>{h}</div>
                <div style={{ fontSize: 15, color: C.graphite, marginTop: 4, lineHeight: 1.45 }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 36 }}>
        <Label t={`Visual identity #${d.n}`} />
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr", gap: 16 }}>
          <div style={{ background: C.night, height: 190, padding: 18, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ background: "#121212", border: "1px solid #232323", borderRadius: 14, padding: "10px 12px", display: "flex", alignItems: "center" }}>
              <Lockup Mark={Mark} h={18} fg={C.paper} accent={C.signal} />
              <span style={{ marginLeft: "auto", fontSize: 11, color: "#BABABA" }}>Features · Pricing · Docs</span>
              <span style={{ background: C.paper, color: C.ink, fontSize: 11, padding: "4px 10px", borderRadius: 99, marginLeft: 10 }}>Download</span>
            </div>
            <div style={{ color: C.paper, fontSize: 34, fontWeight: 460, letterSpacing: "-0.05em" }}>design with code</div>
          </div>
          <div style={{ background: C.surface, height: 190, display: "grid", placeItems: "center" }}>
            <div style={{ width: 96, height: 96, borderRadius: 22, background: C.paper, display: "grid", placeItems: "center" }}>
              <M size={66}>
                <Mark fg={C.ink} />
              </M>
            </div>
          </div>
          <div style={{ background: C.signal, height: 190, display: "grid", placeItems: "center" }}>
            <Lockup Mark={Mark} h={34} />
          </div>
          <div style={{ background: C.violet, height: 190, display: "grid", placeItems: "center" }}>
            <M size={110}>
              <Mark fg={C.paper} />
            </M>
          </div>
          <div style={{ background: C.white, border: `1px solid ${C.line}`, height: 190, padding: 18 }}>
            <div className="tb-label">Small sizes</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginTop: 22 }}>
              {[48, 32, 24, 16].map((s) => (
                <M key={s} size={s}>
                  <Mark />
                </M>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginTop: 16 }}>
              {[32, 16].map((s) => (
                <div key={s} style={{ width: s, height: s, borderRadius: s * 0.22, background: C.night, display: "grid", placeItems: "center" }}>
                  <M size={s * 0.7}>
                    <Mark fg={C.paper} accent={C.signal} />
                  </M>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "440px 1fr", gap: 40, alignItems: "center", borderTop: `1px solid ${C.line}`, paddingTop: 24 }}>
        <div>
          <Label t={`Alternate option #${d.n}`} />
          <Lockup Mark={Alt} h={48} />
        </div>
        <p style={{ fontSize: 15, color: C.graphite, lineHeight: 1.5, maxWidth: 620 }}>{d.altNote}</p>
      </div>
    </Board>
  );
}
