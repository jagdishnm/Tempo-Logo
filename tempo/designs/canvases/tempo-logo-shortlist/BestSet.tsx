// THE FIVE BEST OPTIONS — six boards each, built from the three premium directions in Looks.tsx
// (A quiet, B photo-led, C specification). Every option mixes all three, in a sequence of its own, so no two sets
// run the same way: Buddy opens on a photograph, Beats on a specification sheet, The Kit and Allegro on a quiet
// cover, and Prompt stays dark for its first three boards.
import { useContext } from "react";
import { LookCtx } from "./ctx";
import { LookPreview, LookSet, type Look } from "./Looks";
import { PAL } from "./palette";
import type { SetProps } from "./Sets";

// per option: its deep colour, its accent, and the direction of each board
// (cover, logo, elements, construction, colour, merchandise)
// Each option is presented in one direction of its own, start to finish, and no two options share a direction.
const DIR: Record<number, { field: string; accent: string; seq: Look[] }> = {
  10: { field: "#321D43", accent: "#B46CF8", seq: ["C", "C", "C", "C", "C", "C"] }, // Buddy: specification, white and exact
  12: { field: "#1C1523", accent: "#B46CF8", seq: ["E", "E", "E", "E", "E", "E"] }, // Flow: white with a lavender rail
  1: { field: "#3A1F57", accent: "#B46CF8", seq: ["B", "B", "B", "B", "B", "B"] }, // Prompt: photo-led and black
  11: { field: "#2B2408", accent: "#FFD55F", seq: ["B", "B", "B", "B", "B", "B"] }, // Select: photo-led and black
  14: { field: "#06263A", accent: "#34BFFD", seq: ["C", "C", "C", "C", "C", "C"] }, // Merge: specification, white and exact
  16: { field: "#321D43", accent: "#B46CF8", seq: ["A", "A", "A", "A", "A", "A"] }, // Workspace: quiet cream and serif
  7: { field: "#4D2672", accent: "#B46CF8", seq: ["D", "D", "D", "D", "D", "D"] }, // Allegro: a field of deep lavender
};

export function BestSet(p: SetProps) {
  const look = useContext(LookCtx);
  if (look) return <LookPreview look={look} p={p} />;
  const d = DIR[p.n] ?? DIR[10];
  const pal = PAL[p.n] ?? PAL[16];
  return <LookSet p={p} seq={d.seq} field={pal.field} accent={pal.accent} deep={pal.deep} cls={pal.cls} />;
}
