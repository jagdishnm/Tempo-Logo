// Shared switches, kept in a file of their own so that editing the boards never recreates them.
import { createContext } from "react";

/** When true, a logo's storyboard renders its guidelines instead of its presentation board. */
export const GuideCtx = createContext(false);
/** When set to "A", "B" or "C", a best option renders a two-board preview of that direction. */
export const LookCtx = createContext("");
