// BRAND SIGNATURE GUIDELINES — one deck of twelve slides per logo, in the manner of a brand guidelines document:
// cover, narrative, the lockup on light and on dark, the logomark alone, its construction, clear space and minimum
// size, colour versions, one-colour versions, incorrect use, the favicon, and the mark in use.
//
// Each deck is unique to its logo in four ways: its accent colour, its story, its clear-space unit (a real part of
// that mark) and the one rule that only applies to that mark. Those live in RULES below, one row per logo.
import { Children, createContext, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { Wordmark } from "./brand";
import { FORMATS, type FormatProps } from "./Formats";
import { GUIDE_FORMS } from "./GuideForms";
import { ProDeck } from "./ProDeck";
import { GuideSet } from "./Sets";
import { MERCH, MerchItem, merchFor } from "./Merch";

export { GuideCtx } from "./ctx";

const INK = "#0E0E0E";
const NIGHT = "#0E0E0E";
const SURFACE = "#191919";
const CREAM = "#F4F1EA";
const WHITE = "#FFFFFF";
const PLUM = "#321D43";
const SOFT_D = "#BABABA";
const SOFT_L = "#565656";

// accent on dark, and the deeper brand tone of the same colour for text on light
const ACCENTS: [string, string][] = [
  ["#B46CF8", "#6808C3"],
  ["#FFD55F", "#997921"],
  ["#FF898C", "#CC5659"],
  ["#A5E6C4", "#016997"],
  ["#34BFFD", "#016997"],
];

// One row per logo: what one unit of clear space is, and the rule that belongs to this mark alone.
const RULES: [string, string][] = [
  ["the height of the caret", "Never show the cursor without its caret."],
  ["the width of the stem", "Never put it on a light ground: the light needs the dark."],
  ["half the width of the block", "Never pull the circle and the block apart."],
  ["the width of one small dot", "Never light a different set of dots."],
  ["the thickness of one curve", "Never swap the colours of the two curves."],
  ["the gap between two parts", "Never reorder or recolour the five parts."],
  ["the gap between two sheets", "Never stand the sheets upright: the lean is the idea."],
  ["the radius of the smallest disc", "Never change the order of the three discs."],
  ["the thickness of the bar", "Never open the winking eye."],
  ["the width of one eye", "Never show it above 32 px without its cursor."],
  ["the width of one handle", "Never show the selection box without its handles."],
  ["the thickness of the arm", "Never mirror it: the curve is always on the right."],
  ["the width of the gap", "Never fill the gap: the gap is the letter."],
  ["the radius of one node", "Never fill in the nodes or remove one."],
  ["the step between the two halves", "Never level the two halves."],
  ["the gap beside the stem", "Never give the two panels different colours."],
  ["the gap between two tabs", "Never extend a side tab: only the middle one is open."],
  ["the width of one pixel", "Never smooth the pixel half or pixelate the drawn half."],
  ["the height of one code line", "Never change the order of the four line colours."],
];

const SW = 960;
const SH = 540;
const PAD = 60;
const SETS = true; // five boards per logo, one template per logo
const PRO = true; // set to false to see the earlier one-format-per-logo decks
const SLIDES = 13;

/**
 * Every deck is laid out differently. A deck is a grid of slide-sized cells; `heroes` names slides that are shown
 * larger (slide number, column, row, how many cells across), and the rest fill the free cells in order. Columns,
 * heroes, gap, the ground the deck sits on and the corner radius of its slides all change from deck to deck, so one
 * is a filmstrip, one a single long column, one has its cover at double size, one its construction slide, and so on.
 */
type Deck = { cols: number; heroes: number[][]; gap: number; bg: string; radius: number };
const DECKS: Deck[] = [
  { cols: 4, heroes: [[12, 2, 0, 2]], gap: 40, bg: "#161616", radius: 0 },
  { cols: 4, heroes: [[0, 0, 0, 2]], gap: 40, bg: "#E3E3E3", radius: 0 },
  { cols: 4, heroes: [[4, 2, 0, 2]], gap: 0, bg: "#0E0E0E", radius: 0 },
  { cols: 12, heroes: [], gap: 24, bg: "#232323", radius: 0 },
  { cols: 6, heroes: [[12, 4, 0, 2]], gap: 40, bg: "#321D43", radius: 12 },
  { cols: 3, heroes: [], gap: 60, bg: "#FFFFFF", radius: 0 },
  { cols: 2, heroes: [[12, 0, 0, 2]], gap: 40, bg: "#161616", radius: 16 },
  { cols: 4, heroes: [[5, 1, 0, 2]], gap: 40, bg: "#1C1523", radius: 0 },
  { cols: 5, heroes: [[11, 0, 0, 3]], gap: 40, bg: "#161616", radius: 0 },
  { cols: 3, heroes: [[0, 0, 0, 2]], gap: 0, bg: "#0E0E0E", radius: 0 },
  { cols: 6, heroes: [[5, 0, 0, 2]], gap: 40, bg: "#E3E3E3", radius: 8 },
  { cols: 6, heroes: [[0, 0, 0, 2], [11, 4, 0, 2]], gap: 40, bg: "#161616", radius: 0 },
  { cols: 4, heroes: [[3, 0, 1, 2]], gap: 40, bg: "#232323", radius: 12 },
  { cols: 5, heroes: [[4, 1, 0, 3]], gap: 0, bg: "#0E0E0E", radius: 0 },
  { cols: 1, heroes: [], gap: 60, bg: "#E3E3E3", radius: 0 },
  { cols: 4, heroes: [[0, 0, 0, 2], [7, 2, 2, 2]], gap: 40, bg: "#161616", radius: 0 },
  { cols: 3, heroes: [[6, 1, 1, 2]], gap: 40, bg: "#321D43", radius: 0 },
  { cols: 6, heroes: [[3, 2, 0, 2]], gap: 0, bg: "#0E0E0E", radius: 0 },
  { cols: 4, heroes: [[10, 2, 0, 2]], gap: 40, bg: "#FFFFFF", radius: 16 },
];
function place(deck: Deck) {
  const taken = new Set<string>();
  const cells: { i: number; col: number; row: number; span: number }[] = [];
  let rows = 0;
  for (const [i, col, row, span] of deck.heroes) {
    for (let c = 0; c < span; c++) for (let r = 0; r < span; r++) taken.add(`${col + c},${row + r}`);
    cells.push({ i, col, row, span });
    rows = Math.max(rows, row + span);
  }
  const heroSlides = new Set(deck.heroes.map((h) => h[0]));
  let col = 0;
  let row = 0;
  for (let i = 0; i < SLIDES; i++) {
    if (heroSlides.has(i)) continue;
    while (taken.has(`${col},${row}`)) {
      col++;
      if (col >= deck.cols) {
        col = 0;
        row++;
      }
    }
    taken.add(`${col},${row}`);
    cells.push({ i, col, row, span: 1 });
    rows = Math.max(rows, row + 1);
  }
  return { cells, rows };
}

function Bare({ size, filter, children }: { size: number; filter?: string; children: ReactNode }) {
  return (
    <div style={{ width: size, height: size, flex: "none", filter }}>
      <div style={{ width: 40, height: 40, transform: `scale(${size / 40})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}

type SlideProps = { bg: string; fg: string; accent: string; title: string; sub: string; foot: string; children: ReactNode };
function Slide({ bg, fg, accent, title, sub, foot, children }: SlideProps) {
  return (
    <div style={{ position: "relative", width: SW, height: SH, background: bg, color: fg, overflow: "hidden", flex: "none" }}>
      <div style={{ position: "absolute", left: 34, top: 28, fontSize: 15, lineHeight: 1.15 }}>
        <div style={{ fontWeight: 650 }}>{title}</div>
        <div className="serif" style={{ fontStyle: "italic", color: accent }}>
          {sub}
        </div>
      </div>
      {children}
      <div style={{ position: "absolute", left: 34, right: 34, bottom: 22, display: "flex", justifyContent: "space-between", fontSize: 11, opacity: 0.6 }}>
        <span>{foot}</span>
        <span>Brand signature</span>
      </div>
    </div>
  );
}
const fill: CSSProperties = { position: "absolute", inset: 0, display: "grid", placeItems: "center" };
const row: CSSProperties = { display: "flex", alignItems: "center" };

export function Guidelines({ n, name, line, why, principle, icon, mark, heroArt }: FormatProps & { n: number; principle?: string }) {
  const [accent, accentDeep] = ACCENTS[(n - 1) % ACCENTS.length];
  const [unit, never] = RULES[(n - 1) % RULES.length];
  // Each logo is shown as a short set of five boards, in a template of its own (Sets.tsx).
  if (SETS) return <GuideSet n={n} name={name} line={line} why={why} principle={principle} icon={icon} mark={mark} heroArt={heroArt} unit={unit} never={never} />;
  // Kept for comparison: the long reference-style deck.
  if (PRO) return <ProDeck n={n} name={name} line={line} why={why} icon={icon} mark={mark} heroArt={heroArt} unit={unit} never={never} />;
  // Kept for comparison: the earlier decks, one format per logo.
  if (n > 1) return <>{GUIDE_FORMS[(n - 2) % GUIDE_FORMS.length]({ n, name, line, why, icon, mark, heroArt, accent, accentDeep, unit, never })}</>;
  const foot = `Tempo, ${name}`;
  const light = { bg: CREAM, fg: INK, accent: accentDeep, foot };
  const dark = { bg: NIGHT, fg: CREAM, accent, foot };
  const Why = why.charAt(0).toUpperCase() + why.slice(1);
  const lockLight = (i: number, w: number, gap: number) => (
    <div style={{ ...row, gap }}>
      {icon(i)}
      <Wordmark h={w} fg={INK} />
    </div>
  );
  const lockDark = (i: number, w: number, gap: number, filter?: string, fg = CREAM) => (
    <div style={{ ...row, gap }}>
      <Bare size={i} filter={filter}>
        {mark}
      </Bare>
      <Wordmark h={w} fg={fg} />
    </div>
  );
  const Format = FORMATS[(n - 1) % FORMATS.length];
  // merchandise: the ground changes from deck to deck, and each object takes one of three colours
  const merchBg = ["#E3E3E3", PLUM, "#232323"][n % 3];
  const merchDark = n % 3 !== 0;
  const merchWays: [string, string, boolean][] = [
    ["#0E0E0E", "#2E2E2E", true],
    [accent, accentDeep, false],
    [CREAM, "#BABABA", false],
  ];
  const X = 34; // one unit of clear space, as drawn on the clear-space slide
  const wrong: [string, CSSProperties][] = [
    ["Do not stretch or squash it.", { transform: "scaleX(1.45)" }],
    ["Do not rotate it.", { transform: "rotate(-24deg)" }],
    ["Do not recolour it.", { filter: "hue-rotate(150deg) saturate(1.6)" }],
    ["Do not add a shadow or a glow.", { filter: "drop-shadow(0 10px 10px rgba(0,0,0,.55))" }],
    ["Do not fade it.", { opacity: 0.28 }],
  ];

  const all = (
    <>
      {/* 1 · cover */}
      <div style={{ position: "relative", width: SW, height: SH, background: accent, color: INK, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 34, top: 28, fontSize: 15, fontWeight: 650 }}>{name}</div>
        <div style={{ position: "absolute", left: 60, top: 190, fontSize: 84, lineHeight: 0.95, letterSpacing: "-0.04em" }}>
          <div style={{ fontWeight: 600 }}>Brand</div>
          <div className="serif" style={{ fontStyle: "italic" }}>
            signature
          </div>
        </div>
        <div style={{ position: "absolute", right: 70, top: 150 }}>{icon(240)}</div>
        <div style={{ position: "absolute", left: 34, bottom: 22, fontSize: 11, opacity: 0.7 }}>Tempo logo guidelines</div>
      </div>

      {/* 2 · narrative */}
      <Slide {...light} title="Logo" sub="narrative">
        <div style={{ position: "absolute", left: 34, top: 170, width: 380 }}>
          <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1 }}>{line}</div>
          <p style={{ fontSize: 15, lineHeight: 1.5, marginTop: 18, color: SOFT_L }}>{Why}</p>
        </div>
        <div style={{ position: "absolute", left: 470, top: 190 }}>
          <div style={{ ...row, gap: 26 }}>
            <div>
              {icon(110)}
              <div style={{ height: 8, marginTop: 14, borderBottom: `1.5px solid ${INK}`, borderLeft: `1.5px solid ${INK}`, borderRight: `1.5px solid ${INK}` }} />
              <div style={{ fontSize: 12, textAlign: "center", marginTop: 8 }}>Logomark</div>
            </div>
            <div>
              <div style={{ height: 110, display: "grid", alignItems: "center" }}>
                <Wordmark h={72} fg={INK} />
              </div>
              <div style={{ height: 8, marginTop: 14, borderBottom: `1.5px solid ${INK}`, borderLeft: `1.5px solid ${INK}`, borderRight: `1.5px solid ${INK}` }} />
              <div style={{ fontSize: 12, textAlign: "center", marginTop: 8 }}>Wordmark</div>
            </div>
          </div>
        </div>
      </Slide>

      {/* 3 · primary lockup, light */}
      <Slide {...light} title="Logo showcase" sub="primary lockup">
        <div style={fill}>{lockLight(120, 78, 30)}</div>
      </Slide>

      {/* 4 · primary lockup, dark */}
      <Slide {...dark} title="Logo showcase" sub="primary lockup, on dark">
        <div style={fill}>{lockDark(120, 78, 30)}</div>
      </Slide>

      {/* 5 · logomark alone */}
      <Slide bg={PLUM} fg={CREAM} accent={accent} foot={foot} title="Logomark" sub="showcase">
        <div style={fill}>
          <Bare size={290}>{mark}</Bare>
        </div>
      </Slide>

      {/* 6 · construction */}
      <Slide bg={SURFACE} fg={CREAM} accent={accent} foot={foot} title="Logomark" sub="construction">
        <div style={fill}>
          <div style={{ position: "relative", width: 320, height: 320 }}>
            <svg width="320" height="320" viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
              {Array.from({ length: 11 }, (_, i) => i * 10).map((v) => (
                <g key={v} stroke="rgba(244,241,234,.16)" strokeWidth="0.25">
                  <line x1={v} y1={-12} x2={v} y2={112} />
                  <line x1={-12} y1={v} x2={112} y2={v} />
                </g>
              ))}
            </svg>
            <div style={{ position: "absolute", inset: 0 }}>{heroArt ? heroArt(400) : <Bare size={320}>{mark}</Bare>}</div>
          </div>
        </div>
        <p style={{ position: "absolute", left: 34, bottom: 60, width: 250, fontSize: 13, lineHeight: 1.45, color: SOFT_D }}>Drawn on a 100-unit grid. Every edge sits on a grid line or a circle centred on one.</p>
      </Slide>

      {/* 7 · clear space and minimum size */}
      <Slide {...light} title="Clear" sub="space">
        <div style={{ position: "absolute", left: 34, top: 120, width: 300, fontSize: 13, lineHeight: 1.5, color: SOFT_L }}>
          <p>Keep a margin of one x on every side of the logo, free of type, images and edges.</p>
          <p style={{ marginTop: 10, color: INK }}>For {name}, x is {unit}.</p>
          <div style={{ fontSize: 15, fontWeight: 650, color: INK, marginTop: 34 }}>Minimum size</div>
          <p style={{ marginTop: 8 }}>On screen, 16 px for the app icon. Below 32 px it drops its smallest details and keeps the shape. In print, 8 mm.</p>
        </div>
        <div style={{ position: "absolute", left: 410, top: 150, padding: X, outline: `1.5px dashed ${accentDeep}`, outlineOffset: -1 }}>
          {lockLight(110, 72, 26)}
          {[
            { left: 0, top: "50%", width: X, borderTop: `1.5px solid ${accentDeep}` },
            { right: 0, top: "50%", width: X, borderTop: `1.5px solid ${accentDeep}` },
          ].map((s, i) => (
            <span key={i} style={{ position: "absolute", height: 0, ...s }} />
          ))}
          <span style={{ position: "absolute", left: X / 2 - 4, top: "50%", marginTop: 6, fontSize: 13, color: accentDeep }}>x</span>
          <span style={{ position: "absolute", right: X / 2 - 4, top: "50%", marginTop: 6, fontSize: 13, color: accentDeep }}>x</span>
        </div>
        <div style={{ position: "absolute", left: 410, top: 400, ...row, gap: 22, alignItems: "flex-end" }}>
          {[48, 32, 16].map((s) => (
            <div key={s} style={{ display: "grid", justifyItems: "center", gap: 6, fontSize: 11 }}>
              {icon(s)}
              <span>{s}</span>
            </div>
          ))}
        </div>
      </Slide>

      {/* 8 · colour versions */}
      <Slide {...light} title="Logo" sub="colour versions">
        <div style={{ position: "absolute", left: 300, top: 70, width: 626, height: 400, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr" }}>
          <div style={{ background: WHITE, display: "grid", placeItems: "center" }}>{lockLight(64, 42, 16)}</div>
          <div style={{ background: NIGHT, display: "grid", placeItems: "center" }}>{lockDark(64, 42, 16)}</div>
          <div style={{ background: accent, display: "grid", placeItems: "center" }}>{lockLight(64, 42, 16)}</div>
          <div style={{ background: PLUM, display: "grid", placeItems: "center" }}>{lockDark(64, 42, 16)}</div>
        </div>
        <p style={{ position: "absolute", left: 34, top: 120, width: 230, fontSize: 13, lineHeight: 1.5, color: SOFT_L }}>
          On light grounds and on the accent colour, use the app icon with the ink wordmark. On dark grounds, use the bare mark with the cream wordmark.
        </p>
      </Slide>

      {/* 9 · one colour */}
      <Slide {...light} title="Logo" sub="one colour">
        <div style={{ position: "absolute", left: 300, top: 70, width: 626, height: 400, display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ background: WHITE, display: "grid", placeItems: "center" }}>{lockDark(84, 50, 18, "brightness(0)", "#000000")}</div>
          <div style={{ background: "#000000", display: "grid", placeItems: "center" }}>{lockDark(84, 50, 18, "brightness(0) invert(1)", WHITE)}</div>
        </div>
        <p style={{ position: "absolute", left: 34, top: 120, width: 230, fontSize: 13, lineHeight: 1.5, color: SOFT_L }}>
          For one-colour printing, engraving and stamps, use the mark as a single solid shape in black or in white. Nothing else changes.
        </p>
      </Slide>

      {/* 10 · incorrect use */}
      <Slide {...light} title="Incorrect" sub="applications">
        <div style={{ position: "absolute", left: 34, top: 96, right: 34, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {wrong.map(([text, style]) => (
            <div key={text}>
              <div style={{ height: 132, background: WHITE, display: "grid", placeItems: "center", overflow: "hidden" }}>
                <div style={style}>{icon(72)}</div>
              </div>
              <div style={{ fontSize: 12.5, marginTop: 8, color: SOFT_L }}>{text}</div>
            </div>
          ))}
          <div>
            <div style={{ height: 132, background: accent, display: "grid", placeItems: "center" }}>{icon(72)}</div>
            <div style={{ fontSize: 12.5, marginTop: 8, color: INK, fontWeight: 600 }}>{never}</div>
          </div>
        </div>
      </Slide>

      {/* 11 · favicon */}
      <Slide {...light} title="Logo" sub="favicon and app icon">
        <div style={{ position: "absolute", left: 300, top: 100, width: 700, height: 300, background: NIGHT, borderRadius: "22px 0 0 22px" }}>
          <div style={{ position: "absolute", left: 40, top: 46, height: 110, width: 700, background: SURFACE, borderRadius: "22px 0 0 0", ...row, gap: 24, padding: "0 30px", color: CREAM, fontSize: 44 }}>
            {icon(60)}
            <span>Tempo</span>
          </div>
          <div style={{ position: "absolute", left: 40, top: 190, height: 70, width: 700, background: SURFACE, borderRadius: "70px 0 0 70px", ...row, padding: "0 34px", color: SOFT_D, fontSize: 30 }}>tempo.new</div>
        </div>
        <p style={{ position: "absolute", left: 34, top: 120, width: 230, fontSize: 13, lineHeight: 1.5, color: SOFT_L }}>
          The favicon is the app icon at its smallest. At 16 px it is drawn without its finest details, so it stays a clear shape in a browser tab.
        </p>
        <div style={{ position: "absolute", left: 34, bottom: 60, ...row, gap: 18, alignItems: "flex-end" }}>
          {[64, 32, 16].map((s) => (
            <div key={s}>{icon(s)}</div>
          ))}
        </div>
      </Slide>

      {/* 12 · in use: this logo's own presentation board, at half size */}
      <div style={{ position: "relative", width: SW, height: SH, background: NIGHT, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: (SW - 720) / 2, top: 0, width: 1400, height: 1050, transform: `scale(${SH / 1050})`, transformOrigin: "0 0" }}>
          {Format({ name, line, why, icon, mark, heroArt })}
        </div>
      </div>

      {/* 13 · merchandise: three objects unique to this deck, in this deck's colourway */}
      <Slide bg={merchBg} fg={merchDark ? CREAM : INK} accent={merchDark ? accent : accentDeep} foot={foot} title="Brand" sub="merchandise">
        <div style={{ position: "absolute", left: 0, right: 0, top: 96, display: "flex", justifyContent: "center", gap: 44 }}>
          {merchFor(n).map((m, k) => {
            const item = MERCH[m];
            const [fill, shade, onDark] = merchWays[(k + n) % 3];
            return (
              <div key={item.name} style={{ display: "grid", justifyItems: "center", gap: 14 }}>
                <MerchItem
                  item={item}
                  size={250}
                  fill={fill}
                  shade={shade}
                  logo={(px) => (
                    <Bare size={px} filter={onDark ? undefined : "brightness(0)"}>
                      {mark}
                    </Bare>
                  )}
                />
                <div style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</div>
                <div style={{ fontSize: 12, opacity: 0.65, marginTop: -8 }}>{onDark ? "Printed in full colour" : "Printed in one colour, black"}</div>
              </div>
            );
          })}
        </div>
      </Slide>
    </>
  );
  const slides = Children.toArray((all as ReactElement<{ children: ReactNode }>).props.children);
  const deck = DECKS[(n - 1) % DECKS.length];
  const { cells, rows } = place(deck);
  const step = (k: number, size: number) => k * (size + deck.gap);
  return (
    <div className="ts" style={{ position: "relative", width: PAD * 2 + deck.cols * SW + (deck.cols - 1) * deck.gap, height: PAD * 2 + rows * SH + (rows - 1) * deck.gap, background: deck.bg }}>
      {cells.map(({ i, col, row, span }) => {
        const scale = (span * SW + (span - 1) * deck.gap) / SW;
        return (
          <div key={i} style={{ position: "absolute", left: PAD + step(col, SW), top: PAD + step(row, SH), width: SW * scale, height: SH * scale, borderRadius: deck.radius * scale, overflow: "hidden" }}>
            <div style={{ width: SW, height: SH, transform: `scale(${scale})`, transformOrigin: "0 0" }}>{slides[i]}</div>
          </div>
        );
      })}
    </div>
  );
}
