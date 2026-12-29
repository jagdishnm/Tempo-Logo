// SPARK — modern set. Flat, one colour, shown on its construction lines.
import { SparkArt, Construct, FlatTile } from "./Modern";
import { LogoPage } from "./Template";

export default function Storyboard18() {
  return (
    <LogoPage
      n={13}
      name="Spark"
      line="Design, code, and the AI spark between them."
      why="the gap is the four-point spark that stands for AI, and it is also the T."
      mood="constructed monogram"
      principle="closure · figure and ground · two quarter rounds"
      layout="center"
      tone="modern"
      stage="#F4F1EA"
      light
      heroArt={(s) => (
        <Construct size={s * 0.8} line="rgba(14,14,14,.28)" guides={{ v: [10, 50, 90], h: [29, 33, 90] }}>
          <SparkArt c="#0E0E0E" />
        </Construct>
      )}
      icon={(s) => (
        <FlatTile size={s}>
          <SparkArt c="#F4F1EA" />
        </FlatTile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <SparkArt c="#F4F1EA" />
        </svg>
      }
    />
  );
}
