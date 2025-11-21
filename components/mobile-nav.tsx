"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

import { usePathname } from "next/navigation";

const navigation = [
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Pricing", href: "/pricing" },
  { name: "Features", href: "#features" },
  { name: "How it Works", href: "#how-it-works" },
  { name: "Security", href: "#security" },
  { name: "FAQ", href: "#faq" },
];

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0">
        <Link
          href="/"
          className="flex items-center"
          onClick={() => setOpen(false)}
        >
          <div className="h-6 w-6 rounded bg-primary mr-2"></div>
          <span className="font-bold">Marquee</span>
        </Link>
        <div className="my-4 h-px bg-border" />
        <div className="flex flex-col space-y-3">
          {navigation.map((item) => {
            const href =
              !isHome && item.href.startsWith("#")
                ? `/${item.href}`
                : item.href;
            return (
              <Link
                key={item.href}
                href={href}
                onClick={() => setOpen(false)}
                className="text-foreground/70 hover:text-foreground"
              >
                {item.name}
              </Link>
            );
          })}
        </div>
        <div className="mt-8">
          <Button className="w-full" onClick={() => setOpen(false)}>
            Get Early Access
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
