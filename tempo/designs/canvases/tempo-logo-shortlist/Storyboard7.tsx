// BEATS — playful, stage center.
import { LogoPage } from "./Template";
import { BoldIcon, bird, K, Mark } from "./shared";

export default function Storyboard7() {
  return (
    <LogoPage
      n={8}
      name="Beats"
      line="Four tools become one T."
      why="design, docs, issues and code: the four tools Tempo replaces, drawn as three beats and a stem."
      mood="overlap / build"
      principle="similarity · closure · bar : stem = 1.618 : 1"
      layout="center"
      tone="playful"
      stage="radial-gradient(40% 46% at 50% 28%, rgba(255,137,140,.3) 0%, rgba(155,59,246,.2) 50%, rgba(1,1,1,0) 100%)"
      icon={(s) => <BoldIcon id="bird" size={s} />}
      mark={<Mark draw={bird} size={40} color={K.cream} />}
    />
  );
}
