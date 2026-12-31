import { ImageResponse } from "next/og";

export const alt = "Kamel Mohamed Kamel, AI Automation Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const ink = "#14213d";
  const paper = "#eef1f4";
  const signal = "#2c46d6";
  const rule = "#cbd3de";
  const muted = "#4b5872";

  const box = (label: string, active = false) => (
    <div
      style={{
        display: "flex",
        padding: "14px 22px",
        borderRadius: 10,
        border: `2px solid ${active ? signal : ink}`,
        background: active ? signal : paper,
        color: active ? paper : ink,
        fontSize: 24,
        fontWeight: 600,
      }}
    >
      {label}
    </div>
  );
  const line = <div style={{ width: 36, height: 2, background: signal, display: "flex" }} />;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: paper,
          backgroundImage: `linear-gradient(${rule} 1px, transparent 1px), linear-gradient(90deg, ${rule} 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          padding: 72,
          color: ink,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: muted }}>Suez, Egypt. Open to remote work</div>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, marginTop: 18, lineHeight: 1 }}>Kamel Mohamed Kamel</div>
          <div style={{ fontSize: 44, fontWeight: 600, marginTop: 18 }}>AI Automation Engineer</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {box("Message")}
          {line}
          {box("Guard")}
          {line}
          {box("LLM classifier")}
          {line}
          {box("Score")}
          {line}
          {box("Route", true)}
        </div>
      </div>
    ),
    size,
  );
}
