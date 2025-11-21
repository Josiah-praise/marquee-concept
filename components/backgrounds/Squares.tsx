"use client";

import React, { useRef, useEffect, useCallback } from "react";

interface SquareData {
  x: number;
  y: number;
  gridX: number;
  gridY: number;
  hovered: boolean;
  hoveredAlpha: number;
}

interface SquaresProps {
  direction?: "diagonal" | "up" | "right" | "down" | "left";
  speed?: number;
  borderColor?: string;
  squareSize?: number;
  hoverFillColor?: string;
  className?: string;
}

const Squares: React.FC<SquaresProps> = ({
  direction = "right",
  speed = 1,
  borderColor = "#999",
  squareSize = 40,
  hoverFillColor = "#222",
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const squaresRef = useRef<SquareData[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const offsetRef = useRef({ x: 0, y: 0 });

  const getDirectionVelocity = useCallback(() => {
    const baseSpeed = speed * 0.5;
    switch (direction) {
      case "diagonal":
        return { vx: baseSpeed, vy: baseSpeed };
      case "up":
        return { vx: 0, vy: -baseSpeed };
      case "down":
        return { vx: 0, vy: baseSpeed };
      case "left":
        return { vx: -baseSpeed, vy: 0 };
      case "right":
      default:
        return { vx: baseSpeed, vy: 0 };
    }
  }, [direction, speed]);

  const initializeSquares = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { width, height } = canvas;
    const squares: SquareData[] = [];

    const cols = Math.ceil(width / squareSize) + 2;
    const rows = Math.ceil(height / squareSize) + 2;

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        squares.push({
          x: i * squareSize - squareSize,
          y: j * squareSize - squareSize,
          gridX: i,
          gridY: j,
          hovered: false,
          hoveredAlpha: 0,
        });
      }
    }

    squaresRef.current = squares;
  }, [squareSize]);

  const updateCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;
    const { vx, vy } = getDirectionVelocity();

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Update offset for continuous movement
    offsetRef.current.x += vx;
    offsetRef.current.y += vy;

    // Reset offset when it exceeds square size for seamless looping
    if (Math.abs(offsetRef.current.x) >= squareSize) {
      offsetRef.current.x = offsetRef.current.x % squareSize;
    }
    if (Math.abs(offsetRef.current.y) >= squareSize) {
      offsetRef.current.y = offsetRef.current.y % squareSize;
    }

    // Draw squares
    squaresRef.current.forEach((square) => {
      const drawX = square.x + offsetRef.current.x;
      const drawY = square.y + offsetRef.current.y;

      // Check if square is visible
      if (
        drawX + squareSize < 0 ||
        drawX > width ||
        drawY + squareSize < 0 ||
        drawY > height
      ) {
        return;
      }

      // Check hover
      const isHovered =
        mouseRef.current.x >= drawX &&
        mouseRef.current.x <= drawX + squareSize &&
        mouseRef.current.y >= drawY &&
        mouseRef.current.y <= drawY + squareSize;

      // Update hover state immediately
      square.hovered = isHovered;

      // Animate hover alpha - fluid and responsive
      if (square.hovered) {
        square.hoveredAlpha = Math.min(square.hoveredAlpha + 0.2, 1); // Fluid fade in
      } else {
        square.hoveredAlpha = Math.max(square.hoveredAlpha - 0.2, 0); // Fluid fade out
      }

      // Draw square border only (no fill by default)
      const actualBorderColor =
        borderColor === "light-theme-aware"
          ? document.documentElement.classList.contains("dark")
            ? "#0a0908"
            : "#d3d3d5"
          : borderColor;

      ctx.strokeStyle = actualBorderColor;
      ctx.lineWidth = 1;
      ctx.strokeRect(drawX, drawY, squareSize, squareSize);

      // Draw hover fill only when hovered
      if (square.hovered && square.hoveredAlpha > 0) {
        // Theme-aware hover color
        const actualHoverColor = document.documentElement.classList.contains(
          "dark"
        )
          ? "#6b7280" // Light gray for dark mode
          : hoverFillColor; // Use provided color for light mode

        ctx.fillStyle = actualHoverColor;
        ctx.globalAlpha = square.hoveredAlpha * 0.2; // More subtle
        ctx.fillRect(drawX, drawY, squareSize, squareSize);
        ctx.globalAlpha = 1;
      }
    });

    animationRef.current = requestAnimationFrame(updateCanvas);
  }, [getDirectionVelocity, squareSize, borderColor, hoverFillColor]);

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const container = canvas.parentElement;
    if (!container) return;

    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;

    initializeSquares();
  }, [initializeSquares]);

  const handleMouseMove = useCallback((event: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set up canvas
    handleResize();

    // Add event listeners - listen to the parent container instead of canvas
    const parentElement = canvas.parentElement;
    if (parentElement) {
      parentElement.addEventListener("mousemove", handleMouseMove);
    }
    window.addEventListener("resize", handleResize);

    // Start animation
    updateCanvas();

    return () => {
      // Cleanup
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (parentElement) {
        parentElement.removeEventListener("mousemove", handleMouseMove);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [handleMouseMove, handleResize, updateCanvas]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        pointerEvents: "auto",
      }}
    />
  );
};

export default Squares;
