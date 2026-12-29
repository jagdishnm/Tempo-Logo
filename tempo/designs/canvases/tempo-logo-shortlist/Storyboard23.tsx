// RENDER — Kit family, second round, playful.
import { RenderArt } from "./KitFamily";
import { LogoPage, Tile } from "./Template";

export default function Storyboard23() {
  return (
    <LogoPage
      n={18}
      name="Render"
      line="Half in pixels, half drawn."
      why="the same letter built the way code builds it and drawn the way a designer draws it, which is Tempo's whole idea."
      mood="modular form + flow"
      principle="symmetry · similarity"
      layout="center"
      tone="playful"
      stage="radial-gradient(40% 46% at 50% 28%, rgba(255,137,140,.3) 0%, rgba(155,59,246,.2) 50%, rgba(1,1,1,0) 100%)"
      icon={(s) => (
        <Tile size={s}>
          <RenderArt />
        </Tile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <RenderArt />
        </svg>
      }
    />
  );
}
