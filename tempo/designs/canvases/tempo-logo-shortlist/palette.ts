// Each of the five best options has its own colour world, taken from the tempo.new accent colours.
// `accent` replaces the lavender in the mark and on the boards; `deep` replaces the deep lavender; `field` is the dark ground.
export type Pal = { cls: string; field: string; accent: string; deep: string; accentName: string; deepName: string };
export const PAL: Record<number, Pal> = {
  16: { cls: "pal-lavender", field: "#321D43", accent: "#B46CF8", deep: "#6808C3", accentName: "Lavender", deepName: "Deep lavender" },
  7: { cls: "pal-salmon", field: "#3A1216", accent: "#FF898C", deep: "#CC5659", accentName: "Salmon", deepName: "Deep salmon" },
  12: { cls: "pal-mint", field: "#0F2A20", accent: "#A5E6C4", deep: "#2F8F6B", accentName: "Mint", deepName: "Deep mint" },
  11: { cls: "pal-mustard", field: "#2B2408", accent: "#FFD55F", deep: "#997921", accentName: "Mustard", deepName: "Deep mustard" },
  14: { cls: "pal-blueberry", field: "#06263A", accent: "#34BFFD", deep: "#016997", accentName: "Blueberry", deepName: "Deep blueberry" },
};
const LIGHT = ["#B46CF8", "#9B3BF6", "#CD9DFA"];
const DARK = ["#6808C3", "#820AF4"];
/** The colour list of a mark, with its lavenders swapped for the option's own colours. */
export function recolour(n: number, colours: [string, string][]): [string, string][] {
  const pal = PAL[n];
  if (!pal) return colours;
  const out: [string, string][] = [];
  for (const [name, hex] of colours) {
    const next: [string, string] = LIGHT.includes(hex.toUpperCase()) ? [pal.accentName, pal.accent] : DARK.includes(hex.toUpperCase()) ? [pal.deepName, pal.deep] : [name, hex];
    if (!out.some((c) => c[1] === next[1])) out.push(next);
  }
  return out;
}
