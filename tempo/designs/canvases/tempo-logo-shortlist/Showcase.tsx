// THE LOGO IN USE — three boards that close each of the five best sets.
// They follow the way identity case studies are shown: the mark on real objects photographed in real light, the
// mark cropped very large on the brand colour, a strip of the mark repeated, and the system (colour, type,
// construction, a profile picture) laid out as a grid of tiles.
import type { CSSProperties, ReactNode } from "react";
import { Wordmark } from "./brand";
import { DockStrip } from "./Dock";
import { PAL, recolour } from "./palette";
import { Bare, ELEMENTS, MerchPhoto, type SetProps } from "./Sets";
import { AllegroArt } from "./shared";
import cBag from "./merch/c-bag.jpg";
import cBottle from "./merch/c-bottle.jpg";
import cCap from "./merch/c-cap.jpg";
import cHoodie from "./merch/c-hoodie.jpg";
import cKeyBlue from "./merch/c-keycap-blue.jpg";
import cKeyLilac from "./merch/c-keycap-lilac.jpg";
import cMug from "./merch/c-mug.jpg";
import cNotebook from "./merch/c-notebook.jpg";
import cTee from "./merch/c-tee.jpg";
import cTote from "./merch/c-tote.jpg";
import kvBlue from "./merch/kv-blue.jpg";
import kvLavender from "./merch/kv-lavender.jpg";
import kvMint from "./merch/kv-mint.jpg";
import kvMustard from "./merch/kv-mustard.jpg";
import kvSalmon from "./merch/kv-salmon.jpg";
import sceneBag from "./merch/scene-bag.jpg";
import sceneBox from "./merch/scene-box.jpg";
import sceneCap from "./merch/scene-cap.jpg";
import sceneCup from "./merch/scene-cup.jpg";
import sceneNotebook from "./merch/scene-notebook.jpg";
import scenePoster from "./merch/scene-poster.jpg";
import sceneTee from "./merch/scene-tee.jpg";
import sceneCard from "./merch/scene-card.jpg";
import sceneLaptop from "./merch/scene-laptop.jpg";
import sceneTote from "./merch/scene-tote.jpg";

const INK = "#0E0E0E";
const MONO = '"JetBrains Mono", ui-monospace, monospace';
const CREAM = "#F4F1EA";
const W = 1600;
const H = 1000;
const G = 20;

// Each photograph is 1024 square. `at` is where the print sits: centre x, centre y and width, in photo pixels.
type Scene = { name: string; src: string; at: [number, number, number]; dark: boolean };
const SC = {
  bag: { name: "Paper bag", src: sceneBag, at: [503, 600, 220], dark: true },
  card: { name: "Business card", src: sceneCard, at: [514, 488, 170], dark: true },
  tote: { name: "Tote bag", src: sceneTote, at: [515, 680, 190], dark: true },
  laptop: { name: "Laptop", src: sceneLaptop, at: [489, 490, 170], dark: true },
  poster: { name: "Poster", src: scenePoster, at: [512, 440, 240], dark: true },
  notebook: { name: "Notebook", src: sceneNotebook, at: [512, 524, 200], dark: true },
  cup: { name: "Coffee cup", src: sceneCup, at: [510, 560, 130], dark: true },
  tee: { name: "T-shirt", src: sceneTee, at: [510, 480, 190], dark: true },
  box: { name: "Box", src: sceneBox, at: [520, 488, 240], dark: true },
  cap: { name: "Cap", src: sceneCap, at: [508, 440, 130], dark: true },
} satisfies Record<string, Scene>;
// Coloured products, one pair per option, printed in one colour (ink). And one mood photograph per option.
const WORLD: Record<number, { kv: string; items: [Scene, Scene] }> = {
  16: { kv: kvLavender, items: [{ name: "Hoodie", src: cHoodie, at: [520, 520, 150], dark: false }, { name: "Keycap", src: cKeyLilac, at: [512, 512, 190], dark: false }] },
  7: { kv: kvSalmon, items: [{ name: "Cap", src: cCap, at: [512, 432, 120], dark: false }, { name: "Water bottle", src: cBottle, at: [512, 560, 105], dark: false }] },
  12: { kv: kvMint, items: [{ name: "Tote bag", src: cTote, at: [512, 660, 200], dark: false }, { name: "Notebook", src: cNotebook, at: [512, 510, 220], dark: false }] },
  11: { kv: kvMustard, items: [{ name: "Mug", src: cMug, at: [500, 540, 190], dark: false }, { name: "Paper bag", src: cBag, at: [514, 580, 220], dark: false }] },
  14: { kv: kvBlue, items: [{ name: "T-shirt", src: cTee, at: [512, 520, 200], dark: false }, { name: "Keycap", src: cKeyBlue, at: [512, 512, 170], dark: false }] },
};
type Kind = "kv" | "cmerch" | "hero" | "use" | "system" | "triptych" | "screen" | "cards" | "books" | "envelope" | "posters" | "banner" | "motion" | "patterns" | "voice" | "tokens" | "dock";
// Every set has its own three boards, in its own order, and its own photographs; no photograph is used more than twice.
const PLAN: Record<number, { boards: Kind[]; hero?: Scene; use?: [Scene, Scene]; system?: Scene; triptych?: Scene; screen?: Scene; posters?: Scene; banner?: Scene }> = {
  16: { boards: ["kv", "dock", "hero", "cmerch", "cards", "voice", "tokens", "motion"], hero: SC.bag },
  7: { boards: ["kv", "dock", "cmerch", "use", "books", "voice", "tokens", "motion"], use: [SC.card, SC.tee] },
  12: { boards: ["kv", "dock", "envelope", "triptych", "cmerch", "voice", "tokens", "motion"], triptych: SC.tote },
  11: { boards: ["kv", "dock", "screen", "cmerch", "posters", "voice", "tokens", "motion"], screen: SC.laptop, posters: SC.poster },
  14: { boards: ["kv", "dock", "system", "banner", "cmerch", "voice", "tokens", "motion"], system: SC.notebook, banner: SC.cup },
};
const ORDER = [16, 7, 12, 11, 14];

/** A photograph cropped to w × h, with the crop centred on the print as far as the photo allows. */
function Crop({ scene, w, h, mark, style, ink }: { scene: Scene; w: number; h: number; mark: ReactNode; style?: CSSProperties; ink?: string }) {
  const size = Math.max(w, h);
  const k = size / 1024;
  const clamp = (v: number, lo: number) => Math.min(0, Math.max(lo, v));
  return (
    <div style={{ position: "relative", width: w, height: h, overflow: "hidden", ...style }}>
      <div style={{ position: "absolute", left: clamp(w / 2 - scene.at[0] * k, w - size), top: clamp(h / 2 - scene.at[1] * k, h - size) }}>
        <MerchPhoto photo={scene} size={size} mark={mark} ink={ink} />
      </div>
    </div>
  );
}

const light = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 150;
};

export function showcase(p0: SetProps, field: string, accent: string, deep = "#6808C3"): ReactNode[] {
  // Allegro's one-colour mark turns grey on dark objects, so on dark grounds it is shown in full colour instead.
  // `mono` stays the one-colour drawing, for anything printed in a single ink.
  const mono = p0.mark;
  const p: SetProps =
    p0.n === 7
      ? {
          ...p0,
          mark: (
            <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
              <AllegroArt />
            </svg>
          ),
        }
      : p0;
  const i = Math.max(0, ORDER.indexOf(p.n));
  const plan = PLAN[p.n] ?? PLAN[16];
  const fall = SC.bag;
  const el0 = ELEMENTS[(p.n - 1) % ELEMENTS.length];
  const el = { ...el0, colours: recolour(p.n, el0.colours) };
  const flip = i % 2 === 1;
  const one = p.n === 10 ? "grayscale(1) invert(1) contrast(9)" : "brightness(0)";
  const board: CSSProperties = { position: "relative", width: W, height: H, overflow: "hidden", flex: "none" };
  const small: CSSProperties = { fontSize: 22, lineHeight: 1.4 };

  // 1 · one photograph beside the mark, cropped very large on the option's colour
  const hero = (
    <div key="hero" style={{ ...board, background: field, color: CREAM, display: "flex", flexDirection: flip ? "row-reverse" : "row" }}>
      <Crop scene={plan.hero ?? fall} w={W / 2} h={H} mark={p.mark} />
      <div style={{ position: "relative", width: W / 2, height: H, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 70, right: 70, top: 56, paddingBottom: 26, borderBottom: "1px solid rgba(244,241,234,.28)", display: "flex", justifyContent: "space-between", ...small }}>
          <span>{p.line}</span>
          <span style={{ opacity: 0.6, flex: "none", marginLeft: 30 }}>{p.name}</span>
        </div>
        <div style={{ position: "absolute", left: 110, top: 230 }}>
          <Bare size={900}>{p.mark}</Bare>
        </div>
      </div>
    </div>
  );

  // 2 · two photographs over a strip of the mark, repeated
  const stripDark = i % 2 === 0;
  const strip = (
    <div style={{ width: W, height: 220, background: stripDark ? INK : accent, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 30px" }}>
      {Array.from({ length: 6 }, (_, k) => (
        <Bare key={k} size={150} filter={stripDark ? undefined : one}>
          {stripDark ? p.mark : mono}
        </Bare>
      ))}
    </div>
  );
  const pair = (
    <div style={{ display: "flex" }}>
      <Crop scene={(plan.use ?? [fall, fall])[0]} w={W / 2} h={H - 220} mark={p.mark} />
      <Crop scene={(plan.use ?? [fall, fall])[1]} w={W / 2} h={H - 220} mark={p.mark} />
    </div>
  );
  const use = (
    <div key="use" style={{ ...board, background: INK }}>
      {flip ? strip : pair}
      {flip ? pair : strip}
    </div>
  );

  // 3 · the system as a grid of tiles
  const cw = (W - G * 3) / 4;
  const rh = (H - G) / 2;
  const tile = (cols: number, style: CSSProperties, child: ReactNode, key: string) => (
    <div key={key} style={{ position: "relative", width: cw * cols + G * (cols - 1), height: rh, overflow: "hidden", flex: "none", ...style }}>
      {child}
    </div>
  );
  const centre: CSSProperties = { display: "grid", placeItems: "center" };
  const markTile = tile(1, { background: accent, ...centre }, p.icon(210), "mark");
  const typeTile = tile(
    2,
    { background: INK, color: CREAM },
    <div style={{ position: "absolute", left: 50, right: 50, top: 0, bottom: 0, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", alignContent: "center" }}>
      {(
        [
          ["Regular", 400],
          ["Medium", 500],
          ["Semibold", 600],
        ] as const
      ).map(([name, weight], k) => (
        <div key={name} style={{ paddingLeft: k ? 30 : 0, borderLeft: k ? "1px solid rgba(244,241,234,.3)" : undefined }}>
          <div style={{ fontSize: 17, lineHeight: 1.25, opacity: 0.7 }}>
            Host Grotesk
            <br />
            {name}
          </div>
          <div style={{ fontSize: 92, lineHeight: 1, fontWeight: weight, letterSpacing: "-0.04em", marginTop: 34, color: k === 1 ? accent : CREAM }}>AaBb</div>
        </div>
      ))}
    </div>,
    "type",
  );
  const profileTile = tile(
    1,
    { background: field, ...centre },
    <div style={{ width: 300, background: "#FFFFFF", color: INK, borderRadius: 26, padding: 26 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ width: 92, height: 92, borderRadius: 92, background: "#161616", ...centre }}>
          <Bare size={62}>{p.mark}</Bare>
        </div>
        <span style={{ background: INK, color: "#FFFFFF", borderRadius: 40, padding: "9px 22px", fontSize: 17, fontWeight: 500 }}>Follow</span>
      </div>
      <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", marginTop: 18 }}>Tempo</div>
      <div style={{ fontSize: 17, opacity: 0.6 }}>tempo.new</div>
    </div>,
    "profile",
  );
  const gridTile = tile(
    1,
    { background: `color-mix(in srgb, ${accent} 32%, #FFFFFF)`, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", placeItems: "center", padding: 34 },
    <>
      {Array.from({ length: 12 }, (_, k) => (
        <div key={k} style={{ opacity: k % 2 ? 0.28 : 1 }}>
          <Bare size={72} filter={one}>
            {mono}
          </Bare>
        </div>
      ))}
    </>,
    "grid",
  );
  const cols = el.colours.slice(0, 4);
  const colourTile = tile(
    2,
    { display: "grid", gridTemplateColumns: `repeat(${cols.length}, 1fr)` },
    <>
      {cols.map(([name, hex]) => (
        <div key={name + hex} style={{ position: "relative", background: hex, color: light(hex) ? INK : CREAM, boxShadow: light(hex) ? "inset 0 0 0 1px rgba(14,14,14,.1)" : undefined }}>
          <div style={{ position: "absolute", left: 24, bottom: 22, fontSize: 20, lineHeight: 1.3 }}>
            <div style={{ fontWeight: 600 }}>{name}</div>
            <div style={{ opacity: 0.75 }}>{hex.slice(1)}</div>
          </div>
        </div>
      ))}
    </>,
    "colour",
  );
  const photoTile = (
    <Crop key="photo" scene={plan.system ?? fall} w={cw} h={rh} mark={p.mark} style={{ flex: "none" }} />
  );
  const top = flip ? [typeTile, markTile, profileTile] : [markTile, typeTile, profileTile];
  const bottom = flip ? [photoTile, colourTile, gridTile] : [gridTile, colourTile, photoTile];
  const system = (
    <div key="system" style={{ ...board, background: "#FFFFFF", display: "grid", gap: G }}>
      <div style={{ display: "flex", gap: G }}>{i % 3 === 2 ? bottom : top}</div>
      <div style={{ display: "flex", gap: G }}>{i % 3 === 2 ? top : bottom}</div>
    </div>
  );

  // 4 · three panels: the mark as a pale ground with the lockup, a photograph, the mark large on the deep colour
  const white1 = p.n === 10 ? "grayscale(1) contrast(9)" : "brightness(0) invert(1)";
  const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  const pw = W / 3;
  const panels = [
    <div key="a" style={{ position: "relative", width: pw, height: H, background: "#FFFFFF", color: INK, overflow: "hidden", flex: "none" }}>
      <div style={{ position: "absolute", left: -110, top: -70, opacity: 0.07 }}>
        <Bare size={780} filter={one}>
          {mono}
        </Bare>
      </div>
      <div style={{ position: "absolute", left: 56, top: 56, width: pw - 112, fontSize: 44, lineHeight: 1.12, fontWeight: 500, letterSpacing: "-0.03em" }}>{p.line}</div>
      <div style={{ position: "absolute", left: 56, bottom: 60, display: "flex", alignItems: "center", gap: 24 }}>
        {p.icon(92)}
        <Wordmark h={58} fg={INK} />
      </div>
    </div>,
    <Crop key="b" scene={plan.triptych ?? fall} w={W - pw * 2} h={H} mark={p.mark} style={{ flex: "none" }} />,
    <div key="c" style={{ position: "relative", width: pw, height: H, background: field, color: CREAM, overflow: "hidden", flex: "none" }}>
      <div style={{ position: "absolute", left: (pw - 400) / 2, top: 70 }}>
        <Bare size={400}>{p.mark}</Bare>
      </div>
      <div style={{ position: "absolute", left: 56, bottom: 60, width: pw - 112, fontSize: 34, lineHeight: 1.18, letterSpacing: "-0.02em" }}>{cap(p.why)}</div>
    </div>,
  ];
  const triptych = (
    <div key="triptych" style={{ ...board, display: "flex", background: field }}>
      {flip ? [panels[2], panels[1], panels[0]] : panels}
    </div>
  );

  // 5 · the mark on screen and on stationery, as a grid of rounded tiles
  const R = 28;
  const PAD = 28;
  const lw = 940;
  const rw = W - PAD * 2 - G - lw;
  const round = (w: number, h: number, style: CSSProperties, child: ReactNode, key: string) => (
    <div key={key} style={{ position: "relative", width: w, height: h, borderRadius: R, overflow: "hidden", flex: "none", ...style }}>
      {child}
    </div>
  );
  const half = (lw - G) / 2;
  const notice = round(
    lw,
    300,
    { background: INK, ...centre },
    <div style={{ width: 640, background: "#F4F4F4", color: INK, borderRadius: 30, padding: "26px 30px", display: "flex", gap: 24, alignItems: "center", boxShadow: "0 18px 0 -8px rgba(255,255,255,.28)" }}>
      <div style={{ width: 104, height: 104, borderRadius: 104, background: "#161616", flex: "none", ...centre }}>
        <Bare size={70}>{p.mark}</Bare>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 }}>
          <span style={{ fontWeight: 600 }}>Tempo</span>
          <span style={{ opacity: 0.5 }}>Now</span>
        </div>
        <div style={{ fontSize: 19, lineHeight: 1.35, marginTop: 6 }}>A teammate commented on your canvas.</div>
        <div style={{ display: "flex", gap: 10, marginTop: 14, fontSize: 15, fontWeight: 500 }}>
          <span style={{ background: accent, color: INK, borderRadius: 30, padding: "6px 18px" }}>Open</span>
          <span style={{ background: INK, color: "#FFFFFF", borderRadius: 30, padding: "6px 18px" }}>Dismiss</span>
        </div>
      </div>
    </div>,
    "notice",
  );
  const appIcon = round(
    half,
    292,
    { background: field, ...centre },
    <div style={{ position: "relative" }}>
      {p.icon(170)}
      <span style={{ position: "absolute", right: -18, top: -18, width: 52, height: 52, borderRadius: 52, background: "#FF898C", color: INK, fontSize: 26, fontWeight: 600, ...centre }}>2</span>
    </div>,
    "app",
  );
  const bx = (half - 180) / 2;
  const by = (292 - 180) / 2;
  const guide = "rgba(14,14,14,.45)";
  const blueprint = round(
    half,
    292,
    { background: accent },
    <>
      <svg width={half} height={292} style={{ position: "absolute", inset: 0 }} stroke={guide} strokeWidth="1">
        {[bx, bx + 180].map((x) => (
          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="292" />
        ))}
        {[by, by + 180].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2={half} y2={y} />
        ))}
        <line x1={bx + 90} y1="0" x2={bx + 90} y2="292" strokeDasharray="4 6" />
        <line x1="0" y1={by + 90} x2={half} y2={by + 90} strokeDasharray="4 6" />
      </svg>
      <div style={{ position: "absolute", left: bx, top: by }}>
        <Bare size={180} filter={one}>
          {mono}
        </Bare>
      </div>
      {[0, 90, 180].flatMap((dx) =>
        [0, 90, 180]
          .filter((dy) => !(dx === 90 && dy === 90))
          .map((dy) => <span key={`${dx}-${dy}`} style={{ position: "absolute", left: bx + dx - 5, top: by + dy - 5, width: 10, height: 10, background: "#FFFFFF", boxShadow: `0 0 0 1px ${INK}` }} />),
      )}
    </>,
    "blueprint",
  );
  const cardBox: CSSProperties = { position: "relative", width: 390, height: 226, borderRadius: 6, boxShadow: "0 14px 34px rgba(14,14,14,.16)", flex: "none" };
  const cards = round(
    lw,
    312,
    { background: "#DEDBD5", display: "flex", gap: 44, alignItems: "center", justifyContent: "center" },
    <>
      <div style={{ ...cardBox, background: accent }}>
        <div style={{ position: "absolute", left: 26, top: 26 }}>
          <Wordmark h={44} fg={INK} />
        </div>
        <div style={{ position: "absolute", right: 26, bottom: 26 }}>
          <Bare size={92} filter={one}>
            {mono}
          </Bare>
        </div>
      </div>
      <div style={{ ...cardBox, background: "#121212", color: CREAM }}>
        <div style={{ position: "absolute", left: 26, top: 26 }}>
          <Bare size={76}>{p.mark}</Bare>
        </div>
        <div style={{ position: "absolute", left: 26, bottom: 24, fontSize: 18, lineHeight: 1.35 }}>
          <div style={{ fontWeight: 600 }}>Tempo</div>
          <div style={{ opacity: 0.7 }}>tempo.new</div>
        </div>
      </div>
    </>,
    "cards",
  );
  const lockTile = round(
    rw,
    340,
    { background: CREAM, ...centre },
    <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
      {p.icon(112)}
      <Wordmark h={72} fg={INK} />
    </div>,
    "lock",
  );
  const tall = (
    <div key="tall" style={{ borderRadius: R, overflow: "hidden", flex: "none" }}>
      <Crop scene={plan.screen ?? fall} w={rw} h={H - PAD * 2 - G - 340} mark={p.mark} />
    </div>
  );
  const leftCol = (
    <div key="l" style={{ display: "grid", gap: G, alignContent: "start" }}>
      {i % 3 === 1 ? cards : notice}
      <div style={{ display: "flex", gap: G }}>{flip ? [blueprint, appIcon] : [appIcon, blueprint]}</div>
      {i % 3 === 1 ? notice : cards}
    </div>
  );
  const rightCol = (
    <div key="r" style={{ display: "grid", gap: G, alignContent: "start" }}>
      {i % 3 === 2 ? [lockTile, tall] : [tall, lockTile]}
    </div>
  );
  const screen = (
    <div key="screen" style={{ ...board, background: "#EFEDF1", padding: PAD, display: "flex", gap: G }}>
      {flip ? [rightCol, leftCol] : [leftCol, rightCol]}
    </div>
  );

  // 6 · business cards, stacked in two pairs on black
  const BLACK = "#060606";
  const CW = 520;
  const CH = 330;
  const cardAt = (x: number, y: number, style: CSSProperties, child: ReactNode, key: string) => (
    <div key={key} style={{ position: "absolute", left: flip ? W - x - CW : x, top: y, width: CW, height: CH, overflow: "hidden", boxShadow: "0 24px 50px rgba(0,0,0,.55)", ...style }}>
      {child}
    </div>
  );
  const backText = (fg: string) => (
    <>
      <div style={{ position: "absolute", left: 40, top: 40, color: fg }}>
        <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "0.02em" }}>TEMPO</div>
        <div style={{ fontSize: 15, color: fg === INK ? deep : accent, marginTop: 2, width: 300, lineHeight: 1.3 }}>{p.line}</div>
      </div>
      <div style={{ position: "absolute", right: 40, top: 36 }}>
        <Bare size={46} filter={fg === INK ? one : undefined}>
          {fg === INK ? mono : p.mark}
        </Bare>
      </div>
      <div style={{ position: "absolute", left: 40, bottom: 36, color: fg, fontSize: 15, lineHeight: 1.4, opacity: 0.8 }}>tempo.new</div>
    </>
  );
  const cardsBoard = (
    <div key="cards" style={{ ...board, background: BLACK }}>
      {cardAt(170, 110, { background: "#171717" }, backText(CREAM), "a")}
      {cardAt(310, 240, { background: field }, (
        <>
          <div style={{ position: "absolute", left: 40, top: 40 }}>
            <Bare size={74}>{p.mark}</Bare>
          </div>
          <div style={{ position: "absolute", left: 40, bottom: 38 }}>
            <Wordmark h={50} fg={CREAM} />
          </div>
        </>
      ), "b")}
      {cardAt(790, 450, { background: "#E9E7E3" }, backText(INK), "c")}
      {cardAt(930, 580, { background: "#121212" }, (
        <>
          <div style={{ position: "absolute", left: 250, top: -40 }}>
            <Bare size={420}>{p.mark}</Bare>
          </div>
          <div style={{ position: "absolute", left: 40, bottom: 38 }}>
            <Wordmark h={50} fg={CREAM} />
          </div>
        </>
      ), "d")}
    </div>
  );

  // 7 · two notebook covers with an elastic band
  const BW = 560;
  const BH = 800;
  const band = <div style={{ position: "absolute", left: BW * 0.7, top: 0, width: 36, height: BH, background: accent, boxShadow: "0 0 18px rgba(0,0,0,.35)" }} />;
  const tiny: CSSProperties = { fontSize: 13, lineHeight: 1.35, letterSpacing: "0.04em", textTransform: "uppercase", opacity: 0.8 };
  const info = (top: boolean) => (
    <div style={{ position: "absolute", left: 40, right: 40, [top ? "top" : "bottom"]: 40, display: "grid", gridTemplateColumns: "1.6fr 1fr auto", ...tiny }}>
      <span>
        Tempo
        <br />
        Logo guidelines
      </span>
      <span>{p.name}</span>
      <span>2026</span>
    </div>
  );
  const coverA = i % 2 ? field : "#131313";
  const booksBoard = (
    <div key="books" style={{ ...board, background: BLACK, color: CREAM }}>
      <div style={{ position: "absolute", left: 190, top: 100, width: BW, height: BH, background: coverA, overflow: "hidden" }}>
        {info(true)}
        <div style={{ position: "absolute", left: (BW - 340) / 2 - 30, top: (BH - 340) / 2 }}>
          <Bare size={340}>{p.mark}</Bare>
        </div>
        {band}
      </div>
      <div style={{ position: "absolute", left: 850, top: 100, width: BW, height: BH, background: "#171717", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 40, top: 46 }}>
          <Wordmark h={52} fg={CREAM} />
        </div>
        <div style={{ position: "absolute", right: 40, top: 40 }}>
          <Bare size={56}>{p.mark}</Bare>
        </div>
        <div style={{ position: "absolute", left: -60, top: 210, opacity: 0.08 }}>
          <Bare size={640} filter={white1}>
            {mono}
          </Bare>
        </div>
        {info(false)}
        {band}
      </div>
    </div>
  );

  // 8 · envelopes, laid at an angle on a grey ground
  const EW = 1040;
  const EH = 440;
  const env = (x: number, y: number, bg: string, child: ReactNode, key: string) => (
    <div key={key} style={{ position: "absolute", left: x, top: y, width: EW, height: EH, background: bg, color: CREAM, overflow: "hidden", boxShadow: "14px 22px 0 rgba(0,0,0,.22)" }}>
      {child}
    </div>
  );
  const envelopeBoard = (
    <div key="envelope" style={{ ...board, background: "#BDBBB8" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: "rotate(-30deg) scale(1.08)", transformOrigin: "50% 50%" }}>
        {env(120, 40, field, (
          <>
            <div style={{ position: "absolute", left: 44, top: 40, ...tiny }}>
              Logo
              <br />
              guidelines
            </div>
            <div style={{ position: "absolute", right: 44, top: 40, ...tiny }}>{p.name}</div>
            <div style={{ position: "absolute", left: 40, bottom: 44 }}>
              <Wordmark h={230} fg={CREAM} />
            </div>
          </>
        ), "a")}
        {env(420, 530, "#131313", (
          <>
            <div style={{ position: "absolute", left: 44, top: 44 }}>
              <Bare size={96}>{p.mark}</Bare>
            </div>
            <div style={{ position: "absolute", right: 44, top: 50 }}>
              <Wordmark h={62} fg={CREAM} />
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 200, height: 1, background: "rgba(244,241,234,.18)" }} />
            <div style={{ position: "absolute", left: 44, bottom: 40, ...tiny }}>tempo.new</div>
          </>
        ), "b")}
        {env(-760, 530, field, (
          <div style={{ position: "absolute", right: 40, bottom: 44 }}>
            <Wordmark h={230} fg={CREAM} />
          </div>
        ), "c")}
        {env(1300, 40, "#E9E7E3", null, "d")}
        {env(-980, 40, "#131313", null, "e")}
      </div>
    </div>
  );

  // 9 · posters: one photographed in place, two shown flat
  const PW = 330;
  const PH = 470;
  const posterBoard = (
    <div key="posters" style={{ ...board, background: "#101010", color: CREAM, display: "flex" }}>
      <Crop scene={plan.posters ?? fall} w={W / 2} h={H} mark={p.mark} />
      <div style={{ position: "relative", width: W / 2, height: H }}>
        <div style={{ position: "absolute", left: 60, top: 150, width: PW, height: PH, background: field, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 30, top: 30, width: PW - 60, fontSize: 34, lineHeight: 1.1, fontWeight: 500, letterSpacing: "-0.03em" }}>{p.line}</div>
          <div style={{ position: "absolute", left: -40, top: 190 }}>
            <Bare size={420}>{p.mark}</Bare>
          </div>
        </div>
        <div style={{ position: "absolute", left: 60 + PW + 40, top: 380, width: PW, height: PH, background: accent, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: (PW - 220) / 2, top: 70 }}>
            <Bare size={220} filter={one}>
              {mono}
            </Bare>
          </div>
          <div style={{ position: "absolute", left: 30, bottom: 30 }}>
            <Wordmark h={56} fg={INK} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 60, bottom: 60, opacity: 0.7, fontFamily: MONO, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase" }}>{p.name}</div>
        <div style={{ position: "absolute", right: 60, top: 60, opacity: 0.7, fontFamily: MONO, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase" }}>Posters</div>
      </div>
    </div>
  );

  // 10 · a wide banner: the option's colour with the lockup and line, beside a photograph
  const bannerBoard = (
    <div key="banner" style={{ ...board, background: "#060606", color: CREAM }}>
      <div style={{ position: "absolute", left: 90, top: 150, width: W - 180, height: 600, display: "flex", overflow: "hidden" }}>
        <div style={{ position: "relative", width: 580, height: 600, background: field, flex: "none" }}>
          <div style={{ position: "absolute", left: 50, top: 50 }}>
            <Bare size={84}>{p.mark}</Bare>
          </div>
          <div style={{ position: "absolute", right: 50, top: 62 }}>
            <Wordmark h={56} fg={CREAM} />
          </div>
          <div style={{ position: "absolute", left: 50, bottom: 50, width: 440, fontSize: 46, lineHeight: 1.1, letterSpacing: "-0.03em" }}>{p.line}</div>
        </div>
        <Crop scene={plan.banner ?? fall} w={W - 180 - 580} h={600} mark={p.mark} />
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, top: 750, height: 120, background: "linear-gradient(rgba(244,241,234,.07), rgba(244,241,234,0))" }} />
      <div style={{ position: "absolute", left: 90, bottom: 56, opacity: 0.7, fontFamily: MONO, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase" }}>{p.name}</div>
    </div>
  );

  // 11 · the mark in motion: a short loop particular to each mark
  const LAV = accent;
  const MOTION: Record<number, [string, ReactNode]> = {
    16: [
      "The two panels slide in beside the canvas.",
      <svg key="m" width="460" height="460" viewBox="5 5 90 90" style={{ overflow: "visible" }}>
        <path d="M17 12 H83 A7 7 0 0 1 90 19 V29 A7 7 0 0 1 83 36 H62 V81 A7 7 0 0 1 55 88 H45 A7 7 0 0 1 38 81 V36 H17 A7 7 0 0 1 10 29 V19 A7 7 0 0 1 17 12 Z" fill={CREAM} />
        <rect className="ts-mo-left" x="10" y="43" width="21" height="45" rx="7" fill={LAV} />
        <rect className="ts-mo-right" x="69" y="43" width="21" height="45" rx="7" fill={LAV} />
      </svg>,
    ],
    11: [
      "The selection box snaps on around the letter.",
      <svg key="m" width="480" height="480" viewBox="6 6 88 88" style={{ overflow: "visible" }}>
        <g transform="translate(50 50) scale(0.74) translate(-50 -52)" fill={CREAM}>
          <path d="M10 42 V36 A22 22 0 0 1 32 14 H68 A22 22 0 0 1 90 36 V42 Z" />
          <path d="M36 46 H64 V90 A28 28 0 0 1 36 62 Z" />
        </g>
        <g className="ts-mo-box">
          <rect x="12" y="13" width="76" height="74" fill="none" stroke={LAV} strokeWidth="1.8" />
          {[
            [12, 13],
            [88, 13],
            [12, 87],
            [88, 87],
          ].map(([x, y]) => (
            <rect key={`${x}${y}`} x={x - 3.4} y={y - 3.4} width="6.8" height="6.8" fill={CREAM} />
          ))}
        </g>
      </svg>,
    ],
    14: [
      "Two branches run in from the sides and drop into one.",
      <svg key="m" width="480" height="480" viewBox="2 2 96 96" style={{ overflow: "visible" }}>
        <path className="ts-draw" pathLength="1" d="M19 30 H50 V86" fill="none" stroke={CREAM} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path className="ts-draw" pathLength="1" d="M81 30 H50 V86" fill="none" stroke={CREAM} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        {[
          [19, 30],
          [81, 30],
          [50, 86],
        ].map(([x, y], k) => (
          <g key={`${x}${y}`}>
            <circle cx={x} cy={y} r="12" fill={k === 2 ? LAV : CREAM} />
            <circle cx={x} cy={y} r="5.2" fill="#0B0B0B" />
          </g>
        ))}
      </svg>,
    ],
    7: [
      "The frames fan out, one after another.",
      <div key="m" style={{ position: "relative", width: 520, height: 420 }}>
        {(
          [
            [deep, 0, "ts-mo-fan-a"],
            [LAV, 95, "ts-mo-fan-b"],
            [CREAM, 190, ""],
          ] as const
        ).map(([c, x, cls], k) => (
          <div key={c} className={cls} style={{ position: "absolute", left: 60 + x, top: 0, width: 230, height: 420, borderRadius: 56, background: c, boxShadow: "-10px 0 0 #0B0B0B", transform: "skewX(-14deg)", display: "grid", placeItems: "center", color: INK, fontSize: 210, fontWeight: 700, lineHeight: 1 }}>
            {k === 2 ? "T" : ""}
          </div>
        ))}
      </div>,
    ],
    12: [
      "The mark draws itself from the curved arm across to the square arm.",
      <div key="m" style={{ position: "relative", width: 460, height: 460 }}>
        <div className="ts-mo-wipe" style={{ position: "absolute", right: 0, top: 0, width: 460, height: 460, overflow: "hidden" }}>
          <div style={{ position: "absolute", right: 0, top: 0 }}>
            <Bare size={460}>{p.mark}</Bare>
          </div>
        </div>
      </div>,
    ],
  };
  const mo = MOTION[p.n] ?? MOTION[16];
  const motionBoard = (
    <div key="motion" style={{ ...board, background: "#0B0B0B", color: CREAM }}>
      <div style={{ position: "absolute", left: 80, top: 70, fontSize: 18, fontFamily: MONO, opacity: 0.8 }}>motion/loop</div>
      <div style={{ position: "absolute", right: 80, top: 70, opacity: 0.6, fontFamily: MONO, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase" }}>{p.name}</div>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, ...centre }}>{mo[1]}</div>
      <div style={{ position: "absolute", left: 80, bottom: 70, width: 620, fontSize: 30, lineHeight: 1.2, letterSpacing: "-0.02em", textWrap: "balance" }}>{mo[0]}</div>
      <div style={{ position: "absolute", right: 80, bottom: 64, display: "flex", alignItems: "flex-end", gap: 26 }}>
        {[96, 64, 32, 24, 16].map((sz) => (
          <div key={sz} style={{ display: "grid", justifyItems: "center", gap: 10 }}>
            {p.icon(sz)}
            <span style={{ fontSize: 14, opacity: 0.6, fontFamily: MONO }}>{sz}px</span>
          </div>
        ))}
      </div>
    </div>
  );

  // 12 · six patterns, all built from the mark
  const TW = 480;
  const TH = 372;
  const grid = (size: number, gap: number, cell: (r: number, c: number) => ReactNode, offset = 0) => {
    const step = size + gap;
    const rowsN = Math.ceil(TH / step) + 1;
    const colsN = Math.ceil(TW / step) + 2;
    return Array.from({ length: rowsN }, (_, r) =>
      Array.from({ length: colsN }, (_, c) => (
        <div key={`${r}-${c}`} style={{ position: "absolute", left: c * step - (r % 2 ? offset : 0) - gap / 2, top: r * step - gap / 2, width: size, height: size }}>
          {cell(r, c)}
        </div>
      )),
    );
  };
  const bare = (size: number, filter?: string) => (
    <Bare size={size} filter={filter}>
      {p.mark}
    </Bare>
  );
  const PATS: [string, string, string, ReactNode][] = [
    ["Line-up", "Rows of the mark, every other row upside down.", "#121212", grid(96, 28, (r) => <div style={{ transform: r % 2 ? "rotate(180deg)" : undefined }}>{bare(96)}</div>)],
    ["Brick", "The mark laid like brickwork, in one colour.", accent, grid(84, 12, () => bare(84, one), 48)],
    ["Zoom", "One grid; the mark grows as it nears the corner.", field, grid(110, 14, (r, c) => <div style={{ transform: `scale(${Math.min(1, 0.18 + (r + c) * 0.14)})` }}>{bare(110)}</div>)],
    ["Turn", "Each mark a quarter turn on from the last.", CREAM, grid(88, 30, (r, c) => <div style={{ transform: `rotate(${((r + c) % 4) * 90}deg)` }}>{bare(88, one)}</div>)],
    ["Fade", "The same row, stepping down in strength.", "#121212", grid(92, 26, (r) => <div style={{ opacity: Math.max(0.08, 1 - r * 0.28) }}>{bare(92)}</div>)],
    ["Crop", "The mark so large that only part of it shows.", "#1C1523", <div key="c" style={{ position: "absolute", left: -90, top: -120 }}>{bare(700)}</div>],
  ];
  const patternsBoard = (
    <div key="patterns" style={{ ...board, background: "#FAF8F4", color: INK }}>
      <div style={{ position: "absolute", left: 60, top: 46, fontSize: 56, fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1 }}>Six patterns, one mark.</div>
      <div style={{ position: "absolute", right: 60, top: 66, opacity: 0.6, fontFamily: MONO, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase" }}>{p.name}</div>
      <div style={{ position: "absolute", left: 60, top: 130, display: "grid", gridTemplateColumns: `repeat(3, ${TW}px)`, gap: "22px 20px" }}>
        {PATS.map(([name, text, bg, child]) => (
          <div key={name}>
            <div style={{ position: "relative", width: TW, height: TH - 60, borderRadius: 18, overflow: "hidden", background: bg }}>{child}</div>
            <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", marginTop: 12 }}>{name}</div>
            <div style={{ fontSize: 16, opacity: 0.65 }}>{text}</div>
          </div>
        ))}
      </div>
    </div>
  );

  // 13 · a tagline, and one moment in the product that the mark stands for
  const TAG: Record<number, string> = {
    16: "Everything in one window.",
    7: "Screen after screen, at speed.",
    12: "Design in. Code out.",
    11: "Select it. Change it.",
    14: "Design and code, merged.",
  };
  const soft = "rgba(14,14,14,.16)";
  const bar = (w: number | string, o = 1) => <span style={{ display: "block", height: 9, borderRadius: 9, width: w, background: soft, opacity: o }} />;
  const frame = (x: number, y: number, w: number, h: number, name: string, child?: ReactNode) => (
    <div key={name} style={{ position: "absolute", left: x, top: y }}>
      <div style={{ fontSize: 15, opacity: 0.6, marginBottom: 8 }}>{name}</div>
      <div style={{ position: "relative", width: w, height: h, background: "#FFFFFF", borderRadius: 10, boxShadow: `0 0 0 1px ${soft}`, padding: 18, display: "grid", gap: 12, alignContent: "start" }}>
        {child ?? (
          <>
            <span style={{ display: "block", height: h * 0.34, borderRadius: 6, background: "rgba(14,14,14,.07)" }} />
            {bar("80%")}
            {bar("55%")}
            <span style={{ display: "block", height: 30, width: "60%", borderRadius: 30, background: INK, marginTop: 6 }} />
          </>
        )}
      </div>
    </div>
  );
  const pointer = (x: number, y: number, color: string, who?: string) => (
    <div key={`${x}-${y}`} style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "flex-end", gap: 6 }}>
      <svg width="30" height="30" viewBox="0 0 100 100">
        <polygon points="0,0 100,33 53,53 33,100" fill={color} stroke={color} strokeWidth="6" strokeLinejoin="round" />
      </svg>
      {who && <span style={{ background: color, color: color === INK ? "#FFFFFF" : INK, fontSize: 14, fontWeight: 500, borderRadius: 20, padding: "3px 10px" }}>{who}</span>}
    </div>
  );
  const DOT = "radial-gradient(rgba(14,14,14,.16) 1.4px, rgba(0,0,0,0) 1.6px) 0 0 / 28px 28px";
  const SCENE: Record<number, ReactNode> = {
    16: (
      <div style={{ position: "absolute", left: 80, top: 250, width: 640, height: 480, background: "#FFFFFF", borderRadius: 18, boxShadow: `0 0 0 1px ${soft}, 0 30px 60px rgba(14,14,14,.10)`, overflow: "hidden" }}>
        <div style={{ height: 64, borderBottom: `1px solid ${soft}`, display: "flex", alignItems: "center", gap: 26, padding: "0 20px", fontSize: 17 }}>
          {p.icon(32)}
          {["Canvas", "Docs", "Issues", "Code"].map((t, k) => (
            <span key={t} style={{ padding: "20px 0", borderBottom: k === 0 ? `2px solid ${deep}` : "2px solid rgba(0,0,0,0)", fontWeight: k === 0 ? 600 : 400, opacity: k === 0 ? 1 : 0.6 }}>
              {t}
            </span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "130px 1fr 130px", height: 416 }}>
          <div style={{ borderRight: `1px solid ${soft}`, padding: 16, display: "grid", gap: 12, alignContent: "start" }}>{[90, 70, 80, 55, 75].map((w) => <span key={w}>{bar(`${w}%`)}</span>)}</div>
          <div style={{ position: "relative", background: `${DOT}, #FAF8F4` }}>
            <span style={{ position: "absolute", left: 60, top: 60, width: 150, height: 210, background: "#FFFFFF", borderRadius: 8, boxShadow: `0 0 0 1px ${soft}` }} />
            <span style={{ position: "absolute", left: 180, top: 150, width: 150, height: 210, background: "#FFFFFF", borderRadius: 8, boxShadow: `0 0 0 2px ${deep}` }} />
          </div>
          <div style={{ borderLeft: `1px solid ${soft}`, padding: 16, display: "grid", gap: 12, alignContent: "start" }}>{[60, 85, 70, 90].map((w) => <span key={w}>{bar(`${w}%`)}</span>)}</div>
        </div>
      </div>
    ),
    7: (
      <div style={{ position: "absolute", left: 0, top: 0, width: 800, height: H, background: `${DOT}, #EFECE5` }}>
        {frame(70, 400, 190, 270, "Sign in")}
        {frame(305, 330, 190, 270, "Home")}
        {frame(540, 260, 190, 270, "Checkout")}
        <svg width="800" height="1000" style={{ position: "absolute", inset: 0 }} fill="none" stroke={deep} strokeWidth="2" strokeLinecap="round">
          <path d="M262 540 C285 540 282 500 303 500 M497 470 C520 470 517 430 538 430" />
        </svg>
      </div>
    ),
    12: (
      <>
        {frame(70, 330, 250, 300, "Design", (
          <>
            {bar("70%")}
            {bar("45%")}
            <span style={{ display: "block", height: 54, borderRadius: 54, background: deep, marginTop: 30 }} />
          </>
        ))}
        <svg width="90" height="40" viewBox="0 0 90 40" style={{ position: "absolute", left: 345, top: 490 }} fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20 H84 M72 9 L84 20 L72 31" />
        </svg>
        <div style={{ position: "absolute", left: 460, top: 350, width: 290, background: "#121212", color: CREAM, borderRadius: 14, padding: 24 }}>
          <div style={{ fontSize: 14, opacity: 0.6, fontFamily: '"JetBrains Mono", monospace' }}>Pull request</div>
          <div style={{ fontSize: 24, lineHeight: 1.15, fontWeight: 500, letterSpacing: "-0.02em", marginTop: 10 }}>Round the primary button</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 15, marginTop: 18 }}>
            <span style={{ color: "#A5E6C4" }}>+12</span> <span style={{ color: "#FF898C" }}>−4</span>
          </div>
          <span style={{ display: "inline-block", marginTop: 20, background: LAV, color: INK, borderRadius: 30, padding: "7px 16px", fontSize: 15, fontWeight: 500 }}>Ready to merge</span>
        </div>
      </>
    ),
    11: (
      <>
        <div style={{ position: "absolute", left: 200, top: 250, width: 400, height: 260, background: "#FFFFFF", borderRadius: 6, boxShadow: `0 0 0 2px ${deep}`, padding: 26, display: "grid", gap: 14, alignContent: "start" }}>
          <span style={{ display: "block", height: 90, borderRadius: 4, background: "rgba(14,14,14,.07)" }} />
          {bar("75%")}
          {bar("50%")}
          {[
            [0, 0],
            [1, 0],
            [0, 1],
            [1, 1],
          ].map(([a, b2]) => (
            <span key={`${a}${b2}`} style={{ position: "absolute", left: a * 400 - 6, top: b2 * 260 - 6, width: 12, height: 12, background: "#FFFFFF", boxShadow: `0 0 0 2px ${deep}` }} />
          ))}
        </div>
        {pointer(560, 470, INK)}
        <div style={{ position: "absolute", left: 120, top: 620, width: 560, background: "#121212", color: CREAM, borderRadius: 16, padding: "22px 24px", display: "flex", alignItems: "center", fontSize: 24 }}>
          <span>Make the corners rounder</span>
          <span style={{ width: 22, height: 9, borderRadius: 9, background: LAV, marginLeft: 8, marginTop: 12 }} />
        </div>
      </>
    ),
    14: (
      <div style={{ position: "absolute", left: 130, top: 290, width: 540, background: "#FFFFFF", borderRadius: 18, boxShadow: `0 0 0 1px ${soft}, 0 30px 60px rgba(14,14,14,.10)`, padding: 30 }}>
        <div style={{ fontSize: 15, opacity: 0.6, fontFamily: '"JetBrains Mono", monospace' }}>Pull request</div>
        <div style={{ fontSize: 30, fontWeight: 500, letterSpacing: "-0.02em", marginTop: 8 }}>Checkout redesign</div>
        {(
          [
            ["design", "3 frames changed"],
            ["code", "12 files changed"],
          ] as const
        ).map(([branch, what]) => (
          <div key={branch} style={{ display: "grid", gridTemplateColumns: "20px 110px 1fr", alignItems: "center", gap: 12, marginTop: 20, fontSize: 19 }}>
            <span style={{ width: 14, height: 14, borderRadius: 14, boxShadow: `inset 0 0 0 3px ${INK}` }} />
            <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{branch}</span>
            <span style={{ opacity: 0.65 }}>{what}</span>
          </div>
        ))}
        <div style={{ marginTop: 28, paddingTop: 22, borderTop: `1px solid ${soft}`, display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ background: deep, color: "#FFFFFF", borderRadius: 30, padding: "8px 18px", fontSize: 17, fontWeight: 500 }}>Merged</span>
          <span style={{ fontSize: 17, opacity: 0.65 }}>into main</span>
        </div>
      </div>
    ),
  };
  const voiceBoard = (
    <div key="voice" style={{ ...board, background: "#EFECE5", color: INK, display: "flex", flexDirection: flip ? "row-reverse" : "row" }}>
      <div style={{ position: "relative", width: W / 2, height: H, background: field, color: CREAM }}>
        <div style={{ position: "absolute", left: 70, top: 64 }}>
          <Bare size={76}>{p.mark}</Bare>
        </div>
        <div style={{ position: "absolute", left: 70, right: 70, top: 300, fontSize: 104, lineHeight: 0.98, fontWeight: 460, letterSpacing: "-0.05em", textWrap: "balance" }}>{TAG[p.n] ?? ""}</div>
        <div style={{ position: "absolute", left: 70, bottom: 64, width: 520, fontSize: 24, lineHeight: 1.35, opacity: 0.75, textWrap: "balance" }}>{p.line}</div>
      </div>
      <div style={{ position: "relative", width: W / 2, height: H, overflow: "hidden" }}>{SCENE[p.n] ?? null}</div>
    </div>
  );

  // 14 · the key visual: the option's own mood photograph with the logo on it, composed differently for each option
  const world = WORLD[p.n] ?? WORLD[16];
  const photo = (style?: CSSProperties) => <img src={world.kv} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: p.n === 7 ? "hue-rotate(12deg) saturate(1.1)" : undefined, ...style }} />;
  const lockW = (hgt: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: hgt * 0.28 }}>
      <Bare size={hgt} filter={white1}>
        {mono}
      </Bare>
      <Wordmark h={hgt * 0.66} fg="#FFFFFF" />
    </div>
  );
  const kvBoard =
    i === 0 ? (
      <div key="kv" style={{ ...board, background: field, color: "#FFFFFF" }}>
        {photo()}
        <div style={{ position: "absolute", inset: 0, ...centre, paddingBottom: 120 }}>{lockW(150)}</div>
        <div style={{ position: "absolute", left: 70, bottom: 60, fontSize: 24, opacity: 0.85 }}>{TAG[p.n]}</div>
        <div style={{ position: "absolute", right: 70, bottom: 60, opacity: 0.7, fontFamily: MONO, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase" }}>tempo.new</div>
      </div>
    ) : i === 1 ? (
      <div key="kv" style={{ ...board, background: field, color: "#FFFFFF" }}>
        {photo()}
        <div style={{ position: "absolute", left: 70, top: 64, width: 760, fontSize: 92, lineHeight: 0.98, fontWeight: 460, letterSpacing: "-0.05em" }}>{TAG[p.n]}</div>
        <div style={{ position: "absolute", right: -70, bottom: -150, opacity: 0.92 }}>
          <Bare size={760} filter={white1}>
            {mono}
          </Bare>
        </div>
        <div style={{ position: "absolute", left: 70, bottom: 60 }}>
          <Wordmark h={60} fg="#FFFFFF" />
        </div>
      </div>
    ) : i === 2 ? (
      <div key="kv" style={{ ...board, background: field, color: CREAM }}>
        <div style={{ position: "absolute", left: 60, top: 60, right: 60, bottom: 150, overflow: "hidden" }}>
          {photo()}
          <div style={{ position: "absolute", inset: 0, ...centre }}>{lockW(140)}</div>
        </div>
        <div style={{ position: "absolute", left: 60, bottom: 56, fontSize: 40, letterSpacing: "-0.03em" }}>{TAG[p.n]}</div>
        <div style={{ position: "absolute", right: 60, bottom: 64, opacity: 0.7, fontFamily: MONO, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase" }}>{p.name}</div>
      </div>
    ) : i === 3 ? (
      <div key="kv" style={{ ...board, background: accent, color: INK, display: "flex" }}>
        <div style={{ position: "relative", width: 1000, height: H, flex: "none" }}>
          {photo()}
          <div style={{ position: "absolute", left: 70, bottom: 64, color: "#FFFFFF", fontSize: 76, lineHeight: 1, fontWeight: 460, letterSpacing: "-0.05em", width: 700 }}>{TAG[p.n]}</div>
        </div>
        <div style={{ position: "relative", width: 600, height: H, display: "grid", justifyItems: "center", alignContent: "center", gap: 40 }}>
          <Bare size={300} filter={one}>
            {mono}
          </Bare>
          <Wordmark h={84} fg={INK} />
        </div>
      </div>
    ) : (
      <div key="kv" style={{ ...board, background: field, color: "#FFFFFF" }}>
        {photo()}
        <div style={{ position: "absolute", inset: 0, display: "grid", justifyItems: "center", alignContent: "center", gap: 44 }}>
          <div style={{ borderRadius: 60, boxShadow: "0 40px 80px rgba(0,0,0,.45)" }}>{p.icon(260)}</div>
          <Wordmark h={84} fg="#FFFFFF" />
        </div>
        <div style={{ position: "absolute", left: 70, bottom: 60, fontSize: 24, opacity: 0.85 }}>{TAG[p.n]}</div>
      </div>
    );

  // 15 · two products in the option's own colour, printed in one colour
  const [m1, m2] = world.items;
  const warm: CSSProperties | undefined = p.n === 7 ? { filter: "hue-rotate(16deg) saturate(1.25)" } : undefined;
  const tagAt = (text: string, style: CSSProperties) => <div style={{ position: "absolute", fontSize: 20, color: INK, background: "rgba(255,255,255,.82)", borderRadius: 30, padding: "6px 16px", ...style }}>{text}</div>;
  const cmerchBoard =
    i % 3 === 0 ? (
      <div key="cmerch" style={{ ...board, background: field, display: "flex" }}>
        <Crop scene={m1} w={W / 2} h={H} mark={mono} ink={one} style={warm} />
        <Crop scene={m2} w={W / 2} h={H} mark={mono} ink={one} style={warm} />
        {tagAt(m1.name, { left: 40, bottom: 40 })}
        {tagAt(m2.name, { left: W / 2 + 40, bottom: 40 })}
      </div>
    ) : i % 3 === 1 ? (
      <div key="cmerch" style={{ ...board, background: field, display: "flex", flexDirection: flip ? "row-reverse" : "row" }}>
        <Crop scene={m1} w={1000} h={H} mark={mono} ink={one} style={warm} />
        <div style={{ position: "relative", width: 600, height: H, background: accent, display: "grid", alignContent: "space-between", padding: 40 }}>
          <div style={{ fontSize: 22, color: INK }}>{p.name}, in {(PAL[p.n]?.accentName ?? "colour").toLowerCase()}</div>
          <div style={{ width: 520, height: 520, overflow: "hidden", borderRadius: 12 }}>
            <Crop scene={m2} w={520} h={520} mark={mono} ink={one} style={warm} />
          </div>
          <div style={{ fontSize: 20, color: INK, opacity: 0.75 }}>
            {m1.name} and {m2.name.toLowerCase()}
          </div>
        </div>
      </div>
    ) : (
      <div key="cmerch" style={{ ...board, background: field, color: CREAM }}>
        <div style={{ position: "absolute", left: 60, top: 60, display: "flex", gap: 30 }}>
          <Crop scene={m1} w={725} h={760} mark={mono} ink={one} style={warm} />
          <Crop scene={m2} w={725} h={760} mark={mono} ink={one} style={warm} />
        </div>
        <div style={{ position: "absolute", left: 60, bottom: 62, fontSize: 28, letterSpacing: "-0.02em" }}>
          {m1.name} and {m2.name.toLowerCase()}
        </div>
        <div style={{ position: "absolute", right: 60, bottom: 66, opacity: 0.7, fontFamily: MONO, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase" }}>{p.name}</div>
      </div>
    );

  // 16 · the specification, written the way a developer would read it: tokens as code, and the mark on a measured grid
  const slug = p.name.toLowerCase().replace(/[^a-z]+/g, "-");
  const tok: [string, string][] = [
    ["--tempo-ink", "#0E0E0E"],
    ["--tempo-cream", "#F4F1EA"],
    ["--tempo-accent", accent],
    ["--tempo-deep", deep],
    ["--tempo-field", field],
  ];
  const dim = "rgba(244,241,234,.45)";
  const codeLine = (n: number, child: ReactNode) => (
    <div key={n} style={{ display: "grid", gridTemplateColumns: "44px 1fr", fontFamily: MONO, fontSize: 24, lineHeight: 1.75 }}>
      <span style={{ color: dim, opacity: 0.6 }}>{String(n).padStart(2, "0")}</span>
      <span>{child}</span>
    </div>
  );
  const sw = (hex: string) => <span style={{ display: "inline-block", width: 16, height: 16, borderRadius: 4, background: hex, marginRight: 10, verticalAlign: "-1px", boxShadow: "0 0 0 1px rgba(244,241,234,.25)" }} />;
  const GRID = 520;
  const ticks = [0, 25, 50, 75, 100];
  const codePanel = (
    <div key="code" style={{ position: "relative", width: W / 2, height: H, background: i % 2 ? "#0B0B0B" : field, color: CREAM, flex: "none" }}>
      <div style={{ position: "absolute", left: 70, top: 62, right: 70, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 18, color: dim }}>
        <span>tokens/{slug}.css</span>
        <span>example</span>
      </div>
      <div style={{ position: "absolute", left: 70, top: 240, right: 60 }}>
        {codeLine(1, <span style={{ color: dim }}>{`/* Tempo logo · ${p.name} */`}</span>)}
        {codeLine(2, <>{":root {"}</>)}
        {tok.map(([k, v], n) =>
          codeLine(
            3 + n,
            <span style={{ paddingLeft: 30 }}>
              <span style={{ color: accent }}>{k}</span>: {sw(v)}
              {v};
            </span>,
          ),
        )}
        {codeLine(8, <>{"}"}</>)}
        {codeLine(9, <>&nbsp;</>)}
        {codeLine(10, <>{".tempo-mark {"}</>)}
        {codeLine(11, <span style={{ paddingLeft: 30 }}><span style={{ color: accent }}>aspect-ratio</span>: 1 / 1;</span>)}
        {codeLine(12, <span style={{ paddingLeft: 30 }}><span style={{ color: accent }}>min-width</span>: 16px; <span style={{ color: dim }}>{"/* 8 mm in print */"}</span></span>)}
        {codeLine(13, <>{"}"}</>)}
      </div>
    </div>
  );
  const gridPanel = (
    <div key="grid" style={{ position: "relative", width: W / 2, height: H, background: "#101010", color: CREAM, flex: "none" }}>
      <div style={{ position: "absolute", left: 70, top: 62, right: 70, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 18, color: dim }}>
        <span>{slug}.svg</span>
        <span>viewBox 0 0 100 100</span>
      </div>
      <div style={{ position: "absolute", left: (W / 2 - GRID) / 2, top: 250, width: GRID, height: GRID }}>
        <svg width={GRID} height={GRID} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible" }} fill="none">
          {Array.from({ length: 21 }, (_, k) => (
            <g key={k} stroke={k % 5 === 0 ? "rgba(244,241,234,.28)" : "rgba(244,241,234,.1)"} strokeWidth="0.25">
              <line x1={k * 5} y1="0" x2={k * 5} y2="100" />
              <line x1="0" y1={k * 5} x2="100" y2={k * 5} />
            </g>
          ))}
          <circle cx="50" cy="50" r="50" stroke={accent} strokeWidth="0.3" strokeDasharray="1.2 1.2" />
          <path d="M0 0 L100 100 M100 0 L0 100" stroke={accent} strokeWidth="0.25" strokeDasharray="1.2 1.2" opacity="0.7" />
        </svg>
        <div style={{ position: "absolute", inset: 0 }}>
          <Bare size={GRID}>{p.mark}</Bare>
        </div>
        {ticks.map((v) => (
          <span key={`x${v}`} style={{ position: "absolute", left: (v / 100) * GRID - 20, top: -30, width: 40, textAlign: "center", fontFamily: MONO, fontSize: 14, color: dim }}>
            {v}
          </span>
        ))}
        {ticks.map((v) => (
          <span key={`y${v}`} style={{ position: "absolute", left: -44, top: (v / 100) * GRID - 9, width: 34, textAlign: "right", fontFamily: MONO, fontSize: 14, color: dim }}>
            {v}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, bottom: 62, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 18, color: dim }}>
        <span>grid 100 × 100</span>
        <span>min 16px</span>
      </div>
    </div>
  );
  // Each option's technical board is a different kind of document: a stylesheet, a motion spec, a component, a
  // token file with measured contrast, a terminal.
  const pane = (key: string, bg: string, tl: string, tr: string, child: ReactNode, bl?: string, br?: string) => (
    <div key={key} style={{ position: "relative", width: W / 2, height: H, background: bg, color: CREAM, flex: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 70, top: 62, right: 70, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 18, color: dim }}>
        <span>{tl}</span>
        <span>{tr}</span>
      </div>
      {child}
      {(bl || br) && (
        <div style={{ position: "absolute", left: 70, right: 70, bottom: 62, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 18, color: dim }}>
          <span>{bl}</span>
          <span>{br}</span>
        </div>
      )}
    </div>
  );
  const code = (top: number, lines: ReactNode[]) => <div style={{ position: "absolute", left: 70, top, right: 60 }}>{lines.map((l, n) => codeLine(n + 1, l))}</div>;
  const kw = (t: string) => <span style={{ color: accent }}>{t}</span>;
  const cm = (t: string) => <span style={{ color: dim }}>{t}</span>;
  const ind = (child: ReactNode, n = 1) => <span style={{ paddingLeft: 30 * n }}>{child}</span>;
  const lum = (hex: string) => {
    const v = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  };
  const ratio = (x: string, y: string) => {
    const [hi, lo] = [lum(x), lum(y)].sort((m, n) => n - m);
    return (hi + 0.05) / (lo + 0.05);
  };
  let tokensBoard: ReactNode;
  if (i === 1) {
    // motion spec: the real timings of the loop, as a timeline and as code
    const rows: [string, number, number, string][] = [
      ["sheet-back", 10, 40, deep],
      ["sheet-middle", 18, 48, accent],
      ["sheet-front", 0, 0, CREAM],
    ];
    tokensBoard = (
      <div key="tokens" style={{ ...board, display: "flex" }}>
        {pane(
          "a",
          "#0B0B0B",
          "motion/timeline",
          "4.5s loop",
          <div style={{ position: "absolute", left: 70, right: 70, top: 250 }}>
            <div style={{ display: "grid", gridTemplateColumns: "190px 1fr", fontFamily: MONO, fontSize: 15, color: dim, marginBottom: 14 }}>
              <span />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                {["0", "25", "50", "75", "100%"].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            {rows.map(([name, from, to, c]) => (
              <div key={name} style={{ display: "grid", gridTemplateColumns: "190px 1fr", alignItems: "center", height: 76, borderTop: "1px solid rgba(244,241,234,.14)", fontFamily: MONO, fontSize: 19 }}>
                <span>{name}</span>
                <div style={{ position: "relative", height: 22, background: "rgba(244,241,234,.06)" }}>
                  {to > 0 ? <span style={{ position: "absolute", left: `${from}%`, width: `${to - from}%`, top: 0, bottom: 0, background: c }} /> : <span style={{ position: "absolute", left: 0, width: 4, top: 0, bottom: 0, background: c }} />}
                  {to > 0 && <span style={{ position: "absolute", left: `${to}%`, width: `${88 - to}%`, top: 9, height: 4, background: c, opacity: 0.4 }} />}
                </div>
              </div>
            ))}
            <div style={{ marginTop: 44, display: "flex", alignItems: "center", gap: 30 }}>
              <svg width="150" height="150" viewBox="0 0 100 100" fill="none">
                <rect x="0.5" y="0.5" width="99" height="99" stroke="rgba(244,241,234,.2)" />
                <path d="M0 100 C20 30 20 0 100 0" stroke={accent} strokeWidth="2" />
              </svg>
              <div style={{ fontFamily: MONO, fontSize: 18, lineHeight: 1.6 }}>
                {cm("easing")}
                <br />
                cubic-bezier(.2, .7, .2, 1)
              </div>
            </div>
          </div>,
          "move, then hold",
          "back to start",
        )}
        {pane(
          "b",
          field,
          "motion/fan.css",
          "example",
          code(250, [
            cm("/* each back sheet slides out from behind the front */"),
            <>{kw("@keyframes")} fan-back {"{"}</>,
            ind(<>0%, 10% {"{"} {kw("margin-left")}: 170px; {"}"}</>),
            ind(<>40%, 88% {"{"} {kw("margin-left")}: 0; {"}"}</>),
            ind(<>100% {"{"} {kw("margin-left")}: 170px; {"}"}</>),
            <>{"}"}</>,
            <>&nbsp;</>,
            <>.sheet-back {"{"}</>,
            ind(<>{kw("animation")}: fan-back 4.5s infinite;</>),
            ind(<>{kw("transform")}: skewX(-14deg);</>),
            <>{"}"}</>,
          ]),
        )}
      </div>
    );
  } else if (i === 2) {
    // a component: how the mark is called in code, beside every size it renders at
    tokensBoard = (
      <div key="tokens" style={{ ...board, display: "flex" }}>
        {pane(
          "a",
          field,
          "components/TempoMark.tsx",
          "example",
          code(250, [
            <>{kw("export function")} TempoMark({"{"} size = 32 {"}"}) {"{"}</>,
            ind(cm("// below 32 px the chevron is dropped")),
            ind(<>{kw("const")} detail = size {">"} 32;</>),
            ind(<>{kw("return")} (</>),
            ind(<>{"<"}svg width={"{"}size{"}"}{">"}</>, 2),
            ind(<>{"<"}Arms /{">"}</>, 3),
            ind(<>{"{"}detail && {"<"}Chevron /{">"}{"}"}</>, 3),
            ind(<>{"</"}svg{">"}</>, 2),
            ind(<>);</>),
            <>{"}"}</>,
          ]),
        )}
        {pane(
          "b",
          "#0B0B0B",
          "render",
          "5 sizes",
          <div style={{ position: "absolute", left: 70, right: 70, top: 230, bottom: 130, background: "radial-gradient(rgba(244,241,234,.14) 1.4px, rgba(0,0,0,0) 1.6px) 0 0 / 28px 28px", display: "flex", alignItems: "flex-end", justifyContent: "space-around", padding: "0 30px 60px" }}>
            {[256, 128, 64, 32, 16].map((sz) => (
              <div key={sz} style={{ display: "grid", justifyItems: "center", gap: 16 }}>
                {p.icon(sz)}
                <span style={{ fontFamily: MONO, fontSize: 15, color: dim }}>{sz}</span>
              </div>
            ))}
          </div>,
          "size in px",
          "detail > 32",
        )}
      </div>
    );
  } else if (i === 3) {
    // a token file, and the contrast of each pairing, measured
    const pairs: [string, string, string, string][] = [
      ["cream", "field", CREAM, field],
      ["accent", "field", accent, field],
      ["ink", "accent", INK, accent],
      ["ink", "cream", INK, CREAM],
      ["cream", "ink", CREAM, INK],
    ];
    tokensBoard = (
      <div key="tokens" style={{ ...board, display: "flex" }}>
        {pane(
          "a",
          "#0B0B0B",
          `tokens/${slug}.json`,
          "example",
          code(250, [
            <>{"{"}</>,
            ind(<>{kw('"mark"')}: {"{"}</>),
            ind(<>{kw('"grid"')}: 100,</>, 2),
            ind(<>{kw('"minSize"')}: 16</>, 2),
            ind(<>{"},"}</>),
            ind(<>{kw('"color"')}: {"{"}</>),
            ...tok.slice(2).map(([k, v], n) => ind(<>{kw(`"${k.replace("--tempo-", "")}"`)}: {sw(v)}"{v}"{n < 2 ? "," : ""}</>, 2)),
            ind(<>{"}"}</>),
            <>{"}"}</>,
          ]),
        )}
        {pane(
          "b",
          field,
          "contrast",
          "WCAG ratio",
          <div style={{ position: "absolute", left: 70, right: 70, top: 240 }}>
            {pairs.map(([fgN, bgN, fgC, bgC]) => {
              const r = ratio(fgC, bgC);
              return (
                <div key={fgN + bgN} style={{ display: "grid", gridTemplateColumns: "150px 1fr 110px 70px", alignItems: "center", gap: 20, height: 96, borderTop: "1px solid rgba(244,241,234,.16)", fontFamily: MONO, fontSize: 19 }}>
                  <div style={{ height: 60, background: bgC, color: fgC, display: "grid", placeItems: "center", fontFamily: "inherit", fontSize: 28, fontWeight: 600, boxShadow: "inset 0 0 0 1px rgba(244,241,234,.2)" }}>Aa</div>
                  <span>
                    {fgN} {cm("on")} {bgN}
                  </span>
                  <span style={{ textAlign: "right" }}>{r.toFixed(1)} : 1</span>
                  <span style={{ textAlign: "right", color: r >= 4.5 ? accent : dim }}>{r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA large" : "fail"}</span>
                </div>
              );
            })}
          </div>,
          "AA large = large text only",
          "computed",
        )}
      </div>
    );
  } else if (i === 4) {
    // a terminal, and the three node positions of the mark
    const nodes: [number, number, string][] = [
      [19, 22, "design"],
      [81, 22, "code"],
      [50, 78, "main"],
    ];
    tokensBoard = (
      <div key="tokens" style={{ ...board, display: "flex" }}>
        {pane(
          "a",
          "#0B0B0B",
          "terminal",
          "example",
          code(250, [
            <>{cm("$")} git log --graph --oneline</>,
            <>{kw("*")}   merge design into main</>,
            <>{kw("|\\")}</>,
            <>{kw("| *")} design: checkout frames</>,
            <>{kw("* |")} code: checkout components</>,
            <>{kw("|/")}</>,
            <>{kw("*")} main</>,
            <>&nbsp;</>,
            <>{cm("$")} <span style={{ display: "inline-block", width: 14, height: 26, background: accent, verticalAlign: "-4px" }} /></>,
          ]),
        )}
        {pane(
          "b",
          field,
          `${slug}.svg`,
          "3 nodes",
          <div style={{ position: "absolute", left: (W / 2 - GRID) / 2, top: 250, width: GRID, height: GRID }}>
            <svg width={GRID} height={GRID} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible" }} fill="none">
              {Array.from({ length: 11 }, (_, k) => (
                <g key={k} stroke="rgba(244,241,234,.14)" strokeWidth="0.25">
                  <line x1={k * 10} y1="0" x2={k * 10} y2="100" />
                  <line x1="0" y1={k * 10} x2="100" y2={k * 10} />
                </g>
              ))}
            </svg>
            <div style={{ position: "absolute", inset: 0 }}>
              <Bare size={GRID}>{p.mark}</Bare>
            </div>
            {nodes.map(([x, y, name]) => (
              <span key={name} style={{ position: "absolute", left: y > 50 ? (x / 100) * GRID + 84 : (x / 100) * GRID - 75, top: y > 50 ? (y / 100) * GRID - 44 : -64, width: 150, textAlign: y > 50 ? "left" : "center", fontFamily: MONO, fontSize: 16, lineHeight: 1.35, color: CREAM }}>
                {name}
                <br />
                {cm(`x ${x}  y ${y}`)}
              </span>
            ))}
          </div>,
          "node radius 12",
          "line 9",
        )}
      </div>
    );
  } else {
    tokensBoard = (
      <div key="tokens" style={{ ...board, display: "flex" }}>
        {[codePanel, gridPanel]}
      </div>
    );
  }

  // 17 · the app icon in the macOS dock, on the option's own photograph as the desktop
  const dockBoard = (
    <div key="dock" style={{ ...board, background: field, color: "#FFFFFF" }}>
      {photo({ filter: `${p.n === 7 ? "hue-rotate(12deg) " : ""}blur(${i % 2 ? 0 : 6}px) brightness(${i % 2 ? 0.8 : 0.9})`, transform: "scale(1.06)" })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 44, background: "rgba(0,0,0,.28)", display: "flex", alignItems: "center", gap: 26, padding: "0 26px", fontSize: 17 }}>
        <span style={{ fontWeight: 700 }}>Tempo</span>
        {["File", "Edit", "View", "Window", "Help"].map((m) => (
          <span key={m} style={{ opacity: 0.9 }}>
            {m}
          </span>
        ))}
        <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 15, opacity: 0.9 }}>09:41</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 46, display: "grid", justifyItems: "center" }}>
        <DockStrip icon={p.icon} size={i % 2 ? 92 : 84} dark />
      </div>
      <div style={{ position: "absolute", left: 70, top: 96, fontFamily: MONO, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.8 }}>In the dock</div>
      <div style={{ position: "absolute", right: 70, top: 96, fontFamily: MONO, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.7 }}>{p.name}</div>
    </div>
  );

  const all: Record<Kind, ReactNode> = { hero, use, system, triptych, screen, cards: cardsBoard, books: booksBoard, envelope: envelopeBoard, posters: posterBoard, banner: bannerBoard, motion: motionBoard, patterns: patternsBoard, voice: voiceBoard, kv: kvBoard, cmerch: cmerchBoard, tokens: tokensBoard, dock: dockBoard };
  return plan.boards.map((k) => all[k]);
}
