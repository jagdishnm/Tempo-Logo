// THREE PREMIUM DIRECTIONS, AND THE SETS BUILT FROM THEM.
//   A · Quiet: cream paper, ink, a serif title, modest figures and a great deal of space.
//   B · Photo-led: full-bleed photographs and near-black fields; type is small and stays out of the way.
//   C · Specification: white, a strict grid, pale cells, and the facts stated as tables.
//   D · Field: the option's deep colour edge to edge, the title very large along the foot, the figure top right.
//   E · Rail: white, with the title running up a coloured rail at the left and the figure large beside it.
// Each of the six boards (cover, logo, elements, construction, colour, merchandise) exists in all three directions.
// A set is a sequence of six directions, one per board, and every option has its own sequence (see BestSet.tsx).
import { createContext, type CSSProperties, type ReactNode } from "react";
import { Wordmark } from "./brand";
import { AllegroArt } from "./shared";
import { Bare, ELEMENTS, MerchPhoto, photosFor, type SetProps } from "./Sets";
import { OriginBoard } from "./Origin";
import { recolour } from "./palette";
import { showcase } from "./Showcase";

export { LookCtx } from "./ctx";
export type Look = "A" | "B" | "C" | "D" | "E";

const INK = "#0E0E0E";
const CREAM = "#F4F1EA";
const WHITE = "#FFFFFF";
const BLACK_BG = "#0B0B0B";
const CELL = "#F4F4F4";
const W = 1600;
const H = 1000;
const SERIF = '"Hedvig Letters Serif", Georgia, serif';
const META: CSSProperties = { fontFamily: '"JetBrains Mono", ui-monospace, monospace', fontSize: 15, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" };
const row: CSSProperties = { display: "flex", alignItems: "center" };
const board = (bg: string, color: string): CSSProperties => ({ position: "relative", width: W, height: H, background: bg, color, overflow: "hidden", flex: "none" });
const at = (left: number, top: number, extra?: CSSProperties): CSSProperties => ({ position: "absolute", left, top, ...extra });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function make(p: SetProps, field: string, accent: string) {
  const { name, icon, mark } = p;
  const el0 = ELEMENTS[(p.n - 1) % ELEMENTS.length];
  const el = { ...el0, colours: recolour(p.n, el0.colours) };
  const photos = photosFor(p.n);
  const keep = p.n === 10; // Buddy keeps its ink details in one colour
  const BLACK = keep ? "grayscale(1) invert(1) contrast(9)" : "brightness(0)";
  const WHITE1 = keep ? "grayscale(1) contrast(9)" : "brightness(0) invert(1)";
  const lockL = (h: number) => (
    <div style={{ ...row, gap: h * 0.26 }}>
      {icon(h)}
      <Wordmark h={h * 0.64} fg={INK} />
    </div>
  );
  const lockD = (h: number, filter?: string, color = CREAM) => (
    <div style={{ ...row, gap: h * 0.26 }}>
      <Bare size={h} filter={filter}>
        {filter || p.n !== 7 ? (
          mark
        ) : (
          <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
            <AllegroArt />
          </svg>
        )}
      </Bare>
      <Wordmark h={h * 0.64} fg={color} />
    </div>
  );
  const centre: CSSProperties = { display: "grid", placeItems: "center" };

  /** The chrome of a board in each direction: the small running lines and the board's title. */
  const chrome = (L: Look, title: string, color?: string) =>
    L === "A" ? (
      <>
        <div style={at(100, 80, { fontSize: 20, ...META })}>Tempo</div>
        <div style={at(0, 80, { right: 100, left: undefined, fontSize: 20, opacity: 0.6, ...META })}>{name}</div>
        <div style={at(100, 190, { fontFamily: SERIF, fontSize: 84, letterSpacing: "-0.03em", lineHeight: 1 })}>{title}</div>
      </>
    ) : L === "B" ? (
      <>
        <div style={at(80, 70, { fontSize: 22, fontWeight: 500, color, ...META })}>{title}</div>
        <div style={at(0, 70, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>{name}</div>
      </>
    ) : (
      <>
        <div style={at(80, 60, { right: 80, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", fontSize: 18, ...META })}>
          <span style={{ fontWeight: 600 }}>Tempo</span>
          <span>Logo guidelines</span>
          <span>{name}</span>
          <span style={{ textAlign: "right", opacity: 0.6 }}>2026</span>
        </div>
        <div style={at(80, 150, { fontSize: 64, fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1 })}>{title}</div>
      </>
    );
  const table = (_rows: [string, string][], _style: CSSProperties): ReactNode => null;
  const tableOld = (rows: [string, string][], style: CSSProperties) => (
    <div style={{ position: "absolute", ...style }}>
      {rows.map(([k, v], i) => (
        <div key={k} style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: 20, padding: "16px 16px", background: i % 2 ? undefined : CELL, fontSize: 22, lineHeight: 1.35 }}>
          <span style={{ opacity: 0.6 }}>{k}</span>
          <span>{v}</span>
        </div>
      ))}
    </div>
  );
  const gridLines = (dark: boolean) => (
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i} stroke={dark ? "rgba(244,241,234,.13)" : "rgba(14,14,14,.1)"} strokeWidth="1">
          <line x1={`${i * 10}%`} y1="0" x2={`${i * 10}%`} y2="100%" />
          <line x1="0" y1={`${i * 10}%`} x2="100%" y2={`${i * 10}%`} />
        </g>
      ))}
    </svg>
  );
  const clearBox = (size: number, pad: number, color: string) => (
    <div style={{ position: "relative", padding: pad, outline: `2px dashed ${color}`, outlineOffset: -1 }}>
      {icon(size)}
      {(["left", "right"] as const).map((side) => (
        <span key={side} style={{ position: "absolute", [side]: pad * 0.38, top: "50%", marginTop: -16, fontSize: 26, color }}>
          x
        </span>
      ))}
    </div>
  );
  const builtText = "Drawn on a 100-unit square grid";
  const clearText = `x = ${p.unit}. Minimum 16 px on screen, 8 mm in print`;
  const lightText = "Light grounds";
  const darkText = "Dark grounds";
  const wrong: [string, CSSProperties][] = [
    ["Do not stretch it.", { transform: "scaleX(1.4)" }],
    ["Do not rotate it.", { transform: "rotate(-22deg)" }],
    ["Do not recolour it.", { filter: "hue-rotate(150deg) saturate(1.6)" }],
    ["Do not add a shadow.", { filter: "drop-shadow(0 12px 10px rgba(0,0,0,.5))" }],
    ["Do not fade it.", { opacity: 0.28 }],
    [p.never, {}],
  ];
  const tiles = (h: number): [string, ReactNode][] => [
    [WHITE, lockL(h)],
    [field, lockD(h)],
    [accent, lockL(h)],
    [INK, lockD(h)],
    ["#FAFAFA", lockD(h, BLACK, "#000000")],
    ["#000000", lockD(h, WHITE1, WHITE)],
  ];
  const colourRows = (x: number, w: number, y1: number, h1: number, y2: number, h2: number, lock: number, plate: string, capSize: number, x2 = x, w2 = w) => (
    <>
      <div style={at(x, y1, { width: w, height: h1, display: "grid", gridTemplateColumns: "repeat(6, 1fr)" })}>
        {tiles(lock).map(([bg, child], i) => (
          <div key={i} style={{ background: bg, ...centre }}>
            {child}
          </div>
        ))}
      </div>
      {wrong.map(([text, s], i) => (
        <div key={text} style={at(x2 + (i * (w2 + 16)) / 6, y2, { width: (w2 - 80) / 6 })}>
          <div style={{ height: h2, background: i === 5 ? accent : plate, overflow: "hidden", ...centre }}>
            <div style={s}>{icon(h2 * 0.52)}</div>
          </div>
          <div style={{ fontSize: capSize, lineHeight: 1.3, marginTop: 12, fontWeight: i === 5 ? 600 : 400 }}>{text}</div>
        </div>
      ))}
    </>
  );
  const printNote = (dark: boolean) => (dark ? "Full colour" : "One colour, black");

  const cover = (L: Look) =>
    L === "A" ? (
      <div style={board(CREAM, INK)}>
        <div style={at(100, 80, { fontSize: 20, ...META })}>Tempo</div>
        <div style={at(0, 80, { right: 100, left: undefined, fontSize: 20, opacity: 0.6, ...META })}>Logo guidelines, 2026</div>
        <div style={at(0, 40, { width: W, height: H - 40, display: "grid", justifyItems: "center", alignContent: "center" })}>
          {icon(260)}
          <div style={{ fontFamily: SERIF, fontSize: 132, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 90 }}>{name}</div>
          <p style={{ fontSize: 26, lineHeight: 1.45, opacity: 0.7, marginTop: 30, width: 760, textAlign: "center", textWrap: "balance" }}>{p.line}</p>
        </div>
      </div>
    ) : L === "B" ? (
      <div style={board("#E4E2DE", INK)}>
        <div style={at(800 - (photos[0].at[0] * 1600) / 1024, 420 - (photos[0].at[1] * 1600) / 1024)}>
          <MerchPhoto photo={photos[0]} size={1600} mark={mark} ink={BLACK} />
        </div>
        <div style={at(80, 70, { fontSize: 22, fontWeight: 500, ...META })}>Tempo logo guidelines</div>
        <div style={at(0, 70, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>2026</div>
        <div style={at(80, H - 170, { fontSize: 96, fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 1 })}>{name}</div>
        <p style={at(0, H - 130, { right: 80, left: undefined, width: 400, fontSize: 22, lineHeight: 1.4, textAlign: "right" })}>{p.line}</p>
      </div>
    ) : (
      <div style={board(WHITE, INK)}>
        {chrome("C", "")}
        <div style={at(80, 180, { width: 680, height: 740, background: CELL, ...centre })}>{icon(400)}</div>
        <div style={at(820, 170, { fontSize: 150, fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 1 })}>{name}</div>
        <p className="serif" style={at(820, 0, { top: undefined, bottom: 76, width: 660, fontSize: 48, lineHeight: 1.12 })}>
          {p.line}
        </p>
        {table(
          [
            ["Idea", p.line],
            ["Elements", el.parts.map((x) => x[0]).join(", ")],
            ["Clear space", `One x on every side. x is ${p.unit}.`],
            ["Minimum size", "16 px on screen, 8 mm in print"],
          ],
          { left: 820, top: 340, width: 700 },
        )}
      </div>
    );

  const logo = (L: Look) =>
    L === "A" ? (
      <div style={board(CREAM, INK)}>
        {chrome("A", "Logo")}
        <div style={at(100, 350, { width: 680, height: 500, background: WHITE, ...centre })}>{lockL(140)}</div>
        <div style={at(820, 350, { width: 680, height: 500, background: field, ...centre })}>{lockD(140)}</div>
        <p style={at(100, 880, { width: 600, fontSize: 22, opacity: 0.7 })}>{lightText}</p>
        <p style={at(820, 880, { width: 600, fontSize: 22, opacity: 0.7 })}>{darkText}</p>
      </div>
    ) : L === "B" ? (
      <div style={board(BLACK_BG, CREAM)}>
        <div style={at(0, 0, { width: W / 2, height: H, ...centre })}>{lockD(190)}</div>
        <div style={at(W / 2, 0, { width: W / 2, height: H, background: CREAM, color: INK, ...centre })}>
          {lockL(190)}
          <div style={{ position: "absolute", right: 80, top: 70, fontSize: 22, opacity: 0.6 }}>{name}</div>
          <p style={{ position: "absolute", left: 80, bottom: 70, width: 520, fontSize: 22, lineHeight: 1.4 }}>{lightText}</p>
        </div>
        <div style={at(80, 70, { fontSize: 22, fontWeight: 500, ...META })}>Logo</div>
        <p style={at(80, 0, { top: undefined, bottom: 70, width: 520, fontSize: 22, lineHeight: 1.4, opacity: 0.8 })}>{darkText}</p>
      </div>
    ) : (
      <div style={board(WHITE, INK)}>
        {chrome("C", "Logo")}
        <div style={at(80, 280, { width: 712, height: 640, background: CELL, ...centre })}>{lockL(150)}</div>
        <div style={at(808, 280, { width: 712, height: 640, background: INK, ...centre })}>{lockD(150)}</div>
        {table(
          [
            ["Light grounds", "App icon and ink wordmark"],
            ["Dark grounds", "Bare symbol and cream wordmark"],
          ],
          { left: 80, top: 740, width: 1440 },
        )}
      </div>
    );

  const elements = (L: Look) =>
    L === "A" ? (
      <div style={board(CREAM, INK)}>
        {chrome("A", "Elements")}
        <div style={at(100, 330, { width: 680, height: 580, display: "grid", alignContent: "center", gap: el.parts.length > 4 ? 26 : 40 })}>
          {el.parts.map(([part, what], i) => (
            <div key={part} style={{ display: "grid", gridTemplateColumns: "60px 1fr" }}>
              <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 30, opacity: 0.5 }}>{i + 1}</span>
              <div>
                <div style={{ fontSize: 34, fontWeight: 500, letterSpacing: "-0.02em" }}>{part}</div>
                <div style={{ fontSize: 22, lineHeight: 1.4, opacity: 0.7, marginTop: 4 }}>{what}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={at(820, 330, { width: 680, ...centre })}>{icon(420)}</div>
        <div style={at(820, 790, { width: 680, display: "flex", justifyContent: "center", gap: 30 })}>
          {el.colours.map(([c, hex]) => (
            <div key={c + hex} style={{ display: "grid", justifyItems: "center", gap: 10, fontSize: 17 }}>
              <span style={{ width: 64, height: 64, borderRadius: 64, background: hex, boxShadow: "inset 0 0 0 1px rgba(14,14,14,.14)" }} />
              <span>{c}</span>
              <span style={{ opacity: 0.6 }}>{hex}</span>
            </div>
          ))}
        </div>
      </div>
    ) : L === "B" ? (
      <div style={board(BLACK_BG, CREAM)}>
        <div style={at(-120, 160)}>{icon(680)}</div>
        <div style={at(760, 70, { fontSize: 22, fontWeight: 500, ...META })}>Elements</div>
        <div style={at(0, 70, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>{name}</div>
        <div style={at(760, 130, { width: 740, height: 800, display: "grid", alignContent: "center", gap: el.parts.length > 4 ? 30 : 52 })}>
          {el.parts.map(([part, what]) => (
            <div key={part}>
              <div style={{ fontSize: el.parts.length > 4 ? 46 : 58, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{part}</div>
              <div style={{ fontSize: 24, lineHeight: 1.4, opacity: 0.65, marginTop: 8 }}>{what}</div>
            </div>
          ))}
        </div>
        <div style={at(0, H - 28, { width: W, height: 28, display: "grid", gridTemplateColumns: `repeat(${el.colours.length}, 1fr)` })}>
          {el.colours.map(([c, hex]) => (
            <div key={c + hex} style={{ background: hex }} />
          ))}
        </div>
      </div>
    ) : (
      <div style={board(WHITE, INK)}>
        {chrome("C", "Elements")}
        <div style={at(80, 280, { width: 900, display: "grid", gridTemplateColumns: el.parts.length > 4 ? "1fr 1fr 1fr" : "1fr 1fr", gap: 16 })}>
          {el.parts.map(([part, what], i) => (
            <div key={part} style={{ background: CELL, padding: 24, height: 200 }}>
              <div style={{ fontSize: 18, opacity: 0.6 }}>{String.fromCharCode(65 + i)}</div>
              <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-0.02em", marginTop: 12 }}>{part}</div>
              <div style={{ fontSize: 18, lineHeight: 1.35, opacity: 0.7, marginTop: 6 }}>{what}</div>
            </div>
          ))}
        </div>
        <div style={at(1020, 280, { width: 500, height: 416, background: CELL, ...centre })}>{icon(280)}</div>
        <div style={at(80, 750, { width: 1440, display: "grid", gridTemplateColumns: `repeat(${el.colours.length}, 1fr)`, gap: 16 })}>
          {el.colours.map(([c, hex]) => (
            <div key={c + hex} style={{ fontSize: 18 }}>
              <div style={{ height: 90, background: hex, boxShadow: "inset 0 0 0 1px rgba(14,14,14,.12)" }} />
              <div style={{ marginTop: 10, fontWeight: 600 }}>{c}</div>
              <div style={{ opacity: 0.6 }}>{hex}</div>
            </div>
          ))}
        </div>
      </div>
    );

  const construction = (L: Look) =>
    L === "A" ? (
      <div style={board(CREAM, INK)}>
        {chrome("A", "Construction")}
        <div style={at(100, 350, { width: 680, height: 500, background: WHITE })}>
          {gridLines(false)}
          <div style={{ position: "absolute", inset: 0, ...centre }}>{icon(290)}</div>
        </div>
        <div style={at(820, 350, { width: 680, height: 500, background: WHITE, ...centre })}>{clearBox(220, 76, field)}</div>
        <p style={at(100, 880, { width: 660, fontSize: 22, opacity: 0.7 })}>{builtText}</p>
        <p style={at(820, 880, { width: 680, fontSize: 22, opacity: 0.7 })}>{clearText}</p>
      </div>
    ) : L === "B" ? (
      <div style={board(BLACK_BG, CREAM)}>
        <div style={at(0, 0, { width: W / 2, height: H })}>
          {gridLines(true)}
          <div style={{ position: "absolute", inset: 0, ...centre }}>{icon(520)}</div>
        </div>
        <div style={at(W / 2, 0, { width: W / 2, height: H, background: "#161616", ...centre })}>{clearBox(320, 100, accent)}</div>
        <div style={at(80, 70, { fontSize: 22, fontWeight: 500, ...META })}>Construction and clear space</div>
        <div style={at(0, 70, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>{name}</div>
        <p style={at(80, 0, { top: undefined, bottom: 70, width: 560, fontSize: 22, lineHeight: 1.4, opacity: 0.8 })}>{builtText}</p>
        <p style={at(W / 2 + 80, 0, { top: undefined, bottom: 70, width: 640, fontSize: 22, lineHeight: 1.4, opacity: 0.8 })}>{clearText}</p>
      </div>
    ) : (
      <div style={board(WHITE, INK)}>
        {chrome("C", "Construction")}
        <div style={at(80, 280, { width: 712, height: 600, background: CELL })}>
          {gridLines(false)}
          <div style={{ position: "absolute", inset: 0, ...centre }}>{icon(300)}</div>
        </div>
        <div style={at(808, 280, { width: 712, height: 600, background: CELL, ...centre })}>{clearBox(260, 90, INK)}</div>
        <p style={at(80, 900, { fontSize: 20 })}>{builtText}</p>
        <p style={at(808, 900, { fontSize: 20 })}>{clearText}</p>
        {table(
          [
            ["Clear space", `One x on every side. x is ${p.unit}.`],
            ["Minimum size", "16 px on screen, 8 mm in print"],
          ],
          { left: 80, top: 760, width: 1440 },
        )}
      </div>
    );

  const colour = (L: Look) =>
    L === "A" ? (
      <div style={board(CREAM, INK)}>
        {chrome("A", "Colour")}
        {colourRows(100, 1400, 340, 260, 660, 200, 56, WHITE, 20)}
      </div>
    ) : L === "B" ? (
      <div style={board(BLACK_BG, CREAM)}>
        {colourRows(0, 1600, 0, 400, 550, 290, 62, "#1A1A1A", 20, 80, 1440)}
        <div style={at(80, 462, { fontSize: 22, fontWeight: 500 })}>Never</div>
        <div style={at(0, 462, { right: 80, left: undefined, fontSize: 22, opacity: 0.6 })}>{name}</div>
      </div>
    ) : (
      <div style={board(WHITE, INK)}>
        {chrome("C", "Colour")}
        {colourRows(80, 1440, 270, 280, 610, 230, 58, CELL, 20)}
      </div>
    );

  const merch = (L: Look) =>
    L === "A" ? (
      <div style={board(CREAM, INK)}>
        {chrome("A", "Merchandise")}
        {photos.map((ph, i) => (
          <div key={ph.name} style={at(100 + i * 474, 350)}>
            <MerchPhoto photo={ph} size={452} mark={mark} ink={BLACK} />
            <div style={{ fontSize: 24, fontWeight: 500, marginTop: 18 }}>{ph.name}</div>
          </div>
        ))}
      </div>
    ) : L === "B" ? (
      <div style={board(field, CREAM)}>
        <div style={at(0, 0)}>
          <MerchPhoto photo={photos[0]} size={1000} mark={mark} ink={BLACK} />
        </div>
        <div style={at(1000, 0)}>
          <MerchPhoto photo={photos[1]} size={500} mark={mark} ink={BLACK} />
        </div>
        <div style={at(1000, 500)}>
          <MerchPhoto photo={photos[2]} size={500} mark={mark} ink={BLACK} />
        </div>
        <div style={at(1550, 0, { top: undefined, bottom: 70, transform: "rotate(-90deg)", transformOrigin: "0 50%", whiteSpace: "nowrap", fontSize: 22, fontWeight: 500 })}>
          Merchandise <span style={{ opacity: 0.6, fontWeight: 400 }}>{photos.map((x) => x.name).join(", ")}</span>
        </div>
      </div>
    ) : (
      <div style={board(WHITE, INK)}>
        {chrome("C", "Merchandise")}
        {photos.map((ph, i) => (
          <div key={ph.name} style={at(80 + i * 488, 280, { width: 464 })}>
            <MerchPhoto photo={ph} size={464} mark={mark} ink={BLACK} />
            {(
              [
                ["Product", ph.name],
                ["Print", printNote(ph.dark)],
                ["Minimum", "8 mm wide"],
              ] as const
            ).map(([k, v], r) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "110px 1fr", padding: "12px 16px", background: r % 2 ? undefined : CELL, fontSize: 19, marginTop: r ? 0 : 16 }}>
                <span style={{ opacity: 0.6 }}>{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    );

  // ── directions D and E: one figure per board, framed two different ways ──
  const FW = 900;
  const FH = 600;
  const figs = (dark: boolean): ReactNode[] => {
    const plate = dark ? "rgba(244,241,234,.08)" : CELL;
    const half: CSSProperties = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, width: FW, height: FH };
    return [
      null,
      <div key="l" style={half}>
        <div style={{ background: dark ? WHITE : CELL, ...centre }}>{lockL(92)}</div>
        <div style={{ background: INK, ...centre }}>{lockD(92)}</div>
      </div>,
      <div key="e" style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 36, width: FW, height: FH }}>
        <div style={{ background: plate, ...centre }}>{icon(230)}</div>
        <div style={{ display: "grid", gridTemplateRows: "1fr auto", gap: 20 }}>
          <div style={{ display: "grid", alignContent: "center", gap: el.parts.length > 4 ? 12 : 20 }}>
            {el.parts.map(([part, what]) => (
              <div key={part}>
                <div style={{ fontSize: 30, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.1 }}>{part}</div>
                <div style={{ fontSize: 19, lineHeight: 1.35, opacity: 0.7 }}>{what}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${el.colours.length}, 1fr)` }}>
            {el.colours.map(([c, hex]) => (
              <div key={c + hex}>
                <div style={{ height: 56, background: hex, boxShadow: `inset 0 0 0 1px ${dark ? "rgba(244,241,234,.2)" : "rgba(14,14,14,.12)"}` }} />
                <div style={{ fontSize: 15, marginTop: 8 }}>{c}</div>
                <div style={{ fontSize: 14, opacity: 0.6 }}>{hex}</div>
              </div>
            ))}
          </div>
        </div>
      </div>,
      <div key="c" style={half}>
        <div style={{ position: "relative", background: plate }}>
          {gridLines(dark)}
          <div style={{ position: "absolute", inset: 0, ...centre }}>{icon(290)}</div>
        </div>
        <div style={{ background: plate, ...centre }}>{clearBox(180, 60, dark ? accent : field)}</div>
      </div>,
      <div key="k" style={{ width: FW, height: FH, display: "grid", gridTemplateRows: "270px 1fr", gap: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "1fr 1fr" }}>
          {tiles(46).map(([bg, child], i) => (
            <div key={i} style={{ background: bg, ...centre }}>
              {child}
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10 }}>
          {wrong.map(([text, s], i) => (
            <div key={text}>
              <div style={{ height: 230, background: i === 5 ? accent : plate, overflow: "hidden", ...centre }}>
                <div style={s}>{icon(92)}</div>
              </div>
              <div style={{ fontSize: 15, lineHeight: 1.25, marginTop: 8, fontWeight: i === 5 ? 600 : 400 }}>{text}</div>
            </div>
          ))}
        </div>
      </div>,
      <div key="m" style={{ width: FW, height: FH, display: "flex", gap: 15, alignItems: "center" }}>
        {photos.map((ph) => (
          <div key={ph.name}>
            <MerchPhoto photo={ph} size={290} mark={mark} ink={BLACK} />
            <div style={{ fontSize: 22, fontWeight: 500, marginTop: 14 }}>{ph.name}</div>
          </div>
        ))}
      </div>,
    ];
  };
  const titles = ["", "Logo", "Elements", "Construction", "Colour", "Merchandise"];
  const texts: string[][] = [
    [],
    [lightText + " and dark grounds"],
    [`${el.parts.length} elements, ${el.colours.length} colours`],
    [builtText, clearText],
    ["Six approved versions"],
    ["One colour on light products, full colour on dark"],
  ];
  const gen = (L: Look, i: number): ReactNode => {
    if (L === "D") {
      if (i === 0)
        return (
          <div style={board(field, CREAM)}>
            <div style={at(80, 64, { fontSize: 22, ...META })}>Tempo logo guidelines</div>
            <p className="serif" style={at(80, 180, { width: 780, fontSize: 52, lineHeight: 1.1 })}>
              {p.line}
            </p>
            <div style={at(W - 80 - 500, 110)}>{icon(500)}</div>
            <div style={at(70, H - 310, { fontSize: 250, lineHeight: 1, fontWeight: 460, letterSpacing: "-0.06em" })}>{name}</div>
          </div>
        );
      const t = titles[i];
      return (
        <div style={board(field, CREAM)}>
          <div style={at(80, 64, { fontSize: 22, opacity: 0.7, ...META })}>Tempo, {name}</div>
          <div style={at(80, 150, { width: 440 })}>
            {texts[i].map((x, k) => (
              <p key={k} style={k === 0 ? { fontFamily: SERIF, fontSize: 32, lineHeight: 1.18 } : { fontSize: 22, lineHeight: 1.45, opacity: 0.75, marginTop: 20 }}>
                {x}
              </p>
            ))}
          </div>
          <div style={at(620, 90)}>{figs(true)[i]}</div>
          <div style={at(72, H - 280, { fontSize: Math.min(220, 1380 / (t.length * 0.5)), lineHeight: 1, fontWeight: 460, letterSpacing: "-0.06em" })}>{t}</div>
        </div>
      );
    }
    // E · rail
    const rail = (text: string, size: number) => (
      <div style={at(0, 0, { width: 190, height: H, background: field, color: CREAM })}>
      </div>
    );
    if (i === 0)
      return (
        <div style={board(`color-mix(in srgb, ${accent} 18%, #FFFFFF)`, INK)}>
          {rail(name, 170)}
          <div style={at(0, 64, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>Tempo logo guidelines</div>
          <div style={at(270, 240)}>{icon(520)}</div>
          <p className="serif" style={at(870, 236, { width: 640, fontSize: 52, lineHeight: 1.1 })}>
            {p.line}
          </p>
          <div style={at(862, 0, { top: undefined, bottom: 222, fontSize: 190, fontWeight: 460, letterSpacing: "-0.06em", lineHeight: 1 })}>{name}</div>
        </div>
      );
    return (
      <div style={board(`color-mix(in srgb, ${accent} 18%, #FFFFFF)`, INK)}>
        {rail(titles[i], 96)}
        <div style={at(0, 50, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>{name}</div>
        <div style={at(332, 100, { width: FW * 1.25, height: FH * 1.25 })}>
          <div style={{ width: FW, height: FH, transform: "scale(1.25)", transformOrigin: "0 0" }}>{figs(false)[i]}</div>
        </div>
        <div style={at(332, 880, { display: "flex", gap: 60 })}>
          {texts[i].map((x, k) => (
            <p key={k} style={{ width: 500, fontSize: 22, lineHeight: 1.4, opacity: k ? 0.7 : 1 }}>
              {x}
            </p>
          ))}
        </div>
      </div>
    );
  };

  return [cover, logo, elements, construction, colour, merch].map((b, i) => (L: Look) => (L === "D" || L === "E" ? gen(L, i) : b(L === "B" || L === "C" ? L : "A")));
}


// ── one board per option that no other option has: its own idea, shown at full size ──────────────────────────────
const CURSOR = "0,0 100,33 53,53 33,100";
const DOTS = (c: string) => `radial-gradient(${c} 1.6px, rgba(0,0,0,0) 1.8px) 0 0 / 40px 40px`;
function signature(p: SetProps, accent = "#B46CF8", deep = "#6808C3"): ReactNode {
  const note = (title: string, text: string, color?: string) => (
    <>
      <div style={at(80, 70, { fontSize: 22, fontWeight: 500, color, ...META })}>{title}</div>
      <div style={at(0, 70, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, color, ...META })}>{p.name}</div>
      <p style={at(80, H - 130, { width: 640, fontSize: 24, lineHeight: 1.4, color })}>{text}</p>
    </>
  );
  if (p.n === 11 || p.n === 14) return <OriginBoard p={p} w={W} h={H} bg="#121212" fg={CREAM} dark />;
  if (p.n === 10) {
    // Buddy: a shared canvas, drawn quietly. One dark dot grid, the icon, and three plain cursors with small names.
    const mates: [number, number, string][] = [
      [340, 270, "Designer"],
      [1150, 400, "Engineer"],
      [500, 720, "Agent"],
    ];
    return (
      <div style={board(`${DOTS("rgba(244,241,234,.13)")}, #121212`, CREAM)}>
        <div style={at(W / 2 - 150, H / 2 - 150)}>{p.icon(300)}</div>
        {mates.map(([x, y, who]) => (
          <div key={who} style={at(x, y, { display: "flex", alignItems: "flex-end", gap: 10 })}>
            <svg width="40" height="40" viewBox="0 0 100 100">
              <polygon points={CURSOR} fill={CREAM} />
            </svg>
            <span style={{ fontSize: 22, opacity: 0.7 }}>{who}</span>
          </div>
        ))}
        {note("On a shared canvas", "")}
      </div>
    );
  }
  if (p.n === 8) {
    // Beats: the mark beside a plain key to its four parts
    const key: [string, string, string][] = [
      ["#34BFFD", "Design", "First disc"],
      ["#A5E6C4", "Docs", "Second disc"],
      ["#FFD55F", "Issues", "Third disc"],
      [CREAM, "Code", "The stem they rest on"],
    ];
    return (
      <div style={board("#0B0B0B", CREAM)}>
        <div style={at(150, 270)}>{p.icon(460)}</div>
        <div style={at(820, 0, { height: H, display: "grid", alignContent: "center", gap: 44 })}>
          {key.map(([c, t, role]) => (
            <div key={t} style={{ display: "grid", gridTemplateColumns: "56px 1fr", alignItems: "center" }}>
              <span style={{ width: 22, height: 22, borderRadius: 22, background: c }} />
              <div>
                <div style={{ fontSize: 64, fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1 }}>{t}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={at(80, 70, { fontSize: 22, fontWeight: 500, ...META })}>Four tools become one</div>
        <div style={at(0, 70, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>{p.name}</div>
      </div>
    );
  }
  if (p.n === 1) {
    // Prompt: the canvas on one side, the command line on the other
    return (
      <div style={board("#0B0B0B", CREAM)}>
        <div style={at(0, 0, { width: W / 2, height: H, background: `${DOTS("rgba(14,14,14,.22)")}, ${CREAM}`, color: INK })}>
          <div style={{ position: "absolute", left: 170, top: 250, width: 380, height: 280, outline: `2px solid ${INK}` }}>
            {[
              [0, 0],
              [1, 0],
              [0, 1],
              [1, 1],
            ].map(([a, b]) => (
              <span key={`${a}${b}`} style={{ position: "absolute", left: a * 380 - 6, top: b * 280 - 6, width: 12, height: 12, background: INK }} />
            ))}
          </div>
          <svg width="190" height="190" viewBox="0 0 100 100" style={{ position: "absolute", left: 450, top: 430 }}>
            <polygon points={CURSOR} fill={INK} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </svg>
          <div style={{ position: "absolute", left: 80, bottom: 80, fontSize: 56, fontWeight: 500, letterSpacing: "-0.03em" }}>Design</div>
        </div>
        <svg width="560" height="300" viewBox="0 0 280 150" style={{ position: "absolute", left: 920, top: 330 }}>
          <path d="M20 25 L80 75 L20 125" fill="none" stroke={CREAM} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="120" y="108" width="140" height="20" rx="10" fill="#B46CF8" />
        </svg>
        <div style={at(W / 2 + 80, 0, { top: undefined, bottom: 80, fontSize: 56, fontWeight: 500, letterSpacing: "-0.03em" })}>Code</div>
        <div style={at(80, 70, { fontSize: 22, fontWeight: 500, color: INK, ...META })}>A cursor and a caret</div>
        <div style={at(0, 70, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>{p.name}</div>
      </div>
    );
  }
  if (p.n === 6) {
    // The Kit: the five parts laid out apart, then put together
    const parts: [string, ReactNode][] = [
      ["Circle", <circle key="a" cx="100" cy="100" r="80" fill="#B46CF8" />],
      ["Square", <rect key="b" x="20" y="20" width="160" height="160" rx="36" fill="#FFD55F" />],
      ["Triangle", <polygon key="c" points="30,25 175,100 30,175" fill="#FF898C" stroke="#FF898C" strokeWidth="26" strokeLinejoin="round" />],
      [
        "Two bars",
        <g key="d" fill="#A5E6C4">
          <rect x="20" y="40" width="160" height="52" rx="26" />
          <rect x="20" y="112" width="100" height="52" rx="26" />
        </g>,
      ],
      ["Quarter round", <path key="e" d="M30 30 H170 V170 A140 140 0 0 1 30 30 Z" fill="#34BFFD" />],
    ];
    return (
      <div style={board(CREAM, INK)}>
        {parts.map(([t, shape], i) => (
          <div key={t} style={at(110 + i * 290, 200, { width: 220, textAlign: "center" })}>
            <svg width="150" height="150" viewBox="0 0 200 200">
              {shape}
            </svg>
            <div style={{ fontSize: 22, marginTop: 18, opacity: 0.7 }}>{t}</div>
          </div>
        ))}
        <div style={at(110, 580)}>{p.icon(260)}</div>
        <p style={at(430, 620, { width: 900, fontFamily: SERIF, fontSize: 64, lineHeight: 1.05, letterSpacing: "-0.02em" })}>Five components, one T.</p>
        <div style={at(80, 70, { fontSize: 22, fontWeight: 500, ...META })}>The kit of parts</div>
        <div style={at(0, 70, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>{p.name}</div>
      </div>
    );
  }
  if (p.n === 12) {
    // Flow: the mark very large, with its two arms named
    return (
      <div style={board("#121212", CREAM)}>
        <div style={at(500, 190)}>
          <Bare size={600}>{p.mark}</Bare>
        </div>
        <div style={at(0, 300, { width: 470, textAlign: "right", fontSize: 56, fontWeight: 500, letterSpacing: "-0.04em" })}>Code</div>
        <div style={at(0, 372, { width: 470, textAlign: "right", fontSize: 22, opacity: 0.6 })}>The square arm</div>
        <div style={at(1130, 300, { fontSize: 56, fontWeight: 500, letterSpacing: "-0.04em" })}>Design</div>
        <div style={at(1130, 372, { fontSize: 22, opacity: 0.6 })}>The curved arm</div>
        <div style={at(80, 70, { fontSize: 22, fontWeight: 500, ...META })}>Design pours into code</div>
        <div style={at(0, 70, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>{p.name}</div>
      </div>
    );
  }
  if (p.n === 16) {
    // Workspace: a plain drawing of the app's screen on the left, the mark it becomes on the right
    const LAV = accent;
    const faint = "rgba(14,14,14,.22)";
    const WX = 150;
    const WY = 250;
    const label = (x: number, w: number, text: string) => (
      <div style={at(WX + 18 + x, WY + 470, { width: w, textAlign: "center", fontSize: 22, opacity: 0.75 })}>{text}</div>
    );
    const rows = (n: number, w: number) => (
      <div style={{ display: "grid", gap: 14, padding: "22px 16px" }}>
        {Array.from({ length: n }, (_, k) => (
          <span key={k} style={{ height: 8, borderRadius: 8, width: `${[100, 70, 85, 55, 90, 65][k % 6]}%`, maxWidth: w, background: faint }} />
        ))}
      </div>
    );
    return (
      <div style={board("#121212", CREAM)}>
        <div style={at(WX, WY, { width: 620, height: 460, borderRadius: 26, background: "#1E1E1E", boxShadow: "inset 0 0 0 1px rgba(244,241,234,.14)" })}>
          {/* top bar and canvas: together, the T */}
          <div style={at(18, 18, { width: 584, height: 80, borderRadius: "14px 14px 14px 14px", background: CREAM, display: "flex", alignItems: "center", gap: 10, padding: "0 22px" })}>
            {[0, 1, 2].map((k) => (
              <span key={k} style={{ width: 12, height: 12, borderRadius: 12, background: faint }} />
            ))}
            <span style={{ marginLeft: 18, width: 120, height: 10, borderRadius: 10, background: faint }} />
            <span style={{ width: 80, height: 10, borderRadius: 10, background: faint }} />
          </div>
          <div style={at(178, 96, { width: 264, height: 346, borderRadius: "0 0 14px 14px", background: CREAM })}>
            <span style={{ position: "absolute", left: 34, top: 44, width: 110, height: 150, border: `2px solid ${faint}`, borderRadius: 6 }} />
            <span style={{ position: "absolute", left: 124, top: 150, width: 106, height: 150, border: `2px solid ${faint}`, borderRadius: 6 }} />
          </div>
          {/* the two side panels */}
          <div style={at(18, 122, { width: 136, height: 320, borderRadius: 14, background: LAV })}>{rows(6, 104)}</div>
          <div style={at(466, 122, { width: 136, height: 320, borderRadius: 14, background: LAV })}>{rows(5, 104)}</div>
        </div>
        {label(0, 136, "Layers")}
        {label(160, 264, "Canvas")}
        {label(448, 136, "Styles")}
        <svg width="120" height="40" viewBox="0 0 120 40" style={{ position: "absolute", left: 820, top: 460 }} fill="none" stroke={CREAM} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7">
          <path d="M4 20 H112 M98 8 L112 20 L98 32" />
        </svg>
        <svg width="460" height="460" viewBox="5 5 90 90" style={{ position: "absolute", left: 990, top: 250 }}>
          <path d="M17 12 H83 A7 7 0 0 1 90 19 V29 A7 7 0 0 1 83 36 H62 V81 A7 7 0 0 1 55 88 H45 A7 7 0 0 1 38 81 V36 H17 A7 7 0 0 1 10 29 V19 A7 7 0 0 1 17 12 Z" fill={CREAM} />
          <rect x="10" y="43" width="21" height="45" rx="7" fill={LAV} />
          <rect x="69" y="43" width="21" height="45" rx="7" fill={LAV} />
        </svg>
        <div style={at(990, WY + 470, { width: 460, textAlign: "center", fontSize: 22, opacity: 0.75 })}>The mark</div>
        <div style={at(80, 70, { fontSize: 22, fontWeight: 500, ...META })}>From the app's screen to the mark</div>
        <div style={at(0, 70, { right: 80, left: undefined, fontSize: 22, opacity: 0.6, ...META })}>{p.name}</div>
      </div>
    );
  }
  if (p.n === 7) {
    // Allegro: frames one after another, leaning forward, ending on the T
    const sheets = ["rgba(244,241,234,.07)", "rgba(244,241,234,.15)", deep, accent, CREAM];
    return (
      <div style={board("#1C1523", CREAM)}>
        {sheets.map((c, i) => (
          <div key={c} style={at(215 + i * 230, 240, { width: 250, height: 520, borderRadius: 60, background: c, transform: "skewX(-14deg)", display: "grid", placeItems: "center", color: INK, fontSize: 260, fontWeight: 700, lineHeight: 1 })}>
            {i === 4 ? "T" : ""}
          </div>
        ))}
        {note("Frames in motion", "")}
      </div>
    );
  }
  return null;
}

// ── golden ratio and Gestalt, stated only where the mark really uses them ───────────────────────────────────────
// a and b are two real measurements of the drawing, in its 100-unit grid; the bars on the board are drawn to scale.
type Prin = { a: [string, number]; b: [string, number]; ratio: string; note: string; gestalt: [string, string][] };
const PRIN: Record<number, Prin> = {
  // Buddy is left out on purpose: its head is 2.618 : 1, which is the golden ratio squared, not the ratio itself.
  8: { a: ["Bar, width", 73.2], b: ["Stem, length", 45.2], ratio: "1.618 : 1", note: "The bar of three discs is 1.618 times as wide as the stem is long. Each disc is also a constant step smaller than the one before it.", gestalt: [["Similarity", "Three discs of the same kind read as one group: the bar."], ["Closure", "The discs and the stem are separate shapes, and the eye completes them into a T."]] },
  1: { a: ["Cursor, size", 60.3], b: ["Caret, width", 37.3], ratio: "1.618 : 1", note: "The cursor is 1.618 times the width of the caret, and the caret is 2.618 times as wide as it is tall.", gestalt: [["Proximity", "The cursor and the caret sit close together, so they read as one sign: a prompt."], ["Figure and ground", "Two light shapes on one dark tile, with nothing else competing."]] },
  6: { a: ["Long bar", 28], b: ["Short bar", 17.3], ratio: "1.618 : 1", note: "The long bar of the stem is 1.618 times the short bar beneath it. The five parts sit on one square grid.", gestalt: [["Closure", "Five separate parts, with gaps between them, are read as one letter."], ["Proximity", "The parts sit closer to each other than to the edge, so they hold together."]] },
  7: { a: ["Sheet, height", 64], b: ["Sheet, width", 39.6], ratio: "1.618 : 1", note: "Each sheet is a golden rectangle: 1.618 times as tall as it is wide, before it leans.", gestalt: [["Common fate", "All three sheets lean the same way by the same amount, so they read as moving together."], ["Similarity", "Three sheets of one shape read as a sequence, with the T on the last."]] },
};
function proportion(p: SetProps, accent: string, look: Look, field: string): ReactNode {
  const d = PRIN[p.n];
  if (!d) return null;
  const dark = look === "B" || look === "D";
  const bg = look === "B" ? BLACK_BG : look === "D" ? field : look === "A" ? CREAM : WHITE;
  const fg = dark ? CREAM : INK;
  const plate = dark ? "rgba(244,241,234,.07)" : look === "A" ? WHITE : CELL;
  const flip = look === "A" || look === "E";
  const x = flip ? 80 : 720;
  const serif = look === "A" || look === "D";
  const tf: CSSProperties = serif ? { fontFamily: SERIF, letterSpacing: "-0.03em" } : { fontWeight: 500, letterSpacing: "-0.05em" };
  const full = 720;
  const bar = (label: string, value: number, width: number, color: string) => (
    <div>
      <div style={{ width, height: 44, background: color }} />
      <div style={{ fontSize: 26, marginTop: 12 }}>
        {label} <span style={{ opacity: 0.6 }}>{value} units</span>
      </div>
    </div>
  );
  // The ratio is shown a different way for each mark, in the way that suits what is being measured.
  const label = (text: string, value: number) => (
    <div style={{ fontSize: 26 }}>
      {text} <span style={{ opacity: 0.6 }}>{value}</span>
    </div>
  );
  const small = <div style={{ fontSize: 40, lineHeight: 1, ...tf }}>{d.ratio}</div>;
  let figure: ReactNode;
  if (p.n === 8) {
    // Beats: one line divided at the golden section
    const L = 760;
    figure = (
      <div style={at(x, 210, { width: L })}>
        {small}
        <div style={{ display: "flex", marginTop: 90 }}>
          <div style={{ width: L * 0.618, height: 18, background: fg }} />
          <div style={{ width: L * 0.382, height: 18, background: accent }} />
        </div>
        <div style={{ display: "flex", marginTop: 18 }}>
          <div style={{ width: L * 0.618 }}>{label(d.a[0], d.a[1])}</div>
          <div>{label(d.b[0], d.b[1])}</div>
        </div>
      </div>
    );
  } else if (p.n === 1) {
    // Prompt: two squares, one for each measurement
    const A = 330;
    figure = (
      <div style={at(x, 180, { display: "flex", alignItems: "flex-end", gap: 30 })}>
        <div>
          <div style={{ width: A, height: A, background: fg }} />
          <div style={{ marginTop: 14 }}>{label(d.a[0], d.a[1])}</div>
        </div>
        <div>
          <div style={{ width: A / 1.618, height: A / 1.618, background: accent }} />
          <div style={{ marginTop: 14 }}>{label(d.b[0], d.b[1])}</div>
        </div>
        <div style={{ alignSelf: "flex-start", marginLeft: 20 }}>{small}</div>
      </div>
    );
  } else if (p.n === 7) {
    // Allegro: the sheet itself, drawn as a golden rectangle with its square marked off
    const Wd = 240;
    figure = (
      <div style={at(x, 180, { display: "flex", gap: 50 })}>
        <div style={{ width: Wd, height: Wd * 1.618, background: accent }}>
          <div style={{ width: Wd, height: Wd, background: fg }} />
        </div>
        <div style={{ display: "grid", alignContent: "space-between" }}>
          {small}
          <div style={{ display: "grid", gap: 10 }}>
            {label(d.a[0], d.a[1])}
            {label(d.b[0], d.b[1])}
          </div>
        </div>
      </div>
    );
  } else {
    // The Kit: the ratio in large figures, with the two bars drawn to scale
    figure = (
      <>
        <div style={at(x, 180, { fontSize: 112, lineHeight: 1, ...tf })}>{d.ratio}</div>
        <div style={at(x, 330, { display: "grid", gap: 20 })}>
          {bar(d.a[0], d.a[1], full, fg)}
          {bar(d.b[0], d.b[1], (full * d.b[1]) / d.a[1], accent)}
        </div>
      </>
    );
  }
  return (
    <div style={board(bg, fg)}>
      <div style={at(flip ? W - 640 : 0, 0, { width: 640, height: H, background: plate, display: "grid", placeItems: "center" })}>{p.icon(400)}</div>
      <div style={at(x, 70, { fontSize: 22, fontWeight: 500 })}>Golden ratio</div>
      <div style={at(x + 700, 70, { fontSize: 22, opacity: 0.6 })}>{p.name}</div>
      {figure}
      <div style={at(x, 640, { fontSize: 22, fontWeight: 500 })}>Gestalt</div>
      <div style={at(x, 700, { width: 800, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 })}>
        {d.gestalt.map(([name, text]) => (
          <div key={name}>
            <div style={{ fontSize: 46, lineHeight: 1.05, ...tf }}>{name}</div>
            <div style={{ fontSize: 22, lineHeight: 1.4, opacity: 0.75, marginTop: 10 }}>{text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A full set: the cover, the option's own signature board, then five boards, each in the direction named for it. */
export function LookSet({ p, seq, field, accent, deep = "#6808C3", cls = "" }: { p: SetProps; seq: Look[]; field: string; accent: string; deep?: string; cls?: string }) {
  const builders = make(p, field, accent);
  // every board of the set, in order; then split into two even rows
  const all: ReactNode[] = [];
  builders.slice(0, 5).forEach((b, i) => {
    all.push(b(seq[i] ?? "A"));
    if (i === 0) all.push(signature(p, accent, deep));
    if (i === 3) all.push(proportion(p, accent, seq[3] ?? "A", field));
  });
  all.push(...showcase(p, field, accent, deep));
  const boards = all.filter(Boolean);
  const top = Math.ceil(boards.length / 2);
  return (
    <div className={`ts ts-set ${cls}`} style={{ display: "flex", flexWrap: "wrap", gap: 40, width: top * W + (top - 1) * 40, ["--set" as string]: `"${p.name.toUpperCase()}"` }}>
      {boards.slice(0, top).map((b, i) => (
        <div key={i} className="grp" style={{ display: "contents" }}>
          {b}
        </div>
      ))}
      <div className="brk" style={{ flexBasis: "100%", height: 120 }} />
      {boards.slice(top).map((b, i) => (
        <div key={`b${i}`} className="grp" style={{ display: "contents" }}>
          {b}
        </div>
      ))}
    </div>
  );
}

/** The cover and the elements board of one direction, for comparing the three. */
export function LookPreview({ look, p }: { look: string; p: SetProps }) {
  const [cover, , elements] = make(p, "#321D43", "#B46CF8");
  const L = (look === "B" || look === "C" ? look : "A") as Look;
  return (
    <div className="ts" style={{ display: "flex", gap: 40 }}>
      {cover(L)}
      {elements(L)}
    </div>
  );
}

