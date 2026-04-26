"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AudioVisualizer({ barCount = 48 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const bars = containerRef.current.querySelectorAll(".viz-bar");

    // Seed each bar with a random initial height and a rhythmic loop
    bars.forEach((bar, i) => {
      // Stagger start times so bars feel like a real frequency spectrum
      const centerDistance = Math.abs(i - barCount / 2) / (barCount / 2);
      const baseHeight = 0.15 + (1 - centerDistance) * 0.6;

      gsap.set(bar, { scaleY: baseHeight });

      // Primary pulse loop
      gsap.to(bar, {
        scaleY: baseHeight * (0.3 + Math.random() * 0.7),
        duration: 0.18 + Math.random() * 0.35,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.025,
      });

      // Secondary slower swell that rides on top
      gsap.to(bar, {
        scaleY: baseHeight * (0.6 + Math.random() * 0.4),
        duration: 1.2 + Math.random() * 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.04 + Math.random() * 0.5,
      });
    });

    return () => {
      bars.forEach((bar) => gsap.killTweensOf(bar));
    };
  }, [barCount]);

  return (
    <div
      ref={containerRef}
      className="flex items-end justify-center gap-[2px]"
      style={{ height: "120px", width: "100%", maxWidth: "600px" }}
    >
      {Array.from({ length: barCount }).map((_, i) => {
        // Color shifts from pink at edges → purple in center
        const pos = i / barCount;
        const isCenter = Math.abs(pos - 0.5) < 0.3;
        const colorClass = isCenter
          ? "bg-gradient-to-t from-teal-400 to-cyan-200"
          : "bg-gradient-to-t from-white/50 to-white/30";

        return (
          <div
            key={i}
            className={`viz-bar flex-1 max-w-[6px] ${colorClass} rounded-t-sm`}
            style={{ height: "100%" }}
          />
        );
      })}
    </div>
  );
}
