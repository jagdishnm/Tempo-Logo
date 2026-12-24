import type { ReactNode } from "react";
import { Board, C } from "./ui";
import { AppIcon, CurrentLockup, LockupHorizontal, LockupStacked, SwingCrossbar, SwingMark, SwingStem } from "./marks";

function Tile({ bg, label, children, h = 260, fgLabel }: { bg: string; label: string; children: ReactNode; h?: number; fgLabel?: string }) {
  return (
    <div style={{ background: bg, height: h, position: "relative", display: "grid", placeItems: "center", border: bg === C.white ? `1px solid ${C.line}` : undefined }}>
      {children}
      <span className="tb-label" style={{ position: "absolute", left: 16, bottom: 14, color: fgLabel ?? C.muted }}>
        {label}
      </span>
    </div>
  );
}

const palette = [
  { name: "Night", hex: "#010101", role: "Primary · ground (tempo.new)", fg: C.paper, w: 3.2 },
  { name: "Cream", hex: "#F4F1EA", role: "Primary · mark & headlines", fg: C.ink, w: 3.2 },
  { name: "Surface", hex: "#191919", role: "graphite‑900 · cards, nav", fg: C.paper, w: 1.4 },
  { name: "Mint", hex: "#A5E6C4", role: "kiwi‑400 · the beat, highlight", fg: C.ink, w: 1.4 },
  { name: "Lavender", hex: "#9B3BF6", role: "lavender‑600 · product UI", fg: C.paper, w: 1 },
  { name: "Salmon", hex: "#FF898C", role: "salmon‑600 · support", fg: C.ink, w: 0.7 },
  { name: "Mustard", hex: "#FFD55F", role: "mustard‑600 · support", fg: C.ink, w: 0.7 },
];

export const horizon =
  "radial-gradient(120% 70% at 50% 118%, rgba(255,167,169,.55) 0%, rgba(205,157,250,.25) 30%, rgba(1,1,1,0) 58%), #010101";

export default function Storyboard6() {
  return (
    <Board no="06" kicker="Final identity system" title="Tempo," accent="the swing.">
      {/* Hero — on the brand's own night + horizon ground */}
      <div style={{ background: horizon, height: 460, display: "grid", placeItems: "center", position: "relative" }}>
        <LockupHorizontal h={120} fg={C.paper} />
        <span className="tb-label" style={{ position: "absolute", left: 20, top: 18, color: "#9A9A9A" }}>
          Primary logo · horizontal lockup · existing wordmark retained
        </span>
        <span className="tb-serif" style={{ position: "absolute", right: 24, bottom: 18, fontSize: 20, color: "#BABABA" }}>
          The steady beat, and the swing it releases.
        </span>
        <div style={{ position: "absolute", left: 20, bottom: 18, display: "flex", alignItems: "center", gap: 14, color: "#9A9A9A" }}>
          <span style={{ opacity: 0.55 }}>
            <CurrentLockup h={22} fg={C.paper} />
          </span>
          <span className="tb-mono" style={{ fontSize: 12 }}>→</span>
          <LockupHorizontal h={22} fg={C.paper} />
          <span className="tb-label" style={{ color: "#9A9A9A" }}>today → proposed</span>
        </div>
      </div>

      {/* Variations */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 16 }}>
        <Tile bg={C.paper} label="Secondary · stacked">
          <LockupStacked h={64} />
        </Tile>
        <Tile bg={C.white} label="Brand mark · standalone">
          <SwingMark size={150} />
        </Tile>
        <Tile bg={C.ink} label="Negative · B/W" fgLabel="#787878">
          <LockupHorizontal h={52} fg={C.paper} />
        </Tile>
        <Tile bg={C.white} label="Positive · B/W">
          <LockupHorizontal h={52} fg="#010101" />
        </Tile>
        <Tile bg={C.signal} label="Colour · Mint" fgLabel={C.ink}>
          <LockupHorizontal h={52} fg={C.ink} />
        </Tile>
        <Tile bg={C.lilac} label="Colour · Lavender" fgLabel={C.ink}>
          <SwingMark size={140} fg={C.ink} />
        </Tile>
        <Tile bg={C.ink} label="Dark · accent mark" fgLabel="#787878">
          <svg width={150} height={150} viewBox="0 0 100 100">
            <g transform="translate(3 0)">
              <SwingStem fg={C.signal} />
              <SwingCrossbar fg={C.paper} />
            </g>
          </svg>
        </Tile>
        <Tile bg={C.paper} label="Motion · the swing (live)">
          <svg width={150} height={150} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
            <g transform="translate(3 0)">
              <g className="tb-swing-stem">
                <rect x="40" y="20" width="14" height="52" fill={C.ink} />
                <circle cx="47" cy="76" r="12" fill={C.signal} />
              </g>
              <SwingCrossbar fg={C.ink} />
            </g>
          </svg>
        </Tile>
      </div>

      {/* Clear space + favicon */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 16 }}>
        <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: 28 }}>
          <div className="tb-label" style={{ marginBottom: 20 }}>
            Clear space & minimum size
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
            <div style={{ position: "relative", padding: 40, outline: `1px dashed ${C.accent}`, background: "repeating-linear-gradient(45deg, #F2E6FD 0 6px, #FFFFFF 6px 12px)" }}>
              <div style={{ background: C.white }}>
                <LockupHorizontal h={56} />
              </div>
              <span className="tb-mono" style={{ position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", fontSize: 11, color: C.accent }}>
                x = bob ⌀
              </span>
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.6, color: C.graphite }}>
              Clear space = 1× bob diameter on all sides.
              <br />
              Min lockup: <b>72px / 18mm</b> wide.
              <br />
              Min symbol: <b>16px / 5mm</b>.
              <br />
              Never rotate, re‑angle, or straighten the stem.
            </div>
          </div>
        </div>
        <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: 28 }}>
          <div className="tb-label" style={{ marginBottom: 20 }}>
            App icon & favicon
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
            <AppIcon size={128} bg={C.night} fg={C.paper} />
            <AppIcon size={64} bg={C.signal} fg={C.ink} />
            <AppIcon size={48} bg={C.paper} fg={C.ink} radius={0.2} />
            <AppIcon size={32} bg={C.night} fg={C.paper} />
            <AppIcon size={16} bg={C.night} fg={C.paper} radius={0.18} />
            <div style={{ marginLeft: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#EEEEEE", borderRadius: "10px 10px 0 0", padding: "8px 14px", width: 220 }}>
                <AppIcon size={16} bg={C.night} fg={C.paper} radius={0.18} />
                <span style={{ fontSize: 12 }}>Tempo — Canvas</span>
                <span style={{ marginLeft: "auto", fontSize: 12, color: C.muted }}>×</span>
              </div>
              <div style={{ background: C.white, border: `1px solid #EEEEEE`, height: 30, width: 220 }} />
            </div>
          </div>
        </div>
      </div>

      {/* Palette */}
      <div className="tb-label" style={{ marginTop: 40, marginBottom: 12 }}>
        Colour palette · usage ratio
      </div>
      <div style={{ display: "flex", height: 180 }}>
        {palette.map((p) => (
          <div
            key={p.name}
            style={{ flex: p.w, background: p.hex, color: p.fg, padding: 16, display: "flex", flexDirection: "column", justifyContent: "space-between", border: p.hex === "#F4F1EA" ? `1px solid ${C.line}` : undefined }}
          >
            <span style={{ fontSize: 16, fontWeight: 600 }}>{p.name}</span>
            <span className="tb-mono" style={{ fontSize: 11, lineHeight: 1.5 }}>
              {p.hex}
              <br />
              {p.role}
            </span>
          </div>
        ))}
      </div>
      <p style={{ fontSize: 13, color: C.muted, marginTop: 10 }}>
        Values are the live design tokens from tempo.new — the brand palette is unchanged. Mint is used sparingly, like a downbeat: the bob, the highlight, the “now”.
      </p>

      {/* Typography */}
      <div className="tb-label" style={{ marginTop: 40, marginBottom: 12 }}>
        Typography
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", gap: 16 }}>
        <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: 28 }}>
          <div style={{ fontSize: 88, fontWeight: 480, letterSpacing: "-0.055em", lineHeight: 1 }}>Aa Tempo</div>
          <div className="tb-label" style={{ marginTop: 16 }}>
            Host Grotesk 460–480 · −5.5% · headlines (tempo.new)
          </div>
        </div>
        <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: 28 }}>
          <div className="tb-serif" style={{ fontSize: 88, lineHeight: 1, color: C.accent }}>
            Aa feel
          </div>
          <div className="tb-label" style={{ marginTop: 16 }}>
            Hedvig Letters Serif · the human accent
          </div>
        </div>
        <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: 28 }}>
          <div className="tb-mono" style={{ fontSize: 44, lineHeight: 1.15 }}>
            120 BPM
            <br />
            ship()
          </div>
          <div className="tb-label" style={{ marginTop: 16 }}>
            JetBrains Mono · specs, code, labels
          </div>
        </div>
      </div>
    </Board>
  );
}
