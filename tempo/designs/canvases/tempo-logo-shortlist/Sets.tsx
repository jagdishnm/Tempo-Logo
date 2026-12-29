// GUIDELINE SETS — six boards per logo, and a template of its own for every logo.
//
// The five boards are the same five questions for each logo: the logo and its idea; how it is built and how much
// room it needs; its colours; what never to do; and how it looks on merchandise. Nothing else: the long reference
// deck was a model for the standard of presentation, not for the number of slides.
//
// A template decides everything about how those boards look: the size and shape of the board, the ground, the
// typeface of the titles, where the title sits (a small corner title, a very large heading, a coloured side panel,
// a title at the foot, a band, a rail, centred, or set in the bottom corner) and where the figure goes. There are
// nineteen templates, one per logo, listed in TEMPLATES.
//
// Merchandise is shown on photographs of real blank products, with the logo placed on them as it would be printed.
import type { CSSProperties, ReactNode } from "react";
import { BestSet } from "./BestSet";
import { OriginBoard } from "./Origin";
import { Wordmark } from "./brand";
import bottle from "./merch/bottle.jpg";
import capPhoto from "./merch/cap.jpg";
import cup from "./merch/cup.jpg";
import hoodie from "./merch/hoodie.jpg";
import mug from "./merch/mug.jpg";
import notebook from "./merch/notebook.jpg";
import tee from "./merch/tee.jpg";
import tote from "./merch/tote.jpg";

export type SetProps = {
  n: number;
  name: string;
  line: string;
  why: string;
  icon: (size: number) => ReactNode;
  mark: ReactNode;
  heroArt?: (size: number) => ReactNode;
  unit: string;
  never: string;
  /** the Gestalt principle, and the golden-ratio relationship where the mark has one */
  principle?: string;
};

const INK = "#0E0E0E";
const NIGHT = "#0E0E0E";
const SURFACE = "#191919";
const CREAM = "#F4F1EA";
const WHITE = "#FFFFFF";
const PAPER = "#EFECE5";
const GREY = "#E7E3DA";
const PLUM = "#321D43";
const DUSK = "#1C1523";
const FIELDS = ["#321D43", "#0E0E0E", "#4D2672", "#2A1838", "#1C1523", "#3A1F57"];
const ACCENTS = ["#6808C3", "#820AF4", "#6808C3", "#4D2672", "#6808C3"];
const BRIGHT = ["#B46CF8", "#CD9DFA", "#B46CF8", "#CD9DFA", "#B46CF8"];

const row: CSSProperties = { display: "flex", alignItems: "center" };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function Bare({ size, filter, children }: { size: number; filter?: string; children: ReactNode }) {
  return (
    <div style={{ width: size, height: size, flex: "none", filter }}>
      <div style={{ width: 40, height: 40, transform: `scale(${size / 40})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}

// ── merchandise photographs ────────────────────────────────────────────────────────────────────────────────────
// Each photo is 1024 square. `at` is where the print sits on the product: centre x, centre y and width, in photo
// pixels. On dark products the logo is printed in full colour; on light ones in one colour, black, and it is
// multiplied into the photo so the fabric or glaze shows through the ink.
type Photo = { name: string; src: string; at: [number, number, number]; dark: boolean };
const PHOTOS: Photo[] = [
  { name: "Tote bag", src: tote, at: [500, 640, 230], dark: false },
  { name: "T-shirt", src: tee, at: [512, 410, 200], dark: true },
  { name: "Mug", src: mug, at: [470, 500, 190], dark: false },
  { name: "Cap", src: capPhoto, at: [512, 335, 190], dark: true },
  { name: "Notebook", src: notebook, at: [498, 470, 200], dark: true },
  { name: "Water bottle", src: bottle, at: [512, 560, 150], dark: true },
  { name: "Coffee cup", src: cup, at: [512, 580, 170], dark: false },
  { name: "Hoodie", src: hoodie, at: [500, 500, 170], dark: false },
];
/** Which three products logo n is shown on. No two logos get the same three. */
export function photosFor(n: number): Photo[] {
  const a = (n - 1) % 8;
  const [d1, d2] = [
    [3, 5],
    [1, 3],
    [2, 3],
  ][Math.floor((n - 1) / 8) % 3];
  return [PHOTOS[a], PHOTOS[(a + d1) % 8], PHOTOS[(a + d2) % 8]];
}
export function MerchPhoto({ photo, size, mark, ink = "brightness(0)" }: { photo: Photo; size: number; mark: ReactNode; ink?: string }) {
  const k = size / 1024;
  const [cx, cy, w] = photo.at;
  return (
    <div style={{ position: "relative", width: size, height: size, overflow: "hidden", flex: "none" }}>
      <img src={photo.src} alt="" width={size} height={size} style={{ display: "block" }} />
      <div style={{ position: "absolute", left: (cx - w / 2) * k, top: (cy - w / 2) * k, mixBlendMode: photo.dark ? "normal" : "multiply", opacity: photo.dark ? 0.94 : 0.86 }}>
        <Bare size={w * k} filter={photo.dark ? undefined : ink}>
          {mark}
        </Bare>
      </div>
    </div>
  );
}

// ── the elements of each logo ──────────────────────────────────────────────────────────────────────────────────
// For every logo: the parts it is drawn from and what each part stands for, and the colours it uses.
type Elements = { parts: [string, string][]; colours: [string, string][] };
const CR: [string, string] = ["Cream", "#F4F1EA"];
const IK: [string, string] = ["Ink", "#0E0E0E"];
const TL: [string, string] = ["Tile", "#161616"];
export const ELEMENTS: Elements[] = [
  { parts: [["Cursor", "The design pointer: where you place and move things."], ["Caret", "The text caret a terminal waits on: where you write code."], ["Tile", "The dark app-icon square both sit on."]], colours: [CR, ["Lavender", "#B46CF8"], TL] },
  { parts: [["Arc", "The edge of light from the tempo.new home page; the bar of the T."], ["Stem", "The light's reflection, falling straight down; the stem of the T."], ["Dot grid", "The canvas the light falls on."]], colours: [["Lavender", "#B46CF8"], ["Salmon", "#FF898C"], ["White", "#FFFFFF"], ["Pale lavender", "#CD9DFA"], TL] },
  { parts: [["Circle", "A drawn shape: design."], ["Block", "A code window: code."], ["Neck", "The join that makes the two one object."], ["Prompt", "The chevron and caret that mark the block as code."]], colours: [["Lavender", "#9B3BF6"], CR, IK] },
  { parts: [["Five lit dots", "The dots that spell the T."], ["Four grid dots", "The rest of the canvas dot grid, left unlit."], ["Grid", "Three by three, on equal spacing."]], colours: [CR, ["Lavender", "#9B3BF6"], TL] },
  { parts: [["Cream curve", "The design path."], ["Lavender curve", "The code path, mirrored beside it."], ["Path nodes", "The square anchor points at the start of each path."]], colours: [CR, ["Lavender", "#9B3BF6"], IK, TL] },
  { parts: [["Circle", "First part of the bar."], ["Square", "Centre of the bar, where the stem hangs."], ["Triangle", "End of the bar, pointing on."], ["Two bars", "The upper stem, long then short."], ["Quarter round", "The foot of the stem."]], colours: [["Lavender", "#B46CF8"], ["Mustard", "#FFD55F"], ["Salmon", "#FF898C"], ["Mint", "#A5E6C4"], ["Blueberry", "#34BFFD"]] },
  { parts: [["Three sheets", "Canvas frames, one behind the next."], ["The T", "Tempo's initial, in ink on the front sheet."], ["Lean", "All three lean forward 14 degrees."], ["Gaps", "A clean cut between each sheet and the one in front."]], colours: [["Deep lavender", "#6808C3"], ["Lavender", "#B46CF8"], CR, IK] },
  { parts: [["Three discs", "Design, docs and issues; together, the bar."], ["Stem", "Code; the stem all three rest on."], ["Overlap", "Each disc sits slightly over the next."]], colours: [["Blueberry", "#34BFFD"], ["Mint", "#A5E6C4"], ["Mustard", "#FFD55F"], CR] },
  { parts: [["Bar and nose", "The T, read as brow and nose."], ["Dot", "The open eye."], ["Caret", "The winking eye, a code caret."], ["Smile", "One arc, as wide as the bar."]], colours: [CR, ["Lavender", "#B46CF8"], ["Salmon", "#FF898C"], TL] },
  { parts: [["Head", "The bar of the T."], ["Body", "The stem, as thick as the head is tall."], ["Eyes", "Two ink dots with a cream glint."], ["Cursor", "The pointer a teammate has on a shared canvas."]], colours: [CR, IK, ["Lavender", "#B46CF8"], TL] },
  { parts: [["Arch", "The bar of the T."], ["Quarter round", "The stem."], ["Selection box", "The outline a canvas draws around a selected layer."], ["Four handles", "One on each corner of the box."]], colours: [CR, ["Lavender", "#B46CF8"], TL] },
  { parts: [["Square arm", "The built side: code."], ["Curved arm", "The drawn side: design, turning the corner."], ["Stem", "Where both arms end."], ["Chevron", "A code prompt, cut out of the square arm."]], colours: [CR, TL] },
  { parts: [["Bar", "The solid piece across the top."], ["Two quarter rounds", "Design and code, one on each side."], ["The gap", "The space between the three pieces: a spark, and the T."]], colours: [CR, IK, TL] },
  { parts: [["Two branch nodes", "Design and code, at the ends of the bar."], ["Branch line", "The line that joins them."], ["Trunk", "The line down from the join."], ["Merge node", "Where the work lands."]], colours: [CR, ["Lavender", "#B46CF8"], TL] },
  { parts: [["Left half", "The canvas pane, marked with a cursor."], ["Right half", "The code pane, marked with a prompt."], ["The step", "The right half sits one step lower."], ["Seam", "The gap between the panes."]], colours: [CR, TL] },
  { parts: [["Canvas", "The T: the part of the screen you work in."], ["Left panel", "A side panel of the app."], ["Right panel", "The matching panel on the other side."]], colours: [CR, ["Lavender", "#B46CF8"], TL] },
  { parts: [["Left tab", "A closed tab."], ["Open tab", "The middle tab, running down into its page: the stem."], ["Right tab", "A second closed tab."]], colours: [["Lavender", "#B46CF8"], ["Mustard", "#FFD55F"], ["Blueberry", "#34BFFD"], TL] },
  { parts: [["Nine pixels", "The left half, built square by square: code."], ["Drawn half", "The right half, one smooth shape: design."], ["Seam", "The gap between the halves, one pixel-gap wide."]], colours: [CR, ["Lavender", "#B46CF8"], ["Salmon", "#FF898C"], ["Mustard", "#FFD55F"], ["Mint", "#A5E6C4"], ["Blueberry", "#34BFFD"]] },
  { parts: [["Design frame", "The bar: a frame on the canvas."], ["Two shapes", "A circle and a square inside the frame."], ["Four code lines", "The stem: the code the frame is made of."]], colours: [["Lavender", "#B46CF8"], CR, ["Mint", "#A5E6C4"], ["Blueberry", "#34BFFD"], ["Mustard", "#FFD55F"], ["Salmon", "#FF898C"]] },
];

// ── the six figures ───────────────────────────────────────────────────────────────────────────────────────────
type Ctx = SetProps & { field: string; accent: string; bright: string };
const FW = 900;
const FH = 560;
type Board = { t: string; s: string; text: string[]; fh: number; fig: (dark: boolean) => ReactNode };

function boards(g: Ctx): Board[] {
  const lockL = (h: number) => (
    <div style={{ ...row, gap: h * 0.26 }}>
      {g.icon(h)}
      <Wordmark h={h * 0.64} fg={INK} />
    </div>
  );
  const lockD = (h: number, filter?: string, fg = CREAM) => (
    <div style={{ ...row, gap: h * 0.26 }}>
      <Bare size={h} filter={filter}>
        {g.mark}
      </Bare>
      <Wordmark h={h * 0.64} fg={fg} />
    </div>
  );
  const tile = (bg: string, child: ReactNode, extra?: CSSProperties) => <div style={{ background: bg, display: "grid", placeItems: "center", overflow: "hidden", position: "relative", ...extra }}>{child}</div>;
  const hair = (dark: boolean) => (dark ? "rgba(244,241,234,.16)" : "rgba(14,14,14,.14)");
  const lines = (dark: boolean) => (
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} stroke={hair(dark)} strokeWidth="1">
          <line x1={`${(i / 8) * 100}%`} y1="0" x2={`${(i / 8) * 100}%`} y2="100%" />
          <line x1="0" y1={`${(i / 8) * 100}%`} x2="100%" y2={`${(i / 8) * 100}%`} />
        </g>
      ))}
    </svg>
  );
  const wrong: [string, CSSProperties][] = [
    ["Do not stretch it.", { transform: "scaleX(1.4)" }],
    ["Do not rotate it.", { transform: "rotate(-22deg)" }],
    ["Do not recolour it.", { filter: "hue-rotate(150deg) saturate(1.6)" }],
    ["Do not add a shadow.", { filter: "drop-shadow(0 12px 10px rgba(0,0,0,.5))" }],
    ["Do not fade it.", { opacity: 0.28 }],
  ];
  // Buddy has ink details inside a light body. Its one-colour versions keep them as openings; the other marks print solid.
  const keep = g.n === 10;
  const BLACK = keep ? "grayscale(1) invert(1) contrast(9)" : "brightness(0)";
  const WHITE1 = keep ? "grayscale(1) contrast(9)" : "brightness(0) invert(1)";
  const photos = photosFor(g.n);
  const el = ELEMENTS[(g.n - 1) % ELEMENTS.length];
  return [
    {
      t: "Logo",
      s: "and its idea",
      text: [g.line, cap(g.why)],
      fh: FH,
      fig: (dark) => <div style={{ width: FW, height: FH, display: "grid", placeItems: "center" }}>{dark ? lockD(270) : lockL(270)}</div>,
    },
    {
      t: "Elements",
      s: "parts and colours",
      text: [`${el.parts.length} elements and ${el.colours.length} colours.`, ...(g.principle ? [`Principle: ${g.principle}.`] : [])],
      fh: FH,
      fig: (dark) => (
        <div style={{ width: FW, height: FH, display: "grid", gridTemplateColumns: "330px 1fr", gap: 56, alignItems: "center" }}>
          <div style={{ display: "grid", placeItems: "center" }}>{g.icon(330)}</div>
          <div style={{ display: "grid", gap: 34 }}>
            <div>
              {el.parts.map(([name, what], i) => (
                <div key={name} style={{ display: "grid", gridTemplateColumns: "44px 1fr", alignItems: "baseline", padding: "13px 0", borderTop: `1px solid ${dark ? "rgba(244,241,234,.2)" : "rgba(14,14,14,.16)"}` }}>
                  <span style={{ fontFamily: '"Hedvig Letters Serif", Georgia, serif', fontStyle: "italic", fontSize: 22, color: dark ? g.bright : g.accent }}>{i + 1}</span>
                  <div>
                    <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{name}</div>
                    <div style={{ fontSize: 18, lineHeight: 1.35, opacity: 0.7, marginTop: 3 }}>{what}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${el.colours.length}, 1fr)` }}>
              {el.colours.map(([name, hex]) => (
                <div key={name + hex}>
                  <div style={{ height: 84, background: hex, boxShadow: `inset 0 0 0 1px ${dark ? "rgba(244,241,234,.22)" : "rgba(14,14,14,.12)"}` }} />
                  <div style={{ fontSize: 15, marginTop: 10 }}>{name}</div>
                  <div style={{ fontSize: 14, opacity: 0.6, fontFamily: '"JetBrains Mono", monospace' }}>{hex}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      t: "Construction",
      s: "and clear space",
      text: ["The symbol is drawn on a square grid, so it can be redrawn exactly.", `Keep one x clear on every side of the logo. For ${g.name}, x is ${g.unit}.`, "Smallest size: 16 px on screen, 8 mm in print."],
      fh: FH,
      fig: (dark) => (
        <div style={{ width: FW, height: FH, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div style={{ position: "relative", background: dark ? "rgba(244,241,234,.05)" : WHITE }}>
            {lines(dark)}
            <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{g.icon(330)}</div>
          </div>
          <div style={{ position: "relative", background: dark ? "rgba(244,241,234,.05)" : WHITE, display: "grid", placeItems: "center" }}>
            <div style={{ padding: 44, outline: `2px dashed ${dark ? g.bright : g.accent}`, outlineOffset: -1, position: "relative" }}>
              {g.icon(200)}
              {(["left", "right"] as const).map((side) => (
                <span key={side} style={{ position: "absolute", [side]: 14, top: "50%", marginTop: -11, fontSize: 18, color: dark ? g.bright : g.accent }}>
                  x
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      t: "Colour",
      s: "and one colour",
      text: ["On light grounds, the app icon with the ink wordmark. On dark grounds, the bare symbol with the cream wordmark.", "With one ink only: black or white, as one solid shape."],
      fh: FH,
      fig: () => (
        <div style={{ width: FW, height: FH, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "1fr 1fr" }}>
          {tile(WHITE, lockL(78))}
          {tile(g.field, lockD(78))}
          {tile(g.bright, lockL(78))}
          {tile(NIGHT, lockD(78))}
          {tile("#FAFAFA", lockD(78, BLACK, "#000000"))}
          {tile("#000000", lockD(78, WHITE1, WHITE))}
        </div>
      ),
    },
    {
      t: "Never",
      s: "do this",
      text: ["Use the logo exactly as supplied. Each of these weakens it.", g.never],
      fh: FH,
      fig: (dark) => (
        <div style={{ width: FW, height: FH, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "1fr 1fr", gap: 16 }}>
          {wrong.map(([text, s]) => (
            <div key={text} style={{ background: dark ? "rgba(244,241,234,.06)" : WHITE, display: "grid", gridTemplateRows: "1fr auto" }}>
              <div style={{ display: "grid", placeItems: "center", overflow: "hidden" }}>
                <div style={s}>{g.icon(124)}</div>
              </div>
              <div style={{ padding: "0 18px 16px", fontSize: 20 }}>{text}</div>
            </div>
          ))}
          <div style={{ background: g.bright, color: INK, display: "grid", gridTemplateRows: "1fr auto" }}>
            <div style={{ display: "grid", placeItems: "center" }}>{g.icon(124)}</div>
            <div style={{ padding: "0 18px 16px", fontSize: 20, fontWeight: 600 }}>{g.never}</div>
          </div>
        </div>
      ),
    },
    {
      t: "Merchandise",
      s: "in print",
      text: [`${photos.map((p) => p.name).join(", ")}.`, "On dark products the logo is printed in full colour. On light products it is printed in one colour, black.", "Never smaller than 8 mm, and one x clear of any seam, handle or edge."],
      fh: FH,
      fig: () => (
        <div style={{ width: FW, height: FH, display: "flex", gap: 12, justifyContent: "center" }}>
          <MerchPhoto photo={photos[0]} size={560} mark={g.mark} ink={BLACK} />
          <div style={{ display: "grid", gap: 12 }}>
            <MerchPhoto photo={photos[1]} size={274} mark={g.mark} ink={BLACK} />
            <MerchPhoto photo={photos[2]} size={274} mark={g.mark} ink={BLACK} />
          </div>
        </div>
      ),
    },
  ];
}

// ── the nineteen templates ─────────────────────────────────────────────────────────────────────────────────────
type Style = "corner" | "big" | "side" | "foot" | "band" | "rail" | "center" | "end" | "split" | "frame" | "top" | "stack" | "ledger" | "margin";
type Tpl = { w: number; h: number; style: Style; bg: string; fg: string; dark: boolean; panel?: string; panelFg?: string; serif?: boolean; flip?: boolean };
// "field", "accent" and "bright" are filled in with each logo's own colours.
const TEMPLATES: Tpl[] = [
  { w: 1600, h: 900, style: "corner", bg: PAPER, fg: INK, dark: false },
  { w: 1600, h: 900, style: "big", bg: NIGHT, fg: CREAM, dark: true },
  { w: 1600, h: 900, style: "side", bg: CREAM, fg: INK, dark: false, panel: "field", panelFg: CREAM },
  { w: 1400, h: 1050, style: "foot", bg: "#FAF8F4", fg: INK, dark: false },
  { w: 1600, h: 900, style: "band", bg: CREAM, fg: INK, dark: false, panel: "field", panelFg: CREAM },
  { w: 1600, h: 900, style: "rail", bg: SURFACE, fg: CREAM, dark: true, panel: "field", panelFg: CREAM },
  { w: 1400, h: 1050, style: "center", bg: CREAM, fg: INK, dark: false, serif: true },
  { w: 1600, h: 900, style: "end", bg: GREY, fg: INK, dark: false },
  { w: 1400, h: 1050, style: "frame", bg: CREAM, fg: INK, dark: false, serif: true },
  { w: 1600, h: 900, style: "side", bg: "#FAF8F4", fg: INK, dark: false, panel: NIGHT, panelFg: CREAM, flip: true },
  { w: 1600, h: 900, style: "corner", bg: NIGHT, fg: CREAM, dark: true },
  { w: 1600, h: 900, style: "foot", bg: "field", fg: CREAM, dark: true },
  { w: 1600, h: 900, style: "stack", bg: NIGHT, fg: CREAM, dark: true },
  { w: 1200, h: 1200, style: "center", bg: SURFACE, fg: CREAM, dark: true },
  { w: 1400, h: 1050, style: "ledger", bg: "#FAF8F4", fg: INK, dark: false },
  { w: 1600, h: 900, style: "end", bg: DUSK, fg: CREAM, dark: true, serif: true },
  { w: 1600, h: 900, style: "top", bg: DUSK, fg: CREAM, dark: true },
  { w: 1400, h: 1050, style: "split", bg: NIGHT, fg: CREAM, dark: true, panel: "field", panelFg: CREAM },
  { w: 1680, h: 1188, style: "margin", bg: "#FAF8F4", fg: INK, dark: false, serif: true },
];

function Fig({ b, maxW, maxH, dark, align = "center" }: { b: Board; maxW: number; maxH: number; dark: boolean; align?: "center" | "start" | "end" }) {
  const k = Math.min(maxW / FW, maxH / b.fh);
  return (
    <div style={{ width: maxW, height: maxH, display: "grid", placeItems: `center ${align}` }}>
      <div style={{ width: FW * k, height: b.fh * k }}>
        <div style={{ width: FW, height: b.fh, transform: `scale(${k})`, transformOrigin: "0 0", textAlign: "left" }}>{b.fig(dark)}</div>
      </div>
    </div>
  );
}

function BoardView({ tpl, b, g }: { tpl: Tpl; b: Board; g: Ctx }) {
  const col = (c?: string) => (c === "field" ? g.field : c === "accent" ? g.accent : c === "bright" ? g.bright : c);
  const bg = col(tpl.bg)!;
  const { w, h, fg, dark } = tpl;
  const P = 64;
  const acc = dark ? g.bright : g.accent;
  const soft = { opacity: 0.72 };
  const tf: CSSProperties = tpl.serif ? { fontFamily: '"Hedvig Letters Serif", Georgia, serif', letterSpacing: "-0.03em", fontWeight: 400 } : { letterSpacing: "-0.05em", fontWeight: 460 };
  const root: CSSProperties = { position: "relative", width: w, height: h, background: bg, color: fg, overflow: "hidden", flex: "none" };
  const paras = (size: number, width: number | string, first = size * 1.5) => (
    <div style={{ width }}>
      {b.text.map((t, i) => (
        <p key={i} style={i === 0 ? { fontSize: first * 1.3, lineHeight: 1.18, ...(tpl.serif ? { fontFamily: '"Hedvig Letters Serif", Georgia, serif' } : { letterSpacing: "-0.02em" }) } : { fontSize: size * 1.3, lineHeight: 1.45, marginTop: size * 0.8, ...soft }}>
          {t}
        </p>
      ))}
    </div>
  );
  const foot = (color?: string) => (
    <div style={{ position: "absolute", left: P, right: P, bottom: 34, display: "flex", justifyContent: "space-between", fontSize: 17, color, ...soft }}>
      <span>Tempo logo guidelines</span>
      <span>{g.name}</span>
    </div>
  );

  const hair = dark ? "rgba(244,241,234,.22)" : "rgba(14,14,14,.16)";
  if (tpl.style === "split") {
    // the figure fills one half on the option's colour; title at the top of the other half, words at its foot
    const pw = w * 0.6;
    return (
      <div style={root}>
        <div style={{ position: "absolute", left: 0, top: 0, width: pw, height: h, background: col(tpl.panel), display: "grid", placeItems: "center" }}>
          <Fig b={b} maxW={pw - 60} maxH={h - P * 2} dark={true} />
        </div>
        <h3 style={{ position: "absolute", left: pw + P, top: P - 8, margin: 0, fontSize: Math.min(110, (w - pw - P * 2) / (b.t.length * 0.5)), lineHeight: 1, ...tf }}>{b.t}</h3>
        <div className="serif" style={{ position: "absolute", left: pw + P, top: P + 112, fontSize: 32, fontStyle: "italic", color: acc }}>
          {b.s}
        </div>
        <div style={{ position: "absolute", left: pw + P, bottom: 110 }}>{paras(18, w - pw - P * 2, 26)}</div>
        <div style={{ position: "absolute", left: pw + P, right: P, bottom: 34, display: "flex", justifyContent: "space-between", fontSize: 17, ...soft }}>
          <span>Tempo logo guidelines</span>
          <span>{g.name}</span>
        </div>
      </div>
    );
  }
  if (tpl.style === "frame") {
    // a running line between hairlines, the figure inside a ruled frame, the words in two columns beneath
    const fh = h * 0.63;
    return (
      <div style={root}>
        <div style={{ position: "absolute", left: P, right: P, top: P - 14, padding: "14px 0", borderTop: `1px solid ${hair}`, borderBottom: `1px solid ${hair}`, display: "grid", gridTemplateColumns: "1fr auto 1fr", fontSize: 18 }}>
          <span style={soft}>Tempo logo guidelines</span>
          <span style={{ letterSpacing: "0.24em", textTransform: "uppercase", fontWeight: 600 }}>{b.t}</span>
          <span style={{ textAlign: "right", ...soft }}>{g.name}</span>
        </div>
        <div style={{ position: "absolute", left: P, top: P + 76, width: w - P * 2, height: fh, border: `1px solid ${hair}`, display: "grid", placeItems: "center" }}>
          <Fig b={b} maxW={w - P * 2 - 90} maxH={fh - 90} dark={dark} />
        </div>
        <div style={{ position: "absolute", left: P, right: P, top: P + 76 + fh + 44, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          <p style={{ fontSize: 34, lineHeight: 1.16, fontFamily: '"Hedvig Letters Serif", Georgia, serif' }}>{b.text[0]}</p>
          <p style={{ fontSize: 23, lineHeight: 1.45, ...soft }}>{b.text[1]}</p>
        </div>
      </div>
    );
  }
  if (tpl.style === "top") {
    // title and words in three columns across the top, ruled off; the figure has the whole board below
    return (
      <div style={root}>
        <div style={{ position: "absolute", left: P, right: P, top: P - 10, paddingBottom: 34, borderBottom: `1px solid ${hair}`, display: "grid", gridTemplateColumns: "1.1fr 1fr 1fr", gap: 50, alignItems: "start" }}>
          <h3 style={{ margin: 0, fontSize: 84, lineHeight: 0.95, ...tf }}>{b.t}</h3>
          <p style={{ fontSize: 28, lineHeight: 1.2, letterSpacing: "-0.02em", marginTop: 8 }}>{b.text[0]}</p>
          <p style={{ fontSize: 21, lineHeight: 1.45, marginTop: 10, ...soft }}>{b.text[1]}</p>
        </div>
        <div style={{ position: "absolute", left: P, top: 250 }}>
          <Fig b={b} maxW={w - P * 2} maxH={h - 250 - 96} dark={dark} />
        </div>
        {foot()}
      </div>
    );
  }
  if (tpl.style === "stack") {
    // words across the top, the figure in the middle, and the title very large and faint, running off the foot
    const ts = Math.min(h * 0.5, (w - P) / (b.t.length * 0.5));
    return (
      <div style={root}>
        <h3 style={{ position: "absolute", left: P - 14, bottom: -ts * 0.3, margin: 0, fontSize: ts, lineHeight: 1, opacity: 0.1, whiteSpace: "nowrap", ...tf }}>{b.t}</h3>
        <div style={{ position: "absolute", left: P, right: P, top: 52, display: "grid", gridTemplateColumns: "1fr 1.2fr 1.2fr", gap: 50 }}>
          <div style={{ fontSize: 22 }}>
            <span style={{ fontWeight: 600 }}>{b.t}</span> <span style={soft}>{b.s}</span>
          </div>
          <p style={{ fontSize: 28, lineHeight: 1.2, letterSpacing: "-0.02em", marginTop: -4 }}>{b.text[0]}</p>
          <p style={{ fontSize: 21, lineHeight: 1.45, ...soft }}>{b.text[1]}</p>
        </div>
        <div style={{ position: "absolute", left: P, top: 220 }}>
          <Fig b={b} maxW={w - P * 2} maxH={h - 220 - 190} dark={dark} />
        </div>
        <div style={{ position: "absolute", right: P, bottom: 34, fontSize: 17, ...soft }}>Tempo logo guidelines, {g.name}</div>
      </div>
    );
  }
  if (tpl.style === "ledger") {
    // a numbered margin column ruled off from the board; the words above the figure
    const lw = 280;
    return (
      <div style={root}>
        <div style={{ position: "absolute", left: P, top: P - 16, width: lw - P }}>
          <div style={{ fontSize: 150, lineHeight: 0.9, fontWeight: 460, letterSpacing: "-0.06em", color: acc }}>{b.t === "Logo" ? "01" : "02"}</div>
          <div style={{ fontSize: 40, lineHeight: 1.05, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 26 }}>{b.t}</div>
          <div style={{ fontSize: 22, marginTop: 6, ...soft }}>{b.s}</div>
        </div>
        <div style={{ position: "absolute", left: lw + P / 2, top: 0, width: 1, height: h, background: hair }} />
        <div style={{ position: "absolute", left: lw + P * 1.5, top: P }}>{paras(18, w - lw - P * 3, 26)}</div>
        <div style={{ position: "absolute", left: lw + P * 1.5, top: 300 }}>
          <Fig b={b} maxW={w - lw - P * 2.5} maxH={h - 300 - 100} dark={dark} align="start" />
        </div>
        <div style={{ position: "absolute", left: P, bottom: 34, width: lw - P, fontSize: 17, ...soft }}>
          Tempo logo guidelines
          <br />
          {g.name}
        </div>
      </div>
    );
  }
  if (tpl.style === "margin") {
    // the figure large on the left; a narrow ruled column on the right with the title at its top and the words at its foot
    const cx = w * 0.72;
    return (
      <div style={root}>
        <div style={{ position: "absolute", left: P, top: P }}>
          <Fig b={b} maxW={cx - P * 2} maxH={h - P * 2} dark={dark} />
        </div>
        <div style={{ position: "absolute", left: cx, top: P, bottom: P, width: 1, background: hair }} />
        <h3 style={{ position: "absolute", left: cx + 40, top: P - 10, margin: 0, fontSize: Math.min(92, (w - cx - 40 - P) / (b.t.length * 0.48)), lineHeight: 1, ...tf }}>{b.t}</h3>
        <div className="serif" style={{ position: "absolute", left: cx + 40, top: P + 96, fontSize: 30, fontStyle: "italic", color: acc }}>
          {b.s}
        </div>
        <div style={{ position: "absolute", left: cx + 40, bottom: 110 }}>{paras(18, w - cx - 40 - P, 24)}</div>
        <div style={{ position: "absolute", left: cx + 40, bottom: P - 20, fontSize: 17, ...soft }}>Tempo logo guidelines, {g.name}</div>
      </div>
    );
  }
  if (tpl.style === "corner") {
    // a small two-line title in the top corner, text down the left, the figure on the right
    return (
      <div style={root}>
        <div style={{ position: "absolute", left: P, top: 52, fontSize: 38, lineHeight: 1.05 }}>
          <div style={{ fontWeight: 650 }}>{b.t}</div>
          <div className="serif" style={{ fontStyle: "italic", color: acc }}>
            {b.s}
          </div>
        </div>
        <div style={{ position: "absolute", left: P, top: h * 0.3 }}>{paras(19, w * 0.27)}</div>
        <div style={{ position: "absolute", left: w * 0.38, top: 110 }}>
          <Fig b={b} maxW={w * 0.62 - P} maxH={h - 190} dark={dark} />
        </div>
        {foot()}
      </div>
    );
  }
  if (tpl.style === "big") {
    // a very large heading across the top, the figure underneath, the text beside the heading
    const ts = Math.min(h * 0.2, (w * 0.56) / (b.t.length * 0.5));
    return (
      <div style={root}>
        <h3 style={{ position: "absolute", left: P - 6, top: 36, margin: 0, fontSize: ts, lineHeight: 0.95, ...tf }}>{b.t}</h3>
        <div style={{ position: "absolute", left: w * 0.64, top: 60 }}>{paras(18, w * 0.36 - P, 22)}</div>
        <div style={{ position: "absolute", left: P, top: Math.max(ts + 90, 300) }}>
          <Fig b={b} maxW={w - P * 2} maxH={h - Math.max(ts + 90, 300) - 90} dark={dark} />
        </div>
        {foot()}
      </div>
    );
  }
  if (tpl.style === "side") {
    // a coloured panel down one side holds the words; the figure has the rest of the board to itself
    const pw = w * 0.34;
    const px = tpl.flip ? w - pw : 0;
    return (
      <div style={root}>
        <div style={{ position: "absolute", left: px, top: 0, width: pw, height: h, background: col(tpl.panel), color: tpl.panelFg, padding: P }}>
          <h3 style={{ margin: 0, fontSize: Math.min(84, (pw - P * 2) / (b.t.length * 0.5)), lineHeight: 0.95, ...tf }}>{b.t}</h3>
          <div className="serif" style={{ fontSize: 34, fontStyle: "italic", marginTop: 8 }}>
            {b.s}
          </div>
          <div style={{ marginTop: 56 }}>{paras(18, "100%", 24)}</div>
          <div style={{ position: "absolute", left: P, bottom: 40, fontSize: 17, opacity: 0.72 }}>Tempo logo guidelines, {g.name}</div>
        </div>
        <div style={{ position: "absolute", left: tpl.flip ? P : pw + P, top: P }}>
          <Fig b={b} maxW={w - pw - P * 2} maxH={h - P * 2} dark={dark} />
        </div>
      </div>
    );
  }
  if (tpl.style === "foot") {
    // the figure first, then a very large title at the foot of the board with the text beside it
    const ts = Math.min(h * 0.17, (w * 0.56) / (b.t.length * 0.5));
    return (
      <div style={root}>
        <div style={{ position: "absolute", left: P, top: P }}>
          <Fig b={b} maxW={w - P * 2} maxH={h - P - 370} dark={dark} />
        </div>
        <h3 style={{ position: "absolute", left: P - 6, bottom: 70, margin: 0, fontSize: ts, lineHeight: 0.92, ...tf }}>{b.t}</h3>
        <div style={{ position: "absolute", right: P, bottom: 84 }}>{paras(17, w * 0.32, 20)}</div>
        {foot()}
      </div>
    );
  }
  if (tpl.style === "band") {
    // a band of colour across the top (or the foot) carries the title; text and figure share the rest
    const bh = 150;
    const by = tpl.flip ? h - bh : 0;
    const top = tpl.flip ? P : bh + P;
    return (
      <div style={root}>
        <div style={{ position: "absolute", left: 0, top: by, width: w, height: bh, background: col(tpl.panel), color: tpl.panelFg, padding: `0 ${P}px`, ...row, justifyContent: "space-between" }}>
          <h3 style={{ margin: 0, fontSize: 76, lineHeight: 1, ...tf }}>
            {b.t} <span style={{ opacity: 0.6 }}>{b.s}</span>
          </h3>
          <span style={{ fontSize: 18 }}>{g.name}</span>
        </div>
        <div style={{ position: "absolute", left: P, top: top + 20 }}>{paras(18, w * 0.27, 26)}</div>
        <div style={{ position: "absolute", left: w * 0.38, top }}>
          <Fig b={b} maxW={w * 0.62 - P} maxH={h - bh - P * 2} dark={dark} />
        </div>
      </div>
    );
  }
  if (tpl.style === "rail") {
    // the title runs up a narrow coloured rail at the left edge
    const rw = 150;
    return (
      <div style={root}>
        <div style={{ position: "absolute", left: 0, top: 0, width: rw, height: h, background: col(tpl.panel), color: tpl.panelFg }}>
          <div style={{ position: "absolute", left: rw / 2, bottom: 50, transform: "rotate(-90deg)", transformOrigin: "0 50%", whiteSpace: "nowrap", fontSize: Math.min(78, (h - 110) / ((b.t.length + b.s.length + 1) * 0.47)), lineHeight: 1, ...tf }}>
            {b.t} <span style={{ opacity: 0.55 }}>{b.s}</span>
          </div>
        </div>
        <div style={{ position: "absolute", left: rw + P, top: P + 10 }}>{paras(18, w * 0.25, 26)}</div>
        <div style={{ position: "absolute", left: rw + w * 0.31, top: P }}>
          <Fig b={b} maxW={w - rw - w * 0.31 - P} maxH={h - P * 2 - 40} dark={dark} />
        </div>
        <div style={{ position: "absolute", left: rw + P, bottom: 34, fontSize: 17, ...soft }}>Tempo logo guidelines, {g.name}</div>
      </div>
    );
  }
  if (tpl.style === "center") {
    // everything on the centre line: title, figure, then the words
    return (
      <div style={{ ...root, display: "grid", justifyItems: "center", alignContent: "start", textAlign: "center", padding: `${P}px ${P}px 0` }}>
        <h3 style={{ margin: 0, fontSize: 96, lineHeight: 1, ...tf }}>{b.t}</h3>
        <div className="serif" style={{ fontSize: 30, fontStyle: "italic", color: acc, marginTop: 6 }}>
          {b.s}
        </div>
        <div style={{ marginTop: 40 }}>
          <Fig b={b} maxW={w - P * 4} maxH={h * 0.54} dark={dark} />
        </div>
        <div style={{ marginTop: 36 }}>{paras(18, Math.min(820, w - P * 4), 24)}</div>
        {foot()}
      </div>
    );
  }
  // "end": the words start at the top left and the title closes the board, very large, in the bottom right corner
  const ts = Math.min(h * 0.2, (w * 0.6) / (b.t.length * 0.5));
  return (
    <div style={root}>
      <div style={{ position: "absolute", left: P, top: P }}>{paras(18, w * 0.27, 26)}</div>
      <div style={{ position: "absolute", left: w * 0.36, top: P }}>
        <Fig b={b} maxW={w * 0.64 - P} maxH={h - ts - P - 90} dark={dark} align="end" />
      </div>
      <h3 style={{ position: "absolute", left: P - 6, bottom: 50, margin: 0, fontSize: ts, lineHeight: 0.92, ...tf }}>{b.t}</h3>
      <div style={{ position: "absolute", right: P, bottom: 44, fontSize: 17, ...soft }}>Tempo logo guidelines, {g.name}</div>
    </div>
  );
}

/** The size of logo n's set of boards, so the canvas can place the sets without overlap. */
export function setSize(n: number): [number, number] {
  const t = TEMPLATES[(n - 1) % TEMPLATES.length];
  return [t.w * 6 + 40 * 5, t.h];
}

/** The five options chosen as the best: Buddy, Beats, The Kit, Prompt and Allegro. */
const BEST = new Set([16, 7, 12, 11, 14]);

export function GuideSet(p: SetProps) {
  // the five best options have their own, fuller set of boards
  if (BEST.has(p.n)) return <BestSet {...p} />;
  const g: Ctx = { ...p, field: FIELDS[(p.n - 1) % FIELDS.length], accent: ACCENTS[p.n % ACCENTS.length], bright: BEST.has(p.n) && p.n !== 8 ? "#B46CF8" : BRIGHT[p.n % BRIGHT.length] };
  const tpl = TEMPLATES[(p.n - 1) % TEMPLATES.length];
  return (
    <div className="ts ts-set" style={{ display: "flex", gap: 40, ["--set" as string]: `"${p.name.toUpperCase()}"` }}>
      {(BEST.has(p.n) ? boards(g) : boards(g).slice(0, 2)).map((b) => (
        <BoardView key={b.t} tpl={tpl} b={b} g={g} />
      ))}
      <OriginBoard p={p} w={tpl.w} h={tpl.h} bg={tpl.bg === "field" ? g.field : tpl.bg} fg={tpl.fg} dark={tpl.dark} />
    </div>
  );
}
