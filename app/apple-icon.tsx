import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Mesmo símbolo do icon.svg, em fundo --abismo (o iOS não aceita transparência)
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#050B1A", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="100" height="120" viewBox="0 0 200 240" fill="#2F6BFF">
          <rect x="0" y="0" width="32" height="240" />
          <path d="M32 0H140A60 60 0 0 1 200 60V136H32V104H160V72A32 32 0 0 0 128 40H32Z" />
          <rect x="32" y="208" width="168" height="32" />
        </svg>
      </div>
    ),
    size,
  );
}
