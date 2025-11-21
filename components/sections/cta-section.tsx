"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Users, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  "Early access to all features",
  "Direct feedback channel to our team",
  "Free premium features for beta users",
  "Community of accessibility advocates",
];

export function CTASection() {
  return (
    <section className="w-full py-24 md:py-32 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Main CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.3 }}
            className="space-y-8"
          >
            <Badge variant="outline" className="mb-4">
              Limited Beta Access
            </Badge>

            <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Ready to Experience{" "}
              <span className="text-primary">Accessible Web3?</span>
            </h2>

            <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
              Join thousands of users who are already experiencing the future of
              accessible cryptocurrency. Be part of the movement that&apos;s
              making Web3 inclusive for everyone.
            </p>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
              className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8"
            >
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 text-left">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: false, amount: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg" className="text-lg px-8 py-6">
                <Users className="mr-2 h-5 w-5" />
                Join Beta Waitlist
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                Schedule Demo
              </Button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: false, amount: 0.3 }}
              className="pt-8"
            >
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-background"
                      />
                    ))}
                  </div>
                  <span>12,000+ on waitlist</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-border" />
                <div>⭐⭐⭐⭐⭐ 4.9/5 from beta testers</div>
                <div className="hidden sm:block h-4 w-px bg-border" />
                <div>🔒 SOC 2 Type II Certified</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
