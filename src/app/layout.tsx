import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { CommandPalette } from "@/components/CommandPalette";
import { Navbar } from "@/components/Navbar";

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
  metadataBase: new URL("https://portfolio-three-ivory-15.vercel.app"),
  alternates: { canonical: "/" },
  title: "Bassem Elsayed | Technical Lead & Senior Full-Stack Engineer",
  description: "Technical Lead and Senior Full-Stack Engineer in Cairo. TypeScript, Node.js, NestJS, React, Next.js, cloud architecture, and applied AI.",
  keywords: ["Bassem Elsayed", "Software Engineer", "Full Stack Developer", "NestJS", "React", "Next.js", "Microservices", "Applied AI", "AI Agents", "Technical Lead", "Egypt"],
  openGraph: {
    title: "Bassem Elsayed | Technical Lead & Senior Full-Stack Engineer",
    description: "Hands-on technical leadership, full-stack engineering, cloud architecture, and applied AI.",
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
          <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] bg-white text-black p-3">Skip to main content</a>
          <Navbar />
          <CommandPalette />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
