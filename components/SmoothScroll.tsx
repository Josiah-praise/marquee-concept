"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    // Simple CSS-based smooth scrolling
    const style = document.createElement("style");
    style.textContent = `
      html {
        scroll-behavior: smooth;
      }
      
      * {
        scroll-behavior: smooth;
      }
    `;
    document.head.appendChild(style);

    // Add smooth scroll for anchor links
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "A") {
        const href = target.getAttribute("href");

        if (href && href.startsWith("#")) {
          e.preventDefault();
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        }
      }
    };

    // Apply event listeners
    document.addEventListener("click", handleAnchorClick);

    // Cleanup function
    return () => {
      document.removeEventListener("click", handleAnchorClick);
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  return null;
}
