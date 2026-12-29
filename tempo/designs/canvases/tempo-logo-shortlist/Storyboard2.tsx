// PROMPT — professional, stage left.
import { LogoPage } from "./Template";
import { BoldIcon, echo, K, Mark } from "./shared";

export default function Storyboard2() {
  return (
    <LogoPage
      n={1}
      name="Prompt"
      line="A design cursor and a code caret, side by side."
      why="Tempo is where you design on real code, so the pointer and the caret share one mark."
      mood="tension / balance"
      principle="proximity · cursor : caret = 1.618 : 1"
      layout="left"
      tone="professional"
      stage="#0E0E0E"
      icon={(s) => <BoldIcon id="echo" size={s} />}
      mark={<Mark draw={echo} size={40} color={K.cream} />}
    />
  );
}
