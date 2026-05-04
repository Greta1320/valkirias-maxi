import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Valkirias · Tienda Online",
  description: "30% OFF comprando desde la web. Pedí por WhatsApp, rápido y fácil.",
  openGraph: {
    title: "Valkirias · 30% OFF Online",
    description: "Descuento exclusivo comprando desde la web",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>{children}</body>
    </html>
  );
}
