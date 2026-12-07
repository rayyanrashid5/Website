import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WebsitesByRayyan Portfolio",
    short_name: "WbR",
    description: "[A short description of your portfolio.]",
    start_url: "/",
    display: "standalone",
    background_color: "#12090D",
    theme_color: "#12090D",
    icons: [{ src: "/images/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
