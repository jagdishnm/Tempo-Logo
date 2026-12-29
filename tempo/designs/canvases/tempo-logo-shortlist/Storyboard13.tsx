// FUSE — professional, stage right.
import { FuseBack } from "./Marks";
import { LogoPage, Tile } from "./Template";

export default function Storyboard13() {
  return (
    <LogoPage
      n={3}
      name="Fuse"
      line="A design shape and a code block, joined."
      why="Tempo joins the design canvas and the codebase into one thing, and so does the mark."
      mood="overlap / build"
      principle="connectedness · two near-equal shapes, corner to corner"
      layout="right"
      tone="professional"
      stage="#141414"
      icon={(s) => (
        <Tile size={s}>
          <FuseBack />
        </Tile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <FuseBack />
        </svg>
      }
    />
  );
}
