"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, Eye, Fingerprint, FileCheck, Award } from "lucide-react";
import { motion } from "framer-motion";

const securityFeatures = [
  {
    icon: Shield,
    title: "Military-Grade Encryption",
    description:
      "Your private keys are protected with AES-256 encryption and never leave your device unencrypted.",
  },
  {
    icon: Fingerprint,
    title: "Biometric Authentication",
    description:
      "Use fingerprint, face recognition, or voice patterns for secure access without complex passwords.",
  },
  {
    icon: Eye,
    title: "Privacy First",
    description:
      "We never store your private keys, voice patterns, or personal data on our servers.",
  },
  {
    icon: FileCheck,
    title: "Open Source Security",
    description:
      "Our security code is open source and audited by leading cybersecurity firms.",
  },
];

const certifications = [
  { name: "SOC 2 Type II", icon: Award },
  { name: "ISO 27001", icon: Shield },
  { name: "CCPA Compliant", icon: Lock },
  { name: "GDPR Compliant", icon: Eye },
];

export function SecuritySection() {
  return (
    <section id="security" className="w-full py-24 md:py-32">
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
              Security & Trust
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Your Security is{" "}
              <span className="text-primary">Our Priority</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              We&apos;ve built security and privacy into every aspect of our
              wallet, ensuring your assets and personal data remain completely
              secure.
            </p>
          </motion.div>

          {/* Security features grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8 mb-16">
            {securityFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <Card className="h-full border-2 hover:border-primary/50 transition-all">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <feature.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Security stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">$0</div>
              <div className="text-sm text-muted-foreground">
                Security Breaches
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">99.99%</div>
              <div className="text-sm text-muted-foreground">
                Uptime Guarantee
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">
                Security Monitoring
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="rounded-2xl border bg-muted/50 p-8"
          >
            <h3 className="text-xl font-semibold text-center mb-8">
              Certified & Compliant
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="flex flex-col items-center text-center space-y-2"
                >
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <cert.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{cert.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: false, amount: 0.3 }}
            className="mt-16 text-center"
          >
            <div className="rounded-2xl border bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 p-8">
              <Shield className="mx-auto h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-green-800 dark:text-green-400">
                Audited by Security Experts
              </h3>
              <p className="text-green-700 dark:text-green-300 mb-6 max-w-2xl mx-auto">
                Our wallet has been independently audited by Trail of Bits and
                CertiK, two of the most respected names in blockchain security
                auditing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                >
                  ✓ Smart Contract Audit Complete
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100"
                >
                  ✓ Security Infrastructure Verified
                </Badge>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
