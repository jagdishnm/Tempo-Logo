// MERCHANDISE — twelve plain objects the mark can be printed on, drawn flat. Each guidelines deck shows a different
// three of them, in a different colourway, so no two decks carry the same merchandise.
//
// Every object is drawn in a 200 x 200 box in one colour, with a slightly darker tone for its second part (a brim,
// a lid, a spine). `slot` says where the logo sits on it: centre x, centre y, and size.
import type { ReactNode } from "react";

type Item = { name: string; slot: [number, number, number]; draw: (fill: string, shade: string) => ReactNode };

export const MERCH: Item[] = [
  {
    name: "Tote bag",
    slot: [100, 126, 62],
    draw: (f) => (
      <>
        <path d="M70 72 C70 18 130 18 130 72" fill="none" stroke={f} strokeWidth="9" />
        <rect x="40" y="68" width="120" height="114" rx="4" fill={f} />
      </>
    ),
  },
  {
    name: "T-shirt",
    slot: [100, 98, 46],
    draw: (f, s) => (
      <>
        <path d="M70 30 L45 38 L18 62 L36 88 L52 78 V176 H148 V78 L164 88 L182 62 L155 38 L130 30 C124 46 76 46 70 30 Z" fill={f} />
        <path d="M70 30 C76 46 124 46 130 30 C124 38 76 38 70 30 Z" fill={s} />
      </>
    ),
  },
  {
    name: "Mug",
    slot: [90, 104, 50],
    draw: (f) => (
      <>
        <path d="M134 78 H150 A24 24 0 0 1 150 130 H134" fill="none" stroke={f} strokeWidth="12" />
        <rect x="44" y="50" width="92" height="108" rx="10" fill={f} />
      </>
    ),
  },
  {
    name: "Cap",
    slot: [100, 92, 36],
    draw: (f, s) => (
      <>
        <path d="M40 124 A60 62 0 0 1 160 124 Z" fill={f} />
        <path d="M40 124 H160 C186 126 194 138 188 146 C150 134 82 132 40 136 Z" fill={s} />
        <circle cx="100" cy="62" r="5" fill={s} />
      </>
    ),
  },
  {
    name: "Notebook",
    slot: [110, 88, 48],
    draw: (f, s) => (
      <>
        <rect x="52" y="22" width="100" height="156" rx="6" fill={f} />
        <rect x="52" y="22" width="15" height="156" rx="6" fill={s} />
        <rect x="134" y="22" width="5" height="156" fill={s} />
      </>
    ),
  },
  {
    name: "Pin badge",
    slot: [100, 100, 70],
    draw: (f, s) => (
      <>
        <circle cx="100" cy="100" r="68" fill={s} />
        <circle cx="100" cy="100" r="60" fill={f} />
      </>
    ),
  },
  {
    name: "Water bottle",
    slot: [100, 114, 42],
    draw: (f, s) => (
      <>
        <rect x="82" y="16" width="36" height="24" rx="5" fill={s} />
        <rect x="66" y="42" width="68" height="142" rx="16" fill={f} />
      </>
    ),
  },
  {
    name: "Laptop sticker",
    slot: [100, 90, 46],
    draw: (f, s) => (
      <>
        <rect x="26" y="40" width="148" height="100" rx="8" fill={f} />
        <path d="M10 146 H190 L180 160 H20 Z" fill={s} />
      </>
    ),
  },
  {
    name: "Hoodie",
    slot: [100, 96, 40],
    draw: (f, s) => (
      <>
        <path d="M66 34 L40 44 L14 74 L34 98 L50 86 V178 H150 V86 L166 98 L186 74 L160 44 L134 34 Z" fill={f} />
        <path d="M66 34 C70 4 130 4 134 34 C124 54 76 54 66 34 Z" fill={s} />
        <path d="M70 140 H130 V178 H70 Z" fill={s} />
      </>
    ),
  },
  {
    name: "Phone case",
    slot: [100, 116, 42],
    draw: (f, s) => (
      <>
        <rect x="62" y="18" width="76" height="164" rx="16" fill={f} />
        <rect x="72" y="28" width="28" height="28" rx="9" fill={s} />
      </>
    ),
  },
  {
    name: "Staff badge",
    slot: [100, 126, 46],
    draw: (f, s) => (
      <>
        <path d="M66 0 L96 74 M134 0 L104 74" fill="none" stroke={s} strokeWidth="9" />
        <rect x="54" y="70" width="92" height="114" rx="9" fill={f} />
      </>
    ),
  },
  {
    name: "Coffee cup",
    slot: [100, 112, 44],
    draw: (f, s) => (
      <>
        <path d="M54 46 H146 L134 182 H66 Z" fill={f} />
        <rect x="46" y="30" width="108" height="18" rx="6" fill={s} />
      </>
    ),
  },
];

/** Which three objects deck n shows. No two decks get the same three. */
export function merchFor(n: number): number[] {
  const a = (n - 1) % 12;
  const lap = Math.floor((n - 1) / 12);
  return [a, (a + 3 + lap * 2) % 12, (a + 7 + lap) % 12];
}

/** One object with the logo on it. `logo(size)` returns the logo at that pixel size. */
export function MerchItem({ item, size, fill, shade, logo }: { item: Item; size: number; fill: string; shade: string; logo: (px: number) => ReactNode }) {
  const k = size / 200;
  const [cx, cy, s] = item.slot;
  return (
    <div style={{ position: "relative", width: size, height: size, flex: "none" }}>
      <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}>
        {item.draw(fill, shade)}
      </svg>
      <div style={{ position: "absolute", left: (cx - s / 2) * k, top: (cy - s / 2) * k }}>{logo(s * k)}</div>
    </div>
  );
}
