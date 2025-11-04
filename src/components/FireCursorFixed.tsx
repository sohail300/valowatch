"use client";

import React, { useEffect, useRef } from "react";

const FireCursorFixed: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Initialize cursor position
    cursor.style.left = "50%";
    cursor.style.top = "50%";

    // Smooth cursor animation variables
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.getAttribute("role") === "button" ||
        target.closest("button") ||
        target.closest("a");

      if (isInteractive) {
        cursor.style.fontSize = "36px";
        cursor.style.filter = "brightness(1.4) saturate(1.3)";
      } else {
        cursor.style.fontSize = "28px";
        cursor.style.filter = "brightness(1) saturate(1)";
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      cursor.style.transform = "translate(-50%, -50%) scale(0.8)";

      // Create simple click effect
      cursor.style.filter = "brightness(1.8) saturate(2)";
      setTimeout(() => {
        cursor.style.filter = "brightness(1) saturate(1)";
      }, 150);

      // Create fire particles on click at mouse position
      createFireParticles(mouseX, mouseY);
    };

    const createFireParticles = (x: number, y: number) => {
      const particleCount = 8;
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div");
        particle.textContent = "🔥";
        particle.style.cssText = `
          position: fixed;
          pointer-events: none;
          z-index: 99998;
          font-size: ${14 + Math.random() * 6}px;
          left: ${x}px;
          top: ${y}px;
          user-select: none;
          transform: translate(-50%, -50%);
        `;

        document.body.appendChild(particle);

        // Animate particle
        const angle =
          (i / particleCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const distance = 25 + Math.random() * 30;
        const endX = x + Math.cos(angle) * distance;
        const endY = y + Math.sin(angle) * distance - Math.random() * 10; // Slight upward bias

        particle.animate(
          [
            {
              transform: `translate(-50%, -50%) scale(1) rotate(0deg)`,
              opacity: 1,
              filter: "brightness(1.5)",
            },
            {
              transform: `translate(${endX - x}px, ${
                endY - y
              }px) scale(0) rotate(${Math.random() * 360}deg)`,
              opacity: 0,
              filter: "brightness(0.5)",
            },
          ],
          {
            duration: 400 + Math.random() * 200,
            easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          }
        ).onfinish = () => {
          particle.remove();
        };
      }
    };

    const handleMouseUp = () => {
      cursor.style.transform = "translate(-50%, -50%) scale(1)";
    };

    // Smooth cursor animation loop
    const animateCursor = () => {
      const speed = 0.15; // Adjust for smoothness (0.1 = very smooth, 0.3 = more responsive)
      cursorX += (mouseX - cursorX) * speed;
      cursorY += (mouseY - cursorY) * speed;

      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;

      requestAnimationFrame(animateCursor);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    // Start the smooth animation
    animateCursor();

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fire-cursor-fixed"
      style={{
        position: "fixed",
        pointerEvents: "none",
        zIndex: 99999,
        fontSize: "28px",
        userSelect: "none",
        left: 0,
        top: 0,
        transform: "translate(-50%, -50%)",
        willChange: "left, top, transform, font-size, filter",
      }}
    >
      🔥
    </div>
  );
};

export default FireCursorFixed;
