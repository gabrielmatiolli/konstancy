import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { RegistrarServiceWorker } from "@/componentes/RegistrarServiceWorker";
import "./globals.css";

// Fonte variável servida pelo próprio app (sem Google em runtime): um arquivo de
// 20 KB com todos os pesos e o mesmo desenho em qualquer sistema.
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Konstancy", template: "%s · Konstancy" },
  description: "Check-ins diários de atividade física em família.",
  applicationName: "Konstancy",
  appleWebApp: { capable: true, title: "Konstancy", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#101312" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${figtree.variable} h-full`}>
      <body className="min-h-full">
        {children}
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
