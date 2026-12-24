// IN THE DOCK — the five as the Tempo app icon. First side by side with today's icon, then each one in a dock with
// the real icons of apps installed on this Mac (exported from the apps themselves, for this mock-up only), magnified
// the way the dock magnifies the icon under the pointer. macOS icons carry their own margin, so the Tempo tile is
// drawn at the same body size (about 80% of the slot) to sit level with them.
import type { ReactNode } from "react";
import { BoldIcon, K, type BoldId } from "./shared";
import finder from "./dock/finder.png";
import safari from "./dock/safari.png";
import mail from "./dock/mail.png";
import messages from "./dock/messages.png";
import calendar from "./dock/calendar.png";
import notes from "./dock/notes.png";
import figma from "./dock/figma.png";
import slack from "./dock/slack.png";
import chrome from "./dock/chrome.png";
import terminal from "./dock/terminal.png";
import tempoToday from "./dock/tempo.png";

type Cand = { name: string; id: BoldId; note: string };
const FIVE: Cand[] = [
  { name: "Prompt", id: "echo", note: "cursor + caret" },
  { name: "Horizon", id: "horizon", note: "the site's light" },
  { name: "The Kit", id: "kit", note: "five parts" },
  { name: "Allegro", id: "curve", note: "a frame, fast" },
  { name: "Bird", id: "bird", note: "option C of three" },
];
const BODY = 0.805; // share of the slot a macOS icon's body fills
const DARK = "radial-gradient(110% 170% at 50% 125%, #6808C3 0%, #321D43 38%, #0E0E0E 100%)";
const LIGHT = "linear-gradient(180deg, #F2E6FD 0%, #E6CEFC 100%)";

const App = ({ src, size }: { src: string; size: number }) => <img src={src} alt="" width={size} height={size} style={{ display: "block", flex: "none" }} />;

/** A dock slot holding a Tempo tile at the same body size as its neighbours, with the running dot and an optional label. */
function Slot({ size, dark, label, children }: { size: number; dark: boolean; label?: string; children: ReactNode }) {
  return (
    <div style={{ width: size, height: size, display: "grid", placeItems: "center", position: "relative", flex: "none" }}>
      {children}
      <span style={{ position: "absolute", left: "50%", bottom: -6, width: 4, height: 4, marginLeft: -2, borderRadius: 9, background: dark ? "#E3E3E3" : "#565656" }} />
      {label && (
        <span style={{ position: "absolute", left: "50%", bottom: size + 8, transform: "translateX(-50%)", fontSize: 12, lineHeight: 1, padding: "6px 10px", borderRadius: 7, background: "rgba(25,25,25,.92)", color: "#F4F1EA", whiteSpace: "nowrap", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.14)" }}>
          {label}
        </span>
      )}
    </div>
  );
}

/** The dock bar. Its children sit on the bar's baseline, so magnified icons rise above it. */
function Bar({ size, dark, children }: { size: number; dark: boolean; children: ReactNode }) {
  return (
    <div style={{ position: "relative", display: "inline-flex", alignItems: "flex-end", gap: size * 0.05, padding: `0 ${size * 0.16}px ${size * 0.14}px` }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: size * 1.22,
          borderRadius: size * 0.36,
          background: dark ? "rgba(255,255,255,.13)" : "rgba(255,255,255,.6)",
          boxShadow: `inset 0 0 0 1px rgba(255,255,255,${dark ? 0.16 : 0.8}), 0 18px 40px rgba(1,1,1,${dark ? 0.45 : 0.12})`,
        }}
      />
      <div style={{ position: "relative", display: "flex", alignItems: "flex-end", gap: size * 0.05 }}>{children}</div>
    </div>
  );
}

const sep = (size: number, dark: boolean) => <span style={{ width: 1, height: size * 0.7, background: dark ? "rgba(255,255,255,.2)" : "rgba(1,1,1,.16)", margin: `0 3px ${size * 0.15}px` }} />;

export default function Storyboard6() {
  const S = 56;
  return (
    <div className="ts" style={{ width: 1400, background: K.cream, color: K.ink, padding: "56px 60px 60px" }}>
      <div className="label" style={{ color: K.g500 }}>
        All five · as the app icon
      </div>
      <div style={{ fontSize: 96, letterSpacing: "-0.06em", lineHeight: 0.95, fontWeight: 460, marginTop: 10 }}>In the dock</div>

      {/* side by side */}
      <div className="label" style={{ color: K.g500, margin: "44px 0 12px" }}>
        Side by side · today's icon first
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
        <div>
          <div style={{ height: 220, display: "grid", placeItems: "center", background: K.white }}>
            <App src={tempoToday} size={164} />
          </div>
          <div style={{ fontSize: 20, letterSpacing: "-0.03em", marginTop: 10, color: K.g600 }}>Today</div>
          <div className="mono" style={{ fontSize: 11, color: K.g500, marginTop: 3 }}>
            the T in use now
          </div>
        </div>
        {FIVE.map((m) => (
          <div key={m.name}>
            <div style={{ height: 220, display: "grid", placeItems: "center", background: K.white }}>
              <BoldIcon id={m.id} size={164 * BODY} />
            </div>
            <div style={{ fontSize: 20, letterSpacing: "-0.03em", marginTop: 10 }}>{m.name}</div>
            <div className="mono" style={{ fontSize: 11, color: K.g500, marginTop: 3 }}>
              {m.note}
            </div>
          </div>
        ))}
      </div>

      {/* each one in a dock, magnified under the pointer */}
      <div className="label" style={{ color: K.g500, margin: "48px 0 12px" }}>
        In the dock · under the pointer
      </div>
      <div style={{ display: "grid", gap: 12 }}>
        {FIVE.map((m) => (
          <div key={m.name} style={{ height: 212, position: "relative", background: DARK, display: "grid", placeItems: "end center", paddingBottom: 18 }}>
            <div style={{ position: "absolute", left: 28, top: 24, fontSize: 22, letterSpacing: "-0.03em", color: K.cream }}>{m.name}</div>
            <Bar size={S} dark>
              {[finder, safari, mail, messages, calendar, notes].map((s) => (
                <App key={s} src={s} size={S} />
              ))}
              <App src={figma} size={S * 1.2} />
              <Slot size={S * 1.46} dark label="Tempo">
                <BoldIcon id={m.id} size={S * 1.46 * BODY} />
              </Slot>
              <App src={slack} size={S * 1.2} />
              <App src={chrome} size={S} />
              {sep(S, true)}
              <App src={terminal} size={S} />
            </Bar>
          </div>
        ))}
      </div>

      {/* all five in one light dock */}
      <div className="label" style={{ color: K.g500, margin: "48px 0 12px" }}>
        On a light desktop · all five in one dock
      </div>
      <div style={{ height: 170, background: LIGHT, display: "grid", placeItems: "end center", paddingBottom: 20 }}>
        <Bar size={S} dark={false}>
          {[finder, safari, figma].map((s) => (
            <App key={s} src={s} size={S} />
          ))}
          {FIVE.map((m) => (
            <Slot key={m.name} size={S} dark={false}>
              <BoldIcon id={m.id} size={S * BODY} />
            </Slot>
          ))}
          {[slack, chrome].map((s) => (
            <App key={s} src={s} size={S} />
          ))}
          {sep(S, false)}
          <App src={terminal} size={S} />
        </Bar>
      </div>

      {/* small */}
      <div className="label" style={{ color: K.g500, margin: "48px 0 12px" }}>
        At small sizes · 64, 48, 32, 16 px
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
        {FIVE.map((m) => (
          <div key={m.name} style={{ background: K.white, padding: 18, display: "flex", alignItems: "flex-end", gap: 12 }}>
            {[64, 48, 32, 16].map((s) => (
              <BoldIcon key={s} id={m.id} size={s} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
