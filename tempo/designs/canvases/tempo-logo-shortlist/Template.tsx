// The logo page. Every logo is shown in its own presentation format (Formats.tsx): no two boards share a layout.
// This file only keeps the page's inputs stable, so each storyboard file stays a short list of facts about its mark,
// and holds the plain app-icon tile the newer marks are drawn on.
import { useContext, type ReactNode } from "react";
import { FORMATS } from "./Formats";
import { GuideCtx } from "./ctx";
import { Guidelines } from "./Guidelines";
import { SmallCtx } from "./shared";

export const TOTAL = 19;
export type Layout = "left" | "right" | "top" | "center";

/** A plain app-icon tile: one flat near-black, the mark at 80%. No gradient, no highlight, no shadow. */
export function Tile({ size, children }: { size: number; children: ReactNode }) {
  return (
    <div style={{ width: size, height: size, flex: "none", borderRadius: size * 0.225, overflow: "hidden", background: "#161616" }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
        <g transform="translate(50 50) scale(0.8) translate(-50 -50)">
          <SmallCtx.Provider value={size <= 32}>{children}</SmallCtx.Provider>
        </g>
      </svg>
    </div>
  );
}

type Props = {
  n: number;
  name: string;
  line: string;
  why: string;
  /** kept so the storyboard files do not have to change; the formats do not show these */
  mood?: string;
  principle?: string;
  layout?: Layout;
  tone?: "professional" | "playful" | "modern";
  stage?: string;
  brightStage?: boolean;
  light?: boolean;
  /** the bare mark on its construction lines, where one exists */
  heroArt?: (size: number) => ReactNode;
  icon: (size: number) => ReactNode;
  /** the mark at 40px, for dark grounds */
  mark: ReactNode;
};

export function LogoPage({ n, name, line, why, principle, icon, mark, heroArt }: Props) {
  // the same storyboard file serves both canvases: its presentation board here, its guidelines deck on the other
  const guide = useContext(GuideCtx);
  if (guide) return <Guidelines n={n} name={name} line={line} why={why} principle={principle} icon={icon} mark={mark} heroArt={heroArt} />;
  const Format = FORMATS[(n - 1) % FORMATS.length];
  return <>{Format({ name, line, why, icon, mark, heroArt })}</>;
}
