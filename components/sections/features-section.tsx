"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Mic, Accessibility, Users } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Brain,
    title: "AI Transaction Guidance",
    description:
      "Smart AI assistant explains every transaction in plain language, helping you understand what you're signing and protecting you from scams.",
    badge: "AI-Powered",
  },
  {
    icon: Mic,
    title: "Voice & Biometric Access",
    description:
      "Secure your wallet with voice commands and biometric authentication. No more complex seed phrases or forgotten passwords.",
    badge: "Secure",
  },
  {
    icon: Accessibility,
    title: "Inclusive Design",
    description:
      "Full screen reader support, high contrast modes, and audio feedback make crypto accessible to visually impaired users.",
    badge: "Accessible",
  },
  {
    icon: Users,
    title: "Beginner-Friendly Onboarding",
    description:
      "Smart onboarding guides new users through Web3 concepts with contextual AI explanations instead of technical jargon.",
    badge: "Easy",
  },
];

const stats = [
  { value: "10,000+", label: "Beta Users" },
  { value: "99.9%", label: "Uptime" },
  { value: "256-bit", label: "Encryption" },
  { value: "24/7", label: "AI Support" },
];

export function FeaturesSection() {
  return (
    <section id="features" className="w-full py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-center space-y-4 mb-16"
          >
            <Badge variant="outline" className="mb-4">
              Core Features
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Making Crypto <span className="text-primary">Accessible</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Our AI-powered features break down barriers and make Web3
              technology accessible to everyone, regardless of technical
              expertise or physical abilities.
            </p>
          </motion.div>

          {/* Features grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <Card className="relative h-full border-2 transition-all hover:border-primary/50 hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <feature.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-xl">
                            {feature.title}
                          </CardTitle>
                          <Badge variant="secondary" className="text-xs">
                            {feature.badge}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Stats section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.3 }}
            className="rounded-2xl border bg-muted/50 p-8"
          >
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="text-center"
                >
                  <div className="text-2xl font-bold text-primary md:text-3xl">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
