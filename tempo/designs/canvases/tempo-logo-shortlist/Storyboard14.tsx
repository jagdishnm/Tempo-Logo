// PULSE — professional, stage top.
import { PulseBack } from "./Marks";
import { LogoPage, Tile } from "./Template";

export default function Storyboard14() {
  return (
    <LogoPage
      n={4}
      name="Pulse"
      line="The canvas dot grid, with the T lit up."
      why="every Tempo canvas sits on a dot grid, and this one spells the name."
      mood="rhythm / layers"
      principle="similarity · lit dot : dim dot = 2.618 : 1"
      layout="top"
      tone="professional"
      stage="radial-gradient(#565656 1px, rgba(14,14,14,0) 1.1px) 0 0 / 28px 28px, #0E0E0E"
      icon={(s) => (
        <Tile size={s}>
          <PulseBack />
        </Tile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <PulseBack />
        </svg>
      }
    />
  );
}
