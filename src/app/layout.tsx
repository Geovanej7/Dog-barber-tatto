import type { Metadata } from "next";
import { UnifrakturCook, Cinzel, Alex_Brush } from "next/font/google";
import { CartProvider } from "@/components/cart/CartProvider";
import "./globals.css";

const displayFont = UnifrakturCook({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const scriptFont = Alex_Brush({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DOG Barber & Tattoo",
  description:
    "DOG Barber & Tattoo — barbearia e estúdio de tatuagem. Tradição, estilo e arte.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${displayFont.variable} ${bodyFont.variable} ${scriptFont.variable} font-body bg-bg-0 antialiased`}
      >
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
