import type { Metadata } from "next";
import { Geist, Geist_Mono, Julius_Sans_One, Orbitron, Exo_2, Rajdhani } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import CircularText from "@/components/TextAnimations/CircularText/CircularText";
import SmoothScroll from "@/components/SmoothScroll";
import { AnimatedThemeToggle } from "@/components/AnimatedThemeToggle";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const juliusSansOne = Julius_Sans_One({
  variable: "--font-julius-sans-one",
  subsets: ["latin"],
  weight: "400",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const exo2 = Exo_2({
  variable: "--font-exo-2",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AI-Powered Web3 Wallet | Accessible Crypto for Everyone",
  description:
    "The first AI-powered Web3 wallet designed for accessibility. Featuring voice commands, AI transaction guidance, and inclusive design for visually impaired users.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${juliusSansOne.variable} ${orbitron.variable} ${exo2.variable} ${rajdhani.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll />
          <SiteHeader />
          {children}
          <SiteFooter />

          {/* Animated Theme Toggle - Fixed to Right Edge */}
          <AnimatedThemeToggle />

          {/* Fixed Circular Text in Bottom Right */}
          <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 pointer-events-none">
            <div className="relative">
              {/* Subtle background circle */}
              <div className="absolute inset-0 rounded-full bg-background/20 backdrop-blur-sm border border-border/10"></div>
              <CircularText
                text="COMING SOON • COMING SOON • "
                radius={45}
                fontSize={11}
                spinDuration={30}
                onHover="speedUp"
                className="relative text-foreground/80 dark:text-foreground/90 font-rajdhani font-black tracking-widest"
              />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
