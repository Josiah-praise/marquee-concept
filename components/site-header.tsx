"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNav } from "@/components/mobile-nav";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="flex justify-center pt-6 px-4">
        {/* Pill-shaped navigation island */}
        <div className="flex items-center justify-between w-full max-w-6xl h-16 px-6 bg-background/95 backdrop-blur-md border border-border/40 rounded-full shadow-lg supports-[backdrop-filter]:bg-background/60">
          {/* Logo */}
          <Link className="flex items-center space-x-2" href="/">
            <div className="h-6 w-6 rounded bg-primary"></div>
            <span className="hidden font-bold sm:inline-block">Marquee</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2 text-sm">
            <Link
              className="transition-colors hover:text-foreground/80 text-foreground/60 px-3 py-2 rounded-full hover:bg-accent/50"
              href="/about"
            >
              About
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80 text-foreground/60 px-3 py-2 rounded-full hover:bg-accent/50"
              href="/blog"
            >
              Blog
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80 text-foreground/60 px-3 py-2 rounded-full hover:bg-accent/50"
              href="/pricing"
            >
              Pricing
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80 text-foreground/60 px-3 py-2 rounded-full hover:bg-accent/50"
              href={isHome ? "#features" : "/#features"}
            >
              Features
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80 text-foreground/60 px-3 py-2 rounded-full hover:bg-accent/50"
              href={isHome ? "#how-it-works" : "/#how-it-works"}
            >
              How it Works
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80 text-foreground/60 px-3 py-2 rounded-full hover:bg-accent/50"
              href={isHome ? "#faq" : "/#faq"}
            >
              FAQ
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            {/* Mobile menu */}
            <div className="md:hidden">
              <MobileNav />
            </div>

            <ThemeToggle />
            <Button
              size="sm"
              className="hidden sm:flex animate-gentle-pulse hover:animate-none"
            >
              Get Early Access
            </Button>
            <Button
              size="sm"
              className="sm:hidden animate-gentle-pulse hover:animate-none"
            >
              Access
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
