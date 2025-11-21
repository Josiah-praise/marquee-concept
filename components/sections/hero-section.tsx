"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Mic, Shield, Brain, Accessibility } from "lucide-react";
import { motion } from "framer-motion";
import ShinyText from "@/components/TextAnimations/ShinyText/ShinyText";
import SplitText from "@/components/TextAnimations/SplitText/SplitText";
import BlurText from "@/components/TextAnimations/BlurText/BlurText";
import Squares from "@/components/backgrounds/Squares";

export function HeroSection() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center relative py-24 md:py-32 lg:py-40 overflow-hidden">
      {/* Minimal Squares Background */}
      <Squares
        direction="diagonal"
        speed={0.63}
        squareSize={54}
        borderColor="light-theme-aware"
        hoverFillColor="#1a1a1a"
        className="absolute inset-0 z-0"
      />

      {/* Content Container with Higher Z-Index */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
          {/* Announcement badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="group"
          >
            <Badge
              variant="secondary"
              className="px-4 py-2 text-sm font-rajdhani font-medium hover:scale-105 transition-transform cursor-pointer bg-slate-800 dark:bg-slate-200 text-white dark:text-black border-slate-700 dark:border-slate-300"
            >
              <ShinyText
                text="🚀 Now in Beta - Join the Waitlist"
                disabled={false}
                speed={3}
                className="group-hover:animate-shine text-white dark:text-black"
              />
            </Badge>
          </motion.div>

          {/* Main headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-center">
              <SplitText
                text="AI-Powered Web3 Wallet "
                className="inline-block font-julius-sans-one font-bold"
                delay={100}
                duration={1.2}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 50, rotateX: -90 }}
                to={{ opacity: 1, y: 0, rotateX: 0 }}
                threshold={0.1}
                rootMargin="-50px"
                textAlign="center"
              />
              <SplitText
                text="for Everyone"
                className="inline-block text-primary font-orbitron font-bold"
                delay={100}
                duration={1.2}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 50, rotateX: -90 }}
                to={{ opacity: 1, y: 0, rotateX: 0 }}
                threshold={0.1}
                rootMargin="-50px"
                textAlign="center"
              />
            </div>
            <BlurText
              text="The first crypto wallet designed with accessibility in mind. AI guidance, voice commands, and inclusive design make Web3 accessible to visually impaired users and crypto beginners."
              delay={80}
              animateBy="words"
              direction="top"
              className="mx-auto max-w-4xl text-lg text-foreground/90 dark:text-foreground/85 sm:text-xl md:text-2xl font-rajdhani font-medium leading-relaxed tracking-wide"
            />
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              className="text-base font-exo-2 font-bold px-6 py-4 animate-gentle-pulse hover:animate-none"
            >
              Join Beta Waitlist
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base font-exo-2 font-bold px-6 py-4"
            >
              Watch Demo
            </Button>
          </motion.div>

          {/* Feature highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6 pt-8"
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Brain className="h-4 w-4 text-primary" />
              AI Transaction Guidance
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mic className="h-4 w-4 text-primary" />
              Voice Commands
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Accessibility className="h-4 w-4 text-primary" />
              Screen Reader Support
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-primary" />
              Biometric Security
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
