import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { CommandPalette } from "@/components/CommandPalette";
import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bassem Elsayed | Senior Full Stack Engineer",
  description: "Senior Full Stack Engineer & Technical Lead specializing in scalable microservices, NestJS, React, and high-performance cloud architectures.",
  keywords: ["Bassem Elsayed", "Software Engineer", "Full Stack Developer", "NestJS", "React", "Next.js", "Microservices", "Egypt"],
  openGraph: {
    title: "Bassem Elsayed | Senior Full Stack Engineer",
    description: "Senior Full Stack Engineer & Technical Lead specializing in scalable microservices and high-performance cloud architectures.",
    type: "website",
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
      className={`dark ${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased overflow-x-hidden`}
      suppressHydrationWarning
    >
      <body 
        className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/30 overflow-x-hidden"
        suppressHydrationWarning
      >
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <CommandPalette />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
