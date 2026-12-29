import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Konstancy",
    short_name: "Konstancy",
    description: "Check-ins diários de atividade física em família.",
    lang: "pt-BR",
    // Sem sessão, "/" é a landing; o app instalado precisa cair no login (ver proxy.ts).
    start_url: "/?app=1",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icones/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icones/icone-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icones/icone-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [{ name: "Fazer check-in", url: "/checkin/novo" }],
  };
}
