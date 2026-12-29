// EIGHTEEN GUIDELINE FORMATS — so that no two logos are presented the same way.
//
// The first logo keeps the slide deck. Every other logo gets a format of its own, chosen to suit the mark:
// a poster, a long page, a spec sheet, a magazine spread, a set of cards, a filmstrip, phone screens, a chat,
// a zine, a design file, a README, a one-page cheat sheet, a commit timeline, a split screen, an app window,
// a tabbed browser, a tile mosaic, and code beside its preview.
//
// What stays the same across them is only the facts each one has to state (the ten things in `sections`) and the
// small figure that proves each fact. Everything around the figures is built separately for each format: the size
// and shape of the sheet, the ground, the type scale, the order, the chrome and how the eye moves through it.
import type { CSSProperties, ReactNode } from "react";
import { Wordmark } from "./brand";
import { MERCH, MerchItem, merchFor } from "./Merch";

export type G = {
  n: number;
  name: string;
  line: string;
  why: string;
  icon: (size: number) => ReactNode;
  mark: ReactNode;
  heroArt?: (size: number) => ReactNode;
  accent: string;
  accentDeep: string;
  unit: string;
  never: string;
};

const INK = "#0E0E0E";
const NIGHT = "#0E0E0E";
const SURFACE = "#191919";
const RAISED = "#232323";
const CREAM = "#F4F1EA";
const WHITE = "#FFFFFF";
const PLUM = "#321D43";
const DUSK = "#1C1523";
const GREY = "#E3E3E3";
const SOFT_D = "#BABABA";
const SOFT_L = "#565656";

const PW = 520;
const PH = 300;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const row: CSSProperties = { display: "flex", alignItems: "center" };
const mono: CSSProperties = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' };

function Bare({ size, filter, children }: { size: number; filter?: string; children: ReactNode }) {
  return (
    <div style={{ width: size, height: size, flex: "none", filter }}>
      <div style={{ width: 40, height: 40, transform: `scale(${size / 40})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}
/** A figure is drawn 520 x 300 and shown at any width. */
function Fit({ w, r = 0, children }: { w: number; r?: number; children: ReactNode }) {
  const k = w / PW;
  return (
    <div style={{ width: w, height: PH * k, overflow: "hidden", borderRadius: r, flex: "none" }}>
      <div style={{ width: PW, height: PH, transform: `scale(${k})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}
const plate = (bg: string, child: ReactNode) => <div style={{ width: PW, height: PH, background: bg, display: "grid", placeItems: "center", overflow: "hidden", position: "relative" }}>{child}</div>;

const lockL = (g: G, h: number) => (
  <div style={{ ...row, gap: h * 0.26 }}>
    {g.icon(h)}
    <Wordmark h={h * 0.64} fg={INK} />
  </div>
);
const lockD = (g: G, h: number, filter?: string, fg = CREAM) => (
  <div style={{ ...row, gap: h * 0.26 }}>
    <Bare size={h} filter={filter}>
      {g.mark}
    </Bare>
    <Wordmark h={h * 0.64} fg={fg} />
  </div>
);

type Sec = { t: string; q: string; note: string; fig: ReactNode };
/** The ten things every guideline states, each with the figure that shows it. */
function sections(g: G): Sec[] {
  const items = merchFor(g.n).map((m) => MERCH[m]);
  const ways: [string, string, boolean][] = [
    [INK, "#2E2E2E", true],
    [g.accent, g.accentDeep, false],
    [CREAM, SOFT_D, false],
  ];
  const wrong: CSSProperties[] = [{ transform: "scaleX(1.45)" }, { transform: "rotate(-24deg)" }, { filter: "hue-rotate(150deg) saturate(1.6)" }, { filter: "drop-shadow(0 8px 8px rgba(0,0,0,.55))" }, { opacity: 0.28 }];
  return [
    { t: "The idea", q: "What is it?", note: `${g.line} ${cap(g.why)}`, fig: plate(CREAM, lockL(g, 84)) },
    { t: "On dark", q: "How does it look on dark?", note: "On dark grounds the symbol stands without its tile, beside the cream wordmark. The symbol is always on the left.", fig: plate(NIGHT, lockD(g, 84)) },
    {
      t: "The symbol alone",
      q: "Can I use the symbol on its own?",
      note: "Yes, wherever the name is already clear: the app icon, an avatar, a favicon, a sticker.",
      fig: plate(PLUM, <Bare size={170}>{g.mark}</Bare>),
    },
    {
      t: "Construction",
      q: "How is it drawn?",
      note: "On a 100-unit grid. Every edge sits on a grid line or on a circle centred on one, so it can be redrawn exactly.",
      fig: plate(
        SURFACE,
        <div style={{ position: "relative", width: 200, height: 200 }}>
          <svg width="200" height="200" viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            {Array.from({ length: 11 }, (_, i) => i * 10).map((v) => (
              <g key={v} stroke="rgba(244,241,234,.18)" strokeWidth="0.3">
                <line x1={v} y1={-14} x2={v} y2={114} />
                <line x1={-40} y1={v} x2={140} y2={v} />
              </g>
            ))}
          </svg>
          <div style={{ position: "absolute", inset: 0 }}>{g.heroArt ? g.heroArt(250) : <Bare size={200}>{g.mark}</Bare>}</div>
        </div>,
      ),
    },
    {
      t: "Clear space",
      q: "How much room does it need?",
      note: `Keep one x clear on every side, free of type, pictures and edges. For ${g.name}, x is ${g.unit}.`,
      fig: plate(CREAM, <div style={{ padding: 30, outline: `2px dashed ${g.accentDeep}`, outlineOffset: -1 }}>{lockL(g, 66)}</div>),
    },
    {
      t: "Colour",
      q: "Which colours can it sit on?",
      note: "On light grounds and on the accent, the app icon with the ink wordmark. On dark grounds, the bare symbol with the cream wordmark.",
      fig: (
        <div style={{ width: PW, height: PH, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr" }}>
          {[WHITE, NIGHT, g.accent, PLUM].map((bg, i) => (
            <div key={bg + i} style={{ background: bg, display: "grid", placeItems: "center" }}>
              {i % 2 === 0 ? lockL(g, 46) : lockD(g, 46)}
            </div>
          ))}
        </div>
      ),
    },
    {
      t: "One colour",
      q: "And when there is only one ink?",
      note: "Black or white only, as one solid shape. Use it for engraving, stamps, embroidery and single-colour print.",
      fig: (
        <div style={{ width: PW, height: PH, display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ background: WHITE, display: "grid", placeItems: "center" }}>{lockD(g, 56, "brightness(0)", "#000000")}</div>
          <div style={{ background: "#000000", display: "grid", placeItems: "center" }}>{lockD(g, 56, "brightness(0) invert(1)", WHITE)}</div>
        </div>
      ),
    },
    {
      t: "Never",
      q: "What should I never do?",
      note: `Do not stretch it, rotate it, recolour it, add a shadow or fade it. ${g.never}`,
      fig: (
        <div style={{ width: PW, height: PH, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "1fr 1fr", gap: 6, background: GREY, padding: 6 }}>
          {wrong.map((s, i) => (
            <div key={i} style={{ background: WHITE, display: "grid", placeItems: "center", overflow: "hidden" }}>
              <div style={s}>{g.icon(60)}</div>
            </div>
          ))}
          <div style={{ background: g.accent, display: "grid", placeItems: "center" }}>{g.icon(60)}</div>
        </div>
      ),
    },
    {
      t: "Sizes",
      q: "How small can it go?",
      note: "16 px on screen and 8 mm in print. Below 32 px it drops its finest details and keeps only the shape.",
      fig: plate(
        CREAM,
        <div style={{ ...row, alignItems: "flex-end", gap: 26 }}>
          {[112, 64, 32, 16].map((s) => (
            <div key={s} style={{ display: "grid", justifyItems: "center", gap: 8, fontSize: 13, color: SOFT_L }}>
              {g.icon(s)}
              <span>{s}</span>
            </div>
          ))}
        </div>,
      ),
    },
    {
      t: "Merchandise",
      q: "What about merchandise?",
      note: `${items.map((i) => i.name).join(", ")}. Full colour on black; one colour, black, on everything else.`,
      fig: plate(
        [GREY, PLUM, RAISED][g.n % 3],
        <div style={{ ...row, gap: 26 }}>
          {items.map((item, k) => {
            const [fill, shade, onDark] = ways[(k + g.n) % 3];
            return (
              <MerchItem
                key={item.name}
                item={item}
                size={140}
                fill={fill}
                shade={shade}
                logo={(px) => (
                  <Bare size={px} filter={onDark ? undefined : "brightness(0)"}>
                    {g.mark}
                  </Bare>
                )}
              />
            );
          })}
        </div>,
      ),
    },
  ];
}

const h = (size: number, extra?: CSSProperties): CSSProperties => ({ margin: 0, fontSize: size, letterSpacing: "-0.05em", lineHeight: 0.95, fontWeight: 460, ...extra });
const sheet = (w: number, hh: number, bg: string, color: string): CSSProperties => ({ position: "relative", width: w, height: hh, background: bg, color, overflow: "hidden" });

// 2 · POSTER — one tall sheet for a wall. The symbol fills the top third; the rules sit under it in three columns.
function Poster(g: G) {
  const S = sections(g);
  return (
    <div className="ts" style={sheet(2400, 3900, NIGHT, CREAM)}>
      <div style={{ height: 1300, background: PLUM, display: "grid", placeItems: "center" }}>{g.icon(820)}</div>
      <h2 style={h(330, { position: "absolute", left: 80, top: 1140 })}>{g.name}</h2>
      <div style={{ position: "absolute", left: 80, top: 1560, width: 2240, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "70px 40px" }}>
        {S.map((s) => (
          <div key={s.t}>
            <Fit w={720}>{s.fig}</Fit>
            <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 22 }}>{s.t}</div>
            <p style={{ fontSize: 21, lineHeight: 1.4, marginTop: 10, color: SOFT_D, maxWidth: 660 }}>{s.note}</p>
          </div>
        ))}
        <div style={{ gridColumn: "span 2", background: g.accent, color: INK, padding: 50, display: "grid", alignContent: "end" }}>
          <div className="serif" style={{ fontSize: 76, lineHeight: 1.02 }}>{g.never}</div>
        </div>
      </div>
    </div>
  );
}

// 3 · LONG PAGE — a page to scroll, like the guidelines on a website. Contents on the left, one fact per screen.
function LongPage(g: G) {
  const S = sections(g);
  return (
    <div className="ts" style={sheet(1800, 10700, CREAM, INK)}>
      <div style={{ position: "absolute", left: 70, top: 70, width: 330 }}>
        {g.icon(120)}
        <div style={{ fontSize: 30, fontWeight: 600, marginTop: 26 }}>{g.name}</div>
        <div style={{ fontSize: 20, color: SOFT_L, marginTop: 6 }}>Logo guidelines</div>
        <div style={{ marginTop: 60, display: "grid", gap: 16, fontSize: 22 }}>
          {S.map((s, i) => (
            <span key={s.t} style={{ color: i === 0 ? g.accentDeep : INK, fontWeight: i === 0 ? 650 : 400 }}>
              {s.t}
            </span>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 520, top: 70, width: 1200, display: "grid", gap: 110 }}>
        {S.map((s) => (
          <div key={s.t}>
            <h2 style={h(104)}>{s.t}</h2>
            <p style={{ fontSize: 27, lineHeight: 1.4, margin: "24px 0 34px", maxWidth: 900 }}>{s.note}</p>
            <Fit w={1200}>{s.fig}</Fit>
          </div>
        ))}
      </div>
    </div>
  );
}

// 4 · SPEC SHEET — a technical drawing on the canvas dot grid: every fact is a labelled cell with its measurement.
function SpecSheet(g: G) {
  const S = sections(g);
  const dots = `radial-gradient(${SOFT_L} 1.4px, rgba(0,0,0,0) 1.6px) 0 0 / 40px 40px, ${NIGHT}`;
  return (
    <div className="ts" style={sheet(3700, 2200, dots, CREAM)}>
      <div style={{ position: "absolute", left: 80, top: 70, right: 80, ...row, justifyContent: "space-between" }}>
        <div>
          <h2 style={h(150)}>{g.name}</h2>
          <div style={{ ...mono, fontSize: 24, color: g.accent, marginTop: 16 }}>logo specification · x = {g.unit}</div>
        </div>
        {lockD(g, 150)}
      </div>
      <div style={{ position: "absolute", left: 80, top: 400, display: "grid", gridTemplateColumns: "repeat(5, 680px)", gap: 35 }}>
        {S.map((s, i) => (
          <div key={s.t} style={{ background: SURFACE, padding: 26 }}>
            <div style={{ ...mono, fontSize: 18, color: g.accent, ...row, justifyContent: "space-between" }}>
              <span>{s.t.toLowerCase()}</span>
              <span>{String.fromCharCode(65 + i)}</span>
            </div>
            <div style={{ margin: "18px 0" }}>
              <Fit w={628}>{s.fig}</Fit>
            </div>
            <p style={{ ...mono, fontSize: 16, lineHeight: 1.5, color: SOFT_D, height: 200, overflow: "hidden" }}>{s.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 5 · MAGAZINE SPREAD — two facing pages. The left page is the symbol and the name; the right page reads like an article.
function Spread(g: G) {
  const S = sections(g);
  return (
    <div className="ts" style={sheet(3300, 2100, CREAM, INK)}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1500, height: 2100, background: g.accent }}>
        <div className="serif" style={{ position: "absolute", left: 80, top: 60, fontSize: 380, fontStyle: "italic", lineHeight: 0.9, letterSpacing: "-0.04em" }}>
          {g.name}
        </div>
        <div style={{ position: "absolute", left: 80, bottom: 80 }}>{g.icon(760)}</div>
      </div>
      <div style={{ position: "absolute", left: 1590, top: 90, width: 1630 }}>
        <p className="serif" style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 1500 }}>{g.line}</p>
        <div style={{ columnCount: 3, columnGap: 50, marginTop: 60 }}>
          {S.slice(1).map((s) => (
            <div key={s.t} style={{ breakInside: "avoid", marginBottom: 46 }}>
              <Fit w={510}>{s.fig}</Fit>
              <p style={{ fontSize: 20, lineHeight: 1.42, marginTop: 14 }}>
                <b style={{ fontWeight: 650 }}>{s.t}. </b>
                {s.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 6 · CONTACT SHEET — ten plates on a dark sheet, square to the grid, with a narrow column of text beside the set.
// Quiet on purpose: no tilt, no bright table, one tone for every plate, so the five colours of the mark are the
// only colour on the sheet.
function Cards(g: G) {
  const S = sections(g);
  return (
    <div className="ts" style={sheet(3500, 1200, NIGHT, CREAM)}>
      <div style={{ position: "absolute", left: 90, top: 90, width: 620 }}>
        {g.icon(150)}
        <h2 style={h(170, { marginTop: 60 })}>{g.name}</h2>
        <p className="serif" style={{ fontSize: 46, lineHeight: 1.12, marginTop: 44 }}>{g.line}</p>
        <p style={{ fontSize: 24, lineHeight: 1.45, marginTop: 26, color: SOFT_D }}>{cap(g.why)}</p>
        <p style={{ fontSize: 24, lineHeight: 1.45, marginTop: 60, color: g.accent }}>{g.never}</p>
      </div>
      <div style={{ position: "absolute", left: 820, top: 90, display: "grid", gridTemplateColumns: "repeat(5, 510px)", gap: "56px 30px" }}>
        {S.map((s) => (
          <div key={s.t}>
            <Fit w={510}>{s.fig}</Fit>
            <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.02em", marginTop: 20 }}>{s.t}</div>
            <p style={{ fontSize: 18, lineHeight: 1.45, marginTop: 8, color: SOFT_D }}>{s.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 7 · FILMSTRIP — one long strip read left to right, each frame a full-height panel on its own ground.
function Filmstrip(g: G) {
  const S = sections(g);
  const W = 940;
  return (
    <div className="ts" style={{ ...sheet(W * 11, 1000, NIGHT, CREAM), display: "flex" }}>
      <div style={{ width: W, flex: "none", background: g.accent, color: INK, padding: 60, display: "grid", alignContent: "space-between" }}>
        {g.icon(300)}
        <h2 style={h(190)}>{g.name}</h2>
      </div>
      {S.map((s, i) => (
        <div key={s.t} style={{ width: W, flex: "none", background: i % 2 ? SURFACE : NIGHT }}>
          <Fit w={W}>{s.fig}</Fit>
          <div style={{ padding: "40px 60px" }}>
            <h3 style={h(84)}>{s.t}</h3>
            <p style={{ fontSize: 24, lineHeight: 1.4, marginTop: 20, color: SOFT_D }}>{s.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// 8 · PHONE SCREENS — the guideline as it reads on a phone: five screens, two facts on each.
function Phones(g: G) {
  const S = sections(g);
  const pairs = [0, 2, 4, 6, 8].map((i) => [S[i], S[i + 1]]);
  return (
    <div className="ts" style={sheet(4400, 1700, PLUM, CREAM)}>
      <div style={{ position: "absolute", left: 90, top: 90, width: 560 }}>
        <h2 style={h(170)}>{g.name}</h2>
        <p className="serif" style={{ fontSize: 44, lineHeight: 1.12, marginTop: 40 }}>{g.line}</p>
      </div>
      <div style={{ position: "absolute", left: 760, top: 90, ...row, gap: 60, alignItems: "flex-start" }}>
        {pairs.map((p, k) => (
          <div key={k} style={{ width: 660, height: 1520, borderRadius: 70, background: NIGHT, padding: "90px 40px 40px", marginTop: k % 2 ? 0 : 0 }}>
            {p.map((s) => (
              <div key={s.t} style={{ marginBottom: 50 }}>
                <Fit w={580} r={22}>
                  {s.fig}
                </Fit>
                <div style={{ fontSize: 46, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 26 }}>{s.t}</div>
                <p style={{ fontSize: 23, lineHeight: 1.4, marginTop: 12, color: SOFT_D }}>{s.note}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// 9 · CHAT — the guideline as questions and answers. A teammate asks; the mark, as an avatar, answers with a figure.
function Chat(g: G) {
  const S = sections(g);
  const avatar = (s: number) => (
    <div style={{ width: s, height: s, borderRadius: s, background: PLUM, display: "grid", placeItems: "center", flex: "none" }}>
      <Bare size={s * 0.58}>{g.mark}</Bare>
    </div>
  );
  return (
    <div className="ts" style={sheet(1600, 8700, NIGHT, CREAM)}>
      <div style={{ ...row, gap: 30, padding: "60px 70px", background: SURFACE }}>
        {avatar(130)}
        <div>
          <div style={{ fontSize: 60, fontWeight: 600, letterSpacing: "-0.03em" }}>{g.name}</div>
          <div style={{ fontSize: 24, color: SOFT_D, marginTop: 4 }}>Logo guidelines, asked and answered</div>
        </div>
      </div>
      <div style={{ padding: "50px 70px", display: "grid", gap: 44 }}>
        {S.map((s) => (
          <div key={s.t} style={{ display: "grid", gap: 22 }}>
            <div style={{ justifySelf: "end", background: g.accent, color: INK, borderRadius: 34, padding: "20px 32px", fontSize: 30 }}>{s.q}</div>
            <div style={{ ...row, alignItems: "flex-start", gap: 22 }}>
              {avatar(72)}
              <div style={{ background: SURFACE, borderRadius: 34, padding: 26, width: 900 }}>
                <p style={{ fontSize: 26, lineHeight: 1.4, marginBottom: 22 }}>{s.note}</p>
                <Fit w={848} r={18}>
                  {s.fig}
                </Fit>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 10 · ZINE — ten small pages, each a different colour, set in very large type, to be printed, folded and stapled.
function Zine(g: G) {
  const S = sections(g);
  const grounds: [string, string][] = [
    [g.accent, INK],
    [NIGHT, CREAM],
    [WHITE, INK],
    [PLUM, CREAM],
    [CREAM, INK],
  ];
  return (
    <div className="ts" style={{ ...sheet(4040, 2420, GREY, INK), display: "grid", gridTemplateColumns: "repeat(5, 760px)", gap: 40, padding: 40, alignContent: "start" }}>
      {S.map((s, i) => {
        const [bg, fg] = grounds[(i + (i > 4 ? 2 : 0)) % 5];
        return (
          <div key={s.t} style={{ height: 1150, background: bg, color: fg, padding: 44, display: "grid", alignContent: "space-between" }}>
            <h3 style={h(i === 0 ? 150 : 124, { lineHeight: 0.9 })}>{i === 0 ? g.name : s.t}</h3>
            <div>
              <Fit w={672}>{s.fig}</Fit>
              <p style={{ fontSize: 25, lineHeight: 1.35, marginTop: 22, height: 210, overflow: "hidden" }}>{s.note}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// 11 · DESIGN FILE — the guideline as frames on a canvas, each with its name above it, the way a design file is laid out.
function DesignFile(g: G) {
  const S = sections(g);
  const spots: [number, number, number][] = [
    [120, 330, 1100],
    [1300, 330, 720],
    [2100, 330, 720],
    [2900, 330, 900],
    [120, 1150, 720],
    [920, 1150, 1100],
    [2100, 1150, 900],
    [3080, 1150, 720],
    [120, 1990, 900],
    [1100, 1990, 900],
  ];
  const dots = `radial-gradient(#3A3A3A 1.5px, rgba(0,0,0,0) 1.7px) 0 0 / 36px 36px, #161616`;
  return (
    <div className="ts" style={sheet(3920, 2640, dots, CREAM)}>
      <h2 style={h(150, { position: "absolute", left: 120, top: 80 })}>{g.name}</h2>
      {S.map((s, i) => {
        const [x, y, w] = spots[i];
        return (
          <div key={s.t} style={{ position: "absolute", left: x, top: y }}>
            <div style={{ fontSize: 20, color: i === 0 ? g.accent : SOFT_D, marginBottom: 10 }}>
              {g.name} / {s.t}
            </div>
            <div style={{ outline: i === 0 ? `4px solid ${g.accent}` : undefined }}>
              <Fit w={w}>{s.fig}</Fit>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 2100, top: 1990, width: 1700, background: SURFACE, padding: 40 }}>
        {S.slice(4, 9).map((s) => (
          <p key={s.t} style={{ fontSize: 22, lineHeight: 1.4, marginBottom: 12 }}>
            <b style={{ fontWeight: 650, color: g.accent }}>{s.t}. </b>
            {s.note}
          </p>
        ))}
      </div>
    </div>
  );
}

// 12 · README — the guideline written for developers: headings, short paragraphs, and the usage as code.
function Readme(g: G) {
  const S = sections(g);
  const code = [`<Logo mark="${g.name}" ground="light" />`, `<Logo mark="${g.name}" ground="dark" />`, `<Logo mark="${g.name}" symbolOnly />`, `grid: 100 units`, `clearSpace: "1x"  // x = ${g.unit}`, `grounds: ["light", "dark", "accent", "plum"]`, `<Logo mark="${g.name}" ink="black" />`, `// ${g.never}`, `minSize: { screen: "16px", print: "8mm" }`, `merch: "full colour on black, one colour elsewhere"`];
  return (
    <div className="ts" style={sheet(1900, 10100, NIGHT, CREAM)}>
      <div style={{ padding: "80px 100px" }}>
        <div style={{ ...row, gap: 30 }}>
          {g.icon(110)}
          <h2 style={{ ...h(120), ...mono, letterSpacing: "-0.04em" }}>
            <span style={{ color: g.accent }}># </span>
            {g.name}
          </h2>
        </div>
        {S.map((s, i) => (
          <div key={s.t} style={{ marginTop: 90 }}>
            <h3 style={{ ...mono, margin: 0, fontSize: 50, fontWeight: 500 }}>
              <span style={{ color: g.accent }}>## </span>
              {s.t}
            </h3>
            <p style={{ fontSize: 27, lineHeight: 1.45, margin: "22px 0", maxWidth: 1300, color: SOFT_D }}>{s.note}</p>
            <pre style={{ ...mono, margin: "0 0 26px", background: SURFACE, padding: "22px 28px", fontSize: 24, whiteSpace: "pre-wrap" }}>{code[i]}</pre>
            <Fit w={1000}>{s.fig}</Fit>
          </div>
        ))}
      </div>
    </div>
  );
}

// 13 · CHEAT SHEET — everything on one printed page, dense, for the wall beside a desk.
function CheatSheet(g: G) {
  const S = sections(g);
  return (
    <div className="ts" style={sheet(2400, 2900, GREY, INK)}>
      <div style={{ position: "absolute", left: 110, top: 110, width: 2180, height: 2680, background: WHITE, padding: 80 }}>
        <div style={{ ...row, justifyContent: "space-between", alignItems: "flex-end" }}>
          <h2 style={h(230)}>{g.name}</h2>
          {lockL(g, 130)}
        </div>
        <p className="serif" style={{ fontSize: 46, lineHeight: 1.12, margin: "40px 0 60px", maxWidth: 1500 }}>{g.line}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "50px 40px" }}>
          {S.slice(1).map((s) => (
            <div key={s.t}>
              <Fit w={646}>{s.fig}</Fit>
              <div style={{ fontSize: 32, fontWeight: 650, marginTop: 16 }}>{s.t}</div>
              <p style={{ fontSize: 19, lineHeight: 1.4, marginTop: 6, color: SOFT_L, height: 135, overflow: "hidden" }}>{s.note}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 50, background: g.accent, padding: "34px 40px", fontSize: 40, fontWeight: 600, letterSpacing: "-0.02em" }}>{g.never}</div>
      </div>
    </div>
  );
}

// 14 · TIMELINE — the guideline down one line, a node for each fact, like the history of a branch.
function Timeline(g: G) {
  const S = sections(g);
  return (
    <div className="ts" style={sheet(2200, 6900, NIGHT, CREAM)}>
      <div style={{ ...row, gap: 40, padding: "90px 110px 70px" }}>
        {g.icon(170)}
        <h2 style={h(230)}>{g.name}</h2>
      </div>
      <div style={{ position: "absolute", left: 186, top: 400, width: 10, height: 6300, background: CREAM }} />
      <div style={{ paddingLeft: 110 }}>
        {S.map((s, i) => (
          <div key={s.t} style={{ ...row, alignItems: "flex-start", gap: 70, height: 630 }}>
            <div style={{ width: 162, height: 162, borderRadius: 162, background: i % 2 ? CREAM : g.accent, display: "grid", placeItems: "center", flex: "none", position: "relative" }}>
              <div style={{ width: 66, height: 66, borderRadius: 66, background: NIGHT }} />
            </div>
            <div style={{ width: 760 }}>
              <h3 style={h(96)}>{s.t}</h3>
              <p style={{ fontSize: 26, lineHeight: 1.4, marginTop: 22, color: SOFT_D }}>{s.note}</p>
            </div>
            <Fit w={900}>{s.fig}</Fit>
          </div>
        ))}
      </div>
    </div>
  );
}

// 15 · SPLIT SCREEN — two columns of full-bleed panes, light on the left and dark on the right, one a step lower.
function SplitScreen(g: G) {
  const S = sections(g);
  const pane = (s: Sec, dark: boolean) => (
    <div key={s.t} style={{ height: 865, background: dark ? NIGHT : CREAM, color: dark ? CREAM : INK }}>
      <Fit w={1500}>{s.fig}</Fit>
    </div>
  );
  const text = (s: Sec, dark: boolean) => (
    <div key={s.t + "t"} style={{ height: 300, background: dark ? SURFACE : WHITE, color: dark ? CREAM : INK, padding: "44px 60px" }}>
      <div style={{ fontSize: 56, fontWeight: 600, letterSpacing: "-0.03em" }}>{s.t}</div>
      <p style={{ fontSize: 24, lineHeight: 1.4, marginTop: 12, maxWidth: 1200, opacity: 0.75 }}>{s.note}</p>
    </div>
  );
  const col = (items: Sec[], dark: boolean) => items.flatMap((s) => [pane(s, dark), text(s, dark)]);
  return (
    <div className="ts" style={sheet(3000, 6330, DUSK, CREAM)}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1500 }}>
        <div style={{ height: 320, background: g.accent, color: INK, padding: "60px", ...row }}>
          <h2 style={h(200)}>{g.name}</h2>
        </div>
        {col([S[0], S[2], S[4], S[6], S[8]], false)}
      </div>
      <div style={{ position: "absolute", left: 1500, top: 180, width: 1500 }}>{col([S[1], S[3], S[5], S[7], S[9]], true)}</div>
    </div>
  );
}

// 16 · APP WINDOW — the guideline inside the app: sections down the side, figures in the middle, measurements on the right.
function AppWindow(g: G) {
  const S = sections(g);
  const spec: [string, string][] = [
    ["Clear space", `1x on every side. x is ${g.unit}.`],
    ["Minimum", "16 px on screen, 8 mm in print"],
    ["Grounds", "Light, dark, accent, plum"],
    ["One colour", "Black or white"],
    ["Never", g.never],
  ];
  return (
    <div className="ts" style={sheet(3500, 2300, PLUM, CREAM)}>
      <div style={{ position: "absolute", left: 90, top: 90, width: 3320, height: 2120, background: "#161616", borderRadius: 26, overflow: "hidden" }}>
        <div style={{ height: 76, background: RAISED, ...row, gap: 14, padding: "0 30px", fontSize: 24 }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: 18, height: 18, borderRadius: 18, background: SOFT_L }} />
          ))}
          <span style={{ marginLeft: 26 }}>
            Tempo, {g.name}, logo guidelines
          </span>
        </div>
        <div style={{ position: "absolute", left: 0, top: 76, width: 400, bottom: 0, background: SURFACE, padding: 40 }}>
          {g.icon(120)}
          <div style={{ display: "grid", gap: 8, marginTop: 50, fontSize: 26 }}>
            {S.map((s, i) => (
              <span key={s.t} style={{ padding: "14px 18px", borderRadius: 12, background: i === 0 ? g.accent : undefined, color: i === 0 ? INK : CREAM }}>
                {s.t}
              </span>
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", left: 450, top: 126, display: "grid", gridTemplateColumns: "repeat(3, 740px)", gap: "44px 40px" }}>
          {S.slice(0, 9).map((s) => (
            <div key={s.t}>
              <Fit w={740} r={14}>
                {s.fig}
              </Fit>
              <div style={{ fontSize: 30, fontWeight: 600, marginTop: 16 }}>{s.t}</div>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", right: 0, top: 76, width: 520, bottom: 0, background: SURFACE, padding: 44 }}>
          <div style={{ fontSize: 34, fontWeight: 600 }}>Measurements</div>
          {spec.map(([k, v]) => (
            <div key={k} style={{ marginTop: 34 }}>
              <div style={{ fontSize: 22, color: g.accent }}>{k}</div>
              <div style={{ fontSize: 26, lineHeight: 1.35, marginTop: 6 }}>{v}</div>
            </div>
          ))}
          <div style={{ marginTop: 50 }}>
            <Fit w={432} r={14}>
              {S[9].fig}
            </Fit>
            <div style={{ fontSize: 26, marginTop: 14 }}>{S[9].t}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 17 · TABS — a browser with a tab for every fact. The first tab is open and large; the rest are shown as their pages.
function TabsWindow(g: G) {
  const S = sections(g);
  return (
    <div className="ts" style={sheet(3800, 2000, CREAM, INK)}>
      <div style={{ position: "absolute", left: 80, top: 80, width: 3640, height: 1920, background: WHITE, borderRadius: "24px 24px 0 0", overflow: "hidden" }}>
        <div style={{ height: 96, background: GREY, ...row, alignItems: "flex-end", gap: 8, padding: "0 30px" }}>
          {S.map((s, i) => (
            <div key={s.t} style={{ height: 70, padding: "0 30px", ...row, fontSize: 25, borderRadius: "16px 16px 0 0", background: i === 0 ? WHITE : undefined, color: i === 0 ? INK : SOFT_L, fontWeight: i === 0 ? 650 : 400 }}>
              {s.t}
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 70, top: 170, width: 1500 }}>
          <h2 style={h(240)}>{g.name}</h2>
          <p className="serif" style={{ fontSize: 60, lineHeight: 1.08, margin: "40px 0" }}>{g.line}</p>
          <Fit w={1500}>{S[0].fig}</Fit>
          <p style={{ fontSize: 28, lineHeight: 1.4, marginTop: 30, color: SOFT_L, maxWidth: 1200 }}>{cap(g.why)}</p>
        </div>
        <div style={{ position: "absolute", left: 1680, top: 170, display: "grid", gridTemplateColumns: "repeat(3, 620px)", gap: "36px 30px" }}>
          {S.slice(1).map((s) => (
            <div key={s.t}>
              <Fit w={620}>{s.fig}</Fit>
              <div style={{ fontSize: 28, fontWeight: 650, marginTop: 14 }}>{s.t}</div>
              <p style={{ fontSize: 18, lineHeight: 1.4, marginTop: 6, color: SOFT_L, height: 104, overflow: "hidden" }}>{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 18 · MOSAIC — square tiles, like pixels: a figure in some, one large word in others.
function Mosaic(g: G) {
  const S = sections(g);
  const T = 660;
  const words: [string, string, string][] = [
    [g.name, g.accent, INK],
    ["1x", PLUM, CREAM],
    ["16 px", CREAM, INK],
    ["Never", NIGHT, CREAM],
    ["Tempo", g.accentDeep, CREAM],
  ];
  const order: (number | string)[] = ["w0", 0, 1, "w1", 2, 3, 4, "w2", 5, 6, "w3", 7, 8, 9, "w4"];
  return (
    <div className="ts" style={{ ...sheet(T * 5, T * 3, NIGHT, CREAM), display: "grid", gridTemplateColumns: `repeat(5, ${T}px)` }}>
      {order.map((o, k) => {
        if (typeof o === "string") {
          const [w, bg, fg] = words[Number(o.slice(1))];
          return (
            <div key={k} style={{ height: T, background: bg, color: fg, padding: 44, display: "grid", alignContent: "end" }}>
              <div style={h(w.length > 6 ? 110 : 170)}>{w}</div>
            </div>
          );
        }
        const s = S[o];
        return (
          <div key={k} style={{ height: T, background: k % 2 ? SURFACE : RAISED, padding: 40 }}>
            <Fit w={580}>{s.fig}</Fit>
            <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 22 }}>{s.t}</div>
            <p style={{ fontSize: 19, lineHeight: 1.38, marginTop: 8, color: SOFT_D, height: 132, overflow: "hidden" }}>{s.note}</p>
          </div>
        );
      })}
    </div>
  );
}

// 19 · CODE AND PREVIEW — the logo's rules as a file of settings on the left, and what each setting produces on the right.
function CodePreview(g: G) {
  const S = sections(g);
  const lines: [string, string][] = [
    ["mark", `"${g.name}"`],
    ["idea", `"${g.line}"`],
    ["clearSpace", `"1x"`],
    ["x", `"${g.unit}"`],
    ["minimum.screen", `"16px"`],
    ["minimum.print", `"8mm"`],
    ["grounds", `["light", "dark", "accent", "plum"]`],
    ["oneColour", `["black", "white"]`],
    ["never", `"${g.never}"`],
  ];
  return (
    <div className="ts" style={sheet(3500, 2300, NIGHT, CREAM)}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1150, height: 2300, background: SURFACE, padding: 70 }}>
        <div style={{ ...row, gap: 24, fontSize: 30, ...mono }}>
          {g.icon(60)}
          <span>logo.config.ts</span>
        </div>
        <pre style={{ ...mono, margin: "60px 0 0", fontSize: 30, lineHeight: 1.9, whiteSpace: "pre-wrap" }}>
          {"export default {\n"}
          {lines.map(([k, v]) => (
            <span key={k}>
              {"  "}
              <span style={{ color: g.accent }}>{k.includes(".") ? `"${k}"` : k}</span>
              {": "}
              {v}
              {",\n"}
            </span>
          ))}
          {"};"}
        </pre>
      </div>
      <div style={{ position: "absolute", left: 1230, top: 70, display: "grid", gridTemplateColumns: "repeat(3, 720px)", gap: "40px 36px" }}>
        <h2 style={h(170, { gridColumn: "span 2", alignSelf: "end" })}>{g.name}</h2>
        {S.map((s) => (
          <div key={s.t}>
            <Fit w={720}>{s.fig}</Fit>
            <div style={{ fontSize: 30, fontWeight: 600, marginTop: 14 }}>{s.t}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Format for logo n (n = 2 … 19). Logo 1 keeps the slide deck. */
export const GUIDE_FORMS: ((g: G) => ReactNode)[] = [Poster, LongPage, SpecSheet, Spread, Cards, Filmstrip, Phones, Chat, Zine, DesignFile, Readme, CheatSheet, Timeline, SplitScreen, AppWindow, TabsWindow, Mosaic, CodePreview];
/** The size of each format, in the same order, so the canvas can lay them out without overlap. */
export const GUIDE_SIZES: [number, number][] = [
  [2400, 3900],
  [1800, 10700],
  [3700, 2200],
  [3300, 2100],
  [3500, 1200],
  [10340, 1000],
  [4400, 1700],
  [1600, 8700],
  [4040, 2420],
  [3920, 2640],
  [1900, 10100],
  [2400, 2900],
  [2200, 6900],
  [3000, 6330],
  [3500, 2300],
  [3800, 2000],
  [3300, 1980],
  [3500, 2300],
];
