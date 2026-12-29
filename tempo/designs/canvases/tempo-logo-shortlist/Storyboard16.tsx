// ARCH — modern set. Flat, one colour, shown on its construction lines.
import { ArchArt, Construct, FlatTile } from "./Modern";
import { LogoPage } from "./Template";

export default function Storyboard16() {
  return (
    <LogoPage
      n={11}
      name="Select"
      line="The T, selected on the canvas."
      why="it sits inside the selection box Tempo draws around a layer when you click it."
      mood="constructed monogram"
      principle="closure · built on one 28-unit circle"
      layout="left"
      tone="modern"
      stage="#0E0E0E"
      heroArt={(s) => (
        <Construct size={s * 0.8} line="rgba(244,241,234,.22)" guides={{ v: [50], h: [50] }}>
          <ArchArt c="#F4F1EA" box="#B46CF8" />
        </Construct>
      )}
      icon={(s) => (
        <FlatTile size={s}>
          <ArchArt c="#F4F1EA" box="#B46CF8" />
        </FlatTile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <ArchArt c="#F4F1EA" box="#B46CF8" />
        </svg>
      }
    />
  );
}
