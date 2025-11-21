"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AlertTriangle, Eye, Users } from "lucide-react";
import { motion } from "framer-motion";

const problems = [
  {
    icon: AlertTriangle,
    title: "Complex Crypto Interfaces",
    description:
      "Current wallets overwhelm beginners with technical jargon, complex interfaces, and confusing transaction flows.",
    stats: "78% of users abandon crypto after first failed transaction",
  },
  {
    icon: Eye,
    title: "Accessibility Barriers",
    description:
      "Existing wallets exclude visually impaired users with poor screen reader support and text-only interfaces.",
    stats: "285 million people worldwide are visually impaired",
  },
];

export function ProblemSection() {
  return (
    <section className="w-full py-24 md:py-32 bg-muted/30">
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
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              The Problems We&apos;re{" "}
              <span className="text-primary">Solving</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Today&apos;s crypto wallets create barriers instead of building
              bridges. We&apos;re changing that with AI-powered accessibility.
            </p>
          </motion.div>

          {/* Problems grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {problems.map((problem, index) => (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <Card className="h-full border-destructive/20 bg-card">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                        <problem.icon className="h-6 w-6 text-destructive" />
                      </div>
                      <CardTitle className="text-xl">{problem.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-base leading-relaxed">
                      {problem.description}
                    </CardDescription>
                    <div className="rounded-lg bg-muted p-4">
                      <div className="text-sm font-medium text-muted-foreground">
                        Key Statistic
                      </div>
                      <div className="text-lg font-semibold text-foreground">
                        {problem.stats}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Call to action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: false, amount: 0.3 }}
            className="mt-16 text-center"
          >
            <div className="mx-auto max-w-2xl rounded-2xl border bg-primary/5 p-8">
              <Users className="mx-auto h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4">Billions Left Behind</h3>
              <p className="text-lg text-muted-foreground mb-6">
                While crypto adoption grows, we&apos;re leaving behind beginners
                and people with disabilities. It&apos;s time for inclusive Web3.
              </p>
              <div className="text-3xl font-bold text-primary">
                2.8 billion people could benefit from accessible crypto
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
