// NINETEEN PRESENTATION FORMATS — one per logo, so no two boards share a layout.
//
// Each format shows the mark doing one real job: a poster, a dock, a lockup, a size ladder, a browser tab, a colour
// test, a pattern, a launch window, an avatar, a sticker sheet, a construction sheet, a menu bar, a letter, a
// banner, a before-and-after, a home screen, a notification, a type-led cover, a terminal.
//
// House rules for every format, taken from the anti-slop guides the brief named:
//   flat fields of brand colour: no gradients, no glows, no shadows on things at rest;
//   no small capital labels above headings, no index numbers, no monospace outside real code;
//   no thin rules or outlined boxes: surfaces are separated by a step in tone;
//   two typefaces (Host Grotesk, Hedvig Letters Serif); a few sizes, one of them very large;
//   every word on the board is about this mark: the name, what it is, and why it fits Tempo.
import type { CSSProperties, ReactNode } from "react";
import { Wordmark } from "./brand";
import { BODY, DockStrip, tempoToday } from "./Dock";

export type FormatProps = {
  name: string;
  line: string;
  why: string;
  /** the app icon at any size */
  icon: (size: number) => ReactNode;
  /** the bare mark, drawn 40px, for dark grounds */
  mark: ReactNode;
  /** the bare mark on its construction lines, where one exists */
  heroArt?: (size: number) => ReactNode;
};

const C = {
  night: "#0E0E0E",
  surface: "#191919",
  raised: "#232323",
  cream: "#F4F1EA",
  white: "#FFFFFF",
  ink: "#0E0E0E",
  lav: "#B46CF8",
  lavDeep: "#6808C3",
  plum: "#321D43",
  dusk: "#1C1523",
  pale: "#E6CEFC",
  mus: "#FFD55F",
  softOnDark: "#BABABA",
  softOnLight: "#565656",
};

const W = 1400;
const H = 1050;
const page = (background: string, color: string): CSSProperties => ({ position: "relative", width: W, height: H, background, color, overflow: "hidden" });
const at = (left: number, top: number, extra?: CSSProperties): CSSProperties => ({ position: "absolute", left, top, ...extra });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** The bare mark at any size. It is drawn at 40px and scaled, so it stays sharp. */
function Bare({ size, children }: { size: number; children: ReactNode }) {
  return (
    <div style={{ width: size, height: size, flex: "none" }}>
      <div style={{ width: 40, height: 40, transform: `scale(${size / 40})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}

/** The three lines every board carries: the name, what the mark is, and why it fits Tempo. */
function Words({ p, size, soft, width = 560, style }: { p: FormatProps; size: number; soft: string; width?: number; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", width, ...style }}>
      <h2 style={{ margin: 0, fontSize: size, letterSpacing: "-0.055em", lineHeight: 0.92, fontWeight: 460 }}>{p.name}</h2>
      <p className="serif" style={{ fontSize: Math.max(24, Math.round(size * 0.3)), lineHeight: 1.18, marginTop: Math.round(size * 0.22) }}>
        {p.line}
      </p>
      <p style={{ fontSize: 18, lineHeight: 1.45, marginTop: 14, color: soft, maxWidth: 470 }}>{cap(p.why)}</p>
    </div>
  );
}

// 1 · POSTER — the icon very large on cream, the name set as large as the sheet allows.
function Poster(p: FormatProps) {
  return (
    <div className="ts" style={page(C.cream, C.ink)}>
      <div style={at(90, 90)}>{p.icon(450)}</div>
      <p className="serif" style={at(690, 96, { width: 600, fontSize: 44, lineHeight: 1.14 })}>{p.line}</p>
      <p style={at(690, 330, { width: 470, fontSize: 19, lineHeight: 1.45, color: C.softOnLight })}>{cap(p.why)}</p>
      <h2 style={at(82, 650, { margin: 0, fontSize: 300, letterSpacing: "-0.065em", lineHeight: 1, fontWeight: 460 })}>{p.name}</h2>
    </div>
  );
}

// 2 · DOCK — the whole board is a desktop; the icon sits in a full-size dock among real neighbours.
function Dock(p: FormatProps) {
  return (
    <div className="ts" style={page(C.dusk, C.cream)}>
      <Words p={p} size={104} soft={C.softOnDark} style={{ left: 90, top: 90 }} width={640} />
      <div style={at(0, 700, { width: W, display: "grid", placeItems: "center" })}>
        <DockStrip icon={p.icon} size={90} />
      </div>
    </div>
  );
}

// 3 · LOCKUP — symbol and wordmark together, once on dark and once on light, at reading size.
function Lockup(p: FormatProps) {
  const row: CSSProperties = { display: "flex", alignItems: "center", gap: 40 };
  return (
    <div className="ts" style={page(C.night, C.cream)}>
      <div style={at(0, 0, { width: W, height: 420, display: "grid", placeItems: "center" })}>
        <div style={row}>
          <Bare size={150}>{p.mark}</Bare>
          <Wordmark h={104} fg={C.cream} />
        </div>
      </div>
      <div style={at(0, 420, { width: W, height: 630, background: C.cream, color: C.ink })}>
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: 330, display: "grid", placeItems: "center" }}>
          <div style={row}>
            {p.icon(150)}
            <Wordmark h={104} fg={C.ink} />
          </div>
        </div>
        <h2 style={{ position: "absolute", left: 90, top: 380, margin: 0, fontSize: 120, letterSpacing: "-0.055em", lineHeight: 0.92, fontWeight: 460 }}>{p.name}</h2>
        <p className="serif" style={{ position: "absolute", left: 620, top: 388, width: 620, fontSize: 34, lineHeight: 1.16 }}>
          {p.line}
        </p>
        <p style={{ position: "absolute", left: 620, top: 500, width: 470, fontSize: 18, lineHeight: 1.45, color: C.softOnLight }}>{cap(p.why)}</p>
      </div>
    </div>
  );
}

// 4 · LADDER — the icon at six sizes on one baseline, from a splash screen down to a favicon.
function Ladder(p: FormatProps) {
  const sizes = [360, 180, 96, 64, 32, 16];
  return (
    <div className="ts" style={page(C.surface, C.cream)}>
      <Words p={p} size={100} soft={C.softOnDark} style={{ left: 90, top: 84 }} width={900} />
      <div style={at(90, 0, { height: 930, display: "flex", alignItems: "flex-end", gap: 60 })}>
        {sizes.map((s) => (
          <div key={s} style={{ display: "grid", justifyItems: "center", gap: 18 }}>
            {p.icon(s)}
            <span style={{ fontSize: 17, color: C.softOnDark }}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 5 · BROWSER — the mark as a favicon in a tab, with the page it belongs to underneath.
function Browser(p: FormatProps) {
  return (
    <div className="ts" style={page(C.cream, C.cream)}>
      <div style={at(90, 90, { width: 1220, height: 960, background: C.night, borderRadius: "14px 14px 0 0", overflow: "hidden" })}>
        <div style={{ height: 56, background: C.raised, display: "flex", alignItems: "flex-end", gap: 10, padding: "0 20px" }}>
          <div style={{ display: "flex", gap: 9, alignSelf: "center", marginRight: 14 }}>
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ width: 13, height: 13, borderRadius: 13, background: "#565656" }} />
            ))}
          </div>
          <div style={{ height: 42, width: 250, background: C.night, borderRadius: "10px 10px 0 0", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", fontSize: 15 }}>
            {p.icon(18)}
            <span>Tempo</span>
          </div>
          <div style={{ height: 42, width: 190, display: "flex", alignItems: "center", padding: "0 14px", fontSize: 15, color: C.softOnDark }}>New tab</div>
        </div>
        <div style={{ height: 54, display: "flex", alignItems: "center", padding: "0 20px" }}>
          <div style={{ flex: 1, height: 34, borderRadius: 34, background: C.surface, display: "flex", alignItems: "center", padding: "0 18px", fontSize: 15, color: C.softOnDark }}>tempo.new</div>
        </div>
        <div style={{ position: "relative", height: 850 }}>
          <Words p={p} size={150} soft={C.softOnDark} style={{ left: 70, top: 90 }} width={720} />
          <div style={{ position: "absolute", right: 90, top: 110 }}>{p.icon(300)}</div>
        </div>
      </div>
    </div>
  );
}

// 6 · GROUNDS — the same icon on six brand colours, to show it holds on every one.
function Grounds(p: FormatProps) {
  const fields = [C.night, C.raised, C.cream, C.lav, C.mus, C.plum];
  const w = W / fields.length;
  return (
    <div className="ts" style={page(C.night, C.cream)}>
      {fields.map((f, i) => (
        <div key={f} style={at(i * w, 0, { width: w + 1, height: 640, background: f, display: "grid", placeItems: "center" })}>
          {p.icon(140)}
        </div>
      ))}
      <h2 style={at(90, 716, { margin: 0, fontSize: 130, letterSpacing: "-0.055em", lineHeight: 0.92, fontWeight: 460 })}>{p.name}</h2>
      <p className="serif" style={at(720, 724, { width: 600, fontSize: 36, lineHeight: 1.16 })}>
        {p.line}
      </p>
      <p style={at(720, 880, { width: 480, fontSize: 18, lineHeight: 1.45, color: C.softOnDark })}>{cap(p.why)}</p>
    </div>
  );
}

// 7 · PATTERN — the mark repeated as a field, the way it would run on packaging or a wallpaper.
function Pattern(p: FormatProps) {
  const cells: [number, number][] = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 7; c++) cells.push([c * 136 + (r % 2 ? 68 : 0) - 30, r * 136 - 24]);
  return (
    <div className="ts" style={page(C.surface, C.cream)}>
      <div style={at(0, 0, { width: 820, height: H, background: C.night, overflow: "hidden" })}>
        {cells.map(([x, y]) => (
          <div key={`${x}-${y}`} style={{ position: "absolute", left: x, top: y }}>
            <Bare size={92}>{p.mark}</Bare>
          </div>
        ))}
      </div>
      <Words p={p} size={96} soft={C.softOnDark} style={{ left: 890, top: 100 }} width={430} />
      <div style={at(890, 790)}>{p.icon(150)}</div>
    </div>
  );
}

// 8 · LAUNCH — the window the app opens with: the icon, the wordmark, and a loading bar.
function Launch(p: FormatProps) {
  return (
    <div className="ts" style={page(C.plum, C.cream)}>
      <div style={at(110, 110, { width: 700, height: 830, background: C.night, borderRadius: 18, display: "grid", justifyItems: "center", alignContent: "center", gap: 44 })}>
        {p.icon(220)}
        <Wordmark h={52} fg={C.cream} />
        <div style={{ width: 260, height: 6, borderRadius: 6, background: C.raised }}>
          <div style={{ width: "42%", height: 6, borderRadius: 6, background: C.lav }} />
        </div>
      </div>
      <Words p={p} size={104} soft={C.pale} style={{ left: 890, top: 110 }} width={430} />
    </div>
  );
}

// 9 · AVATAR — the mark in a circle, as it appears beside a message.
function Avatar(p: FormatProps) {
  const lines = [p.line, cap(p.why)];
  return (
    <div className="ts" style={page(C.night, C.cream)}>
      <div style={at(90, 90, { width: 400, height: 400, borderRadius: 400, background: C.plum, display: "grid", placeItems: "center" })}>
        <Bare size={230}>{p.mark}</Bare>
      </div>
      <div style={at(600, 110, { width: 700, display: "grid", gap: 30 })}>
        {lines.map((t) => (
          <div key={t} style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
            <div style={{ width: 64, height: 64, borderRadius: 64, background: C.plum, display: "grid", placeItems: "center", flex: "none" }}>
              <Bare size={36}>{p.mark}</Bare>
            </div>
            <div>
              <div style={{ fontSize: 19, fontWeight: 600 }}>Tempo</div>
              <div style={{ marginTop: 8, background: C.surface, borderRadius: 16, padding: "16px 20px", fontSize: 20, lineHeight: 1.4, maxWidth: 560 }}>{t}</div>
            </div>
          </div>
        ))}
      </div>
      <h2 style={at(82, 690, { margin: 0, fontSize: 280, letterSpacing: "-0.065em", lineHeight: 1, fontWeight: 460 })}>{p.name}</h2>
    </div>
  );
}

// 10 · STICKERS — a sheet of the icon at odd angles, on the brand's mustard.
function Stickers(p: FormatProps) {
  const set: [number, number, number, number][] = [
    [100, 90, 300, -9],
    [470, 60, 190, 7],
    [730, 110, 360, -4],
    [1150, 70, 170, 12],
    [420, 320, 230, 15],
    [1130, 330, 200, -13],
  ];
  return (
    <div className="ts" style={page(C.mus, C.ink)}>
      {set.map(([x, y, s, r]) => (
        <div key={`${x}-${y}`} style={at(x, y, { transform: `rotate(${r}deg)` })}>
          {p.icon(s)}
        </div>
      ))}
      <h2 style={at(84, 640, { margin: 0, fontSize: 200, letterSpacing: "-0.06em", lineHeight: 1, fontWeight: 460 })}>{p.name}</h2>
      <p className="serif" style={at(92, 870, { width: 620, fontSize: 34, lineHeight: 1.16 })}>
        {p.line}
      </p>
      <p style={at(800, 878, { width: 480, fontSize: 18, lineHeight: 1.45 })}>{cap(p.why)}</p>
    </div>
  );
}

// 11 · CONSTRUCTION — the bare mark on the lines it was built on, very large, with the icon it becomes.
function Construction(p: FormatProps) {
  return (
    <div className="ts" style={page(C.night, C.cream)}>
      <div style={at(0, 0, { width: 800, height: H, background: C.surface, display: "grid", placeItems: "center", overflow: "hidden" })}>{p.heroArt ? p.heroArt(600) : p.icon(480)}</div>
      <Words p={p} size={100} soft={C.softOnDark} style={{ left: 880, top: 100 }} width={440} />
      <div style={at(880, 780, { display: "flex", alignItems: "flex-end", gap: 18 })}>
        {[150, 72, 32].map((s) => (
          <div key={s}>{p.icon(s)}</div>
        ))}
      </div>
    </div>
  );
}

// 12 · MENU BAR — the mark at its smallest working size, in the menu bar, with the app menu open.
function MenuBar(p: FormatProps) {
  const items = ["About Tempo", "Settings…", "Hide Tempo", "Quit Tempo"];
  return (
    <div className="ts" style={page(C.cream, C.ink)}>
      <div style={at(0, 0, { width: W, height: 60, background: C.night, color: C.cream, display: "flex", alignItems: "center", gap: 30, padding: "0 30px", fontSize: 18 })}>
        <Bare size={26}>{p.mark}</Bare>
        <b style={{ fontWeight: 650 }}>Tempo</b>
        {["File", "Edit", "View", "Window", "Help"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div style={at(74, 60, { width: 300, background: C.surface, color: C.cream, borderRadius: "0 0 12px 12px", padding: "10px 0" })}>
        {items.map((m, i) => (
          <div key={m} style={{ padding: "12px 22px", fontSize: 18, background: i === 0 ? C.lavDeep : undefined }}>
            {m}
          </div>
        ))}
      </div>
      <div style={at(880, 170)}>{p.icon(400)}</div>
      <Words p={p} size={150} soft={C.softOnLight} style={{ left: 86, top: 560 }} width={760} />
    </div>
  );
}

// 13 · LETTER — the lockup at the head of a sheet of paper, with the case for the mark as the letter.
function Letter(p: FormatProps) {
  return (
    <div className="ts" style={page(C.pale, C.ink)}>
      <div style={at(300, 90, { width: 800, height: 960, background: C.white, padding: "70px 80px" })}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {p.icon(56)}
          <Wordmark h={36} fg={C.ink} />
        </div>
        <h2 style={{ margin: "120px 0 0", fontSize: 96, letterSpacing: "-0.055em", lineHeight: 0.92, fontWeight: 460 }}>{p.name}</h2>
        <p className="serif" style={{ fontSize: 34, lineHeight: 1.2, marginTop: 40 }}>
          {p.line}
        </p>
        <p style={{ fontSize: 20, lineHeight: 1.5, marginTop: 28, maxWidth: 560 }}>{cap(p.why)}</p>
        <p style={{ fontSize: 20, lineHeight: 1.5, marginTop: 28, color: C.softOnLight }}>Tempo</p>
      </div>
    </div>
  );
}

// 14 · BANNER — the mark alone on a tall hanging banner, the way it would stand at an event.
function Banner(p: FormatProps) {
  return (
    <div className="ts" style={page(C.surface, C.cream)}>
      <div style={at(130, 0, { width: 400, height: 900, background: C.lavDeep, display: "grid", justifyItems: "center", alignContent: "space-between", padding: "250px 0 70px" })}>
        <Bare size={260}>{p.mark}</Bare>
        <Wordmark h={46} fg={C.cream} />
      </div>
      <Words p={p} size={130} soft={C.softOnDark} style={{ left: 660, top: 110 }} width={640} />
      <div style={at(660, 790)}>{p.icon(150)}</div>
    </div>
  );
}

// 15 · BEFORE AND AFTER — today's icon beside this one, at the same size, to judge the change.
function BeforeAfter(p: FormatProps) {
  const S = 320;
  const cell = (label: string, child: ReactNode, bg: string, left: number) => (
    <div style={at(left, 0, { width: W / 2, height: 620, background: bg, display: "grid", justifyItems: "center", alignContent: "center", gap: 30 })}>
      <div style={{ width: S, height: S, display: "grid", placeItems: "center" }}>{child}</div>
      <span style={{ fontSize: 22 }}>{label}</span>
    </div>
  );
  return (
    <div className="ts" style={page(C.cream, C.ink)}>
      {cell("Today", <img src={tempoToday} alt="" width={S} height={S} style={{ display: "block" }} />, C.white, 0)}
      {cell(p.name, p.icon(S * BODY), C.pale, W / 2)}
      <h2 style={at(86, 690, { margin: 0, fontSize: 150, letterSpacing: "-0.055em", lineHeight: 0.92, fontWeight: 460 })}>{p.name}</h2>
      <p className="serif" style={at(720, 700, { width: 600, fontSize: 36, lineHeight: 1.16 })}>
        {p.line}
      </p>
      <p style={at(720, 860, { width: 480, fontSize: 18, lineHeight: 1.45, color: C.softOnLight })}>{cap(p.why)}</p>
    </div>
  );
}

// 16 · HOME SCREEN — the icon in a grid of other apps, where it has to be found at a glance.
function HomeScreen(p: FormatProps) {
  const S = 150;
  const G = 52;
  return (
    <div className="ts" style={page(C.dusk, C.cream)}>
      {Array.from({ length: 16 }, (_, i) => {
        const x = 90 + (i % 4) * (S + G);
        const y = 90 + Math.floor(i / 4) * (S + G + 40);
        const ours = i === 5;
        return (
          <div key={i} style={at(x, y, { display: "grid", justifyItems: "center", gap: 14 })}>
            {ours ? p.icon(S) : <div style={{ width: S, height: S, borderRadius: S * 0.225, background: C.plum }} />}
            <span style={{ fontSize: 18, height: 22 }}>{ours ? "Tempo" : ""}</span>
          </div>
        );
      })}
      <Words p={p} size={76} soft={C.softOnDark} style={{ left: 900, top: 90 }} width={440} />
    </div>
  );
}

// 17 · NOTIFICATION — the icon at notification size, with the two things there are to say about it.
function Notification(p: FormatProps) {
  const notes: [string, string][] = [
    ["now", p.line],
    ["1 min ago", cap(p.why)],
  ];
  return (
    <div className="ts" style={page(C.cream, C.ink)}>
      <div style={at(90, 90, { width: 640, display: "grid", gap: 18 })}>
        {notes.map(([when, text]) => (
          <div key={when} style={{ background: C.night, color: C.cream, borderRadius: 20, padding: 22, display: "flex", gap: 18 }}>
            {p.icon(56)}
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18 }}>
                <b style={{ fontWeight: 650 }}>Tempo</b>
                <span style={{ color: C.softOnDark }}>{when}</span>
              </div>
              <div style={{ fontSize: 19, lineHeight: 1.4, marginTop: 6 }}>{text}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={at(880, 90)}>{p.icon(430)}</div>
      <h2 style={at(82, 700, { margin: 0, fontSize: 270, letterSpacing: "-0.065em", lineHeight: 1, fontWeight: 460 })}>{p.name}</h2>
    </div>
  );
}

// 18 · COVER — type first: the name fills a lavender field, and the icon sits in it like a stamp.
function Cover(p: FormatProps) {
  return (
    <div className="ts" style={page(C.lav, C.ink)}>
      <h2 style={at(74, 40, { margin: 0, fontSize: 330, letterSpacing: "-0.07em", lineHeight: 1, fontWeight: 460 })}>{p.name}</h2>
      <div style={at(90, 470)}>{p.icon(320)}</div>
      <p className="serif" style={at(520, 480, { width: 760, fontSize: 56, lineHeight: 1.1 })}>
        {p.line}
      </p>
      <p style={at(520, 760, { width: 520, fontSize: 21, lineHeight: 1.45 })}>{cap(p.why)}</p>
    </div>
  );
}

// 19 · TERMINAL — the icon on a terminal window, where the people who build with Tempo spend their day.
function Terminal(p: FormatProps) {
  return (
    <div className="ts" style={page(C.night, C.cream)}>
      <div style={at(90, 90, { width: 820, height: 560, background: C.surface, borderRadius: 14, overflow: "hidden" })}>
        <div style={{ height: 52, background: C.raised, display: "flex", alignItems: "center", gap: 12, padding: "0 18px", fontSize: 16 }}>
          {p.icon(24)}
          <span>tempo</span>
        </div>
        <pre className="mono" style={{ margin: 0, padding: "28px 30px", fontSize: 20, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
          <span style={{ color: C.lav }}>$</span> tempo open{"\n"}
          {"  "}
          {p.name}
          {"\n"}
          {"  "}
          {p.line}
          {"\n\n"}
          <span style={{ color: C.lav }}>$</span> _
        </pre>
      </div>
      <div style={at(990, 90)}>{p.icon(320)}</div>
      <h2 style={at(84, 720, { margin: 0, fontSize: 210, letterSpacing: "-0.06em", lineHeight: 1, fontWeight: 460 })}>{p.name}</h2>
      <p style={at(990, 470, { width: 330, fontSize: 18, lineHeight: 1.45, color: C.softOnDark })}>{cap(p.why)}</p>
    </div>
  );
}

/** Format n belongs to logo n. */
export const FORMATS: ((p: FormatProps) => ReactNode)[] = [
  Poster,
  Dock,
  Lockup,
  Ladder,
  Browser,
  Grounds,
  Pattern,
  Launch,
  Avatar,
  Stickers,
  Construction,
  MenuBar,
  Letter,
  Banner,
  BeforeAfter,
  HomeScreen,
  Notification,
  Cover,
  Terminal,
];
