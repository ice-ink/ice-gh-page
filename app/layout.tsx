import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

export const metadata: Metadata = {
  title: {
    default: "ICE",
    template: "%s · ICE",
  },
  description: "Cold terminal signals from ICE.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${pressStart.variable} ${vt323.variable}`}>
      <body>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
