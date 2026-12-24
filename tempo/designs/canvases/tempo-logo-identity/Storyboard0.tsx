import { Board, C } from "./ui";
import { horizon } from "./Storyboard6";
import { Selected } from "./Storyboard7";
import { CurrentLockup, CurrentMark, SwingMark } from "./marks";

const keep = [
  ["Existing “Tempo” wordmark", "Untouched — same paths, same spacing."],
  ["The T monogram", "The letter stays the anchor of the symbol."],
  ["Rounded‑square container", "Kept for app icon, favicon and nav."],
  ["Cream on night", "#F4F1EA on #010101 stays the primary pairing."],
  ["Mint highlight + selection box", "The brand’s “design with code” motif."],
  ["Host Grotesk · Hedvig · JetBrains Mono", "Typography system unchanged."],
];

const gaps = [
  ["Says “T”, not “tempo”", "A folded‑ribbon T in a box is a letter, not an idea — nothing about rhythm, pace or momentum."],
  ["Static and symmetric", "A product about moving fast from design to code is represented by a perfectly still shape."],
  ["Hairline detail breaks small", "The fold is drawn with ~0.5u gaps and bevels; below 24px the fold is lost and only a plain T‑in‑square remains."],
  ["Low ownability", "Inline / outlined T monograms in rounded squares are a common app‑icon pattern."],
];

export default function Storyboard0() {
  return (
    <Board no="00" kicker="Audit · the current mark on tempo.new" title="Evolve," accent="don't replace." dark>
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 40 }}>
        <div>
          <div style={{ background: horizon, height: 360, display: "grid", placeItems: "center", position: "relative", border: "1px solid #191919" }}>
            <CurrentLockup h={84} fg={C.paper} />
            <span className="tb-label" style={{ position: "absolute", left: 18, top: 16, color: "#9A9A9A" }}>
              Today · tempo.new header lockup
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 16 }}>
            <div style={{ background: C.surface, height: 280, display: "grid", placeItems: "center", position: "relative" }}>
              <CurrentMark size={180} fg={C.paper} />
              <span className="tb-label" style={{ position: "absolute", left: 16, bottom: 14, color: "#9A9A9A" }}>
                Symbol · folded‑ribbon T
              </span>
            </div>
            <div style={{ background: C.surface, height: 280, padding: 20, position: "relative" }}>
              <div className="tb-label" style={{ color: "#9A9A9A", marginBottom: 18 }}>
                Small‑size test · today vs proposed
              </div>
              {[
                { label: "today", render: (s: number) => <CurrentMark size={s} fg={C.paper} /> },
                {
                  label: "swing",
                  render: (s: number) => (
                    <div style={{ width: s, height: s, background: C.paper, borderRadius: s * 0.2, display: "grid", placeItems: "center" }}>
                      <SwingMark size={s * 0.78} fg={C.ink} />
                    </div>
                  ),
                },
              ].map((row) => (
                <div key={row.label} style={{ display: "flex", alignItems: "flex-end", gap: 18, marginBottom: 22 }}>
                  {[48, 32, 24, 16].map((s) => (
                    <div key={s}>{row.render(s)}</div>
                  ))}
                  <span className="tb-mono" style={{ fontSize: 11, color: "#9A9A9A", marginLeft: "auto" }}>
                    {row.label}
                  </span>
                </div>
              ))}
              <span className="tb-label" style={{ position: "absolute", left: 20, bottom: 14, color: "#9A9A9A" }}>
                48 · 32 · 24 · 16 px
              </span>
            </div>
          </div>
        </div>

        <div>
          <div className="tb-label" style={{ color: C.signal, marginBottom: 10 }}>
            ✓ Keep — the brand stays
          </div>
          {keep.map(([h, b]) => (
            <div key={h} style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: 16, padding: "11px 0", borderBottom: "1px solid #232323" }}>
              <span style={{ fontSize: 15, fontWeight: 500 }}>{h}</span>
              <span style={{ fontSize: 14, color: "#BABABA" }}>{b}</span>
            </div>
          ))}
          <div className="tb-label" style={{ color: C.salmon, marginTop: 32, marginBottom: 10 }}>
            ✕ What the symbol is missing
          </div>
          {gaps.map(([h, b]) => (
            <div key={h} style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: 16, padding: "11px 0", borderBottom: "1px solid #232323" }}>
              <span style={{ fontSize: 15, fontWeight: 500 }}>{h}</span>
              <span style={{ fontSize: 14, color: "#BABABA", lineHeight: 1.45 }}>{b}</span>
            </div>
          ))}
          <p style={{ fontSize: 22, lineHeight: 1.3, letterSpacing: "-0.02em", marginTop: 28 }}>
            Brief: keep everything people already recognise — and give the T{" "}
            <span className="tb-serif" style={{ color: C.signal }}>
              a reason to exist.
            </span>
          </p>
        </div>
      </div>

      {/* Brand DNA */}
      <div className="tb-label" style={{ color: "#9A9A9A", marginTop: 48, marginBottom: 14 }}>
        Brand DNA · pulled from tempo.new
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: 16 }}>
        <div style={{ background: C.surface, padding: 24 }}>
          <div style={{ display: "flex", gap: 8 }}>
            {[
              ["#010101", "night"],
              ["#191919", "surface"],
              ["#F4F1EA", "cream"],
              ["#A5E6C4", "kiwi‑400"],
              ["#9B3BF6", "lav‑600"],
              ["#FF898C", "salmon"],
              ["#FFD55F", "mustard"],
            ].map(([hex, n]) => (
              <div key={hex} style={{ flex: 1 }}>
                <div style={{ height: 64, background: hex, border: "1px solid #232323" }} />
                <div className="tb-mono" style={{ fontSize: 10, color: "#BABABA", marginTop: 6 }}>
                  {n}
                  <br />
                  {hex}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: C.surface, padding: 24 }}>
          <div style={{ fontSize: 44, fontWeight: 460, letterSpacing: "-0.055em", lineHeight: 1 }}>Host Grotesk</div>
          <div className="tb-serif" style={{ fontSize: 30, marginTop: 8, color: "#D4D4D4" }}>
            Hedvig Letters Serif
          </div>
          <div className="tb-mono" style={{ fontSize: 14, marginTop: 10, color: "#BABABA" }}>
            JetBrains Mono
          </div>
        </div>
        <div style={{ background: C.surface, padding: 24, display: "grid", placeItems: "center" }}>
          <div style={{ fontSize: 46, fontWeight: 460, letterSpacing: "-0.055em" }}>
            design with <Selected>code</Selected>
          </div>
          <span className="tb-label" style={{ color: "#9A9A9A" }}>
            Signature motif · selection handles
          </span>
        </div>
      </div>
    </Board>
  );
}
