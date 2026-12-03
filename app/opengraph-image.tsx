import { ImageResponse } from "next/og"
import { site } from "@/lib/content"

export const alt = `${site.name} — ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#faf8f4",
          color: "#181715",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#68635b" }}>shyamportfolio.dev</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 40, color: "#a65705" }}>
            {`${site.role} · ${site.location}`}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#68635b" }}>
          React Native · Web · Spring Boot · Node.js · Python
        </div>
      </div>
    ),
    size,
  )
}
