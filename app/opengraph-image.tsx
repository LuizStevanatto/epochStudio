import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Epoch · Infraestrutura inteligente para empresas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Fundo --abismo com o símbolo EP (mesma geometria do EpSymbol)
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#050B1A", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="200" height="240" viewBox="0 0 200 240" fill="#2F6BFF">
          <rect x="0" y="0" width="32" height="240" />
          <path d="M32 0H140A60 60 0 0 1 200 60V136H32V104H160V72A32 32 0 0 0 128 40H32Z" />
          <rect x="32" y="208" width="168" height="32" />
        </svg>
      </div>
    ),
    size,
  );
}
