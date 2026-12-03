// Símbolo EP (hipótese até chegar o SVG oficial): troque só o conteúdo do <symbol>.
export function EpSymbol() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="ep" viewBox="0 0 200 240">
          <rect x="0" y="0" width="32" height="240" />
          <path d="M32 0H140A60 60 0 0 1 200 60V136H32V104H160V72A32 32 0 0 0 128 40H32Z" />
          <rect x="32" y="208" width="168" height="32" />
        </symbol>
      </defs>
    </svg>
  );
}

export function Ep({ width = 20, height = 24 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} fill="#2F6BFF" aria-hidden="true">
      <use href="#ep" />
    </svg>
  );
}

export const Tri = () => (
  <span className="tri"><i></i><i></i><i></i></span>
);
