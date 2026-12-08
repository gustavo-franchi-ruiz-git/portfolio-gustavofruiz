import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "./data";
import { pageMetadata } from "./metadata";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo-latin-standard-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  authors: [{ name: site.name, url: site.url }],
  ...pageMetadata("pt"),
};

export const viewport: Viewport = {
  themeColor: "#710296",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
