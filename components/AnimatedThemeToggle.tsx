"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

export function AnimatedThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50">
        <div className="bg-background/80 backdrop-blur-sm border-l border-t border-b border-border rounded-l-full p-3 opacity-50">
          <Sun className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    );
  }

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50">
      <motion.button
        onClick={toggleTheme}
        className="bg-background/90 backdrop-blur-sm border-l border-t border-b border-border rounded-l-full p-4 hover:bg-accent/50 transition-colors duration-300 group shadow-lg"
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      >
        <div className="relative w-6 h-6">
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div
                key="moon"
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Moon className="h-5 w-5 text-foreground group-hover:text-blue-400 transition-colors duration-300" />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Sun className="h-5 w-5 text-foreground group-hover:text-yellow-500 transition-colors duration-300" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Subtle glow effect */}
        <motion.div
          className="absolute inset-0 rounded-l-full bg-gradient-to-l opacity-0 group-hover:opacity-10 transition-opacity duration-300"
          style={{
            background: isDark
              ? "linear-gradient(to left, transparent, rgba(59, 130, 246, 0.3))"
              : "linear-gradient(to left, transparent, rgba(245, 158, 11, 0.3))",
          }}
        />
      </motion.button>
    </div>
  );
}
