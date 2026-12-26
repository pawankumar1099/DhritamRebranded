import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import { IntroSplash } from "@/components/layout/IntroSplash";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const gothamFallback = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gotham-fallback",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.defaultTitle,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.defaultDescription,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${gothamFallback.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#ffffff] font-sans text-[#111111] flex flex-col selection:bg-[#111111] selection:text-[#ffffff]">
        <IntroSplash />
        {children}
      </body>
    </html>
  );
}
