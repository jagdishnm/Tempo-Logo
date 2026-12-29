// MERGE — modern set. Flat, one colour, shown on its construction lines.
import { MergeArt, Construct, FlatTile } from "./Modern";
import { LogoPage } from "./Template";

export default function Storyboard19() {
  return (
    <LogoPage
      n={14}
      name="Merge"
      line="Two branches merge into one."
      why="Tempo ships every change as a pull request. This is that graph, and it is a T."
      mood="constructed monogram"
      principle="connectedness · continuity · three equal nodes"
      layout="right"
      tone="modern"
      stage="#0E0E0E"
      heroArt={(s) => (
        <Construct size={s * 0.8} line="rgba(244,241,234,.22)" guides={{ v: [19, 50, 81], h: [22, 78], c: [[19, 22, 12], [81, 22, 12], [50, 78, 12]] }}>
          <MergeArt c="#F4F1EA" node="#B46CF8" />
        </Construct>
      )}
      icon={(s) => (
        <FlatTile size={s}>
          <MergeArt c="#F4F1EA" node="#B46CF8" />
        </FlatTile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <MergeArt c="#F4F1EA" node="#B46CF8" />
        </svg>
      }
    />
  );
}
