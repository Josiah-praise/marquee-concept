"use client";

import { Badge } from "@/components/ui/badge";
import { ArrowRight, Download, Mic, Brain, Shield } from "lucide-react";
import { motion } from "framer-motion";
// import TiltedCard from "@/components/TextAnimations/TiltedCard/TiltedCard";

const steps = [
  {
    step: "01",
    icon: Download,
    title: "Download & Setup",
    description:
      "Get the app and complete our accessibility-first onboarding with AI guidance every step of the way.",
    features: [
      "Voice-guided setup",
      "Screen reader support",
      "Simple language explanations",
    ],
  },
  {
    step: "02",
    icon: Mic,
    title: "Voice Authentication",
    description:
      "Set up secure biometric and voice authentication. Your voice pattern becomes your unique key.",
    features: [
      "Biometric security",
      "Voice pattern recognition",
      "Multi-factor protection",
    ],
  },
  {
    step: "03",
    icon: Brain,
    title: "AI-Assisted Transactions",
    description:
      "Let our AI explain transactions in plain language and guide you through Web3 interactions safely.",
    features: [
      "Plain language explanations",
      "Scam detection",
      "Transaction validation",
    ],
  },
  {
    step: "04",
    icon: Shield,
    title: "Secure & Accessible",
    description:
      "Enjoy full Web3 access with confidence. Voice commands, audio feedback, and AI assistance included.",
    features: ["Full accessibility", "Voice commands", "24/7 AI support"],
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="w-full py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-center space-y-4 mb-20"
          >
            <Badge variant="outline" className="mb-4">
              How It Works
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Simple Steps to <span className="text-primary">Web3 Freedom</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Our AI-powered approach makes crypto accessible to everyone, from
              complete beginners to experienced users with accessibility needs.
            </p>
          </motion.div>

          {/* Bento Grid Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: false, amount: 0.2 }}
                className={`group relative overflow-hidden rounded-3xl border bg-gradient-to-b from-background/80 to-background/40 p-8 hover:shadow-2xl transition-all duration-300 ${
                  index === 0 || index === 3 ? "md:col-span-2" : "md:col-span-1"
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-8">
                    <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="w-8 h-8" />
                    </div>
                    <span className="text-4xl font-bold text-muted-foreground/20 select-none">
                      {step.step}
                    </span>
                  </div>

                  <div className="space-y-4 mb-8 flex-grow">
                    <h3 className="text-2xl font-bold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-6 border-t border-border/50">
                    {step.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-muted-foreground font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: false, amount: 0.5 }}
            className="mt-16 text-center"
          >
            <div className="rounded-2xl border bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 p-8">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Experience Accessible Web3?
              </h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join thousands of users who are already experiencing the future
                of accessible cryptocurrency with our AI-powered wallet.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-gentle-pulse hover:animate-none">
                  Join Beta Waitlist
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
                <button className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  Schedule Demo
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
