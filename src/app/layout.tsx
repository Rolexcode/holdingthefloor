import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import LenisProvider from "@/components/LenisProvider";
import EasterEggs from "@/components/EasterEggs";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  // TODO: replace with the real production domain once deployed
  metadataBase: new URL("https://holdingthefloor.example"),
  title: "HOLDING THE FLOOR ($FLOOR)",
  description:
    "Everyone says to the moon. We hold the floor. The floor is conviction. The floor is home.",
  openGraph: {
    title: "HOLDING THE FLOOR ($FLOOR)",
    description:
      "Everyone says to the moon. We hold the floor. The floor is conviction. The floor is home.",
    images: ["/images/og-image.jpg"],
  },
  twitter: {
    card: "summary",
    title: "HOLDING THE FLOOR ($FLOOR)",
    description:
      "Everyone says to the moon. We hold the floor. The floor is conviction. The floor is home.",
    images: ["/images/og-image.jpg"],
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} h-full`}
    >
      <body className="min-h-full bg-void text-bone antialiased">
        <MotionConfig reducedMotion="user">
          <LenisProvider>{children}</LenisProvider>
        </MotionConfig>
        <EasterEggs />
      </body>
    </html>
  );
}
