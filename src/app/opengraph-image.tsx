import { ImageResponse } from "next/og";

export const alt = "Aman Ojha — Full-stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "stretch",
          background: "#090a0a",
          color: "#f1f1ea",
          display: "flex",
          height: "100%",
          padding: "58px 70px",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "760px",
          }}
        >
          <div style={{ color: "#c8f565", display: "flex", fontSize: 22, letterSpacing: 4 }}>
            AMAN OJHA
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", fontSize: 76, letterSpacing: -4, lineHeight: 0.98 }}>
              Full-stack software
            </div>
            <div style={{ color: "#c8f565", display: "flex", fontFamily: "serif", fontSize: 76, fontStyle: "italic", letterSpacing: -4, lineHeight: 0.98 }}>
              engineer.
            </div>
            <div style={{ color: "#b7bbb1", display: "flex", fontSize: 25, lineHeight: 1.35, marginTop: 18, maxWidth: "620px" }}>
              Building dependable product systems — from thoughtful interfaces to event-driven services.
            </div>
          </div>
          <div style={{ color: "#b7bbb1", display: "flex", fontSize: 19, letterSpacing: 1 }}>
            NOIDA, INDIA  ·  OPEN TO REMOTE, GLOBAL & INDIA ROLES
          </div>
        </div>
        <div style={{ alignItems: "center", display: "flex", flex: 1, justifyContent: "center", position: "relative" }}>
          <div style={{ border: "4px solid #85b8ff", borderRadius: "50%", height: 285, position: "absolute", transform: "rotate(-32deg) scaleX(.62)", width: 285 }} />
          <div style={{ borderLeft: "12px solid transparent", borderRight: "12px solid transparent", borderBottom: "0", borderTop: "0", height: 0, position: "absolute", width: 0 }} />
          <div style={{ borderBottom: "14px solid #c8f565", borderLeft: "110px solid transparent", borderRight: "110px solid transparent", height: 0, position: "absolute", transform: "rotate(0deg) translateY(-3px)", width: 0 }} />
          <div style={{ borderLeft: "13px solid #c8f565", borderRight: "13px solid #c8f565", height: 220, position: "absolute", transform: "translateY(53px)" }} />
          <div style={{ background: "#090a0a", height: 55, position: "absolute", transform: "translateY(26px)", width: 130 }} />
          <div style={{ background: "#c8f565", height: 12, position: "absolute", transform: "translateY(48px) skewX(-24deg)", width: 108 }} />
        </div>
      </div>
    ),
    size,
  );
}
