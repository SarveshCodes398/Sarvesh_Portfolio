import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dm-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarvesh Mathur — Full-Stack Developer & AI Enthusiast",
  description:
    "Portfolio of Sarvesh Mathur. Passionate Full-Stack Developer & AI Engineering Enthusiast. Building immersive digital experiences and intelligent systems.",
  keywords: [
    "Sarvesh Mathur",
    "Full Stack Developer",
    "AI Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Machine Learning",
  ],
  authors: [{ name: "Sarvesh Mathur", url: "https://github.com/SarveshCodes398" }],
  openGraph: {
    title: "Sarvesh Mathur — Full-Stack Developer & AI Enthusiast",
    description:
      "Building immersive digital experiences and intelligent systems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarvesh Mathur — Full-Stack Developer & AI Enthusiast",
    description: "Building immersive digital experiences and intelligent systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${inter.variable}`}>
      <body className="bg-[#080808] text-[#F5F0E8] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
