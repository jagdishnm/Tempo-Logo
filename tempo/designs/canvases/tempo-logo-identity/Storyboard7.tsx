import type { ReactNode } from "react";
import { Board, C } from "./ui";
import { horizon } from "./Storyboard6";
import { AccelerandoMark, AppIcon, FourFourMark, LockupHorizontal, SwingCrossbar, SwingMark, SwingStem, Wordmark } from "./marks";

function Label({ t }: { t: string }) {
  return (
    <div className="tb-label" style={{ marginTop: 10, color: "#787878" }}>
      {t}
    </div>
  );
}

/* tempo.new's signature motif: a selection box with corner handles */
export function Selected({ children, color = C.signal }: { children: ReactNode; color?: string }) {
  const h = [
    { left: -6, top: -6 },
    { right: -6, top: -6 },
    { left: -6, bottom: -6 },
    { right: -6, bottom: -6 },
  ];
  return (
    <span style={{ position: "relative", display: "inline-block", outline: `2px solid ${color}`, background: "rgba(165,230,196,.08)", padding: "0 14px 8px", color }}>
      {children}
      {h.map((p, i) => (
        <span key={i} style={{ position: "absolute", width: 10, height: 10, background: C.night, border: `2px solid ${color}`, ...p }} />
      ))}
    </span>
  );
}

export default function Storyboard7() {
  return (
    <Board no="07" kicker="Brand applications" title="Keeping time" accent="everywhere." dark>
      <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 24 }}>
        {/* Poster */}
        <div>
          <div style={{ background: horizon, height: 760, padding: 40, position: "relative", overflow: "hidden", color: C.paper, border: "1px solid #191919" }}>
            <div className="tb-mono" style={{ fontSize: 12, color: "#BABABA" }}>TEMPO / DESIGN WITH CODE</div>
            <div style={{ fontSize: 112, fontWeight: 460, letterSpacing: "-0.055em", lineHeight: 0.95, marginTop: 56 }}>
              find your
              <br />
              <Selected>tempo</Selected>
            </div>
            <p style={{ fontSize: 20, color: "#BABABA", marginTop: 32, maxWidth: 380, lineHeight: 1.35 }}>
              Design, build and ship at one pace — on the canvas that works with production code.
            </p>
            <svg width={300} height={300} viewBox="0 0 100 100" style={{ position: "absolute", right: 30, bottom: 70 }}>
              <g transform="translate(3 0)">
                <SwingStem fg={C.paper} angle={16} opacity={0.12} />
                <SwingStem fg={C.paper} angle={0} opacity={0.28} />
                <SwingStem fg={C.paper} />
                <SwingCrossbar fg={C.paper} />
              </g>
            </svg>
            <div style={{ position: "absolute", left: 40, bottom: 36 }}>
              <LockupHorizontal h={30} fg={C.paper} />
            </div>
          </div>
          <Label t="Campaign poster · night + horizon, the selection box from tempo.new" />
        </div>

        <div style={{ display: "grid", gap: 24, alignContent: "start" }}>
          {/* Nav — tempo.new header with the new symbol */}
          <div>
            <div style={{ background: "#121212", border: "1px solid #232323", borderRadius: 18, padding: "12px 14px 12px 18px", display: "flex", alignItems: "center", gap: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <AppIcon size={26} bg={C.paper} fg={C.ink} radius={0.22} />
                <Wordmark h={22} fg={C.paper} />
              </div>
              <div style={{ display: "flex", gap: 18, margin: "0 auto", fontSize: 13, color: "#D4D4D4" }}>
                {["Features", "Pricing", "Agent+", "Blog", "Docs"].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <span style={{ background: C.paper, color: C.ink, fontSize: 13, fontWeight: 500, padding: "8px 14px", borderRadius: 99 }}>Download →</span>
            </div>
            <Label t="Website nav · existing layout, new symbol in today’s rounded square" />
          </div>

          {/* Business cards */}
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: C.paper, aspectRatio: "1.75", padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between", color: C.ink, boxShadow: "0 20px 40px rgba(1,1,1,.5)" }}>
                <SwingMark size={44} />
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>Alex Rivera</div>
                  <div style={{ fontSize: 11, color: C.muted }}>Design Engineer</div>
                  <div className="tb-mono" style={{ fontSize: 9, marginTop: 8, color: C.graphite }}>alex@tempo.example</div>
                </div>
              </div>
              <div style={{ background: C.surface, aspectRatio: "1.75", display: "grid", placeItems: "center", border: "1px solid #232323", boxShadow: "0 20px 40px rgba(1,1,1,.5)" }}>
                <svg width={96} height={96} viewBox="0 0 100 100">
                  <g transform="translate(3 0)">
                    <SwingStem fg={C.signal} />
                    <SwingCrossbar fg={C.paper} />
                  </g>
                </svg>
              </div>
            </div>
            <Label t="Business card · front / back" />
          </div>

          {/* App icon on dock */}
          <div>
            <div style={{ background: "linear-gradient(180deg,#232323,#0E0E0E)", padding: "28px 24px", display: "flex", justifyContent: "center", border: "1px solid #191919" }}>
              <div style={{ display: "flex", gap: 14, padding: 12, borderRadius: 22, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)" }}>
                {["#232323", "#3A3A3A"].map((b) => (
                  <div key={b} style={{ width: 64, height: 64, borderRadius: 15, background: b }} />
                ))}
                <AppIcon size={64} bg={C.paper} fg={C.ink} radius={0.23} />
                {["#3A3A3A", "#232323"].map((b, i) => (
                  <div key={i} style={{ width: 64, height: 64, borderRadius: 15, background: b }} />
                ))}
              </div>
            </div>
            <Label t="App icon · macOS dock" />
          </div>

          {/* Product UI */}
          <div>
            <div style={{ background: C.surface, borderRadius: 10, overflow: "hidden", border: "1px solid #232323" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 14px", borderBottom: "1px solid #232323", color: "#D4D4D4", fontSize: 12 }}>
                <SwingMark size={18} fg={C.paper} />
                <span>Home</span>
                <span style={{ color: "#787878" }}>Full screen</span>
                <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, background: C.violet, color: C.white, padding: "4px 10px", borderRadius: 6 }}>
                  <FourFourMark size={11} fg={C.signal} /> Syncing
                </span>
              </div>
              <div style={{ height: 64, background: "repeating-linear-gradient(0deg,#232323 0 1px,transparent 1px 14px),repeating-linear-gradient(90deg,#232323 0 1px,transparent 1px 14px)" }} />
            </div>
            <Label t="Product UI · title bar symbol + Four‑Four sync indicator" />
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginTop: 24 }}>
        <div>
          <div style={{ background: C.surface, height: 220, display: "grid", placeItems: "center" }}>
            <div style={{ width: 140, height: 140, borderRadius: 999, background: C.signal, display: "grid", placeItems: "center" }}>
              <SwingMark size={96} fg={C.ink} />
            </div>
          </div>
          <Label t="Social avatar" />
        </div>
        <div>
          <div style={{ background: "#232323", height: 220, display: "grid", placeItems: "center" }}>
            <div style={{ width: 130, height: 160, background: C.night, borderRadius: "4px 4px 10px 10px", position: "relative", display: "grid", placeItems: "center", boxShadow: "0 10px 20px rgba(1,1,1,.3)" }}>
              <div style={{ position: "absolute", top: -26, width: 60, height: 40, border: `5px solid ${C.night}`, borderBottom: "none", borderRadius: "40px 40px 0 0" }} />
              <SwingMark size={72} fg={C.paper} />
            </div>
          </div>
          <Label t="Tote · merch" />
        </div>
        <div>
          <div style={{ background: C.lilac, height: 220, padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between", color: C.ink }}>
            <AccelerandoMark size={56} />
            <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1.05 }}>
              Release notes
              <br />
              <span className="tb-serif">v4.2 — Allegro</span>
            </div>
          </div>
          <Label t="Accelerando · editorial / release covers" />
        </div>
        <div>
          <div style={{ background: C.paper, height: 220, padding: 24, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10, color: C.ink }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Jordan Lee</div>
            <div style={{ fontSize: 12, color: C.muted }}>Product Designer</div>
            <div style={{ height: 1, background: C.mist, margin: "6px 0" }} />
            <LockupHorizontal h={20} />
          </div>
          <Label t="Email signature" />
        </div>
      </div>
    </Board>
  );
}
