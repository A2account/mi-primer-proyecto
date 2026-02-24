import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Mi Primer Proyecto",
  description: "Sitio web con Next.js 15",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-[#0a0a0a] text-white antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
