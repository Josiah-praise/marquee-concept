"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, Target, Zap, Users, Globe, Shield } from "lucide-react";

const team = [
  {
    name: "Sarah Chen",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&auto=format&fit=crop&q=60",
    bio: "Visionary leader with 15+ years in fintech.",
  },
  {
    name: "Marcus Rodriguez",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&auto=format&fit=crop&q=60",
    bio: "Tech architect obsessed with scalable systems.",
  },
  {
    name: "Emily Parker",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&auto=format&fit=crop&q=60",
    bio: "Award-winning designer focused on user empathy.",
  },
  {
    name: "David Kim",
    role: "Lead Developer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&auto=format&fit=crop&q=60",
    bio: "Full-stack wizard and open source contributor.",
  },
];

const values = [
  {
    icon: Heart,
    title: "User First",
    description: "We obsess over every pixel to ensure the best experience.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "Pushing boundaries is part of our daily routine.",
  },
  {
    icon: Shield,
    title: "Trust",
    description: "Security and transparency are non-negotiable.",
  },
  {
    icon: Zap,
    title: "Speed",
    description: "We build fast, reliable, and efficient software.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-16">
      {/* Hero Section */}
      <section className="container px-4 md:px-6 mx-auto mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <Badge variant="secondary" className="mb-4">
            Our Mission
          </Badge>
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/50">
            Building the Future of Digital Interaction
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are a team of dreamers, builders, and creators dedicated to making
            technology more accessible, beautiful, and human.
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="container px-4 md:px-6 mx-auto mb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=60"
                alt="Team collaboration"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold tracking-tight">Our Story</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded in 2023, Marquee started with a simple idea: software shouldn't
              just work; it should feel like magic. What began as a small experiment
              in a garage has grown into a global movement.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe that the best digital experiences are those that disappear,
              leaving only the user and their intent. That's why we sweat the details,
              polish the animations, and refine the interactions until they feel
              completely natural.
            </p>
            <div className="flex gap-8 pt-4">
              <div>
                <h3 className="text-3xl font-bold text-primary">50k+</h3>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-primary">120+</h3>
                <p className="text-sm text-muted-foreground">Countries</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-primary">99.9%</h3>
                <p className="text-sm text-muted-foreground">Uptime</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="container px-4 md:px-6 mx-auto mb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Our Core Values</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            These principles guide every decision we make, from code architecture
            to customer support.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-primary/10">
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <value.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Meet the Team</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The talented individuals behind the magic.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white text-sm font-medium">{member.bio}</p>
                </div>
              </div>
              <h3 className="text-lg font-semibold">{member.name}</h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
