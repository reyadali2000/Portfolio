import type { Metadata } from "next";
import { Aref_Ruqaa, Cairo, JetBrains_Mono, Pacifico } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/PortfolioContext";

const cairo = Cairo({
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pacifico",
});

const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-aref-ruqaa",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Reyadh Al-Sabahi | Full-Stack Developer (ASP.NET Core • Next.js • Flutter)",
  description:
    "Portfolio of Reyadh Ali Mohammed Al-Sabahi — Full-Stack Developer specializing in ASP.NET Core, SQL Server, Next.js, TypeScript, and Flutter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`dark ${cairo.variable} ${pacifico.variable} ${arefRuqaa.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
