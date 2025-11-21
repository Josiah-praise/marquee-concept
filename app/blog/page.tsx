"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, Calendar, Clock, Tag } from "lucide-react";

const posts = [
  {
    title: "The Future of Web3 Accessibility",
    excerpt: "How we're breaking down barriers for the next billion users through voice-first interfaces.",
    date: "Mar 15, 2024",
    readTime: "5 min read",
    tag: "Accessibility",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Understanding Zero-Knowledge Proofs",
    excerpt: "A beginner-friendly guide to the technology powering our privacy features.",
    date: "Mar 10, 2024",
    readTime: "8 min read",
    tag: "Technology",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Design Systems for Fintech",
    excerpt: "Why we chose a claymorphism aesthetic for a trust-based financial application.",
    date: "Mar 05, 2024",
    readTime: "6 min read",
    tag: "Design",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Security Best Practices 2024",
    excerpt: "Essential tips for keeping your digital assets safe in an evolving threat landscape.",
    date: "Feb 28, 2024",
    readTime: "10 min read",
    tag: "Security",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "The Rise of Voice Commerce",
    excerpt: "Voice is the new touch. Exploring the shift towards conversational interfaces.",
    date: "Feb 20, 2024",
    readTime: "4 min read",
    tag: "Trends",
    image: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Building Resilient APIs",
    excerpt: "Lessons learned from scaling our backend infrastructure to handle millions of requests.",
    date: "Feb 15, 2024",
    readTime: "7 min read",
    tag: "Engineering",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-16">
      {/* Header */}
      <section className="container px-4 md:px-6 mx-auto mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto space-y-4"
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Insights & Updates
          </h1>
          <p className="text-xl text-muted-foreground">
            Thoughts on technology, design, and the future of finance.
          </p>
        </motion.div>
      </section>

      {/* Featured Post */}
      <section className="container px-4 md:px-6 mx-auto mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden aspect-[21/9] group cursor-pointer"
        >
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop&q=80"
            alt="Featured post"
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8 md:p-12">
            <div className="max-w-3xl space-y-4">
              <Badge className="bg-primary text-primary-foreground hover:bg-primary/90">
                Featured
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Introducing Marquee 2.0: The Next Evolution
              </h2>
              <p className="text-lg text-gray-200 line-clamp-2 md:line-clamp-none">
                We've completely rebuilt our core engine to be faster, safer, and
                more intuitive than ever before. Here's what's new.
              </p>
              <div className="flex items-center gap-4 text-gray-300 pt-2">
                <span className="flex items-center gap-1 text-sm">
                  <Calendar className="w-4 h-4" /> Apr 1, 2024
                </span>
                <span className="flex items-center gap-1 text-sm">
                  <Clock className="w-4 h-4" /> 12 min read
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Post Grid */}
      <section className="container px-4 md:px-6 mx-auto mb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-all duration-300 group border-border/50">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="backdrop-blur-md bg-background/80">
                      {post.tag}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="space-y-2">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {post.excerpt}
                  </p>
                </CardContent>
                <CardFooter className="mt-auto pt-4">
                  <Button variant="ghost" className="p-0 h-auto hover:bg-transparent text-primary group-hover:translate-x-2 transition-transform">
                    Read Article <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container px-4 md:px-6 mx-auto">
        <div className="rounded-3xl bg-primary/5 border border-primary/10 p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">
              Stay ahead of the curve
            </h2>
            <p className="text-muted-foreground">
              Join 50,000+ subscribers getting the latest insights delivered
              straight to their inbox. No spam, ever.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input placeholder="Enter your email" className="bg-background" />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
