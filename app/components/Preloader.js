"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { initAudio, playTick, playComplete, playWipe } from "../lib/sounds";

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const barRef       = useRef(null);
  const wordRef      = useRef(null);
  const lineRef      = useRef(null);
  const enterRef     = useRef(null);
  const counterRef   = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Start with counter hidden
    gsap.set(counterRef.current, { opacity: 0 });
  }, []);

  function handleEnter() {
    initAudio(); // unlock AudioContext with user gesture

    const tl = gsap.timeline();

    // Fade out the enter prompt
    tl.to(enterRef.current, { opacity: 0, duration: 0.35, ease: "power2.in",
      onComplete: () => { if (enterRef.current) enterRef.current.style.pointerEvents = "none"; }
    });

    // Bring in the counter
    tl.to(counterRef.current, { opacity: 1, duration: 0.2 }, "-=0.1");

    // Wordmark entrance
    tl.from(wordRef.current, { opacity: 0, y: 30, duration: 0.8, ease: "power4.out" })
      .from(lineRef.current, { opacity: 0, duration: 0.4, ease: "power2.out" }, "-=0.4");

    // Count 0 → 100
    const obj = { val: 0 };
    let lastTickAt = -1;
    tl.to(obj, {
      val: 100,
      duration: 2.2,
      ease: "expo.inOut",
      onUpdate() {
        const v = Math.round(obj.val);
        setCount(v);
        if (barRef.current) barRef.current.style.width = v + "%";
        const milestone = Math.floor(v / 5) * 5;
        if (milestone > lastTickAt && v > 0) {
          lastTickAt = milestone;
          playTick(v / 100);
        }
      },
    }, "-=0.1");

    // Completion chord + brief hold + wipe
    tl.call(playComplete);
    tl.to({}, { duration: 0.45 });
    tl.call(playWipe).to(containerRef.current, {
      yPercent: -100,
      duration: 1.1,
      ease: "expo.inOut",
      onComplete,
    });
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center overflow-hidden"
      style={{ fontFamily: "var(--font-display, var(--font-geist-sans))", cursor: "none" }}
    >
      <div className="grain absolute inset-0 pointer-events-none" aria-hidden />
      <div className="grid-bg absolute inset-0 pointer-events-none" aria-hidden />

      {/* Click to enter — shown on load */}
      <button
        ref={enterRef}
        onClick={handleEnter}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center"
        style={{ background: "transparent", border: "none", cursor: "none" }}
        aria-label="Enter"
      >
        <h1
          className="font-black text-white leading-none tracking-tighter select-none"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)", letterSpacing: "-0.03em" }}
        >
          SONIX<sup className="text-[0.18em] align-super text-white/20 font-bold">®</sup>
        </h1>
        <p className="mt-4 text-white/20 text-[10px] tracking-[0.55em] uppercase select-none">
          Sound · Vision · Culture
        </p>
        <div className="mt-10 flex flex-col items-center gap-3">
          <div className="w-px h-8 bg-white/10" />
          <span
            className="text-[9px] tracking-[0.5em] text-white/25 uppercase font-mono select-none"
            style={{ animation: "pulse 2s ease-in-out infinite" }}
          >
            Click to Enter
          </span>
        </div>
      </button>

      {/* Loading counter — fades in after click */}
      <div ref={counterRef} className="relative z-10 text-center select-none">
        <div ref={wordRef}>
          <h1
            className="font-black text-white leading-none tracking-tighter"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", letterSpacing: "-0.03em" }}
          >
            SONIX<sup className="text-[0.18em] align-super text-white/25 font-bold">®</sup>
          </h1>
          <p className="mt-3 text-white/20 text-[10px] tracking-[0.55em] uppercase">
            Sound · Vision · Culture
          </p>
        </div>
        <div ref={lineRef} className="mt-12 flex items-center justify-center gap-4">
          <div className="w-8 h-px bg-white/10" />
          <span className="font-mono text-[11px] tracking-[0.4em] text-white/25 tabular-nums w-12 text-center">
            {String(count).padStart(3, "0")}%
          </span>
          <div className="w-8 h-px bg-white/10" />
        </div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.06]">
        <div
          ref={barRef}
          className="h-full bg-white/35"
          style={{ width: "0%", transition: "none" }}
        />
      </div>
    </div>
  );
}
