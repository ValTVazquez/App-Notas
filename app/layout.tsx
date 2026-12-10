import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Instrument_Sans, Source_Serif_4 } from "next/font/google";
import { BarraNavegacion } from "@/componentes/BarraNavegacion";
import { RegistrarServiceWorker } from "@/componentes/RegistrarServiceWorker";
import "./globals.css";

const interfaz = Instrument_Sans({
  variable: "--font-interfaz",
  subsets: ["latin"],
});
const lectura = Source_Serif_4({
  variable: "--font-lectura",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notas App",
  description: "App de notas creada con Next.js",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#151b24" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${interfaz.variable} ${lectura.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-fondo font-sans text-tinta">
        <RegistrarServiceWorker />
        <Suspense fallback={<div className="h-14 border-b border-linea" />}>
          <BarraNavegacion />
        </Suspense>
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </body>
    </html>
  );
}