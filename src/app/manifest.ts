import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ZenithPay UK",
    short_name: "ZenithPay",
    description: "Premium mobile-first banking demo with installable app support.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#040b18",
    theme_color: "#17359f",
    orientation: "portrait",
    categories: ["finance", "productivity", "business"],
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
