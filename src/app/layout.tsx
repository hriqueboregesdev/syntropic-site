import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fontes proprietárias da Anthropic: uso privado de estudo (ver docs/research/anthropic-com/06).
const anthropicSans = localFont({
  src: [
    { path: "../../public/sites/anthropic-com/fonts/AnthropicSans-Roman.woff2", style: "normal" },
    { path: "../../public/sites/anthropic-com/fonts/AnthropicSans-Italic.woff2", style: "italic" },
  ],
  weight: "300 800",
  variable: "--anthropic-sans",
  display: "swap",
});
const anthropicSerif = localFont({
  src: [
    { path: "../../public/sites/anthropic-com/fonts/AnthropicSerif-Roman.woff2", style: "normal" },
    { path: "../../public/sites/anthropic-com/fonts/AnthropicSerif-Italic.woff2", style: "italic" },
  ],
  weight: "300 800",
  variable: "--anthropic-serif",
  display: "swap",
});
const anthropicMono = localFont({
  src: [
    { path: "../../public/sites/anthropic-com/fonts/AnthropicMono-Roman.woff2", style: "normal" },
    { path: "../../public/sites/anthropic-com/fonts/AnthropicMono-Italic.woff2", style: "italic" },
  ],
  weight: "300 800",
  variable: "--anthropic-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Home \\ Anthropic",
  description:
    "Reconstrução local privada para estudo técnico da interface pública de anthropic.com. Não é um produto oficial.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${anthropicSans.variable} ${anthropicSerif.variable} ${anthropicMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
