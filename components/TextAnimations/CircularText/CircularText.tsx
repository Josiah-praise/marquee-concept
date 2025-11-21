"use client";

import React from "react";
import { motion } from "framer-motion";

interface CircularTextProps {
  text: string;
  radius?: number;
  fontSize?: number;
  className?: string;
  spinDuration?: number;
  onHover?: "pause" | "speedUp" | "reverse";
  reverse?: boolean;
}

const CircularText: React.FC<CircularTextProps> = ({
  text,
  radius = 60,
  fontSize = 16,
  className = "",
  spinDuration = 20,
  reverse = false,
}) => {
  const characters = text.split("");
  const anglePerChar = 360 / characters.length;

  return (
    <div
      className={`relative ${className}`}
      style={{ width: radius * 2, height: radius * 2 }}
    >
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ rotate: reverse ? -360 : 360 }}
        transition={{
          duration: spinDuration,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {characters.map((char, index) => {
          const angle = index * anglePerChar;
          const radian = (angle * Math.PI) / 180;
          const x = Math.cos(radian - Math.PI / 2) * radius;
          const y = Math.sin(radian - Math.PI / 2) * radius;

          return (
            <span
              key={index}
              className="absolute whitespace-nowrap select-none"
              style={{
                fontSize: `${fontSize}px`,
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${angle}deg)`,
                transformOrigin: "center",
              }}
            >
              {char}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
};

export default CircularText;
