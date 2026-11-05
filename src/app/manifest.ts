import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SaytuMbay",
    short_name: "SaytuMbay",
    description: "Solutions IoT pour l'agriculture",
    start_url: "/fr",
    display: "standalone",
    background_color: "#F4EFE6",
    theme_color: "#0F5A44",
    icons: [{ src: "/assets/logo/saytumbay-icone-app.png", sizes: "512x512", type: "image/png" }],
  };
}
