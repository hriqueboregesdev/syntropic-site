import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const syntropicDisplay = localFont({
  src: "../../public/fonts/syntropic/sora-syntropic-800.woff2",
  weight: "800",
  display: "swap",
  variable: "--syntropic-display",
});

export const metadata: Metadata = {
  title: "Syntropic Studio · Design e tecnologia com propósito",
  description:
    "Estúdio brasileiro de design e tecnologia que constrói o produto inteiro: estratégia, marca, interface e código. Em preparação; não publicado.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${syntropicDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
