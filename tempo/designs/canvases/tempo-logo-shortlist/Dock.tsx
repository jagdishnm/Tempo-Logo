// The macOS dock, shared by the Dock board and by every logo page. The neighbouring icons are the real icons of apps
// installed on this Mac (exported from the apps themselves, for this mock-up only).
import type { ReactNode } from "react";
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


export { finder, safari, mail, messages, calendar, notes, figma, slack, chrome, terminal, tempoToday };
export const BODY = 0.805; // share of the slot a macOS icon's body fills

export const App = ({ src, size }: { src: string; size: number }) => <img src={src} alt="" width={size} height={size} style={{ display: "block", flex: "none" }} />;

/** A dock slot holding a Tempo tile at the same body size as its neighbours, with the running dot and an optional label. */
export function Slot({ size, dark, label, children }: { size: number; dark: boolean; label?: string; children: ReactNode }) {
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
export function Bar({ size, dark, children }: { size: number; dark: boolean; children: ReactNode }) {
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
          
        }}
      />
      <div style={{ position: "relative", display: "flex", alignItems: "flex-end", gap: size * 0.05 }}>{children}</div>
    </div>
  );
}

export const sep = (size: number, dark: boolean) => <span style={{ width: 1, height: size * 0.7, background: dark ? "rgba(255,255,255,.2)" : "rgba(1,1,1,.16)", margin: `0 3px ${size * 0.15}px` }} />;

/** One dock with the Tempo icon magnified under the pointer, between Figma and Slack. */
export function DockStrip({ icon, size = 50, dark = true }: { icon: (size: number) => ReactNode; size?: number; dark?: boolean }) {
  const S = size;
  return (
    <Bar size={S} dark={dark}>
      {[finder, safari, mail, messages, calendar, notes].map((s) => (
        <App key={s} src={s} size={S} />
      ))}
      <App src={figma} size={S * 1.2} />
      <Slot size={S * 1.46} dark={dark} label="Tempo">
        {icon(S * 1.46 * BODY)}
      </Slot>
      <App src={slack} size={S * 1.2} />
      <App src={chrome} size={S} />
      {sep(S, dark)}
      <App src={terminal} size={S} />
    </Bar>
  );
}
