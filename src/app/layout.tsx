import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { portfolioData } from "@/data/portfolio";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: portfolioData.meta.siteTitle,
  description: portfolioData.meta.siteDescription,
  metadataBase: new URL(portfolioData.meta.siteUrl),
  keywords: [
    "Kundan",
    "Web Developer",
    "B.Tech IT",
    "Pune",
    "Next.js Portfolio",
    "Software Engineer",
    "AI/ML",
  ],
  openGraph: {
    title: portfolioData.meta.siteTitle,
    description: portfolioData.meta.siteDescription,
    type: "website",
    locale: "en_IN",
    siteName: "Kundan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.meta.siteTitle,
    description: portfolioData.meta.siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[#171717] selection:text-[#FAFAFA]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
