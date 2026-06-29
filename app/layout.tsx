import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Noise from "@/components/ui/Noise";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://velocigraphtor.com"),
  title: "Velocigraphtor — Engineered at velocity.",
  description:
    "AI-native engineering studio. We build, ship, and scale product software for companies that can't afford to wait. From AI products to brand creative — engineered end to end.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Velocigraphtor — Engineered at velocity.",
    description: "AI-native engineering studio for companies that ship.",
    url: "https://velocigraphtor.com",
    siteName: "Velocigraphtor",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Velocigraphtor — Engineered at velocity." }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Velocigraphtor — Engineered at velocity.",
    description: "AI-native engineering studio for companies that ship.",
    images: ["/og-image.jpg"],
  },
};

export const viewport = {
  themeColor: "#0A0A0A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-ink font-body antialiased selection:bg-cyan selection:text-bg">
        <CustomCursor />
        <ScrollProgress />
        <Noise />
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
