// WHERE EACH MARK COMES FROM — one board per exploration that shows the thing in the product the mark is drawn from,
// and then the mark. Every exploration has its own drawing and its own arrangement (a sum, a sequence, a stack,
// a scene with a callout), so no two boards explain themselves the same way.
import type { CSSProperties, ReactNode } from "react";
import { DockStrip } from "./Dock";
import type { SetProps } from "./Sets";

const INK = "#0E0E0E";
const CREAM = "#F4F1EA";
const SW = 1400;
const SH = 720;

function Mini({ size, children }: { size: number; children: ReactNode }) {
  return (
    <div style={{ width: size, height: size, flex: "none" }}>
      <div style={{ width: 40, height: 40, transform: `scale(${size / 40})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}

type Tone = { dark: boolean; fg: string; line: string; faint: string; plate: string; acc: string };

export function OriginBoard({ p, w, h, bg, fg, dark }: { p: SetProps; w: number; h: number; bg: string; fg: string; dark: boolean }) {
  const t: Tone = {
    dark,
    fg,
    line: dark ? "rgba(244,241,234,.45)" : "rgba(14,14,14,.4)",
    faint: dark ? "rgba(244,241,234,.16)" : "rgba(14,14,14,.14)",
    plate: dark ? "rgba(244,241,234,.07)" : "rgba(14,14,14,.05)",
    acc: dark ? "#B46CF8" : "#6808C3",
  };
  const made = build(p, t);
  if (!made) return null;
  const k = Math.min((w - 128) / SW, (h - 230) / SH);
  return (
    <div style={{ position: "relative", width: w, height: h, background: bg, color: fg, overflow: "hidden", flex: "none" }}>
      <div style={{ position: "absolute", left: 64, top: 58, fontFamily: '"JetBrains Mono", ui-monospace, monospace', fontSize: 15, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>{made.title}</div>
      <div style={{ position: "absolute", right: 64, top: 58, opacity: 0.6, fontFamily: '"JetBrains Mono", ui-monospace, monospace', fontSize: 15, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>{p.name}</div>
      <div style={{ position: "absolute", left: (w - SW * k) / 2, top: 130 + (h - 230 - SH * k) / 2, width: SW * k, height: SH * k }}>
        <div style={{ width: SW, height: SH, transform: `scale(${k})`, transformOrigin: "0 0" }}>{made.node}</div>
      </div>
      <div style={{ position: "absolute", left: 64, bottom: 40, opacity: 0.6, fontFamily: '"JetBrains Mono", ui-monospace, monospace', fontSize: 13, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>Tempo logo guidelines</div>
      <div style={{ position: "absolute", right: 64, bottom: 30 }}>
        <DockStrip icon={p.icon} size={46} dark={dark} />
      </div>
    </div>
  );
}

function build(p: SetProps, t: Tone): { title: string; node: ReactNode } | null {
  const { fg, line, faint, plate, acc, dark } = t;
  const mark = (size: number) => (dark ? <Mini size={size}>{p.mark}</Mini> : p.icon(size));
  const cap = (text: string, sub?: string): ReactNode => (
    <div style={{ textAlign: "center", marginTop: 22 }}>
      <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: "-0.01em" }}>{text}</div>
      {sub && <div style={{ fontSize: 19, opacity: 0.65, marginTop: 4 }}>{sub}</div>}
    </div>
  );
  const item = (node: ReactNode, text: string, sub?: string, key?: string) => (
    <div key={key ?? text} style={{ display: "grid", justifyItems: "center" }}>
      {node}
      {cap(text, sub)}
    </div>
  );
  const sign = (s: string, key: string) => (
    <div key={key} style={{ fontSize: 64, fontWeight: 300, opacity: 0.6, lineHeight: 1, marginBottom: 70 }}>
      {s}
    </div>
  );
  const arrow = (key = "ar") => (
    <svg key={key} width="120" height="40" viewBox="0 0 120 40" fill="none" stroke={fg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7, marginBottom: 70, flex: "none" }}>
      <path d="M4 20 H112 M98 8 L112 20 L98 32" />
    </svg>
  );
  const down = (
    <svg width="40" height="90" viewBox="0 0 40 90" fill="none" stroke={fg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <path d="M20 4 V84 M8 70 L20 84 L32 70" />
    </svg>
  );
  const rowS: CSSProperties = { width: SW, height: SH, display: "flex", alignItems: "center", justifyContent: "center", gap: 56 };
  const colS: CSSProperties = { width: SW, height: SH, display: "grid", justifyItems: "center", alignContent: "center", gap: 18 };
  const svg = (size: number, child: ReactNode, vb = "0 0 100 100", wide = size) => (
    <svg width={wide} height={size} viewBox={vb} style={{ display: "block", overflow: "visible" }}>
      {child}
    </svg>
  );
  const win = (wd: number, ht: number, child: ReactNode, style?: CSSProperties) => (
    <div style={{ position: "relative", width: wd, height: ht, borderRadius: 18, background: plate, boxShadow: `inset 0 0 0 1px ${faint}`, overflow: "hidden", ...style }}>{child}</div>
  );
  const dots = `radial-gradient(${faint} 1.6px, rgba(0,0,0,0) 1.8px) 0 0 / 30px 30px`;
  const bar = (wd: number | string, color = faint, hgt = 10) => <span style={{ display: "block", width: wd, height: hgt, borderRadius: hgt, background: color }} />;

  switch (p.n) {
    case 1: {
      // Prompt: a sum of the two pointers people use in Tempo
      return {
        title: "A design cursor plus a code caret",
        node: (
          <div style={rowS}>
            {item(svg(220, <polygon points="16,12 88,36 54,50 40,84" fill={fg} stroke={fg} strokeWidth="5" strokeLinejoin="round" />), "Design", "The pointer you move things with")}
            {sign("+", "plus")}
            {item(svg(220, <rect x="14" y="40" width="72" height="24" rx="12" fill="#B46CF8" />), "Code", "The caret a prompt waits on")}
            {sign("=", "eq")}
            {item(mark(300), "Prompt")}
          </div>
        ),
      };
    }
    case 10: {
      // Buddy: everyone on the canvas has a cursor; the T joins them with its own
      const who = (name: string, color: string) => (
        <div key={name} style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
          <svg width="46" height="46" viewBox="0 0 100 100">
            <polygon points="0,0 100,33 53,53 33,100" fill={color} stroke={color} strokeWidth="6" strokeLinejoin="round" />
          </svg>
          <span style={{ fontSize: 22, opacity: 0.75 }}>{name}</span>
        </div>
      );
      return {
        title: "From the cursors on a shared canvas to the mark",
        node: (
          <div style={rowS}>
            {item(
              <div style={{ width: 520, height: 360, borderRadius: 18, background: `${dots}, ${plate}`, boxShadow: `inset 0 0 0 1px ${faint}`, position: "relative" }}>
                <div style={{ position: "absolute", left: 60, top: 60 }}>{who("Designer", fg)}</div>
                <div style={{ position: "absolute", left: 280, top: 150 }}>{who("Engineer", fg)}</div>
                <div style={{ position: "absolute", left: 120, top: 250 }}>{who("Agent", "#B46CF8")}</div>
              </div>,
              "A shared canvas",
              "Everyone on it has a cursor",
            )}
            {arrow()}
            {item(mark(300), "Buddy", "The T joins them, with a cursor of its own")}
          </div>
        ),
      };
    }
    case 2: {
      // Horizon: the home page above, the mark below it, joined by one line
      return {
        title: "From the light on the home page to the mark",
        node: (
          <div style={colS}>
            {win(620, 300, (
              <>
                <div style={{ height: 44, borderBottom: `1px solid ${faint}`, display: "flex", alignItems: "center", gap: 8, padding: "0 18px" }}>
                  {[0, 1, 2].map((k) => (
                    <span key={k} style={{ width: 10, height: 10, borderRadius: 10, background: faint }} />
                  ))}
                  <span style={{ marginLeft: 14, fontSize: 15, opacity: 0.6, fontFamily: '"JetBrains Mono", monospace' }}>tempo.new</span>
                </div>
                <div style={{ position: "absolute", left: 0, right: 0, top: 44, bottom: 0, background: `${dots}, #0E0E0E` }}>
                  <svg width="620" height="256" viewBox="0 0 620 256" style={{ position: "absolute", inset: 0 }} fill="none">
                    <path d="M40 150 Q310 20 580 150" stroke="#B46CF8" strokeWidth="16" strokeLinecap="round" />
                    <path d="M40 150 Q310 20 580 150" stroke="#F4F1EA" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </div>
              </>
            ), { background: "#0E0E0E" })}
            <div style={{ fontSize: 22, opacity: 0.7 }}>The arc of light across the tempo.new home page, over a dot grid</div>
            {down}
            <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
              {p.icon(190)}
              <div style={{ fontSize: 24, width: 380, lineHeight: 1.3 }}>The arc becomes the bar; the light falling from it becomes the stem.</div>
            </div>
          </div>
        ),
      };
    }
    case 3: {
      // Fuse: a sum
      return {
        title: "A design shape plus a code block",
        node: (
          <div style={rowS}>
            {item(svg(230, <circle cx="50" cy="50" r="42" fill="#9B3BF6" />), "Design", "A drawn shape")}
            {sign("+", "plus")}
            {item(
              svg(
                230,
                <>
                  <rect x="10" y="10" width="80" height="80" rx="18" fill={dark ? CREAM : INK} />
                  <g fill="none" stroke={dark ? INK : CREAM} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M30 34 L46 50 L30 66" />
                    <path d="M54 66 H70" />
                  </g>
                </>,
              ),
              "Code",
              "A code window",
            )}
            {sign("=", "eq")}
            {item(mark(300), "Fuse", "Joined by a short neck")}
          </div>
        ),
      };
    }
    case 4: {
      // Pulse: three steps
      const grid = (lit: boolean) =>
        svg(
          250,
          <>
            {[22, 50, 78].flatMap((y, r) =>
              [22, 50, 78].map((x, c) => {
                const on = lit && (r === 0 || c === 1);
                return <circle key={`${x}${y}`} cx={x} cy={y} r={on ? 10 : 5} fill={on ? fg : acc} opacity={on ? 1 : lit ? 0.9 : 0.6} />;
              }),
            )}
          </>,
        );
      return {
        title: "From the canvas dot grid to the mark",
        node: (
          <div style={rowS}>
            {item(grid(false), "1", "The dot grid under every canvas")}
            {arrow("a1")}
            {item(grid(true), "2", "Five dots light up: a T")}
            {arrow("a2")}
            {item(mark(270), "3", "The mark")}
          </div>
        ),
      };
    }
    case 5: {
      // The Curve: a path, mid-edit
      return {
        title: "From a vector path to the mark",
        node: (
          <div style={rowS}>
            {item(
              win(520, 380, (
                <svg width="520" height="380" viewBox="0 0 520 380" fill="none" style={{ position: "absolute", inset: 0, background: dots }}>
                  <path d="M90 110 H190 Q250 110 250 170 V300" stroke={fg} strokeWidth="3" />
                  <path d="M430 110 H330 Q270 110 270 170 V300" stroke={acc} strokeWidth="3" />
                  <g stroke={line} strokeWidth="1.5">
                    <path d="M190 110 H250 M250 170 V110" strokeDasharray="5 5" />
                    <path d="M330 110 H270 M270 170 V110" strokeDasharray="5 5" />
                  </g>
                  {[
                    [90, 110],
                    [190, 110],
                    [250, 170],
                    [250, 300],
                    [430, 110],
                    [330, 110],
                    [270, 170],
                    [270, 300],
                  ].map(([x, y]) => (
                    <rect key={`${x}-${y}`} x={x - 7} y={y - 7} width="14" height="14" fill={dark ? INK : "#FFFFFF"} stroke={fg} strokeWidth="2" />
                  ))}
                  <circle cx="250" cy="110" r="5" fill={fg} />
                  <circle cx="270" cy="110" r="5" fill={acc} />
                </svg>
              )),
              "Two paths, as you edit them",
              "Anchor points and handles showing",
            )}
            {arrow()}
            {item(mark(320), "The Curve", "One path for design, one for code")}
          </div>
        ),
      };
    }
    case 6: {
      // The Kit: five parts in a row over the assembled letter
      const parts: [string, ReactNode][] = [
        ["Circle", <circle key="a" cx="50" cy="50" r="40" fill="#B46CF8" />],
        ["Square", <rect key="b" x="10" y="10" width="80" height="80" rx="18" fill="#FFD55F" />],
        ["Triangle", <polygon key="c" points="18,14 88,50 18,86" fill="#FF898C" stroke="#FF898C" strokeWidth="12" strokeLinejoin="round" />],
        [
          "Two bars",
          <g key="d" fill="#A5E6C4">
            <rect x="10" y="22" width="80" height="24" rx="12" />
            <rect x="10" y="56" width="50" height="24" rx="12" />
          </g>,
        ],
        ["Quarter round", <path key="e" d="M14 14 H86 V86 A72 72 0 0 1 14 14 Z" fill="#34BFFD" />],
      ];
      return {
        title: "Five components, put together",
        node: (
          <div style={colS}>
            <div style={{ display: "flex", gap: 50 }}>{parts.map(([name, shape]) => item(svg(130, shape), name))}</div>
            {down}
            <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
              {mark(220)}
              <div style={{ fontSize: 24, width: 380, lineHeight: 1.3 }}>A Tempo canvas is built from real components. So is this letter.</div>
            </div>
          </div>
        ),
      };
    }
    case 8: {
      // Beats: four tools, each tied to a part of the mark
      const tools: [string, string][] = [
        ["Design", "#34BFFD"],
        ["Docs", "#A5E6C4"],
        ["Issues", "#FFD55F"],
        ["Code", dark ? CREAM : INK],
      ];
      return {
        title: "Four tools become one mark",
        node: (
          <div style={rowS}>
            <div style={{ display: "grid", gap: 22 }}>
              {tools.map(([name, c], k) => (
                <div key={name} style={{ display: "grid", gridTemplateColumns: "34px 250px 1fr", alignItems: "center", gap: 18 }}>
                  <span style={{ width: 28, height: 28, borderRadius: k === 3 ? 8 : 28, background: c }} />
                  <span style={{ fontSize: 54, fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1 }}>{name}</span>
                  <span style={{ fontSize: 20, opacity: 0.65 }}>{k === 3 ? "The stem" : `${["First", "Second", "Third"][k]} disc`}</span>
                </div>
              ))}
            </div>
            {arrow()}
            {item(mark(330), "Beats", "Three discs resting on a stem")}
          </div>
        ),
      };
    }
    case 9: {
      // Wink: four small parts add up
      const part = (child: ReactNode) => svg(150, child);
      return {
        title: "A letter, an eye, a caret and a smile",
        node: (
          <div style={{ ...rowS, gap: 36 }}>
            {item(part(<path d="M18 26 H82 M50 26 V74" stroke={fg} strokeWidth="16" strokeLinecap="round" fill="none" />), "The T")}
            {sign("+", "p1")}
            {item(part(<circle cx="50" cy="50" r="15" fill="#B46CF8" />), "An eye")}
            {sign("+", "p2")}
            {item(part(<path d="M32 56 L68 44" stroke="#B46CF8" strokeWidth="15" strokeLinecap="round" />), "A code caret")}
            {sign("+", "p3")}
            {item(part(<path d="M20 40 Q50 76 80 40" stroke="#FF898C" strokeWidth="14" strokeLinecap="round" fill="none" />), "A smile")}
            {sign("=", "eq")}
            {item(mark(250), "Wink")}
          </div>
        ),
      };
    }
    case 11: {
      // Select: a canvas scene with the layer selected, and a callout to the mark
      return {
        title: "From a selected layer to the mark",
        node: (
          <div style={{ position: "relative", width: SW, height: SH }}>
            <div style={{ position: "absolute", left: 60, top: 70, width: 760, height: 520, borderRadius: 18, background: `${dots}, ${plate}`, boxShadow: `inset 0 0 0 1px ${faint}` }}>
              <span style={{ position: "absolute", left: 70, top: 80, width: 170, height: 230, borderRadius: 10, boxShadow: `inset 0 0 0 2px ${faint}` }} />
              <span style={{ position: "absolute", left: 540, top: 250, width: 150, height: 190, borderRadius: 10, boxShadow: `inset 0 0 0 2px ${faint}` }} />
              <svg width="240" height="240" viewBox="0 0 100 100" style={{ position: "absolute", left: 290, top: 150, overflow: "visible" }}>
                <path d="M22 50 A28 28 0 0 1 78 50 Z" fill={fg} />
                <path d="M36 56 H64 V84 A28 28 0 0 1 36 56 Z" fill={fg} />
                <rect x="8" y="8" width="84" height="84" fill="none" stroke={acc} strokeWidth="1.6" />
                {[
                  [8, 8],
                  [92, 8],
                  [8, 92],
                  [92, 92],
                ].map(([x, y]) => (
                  <rect key={`${x}${y}`} x={x - 4} y={y - 4} width="8" height="8" fill={dark ? INK : "#FFFFFF"} stroke={acc} strokeWidth="1.6" />
                ))}
              </svg>
              <svg width="44" height="44" viewBox="0 0 100 100" style={{ position: "absolute", left: 520, top: 380 }}>
                <polygon points="0,0 100,33 53,53 33,100" fill={fg} stroke={fg} strokeWidth="6" strokeLinejoin="round" />
              </svg>
              <div style={{ position: "absolute", left: 24, bottom: 18, fontSize: 19, opacity: 0.65 }}>A canvas, with one layer selected</div>
            </div>
            <svg width="200" height="20" style={{ position: "absolute", left: 820, top: 320 }}>
              <line x1="0" y1="10" x2="200" y2="10" stroke={line} strokeWidth="1.5" strokeDasharray="6 6" />
            </svg>
            <div style={{ position: "absolute", left: 1040, top: 170 }}>{item(mark(300), "Select", "The T, with its selection box")}</div>
          </div>
        ),
      };
    }
    case 13: {
      // Spark: the three pieces apart, then together
      return {
        title: "Design, code, and the space between them",
        node: (
          <div style={rowS}>
            {item(
              svg(
                340,
                <>
                  <rect x="12" y="6" width="76" height="26" rx="8" fill={fg} />
                  <path d="M8 46 H36 Q36 78 22 92 H16 A8 8 0 0 1 8 84 Z" fill={fg} />
                  <path d="M92 46 H64 Q64 78 78 92 H84 A8 8 0 0 0 92 84 Z" fill={fg} />
                  <path d="M50 36 Q52 56 64 60 Q52 64 50 92 Q48 64 36 60 Q48 56 50 36 Z" fill={acc} />
                  <g fontSize="5" fill={fg} opacity="0.7" textAnchor="middle" fontFamily="Host Grotesk, sans-serif">
                    <text x="20" y="104">Design</text>
                    <text x="50" y="104">AI</text>
                    <text x="80" y="104">Code</text>
                  </g>
                </>,
                "0 0 100 108",
              ),
              "Three pieces, pulled apart",
              "The spark is the gap they leave",
            )}
            {arrow()}
            {item(mark(320), "Spark", "The gap is also the T")}
          </div>
        ),
      };
    }
    case 14: {
      // Merge: the graph, labelled like a branch view
      const mono: CSSProperties = { fontFamily: '"JetBrains Mono", monospace', fontSize: 20 };
      return {
        title: "From a merge to the mark",
        node: (
          <div style={rowS}>
            <div style={{ position: "relative", width: 560, height: 480 }}>
              <svg width="560" height="480" viewBox="0 0 560 480" fill="none" stroke={fg} strokeWidth="5" strokeLinecap="round">
                <path d="M130 90 H430 M280 90 V390" />
                {[
                  [130, 90],
                  [430, 90],
                  [280, 390],
                ].map(([x, y]) => (
                  <circle key={`${x}${y}`} cx={x} cy={y} r="22" fill={dark ? INK : "#FAF8F4"} />
                ))}
              </svg>
              <span style={{ position: "absolute", left: 60, top: 20, ...mono, color: acc }}>design</span>
              <span style={{ position: "absolute", left: 400, top: 20, ...mono, color: acc }}>code</span>
              <span style={{ position: "absolute", left: 320, top: 376, ...mono }}>main</span>
              <span style={{ position: "absolute", left: 310, top: 220, ...mono, opacity: 0.6 }}>pull request</span>
            </div>
            {arrow()}
            {item(mark(300), "Merge", "Two branches land as one")}
          </div>
        ),
      };
    }
    case 15: {
      // Split: the split view over the mark, with guides dropping from each pane
      return {
        title: "From the split view to the mark",
        node: (
          <div style={{ position: "relative", width: SW, height: SH }}>
            <div style={{ position: "absolute", left: 400, top: 10, width: 600, height: 300, borderRadius: 18, boxShadow: `inset 0 0 0 1px ${faint}`, background: plate, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: 14 }}>
              <div style={{ position: "relative", borderRadius: 10, background: `${dots}, ${dark ? "rgba(244,241,234,.06)" : "#FFFFFF"}` }}>
                <svg width="46" height="46" viewBox="0 0 100 100" style={{ position: "absolute", left: 110, top: 110 }}>
                  <polygon points="0,0 100,33 53,53 33,100" fill={fg} stroke={fg} strokeWidth="6" strokeLinejoin="round" />
                </svg>
                <span style={{ position: "absolute", left: 14, top: 12, fontSize: 16, opacity: 0.65 }}>Canvas</span>
              </div>
              <div style={{ borderRadius: 10, background: dark ? "rgba(244,241,234,.06)" : "#FFFFFF", padding: "44px 18px 0", display: "grid", gap: 14, alignContent: "start", position: "relative" }}>
                <span style={{ position: "absolute", left: 14, top: 12, fontSize: 16, opacity: 0.65 }}>Code</span>
                {bar("80%")}
                {bar("55%")}
                {bar("70%")}
                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 24, color: acc }}>&gt;_</span>
              </div>
            </div>
            <svg width={SW} height={SH} style={{ position: "absolute", inset: 0 }} stroke={line} strokeWidth="1.5" strokeDasharray="6 6">
              <line x1="555" y1="318" x2="640" y2="420" />
              <line x1="845" y1="318" x2="760" y2="420" />
            </svg>
            <div style={{ position: "absolute", left: 0, top: 420, width: SW, display: "grid", justifyItems: "center" }}>
              {mark(210)}
              {cap("Split", "One half for the canvas, one for the code")}
            </div>
          </div>
        ),
      };
    }
    case 17: {
      // Tabs: a tab bar, then the same three tabs alone
      const tab = (name: string, c: string, open: boolean) => (
        <div key={name} style={{ width: 170, height: open ? 300 : 60, borderRadius: open ? "16px 16px 10px 10px" : "16px 16px 0 0", background: c, color: INK, fontSize: 19, fontWeight: 500, padding: "18px 20px" }}>{name}</div>
      );
      return {
        title: "From the tab bar to the mark",
        node: (
          <div style={rowS}>
            {item(
              <div style={{ width: 600, height: 340, borderRadius: 18, boxShadow: `inset 0 0 0 1px ${faint}`, background: plate, padding: "22px 30px 0", display: "flex", gap: 14, alignItems: "flex-start" }}>
                {tab("Canvas", "#B46CF8", false)}
                {tab("Docs", "#FFD55F", true)}
                {tab("Issues", "#34BFFD", false)}
              </div>,
              "Three tabs, one of them open",
              "The open tab runs down into its page",
            )}
            {arrow()}
            {item(mark(310), "Tabs", "The open tab is the stem")}
          </div>
        ),
      };
    }
    case 18: {
      // Render: built half plus drawn half
      const px = ["#B46CF8", "#FF898C", "#FFD55F", "#A5E6C4", "#34BFFD"];
      return {
        title: "Built in pixels, plus drawn by hand",
        node: (
          <div style={rowS}>
            {item(
              svg(
                250,
                <>
                  {[0, 1, 2].map((c) => (
                    <rect key={`t${c}`} x={10 + c * 20} y="14" width="16" height="16" rx="4" fill={px[c % 5]} />
                  ))}
                  {[0, 1, 2].map((r) => (
                    <rect key={`s${r}`} x="50" y={34 + r * 20} width="16" height="16" rx="4" fill={px[(r + 3) % 5]} />
                  ))}
                </>,
              ),
              "Code",
              "The letter built square by square",
            )}
            {sign("+", "plus")}
            {item(svg(250, <path d="M30 14 H58 A26 26 0 0 1 84 40 V44 H50 V90 H30 Z" fill={fg} />), "Design", "The same letter as one drawn shape")}
            {sign("=", "eq")}
            {item(mark(290), "Render")}
          </div>
        ),
      };
    }
    case 19: {
      // Source: a frame and the code beneath it, bracketed together
      return {
        title: "From a frame and its code to the mark",
        node: (
          <div style={rowS}>
            <div style={{ display: "grid", gap: 26, justifyItems: "center" }}>
              <div style={{ width: 420, height: 130, borderRadius: 24, background: "#B46CF8", display: "flex", alignItems: "center", gap: 22, padding: "0 34px" }}>
                <span style={{ width: 56, height: 56, borderRadius: 56, background: CREAM }} />
                <span style={{ width: 56, height: 56, borderRadius: 12, background: CREAM }} />
                <span style={{ marginLeft: "auto", color: INK, fontSize: 19, fontWeight: 500 }}>A design frame</span>
              </div>
              <div style={{ display: "grid", gap: 14, justifyItems: "center" }}>
                {(
                  [
                    ["#A5E6C4", 150],
                    ["#34BFFD", 110],
                    ["#FFD55F", 150],
                    ["#FF898C", 70],
                  ] as const
                ).map(([c, wd]) => (
                  <span key={c}>{bar(wd, c, 22)}</span>
                ))}
              </div>
              <div style={{ fontSize: 20, opacity: 0.65 }}>The code the frame is made of</div>
            </div>
            {arrow()}
            {item(mark(310), "Source", "The frame is the bar; the code is the stem")}
          </div>
        ),
      };
    }
    default:
      return null;
  }
}
