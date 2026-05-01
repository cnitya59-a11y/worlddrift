import type { Metadata } from "next";
import { Playfair_Display, DM_Mono, Lato } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "https://worlddrift.vercel.app"
  ),
  title: "WorldDrift — Virtual Travel Experiences",
  description:
    "Drift anywhere in the world. AI-powered immersive virtual travel experiences for every destination on Earth.",
  openGraph: {
    title: "WorldDrift — Virtual Travel Experiences",
    description: "Drift anywhere in the world. AI-powered immersive virtual travel.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmMono.variable} ${lato.variable}`}>
      <body className="font-lato bg-navy-300 text-white antialiased">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
