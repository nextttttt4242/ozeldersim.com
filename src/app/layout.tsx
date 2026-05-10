import type { Metadata } from "next";
import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ÖzelDersim.com — Türkiye'nin En Güvenilir Özel Ders Platformu",
    template: "%s | ÖzelDersim.com",
  },
  description:
    "İster online ister yüz yüze, istediğin derste en iyi öğretmenleri bul. WhatsApp ile 5 dakikada ders ayarla.",
  keywords: ["özel ders", "öğretmen bul", "matematik öğretmeni", "ingilizce öğretmeni", "türkiye özel ders"],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://ozeldersim.com",
    siteName: "ÖzelDersim.com",
    title: "ÖzelDersim.com — Türkiye'nin En Güvenilir Özel Ders Platformu",
    description: "2,400+ doğrulanmış öğretmen. WhatsApp ile 5 dakikada ders ayarla.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ÖzelDersim.com",
    description: "Türkiye'nin en güvenilir özel ders platformu.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" type="image/svg+xml" />
      </head>
      <body
        className={`${fraunces.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
        style={{
          fontFamily: "var(--font-body, 'Manrope', system-ui, sans-serif)",
        }}
      >
        {children}
      </body>
    </html>
  );
}