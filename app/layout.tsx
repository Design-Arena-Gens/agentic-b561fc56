import type { Metadata } from "next";
import { Inter, Marcellus } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const marcellus = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-marcellus" });

export const metadata: Metadata = {
  title: "Мир, свет и глубина Писания",
  description: "Онлайн-пространство для молитвенного чтения, созерцания и духовного роста.",
  openGraph: {
    title: "Мир, свет и глубина Писания",
    description: "Онлайн-пространство для молитвенного чтения, созерцания и духовного роста.",
    type: "website",
    locale: "ru_RU"
  },
  twitter: {
    card: "summary_large_image",
    title: "Мир, свет и глубина Писания",
    description: "Онлайн-пространство для молитвенного чтения, созерцания и духовного роста."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${marcellus.variable}`}>
      <body className="gradient-backdrop min-h-screen font-sans">
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <span className="floating-orb -left-24 top-10" />
          <span className="floating-orb right-10 top-20" />
          <span className="floating-orb bottom-10 left-1/2 -translate-x-1/2" />
        </div>
        <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-24 pt-10 sm:px-8 lg:px-12">
          {children}
        </div>
      </body>
    </html>
  );
}
