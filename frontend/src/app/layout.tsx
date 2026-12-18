import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/plus-jakarta-sans/wght-italic.css";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/header.css";
import "@/styles/sections.css";
import "@/styles/pages.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  title: { default: "OderNow · Hospitality, connected.", template: "%s · OderNow" },
  description: site.description,
  robots: site.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", siteName: "OderNow", title: "OderNow · Hospitality, connected.", description: site.description, images: ["/assets/images/hero-guest.webp"] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" dir="ltr">
      <body>
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style></noscript>
        <a href="#main" className="skip-link" data-testid="skip-link">Skip to content</a>
        <SmoothScroll />
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
