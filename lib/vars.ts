import type { CSSProperties } from "react";
// estilos inline com custom properties (--w, --d, --i ...), como no protótipo
export const v = (o: Record<string, string | number>) => o as CSSProperties;
