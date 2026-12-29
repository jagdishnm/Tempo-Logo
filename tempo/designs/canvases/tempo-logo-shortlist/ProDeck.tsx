// THE GUIDELINES DECK — built to the standard of the People Ventures reference: a disciplined set of slides in two
// sections (Brand signature, Brand collaterals), each slide with the same quiet chrome: a two-line title at the top
// left, a page number at the top right, the version at the bottom left and the section at the bottom right. Light
// slides carry the rules; full-colour slides show the logo in use.
//
// The system is the same for every logo, as it is in a real guidelines document. What belongs to each logo is its
// colour pair (a deep field and an accent), its story, its clear-space unit, its own "never" rule, the object on
// its showcase slide, the word on its sign, and its three pieces of merchandise.
import type { CSSProperties, ReactNode } from "react";
import { Wordmark } from "./brand";
import { MERCH, MerchItem, merchFor } from "./Merch";

export type DeckProps = {
  n: number;
  name: string;
  line: string;
  why: string;
  icon: (size: number) => ReactNode;
  mark: ReactNode;
  heroArt?: (size: number) => ReactNode;
  unit: string;
  never: string;
};

const INK = "#0E0E0E";
const PAPER = "#F0F0F0";
const WHITE = "#FFFFFF";
const CREAM = "#F4F1EA";
const RED = "#FF6C6F";
const FIELDS = ["#321D43", "#0E0E0E", "#4D2672", "#016997", "#1C1523", "#6808C3"];
const ACCENTS = ["#9B3BF6", "#CC5659", "#997921", "#016997", "#6808C3"];
const SIGNS = ["Entrance", "Studio", "Level 2", "Reception", "Workshop"];

const SW = 960;
const SH = 540;
const row: CSSProperties = { display: "flex", alignItems: "center" };
const fill: CSSProperties = { position: "absolute", inset: 0, display: "grid", placeItems: "center" };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function Bare({ size, filter, children }: { size: number; filter?: string; children: ReactNode }) {
  return (
    <div style={{ width: size, height: size, flex: "none", filter }}>
      <div style={{ width: 40, height: 40, transform: `scale(${size / 40})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}

export function ProDeck(p: DeckProps) {
  const { n, name, icon, mark } = p;
  const field = FIELDS[(n - 1) % FIELDS.length];
  const accent = ACCENTS[n % ACCENTS.length];

  const lockL = (h: number) => (
    <div style={{ ...row, gap: h * 0.26 }}>
      {icon(h)}
      <Wordmark h={h * 0.64} fg={INK} />
    </div>
  );
  const lockD = (h: number, filter?: string, fg = CREAM) => (
    <div style={{ ...row, gap: h * 0.26 }}>
      <Bare size={h} filter={filter}>
        {mark}
      </Bare>
      <Wordmark h={h * 0.64} fg={fg} />
    </div>
  );

  /** One slide, with the deck's chrome. `dark` slides sit on the logo's field colour. */
  const Slide = ({ t1, t2, section, dark, bg, children }: { t1: string; t2: string; section: string; dark?: boolean; bg?: string; children?: ReactNode }) => {
    const fg = dark ? CREAM : field;
    return (
      <div style={{ position: "relative", width: SW, height: SH, background: bg ?? (dark ? field : PAPER), color: dark ? CREAM : INK, overflow: "hidden", flex: "none", counterIncrement: "pg" }}>
        {children}
        <div style={{ position: "absolute", left: 36, top: 30, fontSize: 15, lineHeight: 1.02, letterSpacing: "0.01em", textTransform: "uppercase" }}>
          <div style={{ fontWeight: 700, color: fg }}>{t1}</div>
          <div className="serif" style={{ fontStyle: "italic", color: dark ? CREAM : accent, paddingLeft: 9 }}>
            {t2}
          </div>
        </div>
        <div className="pgno" style={{ position: "absolute", right: 36, top: 32, fontSize: 9, color: fg, opacity: 0.8 }} />
        <div style={{ position: "absolute", left: 36, right: 36, bottom: 24, display: "flex", justifyContent: "space-between", fontSize: 8, letterSpacing: "0.04em", textTransform: "uppercase", color: fg }}>
          <span>2026 version</span>
          <span>
            Tempo logo guidelines, {name}
            <span style={{ margin: "0 10px" }}>»</span>
            <span className="serif" style={{ fontStyle: "italic", color: dark ? CREAM : accent }}>
              {section}
            </span>
          </span>
        </div>
      </div>
    );
  };
  /** A section's opening slide: two very large words and a short paragraph. */
  const Cover = ({ t1, t2, text, contents }: { t1: string; t2: string; text: string; contents: string[] }) => {
    return (
      <div style={{ position: "relative", width: SW, height: SH, background: PAPER, color: INK, overflow: "hidden", flex: "none", counterIncrement: "pg" }}>
        <div style={{ position: "absolute", left: 36, top: 30, display: "flex", gap: 28, fontSize: 9, lineHeight: 1.5 }}>
          <span style={{ textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 700, color: field }}>Contents</span>
          <span style={{ color: accent }}>»</span>
          <span style={{ display: "grid", color: field }}>
            {contents.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </span>
        </div>
        <div style={{ position: "absolute", left: 130, top: 205, fontSize: 56, lineHeight: 0.92, letterSpacing: "-0.01em", textTransform: "uppercase" }}>
          <div style={{ fontWeight: 700, color: field }}>{t1}</div>
          <div className="serif" style={{ fontStyle: "italic", color: accent, paddingLeft: 30 }}>
            {t2}
          </div>
        </div>
        <p style={{ position: "absolute", left: 560, top: 232, width: 300, fontSize: 11, lineHeight: 1.5 }}>{text}</p>
        <div className="pgno" style={{ position: "absolute", right: 36, top: 32, fontSize: 9, color: field }} />
        <div style={{ position: "absolute", left: 36, right: 36, bottom: 24, display: "flex", justifyContent: "space-between", fontSize: 8, letterSpacing: "0.04em", textTransform: "uppercase", color: field }}>
          <span>2026 version</span>
          <span>Tempo logo guidelines, {name}</span>
        </div>
      </div>
    );
  };
  const body = (children: ReactNode, top = 110, width = 210) => <div style={{ position: "absolute", left: 36, top, width, fontSize: 10.5, lineHeight: 1.5 }}>{children}</div>;
  const bracket = (w: number, label: string) => (
    <div style={{ width: w, marginTop: 16 }}>
      <div style={{ height: 7, borderBottom: `1px solid ${INK}`, borderLeft: `1px solid ${INK}`, borderRight: `1px solid ${INK}` }} />
      <div style={{ fontSize: 7.5, textAlign: "center", marginTop: 8, letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</div>
    </div>
  );
  const gridLines = (color: string) => (
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 13 }, (_, i) => (
        <line key={`v${i}`} x1={`${(i / 12) * 100}%`} y1="0" x2={`${(i / 12) * 100}%`} y2="100%" stroke={color} strokeWidth="0.6" />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`h${i}`} x1="0" y1={`${(i / 8) * 100}%`} x2="100%" y2={`${(i / 8) * 100}%`} stroke={color} strokeWidth="0.6" />
      ))}
    </svg>
  );
  const hair = "rgba(14,14,14,.14)";
  /** Clear space drawn the way the reference draws it: the logo, with a faint copy of the symbol on each side as the unit x. */
  const clear = (subject: ReactNode, x: number) => (
    <div style={{ position: "relative", display: "grid", gridTemplateColumns: `${x}px auto ${x}px`, gridTemplateRows: `${x}px auto ${x}px` }}>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <div key={i} style={{ boxShadow: `0 0 0 0.5px ${hair}`, display: "grid", placeItems: i === 4 ? "center" : "center", opacity: i === 4 ? 1 : 0.2, padding: i === 4 ? 0 : 0 }}>
          {i === 4 ? subject : i % 2 === 1 ? icon(x * 0.86) : null}
        </div>
      ))}
    </div>
  );
  /** A row of wrong uses under one heading, each with a cross and what not to do. */
  const wrongRow = (title: string, items: [ReactNode, string][]) => (
    <div style={{ borderLeft: `2.5px solid ${RED}`, paddingLeft: 12, marginBottom: 12 }}>
      <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 6 }}>{title}</div>
      <div style={{ background: WHITE, height: 92, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", alignItems: "center", padding: "0 18px" }}>
        {items.map(([fig, text]) => (
          <div key={text} style={{ ...row, gap: 12 }}>
            <div style={{ width: 96, height: 70, display: "grid", placeItems: "center", overflow: "hidden", flex: "none" }}>{fig}</div>
            <div style={{ fontSize: 7.5, lineHeight: 1.35, fontStyle: "italic", width: 84 }}>
              <div style={{ fontStyle: "normal", fontSize: 10, marginBottom: 2 }}>×</div>
              {text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  const sm = (child: ReactNode, style?: CSSProperties) => <div style={style}>{child}</div>;
  const logoSmall = lockL(30);
  const items = merchFor(n).map((m) => MERCH[m]);
  const ways: [string, string, boolean][] = [
    [INK, "#2E2E2E", true],
    [CREAM, "#BABABA", false],
    [WHITE, "#D8D8D8", false],
  ];
  const merchLogo = (onDark: boolean) => (px: number) => (
    <Bare size={px} filter={onDark ? undefined : "brightness(0)"}>
      {mark}
    </Bare>
  );
  const showcaseItem = [null, MERCH[4], MERCH[0], MERCH[7], MERCH[11]][n % 5];
  const SIG = "Brand signature";
  const COL = "Collaterals";

  const rows: ReactNode[][] = [
    [
      <Cover key="c1" t1="Brand" t2="signature" contents={["Logo narrative", "Primary lockup", "Logomark", "Clear space", "Colours", "Incorrect applications", "Logo applications"]} text={`${name} is one of the logo explorations for Tempo. This section sets out the logo, how it is built and how it must be used, so that it looks the same wherever Tempo appears.`} />,
      <Slide key="narr" t1="Logo" t2="narrative" section={SIG}>
        <div style={{ position: "absolute", left: 36, top: 172, width: 250 }}>
          <div style={{ fontSize: 24, letterSpacing: "-0.02em", lineHeight: 1.1 }}>{p.line}</div>
          <p style={{ fontSize: 10.5, lineHeight: 1.5, marginTop: 14 }}>{cap(p.why)}</p>
        </div>
        <div style={{ position: "absolute", left: 400, top: 176 }}>
          <div style={{ ...row, gap: 32 }}>
            <div>
              {icon(124)}
              {bracket(124, "Logomark")}
            </div>
            <div>
              <div style={{ height: 124, display: "grid", alignItems: "center" }}>
                <Wordmark h={82} fg={INK} />
              </div>
              {bracket(300, "Wordmark")}
            </div>
          </div>
        </div>
        <p style={{ position: "absolute", left: 36, bottom: 62, width: 190, fontSize: 7.5, lineHeight: 1.4, fontStyle: "italic" }}>Note: the logo is a combination mark. It consists of a logomark (the symbol) and the wordmark. Together they are the Tempo logo.</p>
      </Slide>,
      <Slide key="show" t1="Logo" t2="showcase" section={SIG} dark>
        <div style={fill}>
          {showcaseItem ? (
            <MerchItem item={showcaseItem} size={420} fill={CREAM} shade="#BABABA" logo={merchLogo(false)} />
          ) : (
            <div style={{ position: "relative", width: 520, height: 320 }}>
              <div style={{ position: "absolute", left: 150, top: 86, width: 330, height: 196, background: "rgba(244,241,234,.22)", transform: "rotate(9deg)" }} />
              <div style={{ position: "absolute", left: 60, top: 54, width: 330, height: 196, background: WHITE, transform: "rotate(-14deg)", display: "grid", placeItems: "center" }}>{lockL(56)}</div>
            </div>
          )}
        </div>
      </Slide>,
      <Slide key="pl" t1="Logo showcase" t2="primary lockup" section={SIG}>
        <div style={fill}>{lockL(116)}</div>
      </Slide>,
      <Slide key="pd" t1="Logo showcase" t2="primary lockup" section={SIG} dark>
        <div style={fill}>{lockD(116)}</div>
      </Slide>,
      <Slide key="cons" t1="Logo" t2="construction" section={SIG}>
        <div style={{ position: "absolute", left: 210, top: 96, width: 540, height: 350 }}>
          {gridLines(hair)}
          <div style={fill}>{lockL(116)}</div>
        </div>
      </Slide>,
      <Slide key="clear" t1="Clear" t2="space" section={SIG}>
        {body(
          <>
            <p>Keeping a clear space around the logo protects it. It stays legible and recognisable even in crowded layouts, and nothing dilutes it.</p>
            <p style={{ marginTop: 10 }}>The clear space, x, is {p.unit}. Keep one x free on every side.</p>
            <div style={{ ...row, gap: 8, marginTop: 14 }}>
              <span>x =</span>
              {icon(26)}
            </div>
            <div style={{ fontSize: 14, marginTop: 34 }}>Minimum size</div>
            <p style={{ marginTop: 8 }}>In print, the lockup keeps its legibility down to 8 mm in height.</p>
            <p style={{ marginTop: 8 }}>On screen, down to 16 px in height. Below 32 px the symbol drops its finest details.</p>
          </>,
        )}
        <div style={{ position: "absolute", left: 330, top: 120 }}>{clear(lockL(92), 74)}</div>
      </Slide>,
      <Slide key="sign" t1="Logomark" t2="showcase" section={SIG} dark bg={INK}>
        <div style={{ position: "absolute", left: 420, top: 150, width: 460, height: 440, background: field, transform: "rotate(-4deg)" }}>
          <div style={{ position: "absolute", left: 44, top: 40 }}>
            <Bare size={92}>{mark}</Bare>
          </div>
          <div style={{ position: "absolute", left: 44, top: 210, fontSize: 72, letterSpacing: "-0.04em", color: CREAM, ...row, gap: 16 }}>
            {SIGNS[n % SIGNS.length]}
            <span style={{ color: accent === field ? CREAM : "#FFD55F" }}>↗</span>
          </div>
        </div>
      </Slide>,
    ],
    [
      <Slide key="mk" t1="Logomark" t2="showcase" section={SIG} dark>
        <div style={fill}>
          <Bare size={300}>{mark}</Bare>
        </div>
      </Slide>,
      <Slide key="mkc" t1="Logomark" t2="construction" section={SIG}>
        <div style={{ position: "absolute", left: 300, top: 90, width: 360, height: 360 }}>
          {gridLines(hair)}
          <div style={fill}>{icon(250)}</div>
        </div>
      </Slide>,
      <Slide key="mkcl" t1="Clear" t2="space" section={SIG}>
        {body(
          <>
            <p>The same rule holds when the symbol is used alone: one x of clear space on every side, where x is {p.unit}.</p>
            <div style={{ fontSize: 14, marginTop: 34 }}>Minimum size</div>
            <p style={{ marginTop: 8 }}>The symbol alone may be used down to 16 px on screen and 5 mm in print.</p>
          </>,
        )}
        <div style={{ position: "absolute", left: 400, top: 110 }}>{clear(icon(150), 86)}</div>
      </Slide>,
      <Slide key="col" t1="Logo" t2="primary colours" section={SIG}>
        {body(<p>The logo has a light and a dark version. On light grounds use the app icon with the ink wordmark. On dark grounds use the bare symbol with the cream wordmark. Choose the version by the ground, never by preference.</p>)}
        <div style={{ position: "absolute", left: 330, top: 76, width: 560, height: 390, display: "grid", gridTemplateRows: "1fr 1fr" }}>
          <div style={{ background: WHITE, display: "grid", placeItems: "center" }}>{lockL(66)}</div>
          <div style={{ background: field, display: "grid", placeItems: "center" }}>{lockD(66)}</div>
        </div>
      </Slide>,
      <Slide key="mkcol" t1="Logomark" t2="primary colours" section={SIG}>
        {body(<p>The symbol follows the same rule. On light grounds it sits on its dark tile. On dark grounds it stands on its own.</p>)}
        <div style={{ position: "absolute", left: 330, top: 76, width: 560, height: 390, display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ background: WHITE, display: "grid", placeItems: "center" }}>{icon(150)}</div>
          <div style={{ background: field, display: "grid", placeItems: "center" }}>
            <Bare size={150}>{mark}</Bare>
          </div>
        </div>
      </Slide>,
      <Slide key="bw" t1="Logo" t2="black and white" section={SIG}>
        {body(<p>Where only one ink is available, the logo is used in black or in white, as one solid shape. Use this for engraving, embroidery, stamps and single-colour print. Do not use a tint.</p>)}
        <div style={{ position: "absolute", left: 330, top: 76, width: 560, height: 390, display: "grid", gridTemplateRows: "1fr 1fr" }}>
          <div style={{ background: WHITE, display: "grid", placeItems: "center" }}>{lockD(66, "brightness(0)", "#000000")}</div>
          <div style={{ background: "#000000", display: "grid", placeItems: "center" }}>{lockD(66, "brightness(0) invert(1)", WHITE)}</div>
        </div>
      </Slide>,
      <Slide key="mkbw" t1="Logomark" t2="black and white" section={SIG}>
        {body(<p>The symbol in one ink. The whole shape prints solid; nothing inside it is left open that is not open in the full-colour symbol.</p>)}
        <div style={{ position: "absolute", left: 330, top: 76, width: 560, height: 390, display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ background: WHITE, display: "grid", placeItems: "center" }}>
            <Bare size={150} filter="brightness(0)">
              {mark}
            </Bare>
          </div>
          <div style={{ background: "#000000", display: "grid", placeItems: "center" }}>
            <Bare size={150} filter="brightness(0) invert(1)">
              {mark}
            </Bare>
          </div>
        </div>
      </Slide>,
    ],
    [
      <Slide key="w1" t1="Incorrect" t2="applications" section={SIG}>
        {body(<p>These examples show incorrect uses of the logo. Each one weakens it. Use the logo exactly as supplied.</p>, 110, 170)}
        <div style={{ position: "absolute", left: 250, top: 84, width: 660 }}>
          {wrongRow("Form", [
            [sm(logoSmall, { background: "#D8D8D8", padding: "8px 10px", borderRadius: 8 }), "Do not enclose it in a shape."],
            [sm(logoSmall, { filter: "drop-shadow(0 6px 5px rgba(0,0,0,.5))" }), "Do not add effects such as shadows."],
            [sm(logoSmall, { transform: "scaleX(1.3)" }), "Do not distort or deform it."],
          ])}
          {wrongRow("Lockup and orientation", [
            [
              <div key="s" style={{ display: "grid", justifyItems: "center", gap: 6 }}>
                {icon(30)}
                <Wordmark h={16} fg={INK} />
              </div>,
              "Do not change the lockup.",
            ],
            [sm(logoSmall, { transform: "rotate(-16deg)" }), "Do not set it at an angle."],
            [sm(logoSmall, { marginLeft: 52 }), "Do not crop it."],
          ])}
          {wrongRow("Design details", [
            [
              <div key="t" style={{ ...row, gap: 8 }}>
                {icon(30)}
                <span className="serif" style={{ fontSize: 22 }}>
                  Tempo
                </span>
              </div>,
              "Do not change the typeface.",
            ],
            [sm(logoSmall, { opacity: 0.3 }), "Do not fade or tint it."],
            [sm(logoSmall, { filter: "hue-rotate(150deg) saturate(1.6)" }), "Do not use any other colour."],
          ])}
        </div>
      </Slide>,
      <Slide key="w2" t1="Incorrect" t2="applications" section={SIG}>
        {body(<p>The same care applies to the symbol when it is used alone. The last rule in the first row belongs to this symbol only.</p>, 110, 170)}
        <div style={{ position: "absolute", left: 250, top: 84, width: 660 }}>
          {wrongRow("Form", [
            [sm(icon(52), { transform: "scaleY(0.66)" }), "Do not distort the symbol."],
            [sm(icon(52), { transform: "rotate(90deg)" }), "Do not turn it."],
            [icon(52), p.never],
          ])}
          {wrongRow("Lockup and orientation", [
            [sm(icon(40), { background: "#D8D8D8", padding: 12, borderRadius: 60 }), "Do not put it in a second shape."],
            [sm(icon(52), { transform: "scaleX(-1)" }), "Do not mirror it."],
            [
              <div key="o" style={{ position: "relative" }}>
                {icon(52)}
                <div style={{ position: "absolute", left: 30, top: 14, width: 44, height: 44, background: "#BABABA" }} />
              </div>,
              "Do not let anything overlap its clear space.",
            ],
          ])}
          {wrongRow("Design details", [
            [sm(icon(52), { opacity: 0.3 }), "Do not fade it."],
            [sm(icon(52), { filter: "hue-rotate(150deg) saturate(1.6)" }), "Do not recolour it."],
            [sm(icon(52), { filter: "blur(1.6px)" }), "Do not blur or soften it."],
          ])}
        </div>
      </Slide>,
      <Slide key="fav" t1="Logo" t2="favicon" section={SIG}>
        {body(<p>A favicon is the small icon in a browser tab, a bookmark list or a shortcut. It is the symbol at its smallest working size, and it drops its finest details so that it stays a clear shape.</p>, 110, 190)}
        <div style={{ position: "absolute", left: 300, top: 96, width: 700, height: 330, background: field, borderRadius: "22px 0 0 22px" }}>
          <div style={{ position: "absolute", left: 40, top: 46, height: 116, width: 700, background: WHITE, borderRadius: "22px 0 0 0", ...row, gap: 24, padding: "0 30px", color: INK, fontSize: 46 }}>
            {icon(62)}
            <span>Tempo</span>
          </div>
          <div style={{ position: "absolute", left: 40, top: 200, height: 76, width: 700, background: "rgba(244,241,234,.16)", borderRadius: "76px 0 0 76px", ...row, padding: "0 36px", color: CREAM, fontSize: 32 }}>tempo.new</div>
        </div>
        <div style={{ position: "absolute", left: 36, bottom: 66, ...row, gap: 16, alignItems: "flex-end" }}>
          {[48, 32, 16].map((s) => (
            <div key={s}>{icon(s)}</div>
          ))}
        </div>
      </Slide>,
      <Slide key="soc" t1="Social media" t2="application" section={SIG} dark>
        <div style={fill}>
          <div style={{ width: 560, background: WHITE, color: INK, padding: 36, ...row, gap: 28 }}>
            <div style={{ width: 150, height: 150, borderRadius: 150, background: field, display: "grid", placeItems: "center", flex: "none" }}>
              <Bare size={88}>{mark}</Bare>
            </div>
            <div>
              <div style={{ fontSize: 34, fontWeight: 650, letterSpacing: "-0.02em" }}>Tempo</div>
              <div style={{ fontSize: 16, color: "#565656" }}>tempo.new</div>
              <div style={{ fontSize: 16, lineHeight: 1.35, marginTop: 14 }}>{p.line}</div>
            </div>
          </div>
        </div>
      </Slide>,
    ],
    [
      <Cover key="c2" t1="Brand" t2="collaterals" contents={["Letterhead", "Business card", "Merchandise"]} text="This section shows the logo at work on the things Tempo prints and gives away. Each piece follows the rules in the first section." />,
      <Slide key="lh" t1="Letterhead" t2="showcase" section={COL} dark>
        <div style={{ position: "absolute", left: 300, top: 70, width: 330, height: 470, background: WHITE, color: INK, padding: 30 }}>
          {lockL(26)}
          <div style={{ fontSize: 7, lineHeight: 1.6, marginTop: 44 }}>
            <p>To the design team,</p>
            <p style={{ marginTop: 8 }}>{cap(p.why)}</p>
            <p style={{ marginTop: 8 }}>This letterhead keeps the logo at the top left, one x clear of the edges, and leaves the rest of the sheet for the letter.</p>
            <p style={{ marginTop: 22 }}>Tempo</p>
          </div>
        </div>
        <div style={{ position: "absolute", left: 660, top: 110, width: 190, height: 110, background: CREAM, display: "grid", placeItems: "center" }}>{lockL(28)}</div>
        <div style={{ position: "absolute", left: 690, top: 250, width: 190, height: 110, background: INK, display: "grid", placeItems: "center" }}>{lockD(28)}</div>
      </Slide>,
      <Slide key="bc" t1="Business card" t2="showcase" section={COL}>
        <div style={{ position: "absolute", left: 130, top: 150, width: 330, height: 200, background: WHITE, display: "grid", placeItems: "center" }}>{lockL(52)}</div>
        <div style={{ position: "absolute", left: 500, top: 190, width: 330, height: 200, background: field, color: CREAM, padding: 26 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Your name</div>
          <div style={{ fontSize: 9, marginTop: 2, opacity: 0.8 }}>Product designer</div>
          <div style={{ fontSize: 9, lineHeight: 1.6, marginTop: 14, opacity: 0.9 }}>
            <div>name@tempo.new</div>
            <div>tempo.new</div>
          </div>
          <div style={{ position: "absolute", left: 26, bottom: 24 }}>{lockD(30)}</div>
        </div>
      </Slide>,
      <Slide key="m1" t1="Merchandise" t2="showcase" section={COL} dark>
        <div style={{ ...fill, gridAutoFlow: "column", gap: 50, justifyContent: "center" }}>
          {items.map((item, k) => {
            const [f, s, onDark] = ways[(k + n) % 3];
            return <MerchItem key={item.name} item={item} size={250} fill={f} shade={s} logo={merchLogo(onDark)} />;
          })}
        </div>
      </Slide>,
      <Slide key="m2" t1="Merchandise" t2="printing" section={COL}>
        {body(<p>On black objects the logo is printed in full colour. On light objects it is printed in one colour, black. The logo is never smaller than 8 mm and always keeps one x of clear space from a seam, a handle or an edge.</p>, 110, 200)}
        <div style={{ position: "absolute", left: 300, top: 110, ...row, gap: 30 }}>
          {items.map((item, k) => {
            const [f, s, onDark] = ways[(k + n) % 3];
            return (
              <div key={item.name} style={{ display: "grid", justifyItems: "center", gap: 10 }}>
                <div style={{ background: WHITE, padding: 14 }}>
                  <MerchItem item={item} size={160} fill={f === WHITE ? CREAM : f} shade={s} logo={merchLogo(onDark)} />
                </div>
                <div style={{ fontSize: 11, fontWeight: 600 }}>{item.name}</div>
                <div style={{ fontSize: 8.5, fontStyle: "italic" }}>{onDark ? "Full colour" : "One colour, black"}</div>
              </div>
            );
          })}
        </div>
      </Slide>,
      <Slide key="end" t1="Thank" t2="you" section={COL} dark>
        <div style={fill}>{lockD(130)}</div>
      </Slide>,
    ],
  ];

  return (
    <div className="ts" style={{ width: 60 * 2 + SW * 8 + 30 * 7, background: "#1E1E1E", padding: 60, display: "grid", gap: 90, counterReset: "pg" }}>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "flex", gap: 30 }}>
          {r}
        </div>
      ))}
    </div>
  );
}
