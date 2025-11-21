"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "How does the AI assistant help with transactions?",
    answer:
      "Our AI assistant analyzes every transaction before you sign it, explaining in plain language what you're about to do, who you're sending money to, and any potential risks. It can detect common scam patterns and warn you before you make costly mistakes.",
  },
  {
    question: "Is voice control secure for crypto transactions?",
    answer:
      "Yes! We use advanced voice biometrics combined with multi-factor authentication. Your voice pattern is unique to you and stored locally on your device, never transmitted to our servers. Voice commands are also combined with visual confirmations for added security.",
  },
  {
    question: "How accessible is the wallet for visually impaired users?",
    answer:
      "Our wallet is designed with accessibility-first principles. It includes full screen reader support, high contrast modes, large text options, audio feedback for all actions, and voice-guided navigation. We've worked closely with the visually impaired community to ensure usability.",
  },
  {
    question: "What cryptocurrencies and networks are supported?",
    answer:
      "We currently support Bitcoin, Ethereum, and major Layer 2 networks like Polygon and Arbitrum. We're continuously adding support for more networks based on user demand and accessibility requirements.",
  },
  {
    question: "How is my private key stored and protected?",
    answer:
      "Your private keys are encrypted and stored locally on your device using military-grade encryption. We use a combination of biometric authentication, voice patterns, and secure hardware elements when available. Keys never leave your device unencrypted.",
  },
  {
    question: "Can beginners really use this wallet safely?",
    answer:
      "Absolutely! Our smart onboarding process guides new users through Web3 concepts step by step. The AI assistant explains everything in simple terms and prevents common mistakes. We also offer practice modes with testnet tokens for learning.",
  },
  {
    question: "When will the wallet be available for download?",
    answer:
      "We're currently in closed beta testing. Public beta will launch in Q1 2025, with full release planned for Q2 2025. Join our waitlist to get early access and updates on our progress.",
  },
  {
    question: "Is there a cost to use the wallet?",
    answer:
      "The basic wallet functionality is completely free. We may introduce premium features in the future, but core accessibility features and AI assistance will always remain free to ensure everyone can access Web3.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="w-full py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-center space-y-4 mb-16"
          >
            <Badge variant="outline" className="mb-4">
              Frequently Asked Questions
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Got <span className="text-primary">Questions?</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Everything you need to know about our AI-powered, accessible Web3
              wallet.
            </p>
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border rounded-lg px-6 bg-card"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-6">
                    <span className="text-lg font-medium">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          {/* Additional help */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: false, amount: 0.3 }}
            className="mt-16 text-center"
          >
            <div className="rounded-2xl border bg-muted/50 p-8">
              <h3 className="text-xl font-semibold mb-4">
                Still have questions?
              </h3>
              <p className="text-muted-foreground mb-6">
                Our team is here to help. Reach out to us and we&apos;ll get
                back to you as soon as possible.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:support@walletai.com"
                  className="text-primary hover:underline font-medium"
                >
                  support@walletai.com
                </a>
                <span className="hidden sm:inline text-muted-foreground">
                  •
                </span>
                <a
                  href="#"
                  className="text-primary hover:underline font-medium"
                >
                  Join our Discord
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
