import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

// iOS home screen icon: the favicon with square corners, since iOS rounds them itself.
export default function AppleIcon() {
  const svg = readFileSync(join(process.cwd(), "app/icon.svg"), "utf8").replace('rx="7"', 'rx="0"')
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`} width={180} height={180} alt="" />,
    size,
  )
}
