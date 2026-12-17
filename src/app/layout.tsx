import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "OKE OGUN LEARN — Prepare Better. Understand Deeper. Achieve More.",
    template: "%s | OKE OGUN LEARN",
  },
  description:
    "Oke Ogun Learn: online lessons, revision tools and CBT practice for SS1–SS3 students and exam candidates preparing for WAEC, NECO and JAMB.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} antialiased bg-white`}>
        {children}
      </body>
    </html>
  );
}
