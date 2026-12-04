import type { MetadataRoute } from "next";
import { DESCRIPTION, TITLE } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: TITLE,
    short_name: "Epoch",
    description: DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: "#050B1A",
    theme_color: "#050B1A",
    icons: [
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
