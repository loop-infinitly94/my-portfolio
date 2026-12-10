import { ImageResponse } from "next/og"
import { site } from "@/lib/content"

export const alt = `${site.name} | ${site.headline}`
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
          background: "#ffffff",
          color: "#17191c",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#5b626b" }}>shyamportfolio.dev</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 40, color: "#1d4fc4" }}>
            {`${site.role} · ${site.location}`}
          </div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 12 }}>{site.focus.join(" · ")}</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#5b626b" }}>
          10 years · React · React Native · Java / Spring Boot · Claude Code
        </div>
      </div>
    ),
    size,
  )
}
