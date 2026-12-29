// OFFBEAT — modern set. Flat, one colour, shown on its construction lines.
import { OffbeatArt, Construct, FlatTile } from "./Modern";
import { LogoPage } from "./Template";

export default function Storyboard20() {
  return (
    <LogoPage
      n={15}
      name="Split"
      line="Tempo's split view: canvas and code."
      why="one pane carries the design cursor, the other a code prompt, side by side like a Tempo session."
      mood="constructed monogram"
      principle="symmetry · common region · two panes"
      layout="left"
      tone="modern"
      stage="#1C1523"
      heroArt={(s) => (
        <Construct size={s * 0.8} line="rgba(244,241,234,.22)" guides={{ v: [12, 34, 48, 52, 66, 88], h: [12, 20, 36, 44, 80, 88] }}>
          <OffbeatArt c="#F4F1EA" />
        </Construct>
      )}
      icon={(s) => (
        <FlatTile size={s}>
          <OffbeatArt c="#F4F1EA" />
        </FlatTile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <OffbeatArt c="#F4F1EA" />
        </svg>
      }
    />
  );
}
