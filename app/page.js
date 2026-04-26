"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Scene3D from "./components/Scene3D";
import PrincipleScene3D from "./components/PrincipleScene3D";
import Cursor from "./components/Cursor";
import AudioVisualizer from "./components/AudioVisualizer";
import Preloader from "./components/Preloader";
import { playClick, playHover, playTrackSelect, playNavClick } from "./lib/sounds";

gsap.registerPlugin(ScrollTrigger);

// ── Image URLs (Unsplash) ──────────────────────────────────────────────────

const IMG = {
  heroLeft:    "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=600&h=800&fit=crop&q=80",
  heroRight:   "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=800&fit=crop&q=80",
  heroCenter:  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=900&h=600&fit=crop&q=80",
  feature:     "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1800&h=1000&fit=crop&q=80",
  aura:        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1400&h=900&fit=crop&q=80",
  nova:        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1400&h=900&fit=crop&q=80",
  kairos:      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&h=900&fit=crop&q=80",
  vela:        "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1400&h=900&fit=crop&q=80",
  echo:        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1400&h=900&fit=crop&q=80",
  vinyl:       "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=500&h=500&fit=crop&q=80",
  panel1:      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1800&h=1000&fit=crop&q=80",
  panel2:      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1800&h=1000&fit=crop&q=80",
  panel3:      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1800&h=1000&fit=crop&q=80",
  panel4:      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1800&h=1000&fit=crop&q=80",
};

// ── Data ───────────────────────────────────────────────────────────────────

const ARTISTS = [
  { number: "01", name: "AURA",   genre: "Electronic · Ambient",    bio: "Blurring the line between silence and sound — AURA builds sonic landscapes that feel like memory.", accent: "#a855f7", image: IMG.aura },
  { number: "02", name: "NOVA",   genre: "Hyperpop · Alt-R&B",      bio: "Nova's production is chaos in control — maximalist pop colliding with emotional rawness.",           accent: "#ec4899", image: IMG.nova },
  { number: "03", name: "KAIROS", genre: "Hip-Hop · Experimental",  bio: "Lyricism as architecture. KAIROS turns verses into monuments you can walk through.",                 accent: "#6366f1", image: IMG.kairos },
  { number: "04", name: "VELA",   genre: "Dream Pop · Shoegaze",    bio: "Soft violence. VELA makes music that collapses you gently — and you let it.",                        accent: "#22d3ee", image: IMG.vela },
  { number: "05", name: "ECHO",   genre: "Club · Industrial",       bio: "ECHO lives in the 4AM space where bodies stop thinking and frequencies take over.",                  accent: "#f43f5e", image: IMG.echo },
];

const TRACKS = [
  { title: "Ultraviolet Dreams", artist: "AURA",   genre: "Electronic, Ambient",    duration: "4:32" },
  { title: "Collapse Theory",    artist: "KAIROS",  genre: "Hip-Hop, Experimental",  duration: "3:47" },
  { title: "Glass Ceiling",      artist: "NOVA",    genre: "Hyperpop, Alt-R&B",      duration: "2:58" },
  { title: "Soft Violence",      artist: "VELA",    genre: "Dream Pop, Shoegaze",    duration: "5:12" },
  { title: "Frequency 4AM",      artist: "ECHO",    genre: "Club, Industrial",       duration: "6:03" },
];

const PANELS = [
  { index: "01", title: "Built on Sound",       body: "We collaborate with boundary-pushing artists to create music that defines eras, not trends.",     image: "panel1" },
  { index: "02", title: "Visual Identity",      body: "Every track has a visual language. We build immersive worlds that amplify sound into culture.",   image: "panel2" },
  { index: "03", title: "Live Experiences",     body: "From digital drops to stage design — we craft moments that stay in the body long after they end.", image: "panel3" },
  { index: "04", title: "The Future of Music",  body: "AI, motion, and sound converge. We're building the next language for how music is felt.",          image: "panel4" },
];

const PRINCIPLES = [
  { num: "01", title: "Sound First",          desc: "Every decision — visual, creative, commercial — starts with the music. Always." },
  { num: "02", title: "Culture Driven",       desc: "We don't follow culture. We sit inside it, breathe it, and push it into something new." },
  { num: "03", title: "Visual Storytelling",  desc: "A track without a visual world is only half the experience. We build both." },
  { num: "04", title: "Global Influence",     desc: "Local roots. Planetary reach. Our artists speak every frequency, every time zone." },
];

const MARQUEE_ITEMS = ["SOUND FIRST", "CULTURE DRIVEN", "VISUAL IDENTITY", "GLOBAL INFLUENCE", "BORN IN SOUND", "MADE FOR THE FUTURE"];

const STATS = [
  { value: "500+", label: "Artists" },
  { value: "6",    label: "Gold Records" },
  { value: "50M+", label: "Streams" },
  { value: "30",   label: "Countries" },
];

// ── Sub-components ─────────────────────────────────────────────────────────

function ScrollIndicator() {
  return (
    <div className="relative w-28 h-28">
      <svg viewBox="0 0 100 100" className="w-full h-full spin-slow" aria-hidden>
        <defs>
          <path id="circ" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
        </defs>
        <text fill="rgba(255,255,255,0.35)" fontSize="7.2" letterSpacing="2.5">
          <textPath href="#circ">SCROLL TO EXPLORE · SCROLL TO EXPLORE ·</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white/40 text-base">↓</span>
      </div>
    </div>
  );
}

function FloatingCard({ caption, image, posStyle, rotateDeg, gsapClass }) {
  return (
    // Outer div: positioned + GSAP target (opacity/translate animations land here)
    <div className={`absolute hidden md:block z-10 ${gsapClass}`} style={posStyle}>
      {/* Inner div: rotation only — keeps it independent from GSAP translate */}
      <div
        className="w-36 h-52 md:w-44 md:h-60 rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
        style={{ transform: `rotate(${rotateDeg}deg)` }}
      >
        <img src={image} alt={caption} className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.65) saturate(1.05) contrast(1.05)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
        <div className="absolute inset-0" style={{ background: "rgba(20,184,166,0.06)", mixBlendMode: "screen" }} />
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-white/[0.06]">
          <p className="text-white/80 text-[9px] tracking-[0.25em] font-medium uppercase leading-tight">{caption}</p>
        </div>
      </div>
    </div>
  );
}

function VinylRecord() {
  return (
    <div className="relative w-60 h-60 md:w-80 md:h-80">
      <div className="absolute inset-0 rounded-full border-[2.5px] border-white/70 z-10" />
      <div className="vinyl-spin absolute inset-0 rounded-full overflow-hidden">
        <img src={IMG.vinyl} alt="vinyl" className="w-full h-full object-cover opacity-60" style={{ filter: "brightness(0.5) saturate(1.3)" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_35%,rgba(20,184,166,0.4),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_70%,rgba(139,92,246,0.3),transparent_55%)]" />
        {[14, 25, 36, 47, 57, 67, 76, 84].map((size, i) => (
          <div key={i} className="absolute rounded-full border border-white/[0.05]" style={{ inset: `${size}%` }} />
        ))}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/80 border border-white/10 flex items-center justify-center z-10">
          <span className="text-[7px] text-white/30 tracking-widest">SL</span>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-black border border-white/15 z-20" />
      </div>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────

export default function Page() {
  const horizontalRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    const rafFn = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(rafFn);
    gsap.ticker.lagSmoothing(0);

    // ── Hero entrance — everything explodes in from different directions ──

    // 3D scene zooms out from center
    gsap.from(".hero-3d-scene", { scale: 1.25, duration: 2.0, ease: "power2.out" });

    // Scan line sweeps left-to-right then fades
    gsap.fromTo(".hero-scanline",
      { xPercent: -110, opacity: 1 },
      { xPercent: 110, duration: 0.85, ease: "power2.inOut",
        onComplete: () => gsap.set(".hero-scanline", { opacity: 0 }) }
    );

    // Each SONIX letter crashes in from a different height + slight rotation
    const letterY  = [160, 90, 130, 70, 110];
    const letterRot = [-6, 4, -3, 5, -4];
    gsap.from(".hero-letter", {
      y: (i) => letterY[i],
      opacity: 0,
      rotation: (i) => letterRot[i],
      scale: 1.15,
      duration: 0.9,
      stagger: 0.065,
      ease: "power4.out",
      delay: 0.1,
    });

    // ® comes in from top-right after the X
    gsap.from(".hero-sup", { y: -40, x: 20, opacity: 0, duration: 0.5, ease: "back.out(2)", delay: 0.55 });

    // Subtitle rises from below
    gsap.from(".hero-sub", { y: 28, opacity: 0, duration: 0.7, ease: "power3.out", delay: 0.52 });

    // Left card — swings in from lower-left, rotating into place
    gsap.from(".hero-card-left", {
      x: -160, y: 90, opacity: 0, rotation: -22,
      duration: 1.25, ease: "power4.out", delay: 0.3,
    });

    // Right card — drops from upper-right with counter-rotation
    gsap.from(".hero-card-right", {
      x: 130, y: -100, opacity: 0, rotation: 18,
      duration: 1.25, ease: "power4.out", delay: 0.42,
    });

    // Center card zooms in from far depth
    gsap.from(".hero-center-card", {
      scale: 0.6, y: 70, opacity: 0,
      duration: 1.3, ease: "power3.out", delay: 0.38,
    });

    // Corner labels — top drops / right slides
    gsap.from(".hero-corner-left",  { y: -20, opacity: 0, duration: 0.5, ease: "power3.out", delay: 0.65 });
    gsap.from(".hero-corner-right", { x: 30,  opacity: 0, duration: 0.5, ease: "power3.out", delay: 0.7  });
    gsap.from(".hero-live",         { y: -15, opacity: 0, duration: 0.4, ease: "back.out(2)", delay: 0.9 });

    // Corner brackets scale in from their own corners
    gsap.from(".hero-bracket-tl", { scale: 0, opacity: 0, duration: 0.4, ease: "power3.out", delay: 0.75, transformOrigin: "top left"    });
    gsap.from(".hero-bracket-tr", { scale: 0, opacity: 0, duration: 0.4, ease: "power3.out", delay: 0.80, transformOrigin: "top right"   });
    gsap.from(".hero-bracket-bl", { scale: 0, opacity: 0, duration: 0.4, ease: "power3.out", delay: 0.82, transformOrigin: "bottom left"  });
    gsap.from(".hero-bracket-br", { scale: 0, opacity: 0, duration: 0.4, ease: "power3.out", delay: 0.87, transformOrigin: "bottom right" });

    // Floating ambient labels fly in from random edges
    gsap.from(".hero-stat",  { x: -35, opacity: 0, duration: 0.55, ease: "power3.out", delay: 0.85 });
    gsap.from(".hero-now",   { x:  35, opacity: 0, duration: 0.55, ease: "power3.out", delay: 0.9  });
    gsap.from(".hero-tag1",  { y: -20, opacity: 0, duration: 0.45, ease: "power3.out", delay: 0.95 });
    gsap.from(".hero-tag2",  { x:  25, opacity: 0, duration: 0.45, ease: "power3.out", delay: 1.0  });
    gsap.from(".hero-tag3",  { y:  20, opacity: 0, duration: 0.45, ease: "power3.out", delay: 1.05 });

    // Bottom nav bounces up last
    gsap.from(".bottom-nav", { y: 50, opacity: 0, duration: 0.7, ease: "back.out(1.8)", delay: 0.75 });

    // Scroll indicator spins in
    gsap.from(".hero-scroll", { scale: 0.3, opacity: 0, duration: 0.6, ease: "back.out(2)", delay: 1.1 });

    // Feature section parallax
    gsap.to(".feature-img", {
      scrollTrigger: { trigger: ".feature-section", scrub: 1.5 },
      yPercent: 15,
    });

    // Horizontal panels
    const panels = gsap.utils.toArray(".panel");
    const horizontalEl = horizontalRef.current;
    if (panels.length && horizontalEl) {
      const totalScroll = (panels.length - 1) * window.innerWidth;
      gsap.to(".horizontal-wrapper", {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: horizontalEl,
          pin: true,
          scrub: 1.2,
          snap: 1 / (panels.length - 1),
          end: () => "+=" + totalScroll,
          invalidateOnRefresh: true,
        },
      });
    }

    // Artist cards entrance — scale + fade from bottom
    gsap.utils.toArray(".artist-card").forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: "top 92%", toggleActions: "play none none none" },
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        delay: i * 0.05,
      });
    });

    // Zig-zag — items slide in + accent lines grow
    gsap.utils.toArray(".zigzag-item").forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: { trigger: item, start: "top 85%", toggleActions: "play none none none" },
        x: i % 2 === 0 ? -240 : 240,
        opacity: 0,
        duration: 0.95,
        ease: "power4.out",
      });
      const line = item.querySelector(".principle-line");
      if (line) {
        gsap.to(line, {
          scrollTrigger: { trigger: item, start: "top 80%", toggleActions: "play none none none" },
          width: 72,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.35,
        });
      }
    });

    // Stats counter
    gsap.utils.toArray(".stat-num").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 85%" },
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: "power3.out",
      });
    });

    // Button hover
    document.querySelectorAll(".btn-scale").forEach((btn) => {
      btn.addEventListener("mouseenter", () => gsap.to(btn, { scale: 1.07, duration: 0.2, ease: "power2.out" }));
      btn.addEventListener("mouseleave", () => gsap.to(btn, { scale: 1,    duration: 0.2, ease: "power2.out" }));
    });

    // Fade-up generic
    gsap.utils.toArray(".fade-up").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 88%" },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    });

    // Track rows stagger
    gsap.from(".track-row", {
      scrollTrigger: { trigger: ".tracks-section", start: "top 80%" },
      y: 30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: "power3.out",
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.ticker.remove(rafFn);
      try { lenis.destroy(); } catch (_) {}
    };
  }, [loaded]);

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />
    <main className="bg-black text-white overflow-x-hidden relative" style={{ fontFamily: "var(--font-display, var(--font-geist-sans))" }}>
      <div className="grid-bg" aria-hidden />
      <div className="grain"   aria-hidden />
      <Cursor />

      {/* ── BOTTOM NAV ── */}
      <nav className="bottom-nav fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 px-2 py-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-full">
        <span className="px-4 py-1.5 text-[11px] tracking-[0.3em] text-white font-bold flex items-center gap-2">
          <span className="w-3 h-px bg-white/40 inline-block" />SONIX
        </span>
        <div className="w-px h-4 bg-white/10" />
        {["About", "Artists", "Releases", "Contact"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`}
            onClick={playNavClick}
            className="px-4 py-1.5 text-[11px] tracking-[0.2em] text-white/45 hover:text-white transition-colors rounded-full hover:bg-white/5">
            {item}
          </a>
        ))}
        <div className="w-px h-4 bg-white/10 mx-1" />
        <button onClick={playClick} className="btn-scale w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 transition-colors">
          <span className="text-[10px] ml-0.5">▶</span>
        </button>
      </nav>

      {/* ── HERO ── */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-40 hero-3d-scene"><Scene3D /></div>
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 55% at 50% 45%, rgba(13,148,136,0.08), transparent 70%)" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_15%,rgba(0,0,0,0.72)_70%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-black to-transparent" />

        {/* Scan line — sweeps once on load */}
        <div className="hero-scanline absolute left-0 right-0 h-px z-30 pointer-events-none"
          style={{ top: "32%", background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.18) 50%, transparent 100%)" }} />

        {/* Corner bracket marks */}
        <div className="hero-bracket-tl absolute z-20 hidden md:block" style={{ top: "64px", left: "24px", width: "20px", height: "20px", borderTop: "1px solid rgba(255,255,255,0.12)", borderLeft: "1px solid rgba(255,255,255,0.12)" }} />
        <div className="hero-bracket-tr absolute z-20 hidden md:block" style={{ top: "64px", right: "24px", width: "20px", height: "20px", borderTop: "1px solid rgba(255,255,255,0.12)", borderRight: "1px solid rgba(255,255,255,0.12)" }} />
        <div className="hero-bracket-bl absolute z-20 hidden md:block" style={{ bottom: "100px", left: "24px", width: "20px", height: "20px", borderBottom: "1px solid rgba(255,255,255,0.12)", borderLeft: "1px solid rgba(255,255,255,0.12)" }} />
        <div className="hero-bracket-br absolute z-20 hidden md:block" style={{ bottom: "100px", right: "24px", width: "20px", height: "20px", borderBottom: "1px solid rgba(255,255,255,0.12)", borderRight: "1px solid rgba(255,255,255,0.12)" }} />

        {/* Corner labels */}
        <div className="hero-corner-left absolute top-7 left-8 z-20">
          <span className="text-[11px] tracking-[0.35em] font-bold text-white/60">SONIX</span>
        </div>
        <div className="hero-corner-right absolute top-7 right-8 z-20">
          <a href="#artists" className="text-[11px] tracking-[0.22em] text-white/35 hover:text-white transition-colors flex items-center gap-2">
            Send your demos <span className="opacity-40">→</span>
          </a>
        </div>

        {/* Live badge — top center */}
        <div className="hero-live absolute top-7 left-1/2 -translate-x-1/2 z-20 hidden md:flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 opacity-80" style={{ animation: "pulse 1.4s ease-in-out infinite" }} />
          <span className="text-[9px] tracking-[0.45em] text-white/25 uppercase font-mono">Live</span>
        </div>

        {/* Bottom-left stat */}
        <div className="hero-stat absolute z-20 hidden md:block" style={{ bottom: "110px", left: "32px" }}>
          <span className="block text-[9px] tracking-[0.35em] text-white/20 uppercase font-mono">500+ Artists</span>
          <span className="block text-[9px] tracking-[0.35em] text-white/12 uppercase font-mono">Worldwide</span>
        </div>

        {/* Bottom-right "now playing" tag */}
        <div className="hero-now absolute z-20 hidden md:flex items-center gap-2" style={{ bottom: "110px", right: "32px" }}>
          <span className="text-[9px] tracking-[0.35em] text-white/20 uppercase font-mono">Now Playing</span>
          <span className="text-[9px] text-teal-400/50 font-mono">◆</span>
        </div>

        {/* Floating genre pill tags */}
        <div className="hero-tag1 absolute z-15 hidden md:block" style={{ top: "24%", left: "27%" }}>
          <span className="text-[8px] tracking-[0.3em] text-white/[0.11] uppercase border border-white/[0.07] px-2 py-0.5 rounded-full">Electronic</span>
        </div>
        <div className="hero-tag2 absolute z-15 hidden md:block" style={{ top: "42%", right: "22%" }}>
          <span className="text-[8px] tracking-[0.3em] text-white/[0.11] uppercase border border-white/[0.07] px-2 py-0.5 rounded-full">Ambient</span>
        </div>
        <div className="hero-tag3 absolute z-15 hidden md:block" style={{ top: "68%", left: "18%" }}>
          <span className="text-[8px] tracking-[0.3em] text-white/[0.11] uppercase border border-white/[0.07] px-2 py-0.5 rounded-full">Live Culture</span>
        </div>

        {/* Floating photo cards — inverted triangle: top-left, top-right, center-below */}
        <FloatingCard
          gsapClass="hero-card-left"
          caption="Empowering Artists"
          image={IMG.heroLeft}
          posStyle={{ top: "10%", left: "4%" }}
          rotateDeg={-5}
        />
        <FloatingCard
          gsapClass="hero-card-right"
          caption="Global Audiences"
          image={IMG.heroRight}
          posStyle={{ top: "10%", right: "4%" }}
          rotateDeg={5}
        />

        {/* Center hero card — landscape, below wordmark */}
        <div className="hero-center-card absolute z-20 hidden md:block"
          style={{ top: "58%", left: "50%", transform: "translateX(-50%)", width: "clamp(320px, 40vw, 560px)" }}>
          <div className="relative rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.85)]" style={{ aspectRatio: "16/9" }}>
            <img src={IMG.heroCenter} alt="" className="w-full h-full object-cover" style={{ filter: "brightness(0.5) contrast(1.1) saturate(0.75)" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-0" style={{ background: "rgba(20,184,166,0.13)", mixBlendMode: "screen" }} />
            <div className="absolute bottom-3 left-4 right-4">
              <p className="text-white/40 text-[9px] tracking-[0.3em] uppercase">Featured</p>
              <p className="text-white/90 text-sm font-bold tracking-tight mt-0.5">Live at Meridian · 2025</p>
            </div>
          </div>
        </div>

        {/* Wordmark — each letter is its own span for staggered entry */}
        <div className="relative z-10 text-center px-4 select-none" style={{ marginTop: "-8vh" }}>
          <h1 className="font-black leading-none tracking-tighter text-white"
              style={{ fontSize: "clamp(4.5rem, 16vw, 13rem)" }}>
            {"SONIX".split("").map((l, i) => (
              <span key={i} className="hero-letter inline-block">{l}</span>
            ))}
            <sup className="hero-sup text-[0.22em] align-super text-white/40 font-bold inline-block">®</sup>
          </h1>
          <p className="hero-sub text-white/30 text-sm md:text-base tracking-[0.55em] uppercase mt-3 font-normal">
            Dynamic Record Label
          </p>
        </div>

        <div className="hero-scroll absolute bottom-16 left-1/2 -translate-x-1/2 z-20"><ScrollIndicator /></div>
      </section>

      {/* ── FEATURE / ABOUT IMAGE ── */}
      <section className="feature-section relative h-[85vh] overflow-hidden">
        <img src={IMG.feature} alt="concert" className="feature-img absolute inset-0 w-full h-full object-cover scale-110"
          style={{ filter: "brightness(0.45) saturate(1.2)" }} />
        {/* Color grade overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(20,184,166,0.15),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

        <div className="relative z-10 h-full flex items-center px-8 md:px-16">
          <div className="max-w-2xl">
            <p className="fade-up text-[11px] tracking-[0.4em] text-white/30 mb-5 uppercase">Our Story</p>
            <h2 className="fade-up text-4xl md:text-6xl lg:text-7xl font-black leading-[1.05] mb-8">
              To date, SONIX has collaborated with over{" "}
              <span className="text-white/35">500 artists</span>{" "}
              across{" "}
              <span className="text-white/35">30 countries.</span>
            </h2>
            <p className="fade-up text-white/40 text-base md:text-lg max-w-lg leading-relaxed mb-12">
              From bedroom producers to headline stages — we find the signal in the noise and
              amplify it until the world has no choice but to listen.
            </p>

            {/* Stats */}
            <div className="flex gap-10 md:gap-16 flex-wrap">
              {STATS.map((s) => (
                <div key={s.label} className="stat-num">
                  <span className="block text-3xl md:text-4xl font-black text-white">{s.value}</span>
                  <span className="text-[11px] tracking-[0.3em] text-white/30 uppercase mt-1 block">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── GIANT MARQUEE ── */}
      <div className="relative overflow-hidden py-5 border-y border-white/[0.05]" style={{ background: "#06090d" }}>
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-5 mr-5 shrink-0 font-black text-white/[0.07] uppercase italic"
              style={{ fontSize: "clamp(3rem, 8vw, 6rem)", letterSpacing: "-0.02em" }}>
              {item}<span className="text-white/10 not-italic font-light" style={{ fontSize: "0.35em" }}>×</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── HORIZONTAL STORY ── */}
      <section ref={horizontalRef} className="h-screen overflow-hidden">
        <div className="horizontal-wrapper flex h-full">
          {PANELS.map((panel, i) => (
            <div key={i}
              className="panel flex-shrink-0 w-screen h-screen flex items-center justify-center bg-black relative overflow-hidden">
              <img src={IMG[panel.image]} alt={panel.title}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ filter: "brightness(0.28) contrast(1.15) saturate(0.65)" }} />
              <div className="absolute inset-0" style={{ background: "rgba(20,184,166,0.07)", mixBlendMode: "screen" }} />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
              <div className="absolute inset-0"
                style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)", backgroundSize: "120px 120px" }} />
              <div className="max-w-xl text-center px-10 relative z-10">
                <span className="text-[11px] tracking-[0.4em] text-white/25 mb-6 block">{panel.index} / 04</span>
                <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">{panel.title}</h2>
                <p className="text-white/45 text-lg leading-relaxed">{panel.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── VINYL / LATEST RELEASE ── */}
      <section className="py-32 flex flex-col items-center justify-center gap-10 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #040709 0%, #060c0a 50%, #040709 100%)" }}>
        <div className="fade-up text-center z-10">
          <span className="text-[11px] tracking-[0.4em] text-white/25 block mb-2">LATEST RELEASE</span>
          <h2 className="text-4xl md:text-5xl font-black">Out Now</h2>
        </div>
        <div className="relative z-10"><VinylRecord /></div>
        <div className="fade-up text-center z-10">
          <h3 className="text-xl md:text-2xl font-black tracking-tight">AURA — ULTRAVIOLET DREAMS</h3>
          <p className="text-white/25 text-sm tracking-[0.3em] mt-2 uppercase">Electronic · Ambient · 2025</p>
          <button onClick={playClick} onMouseEnter={playHover} className="btn-scale mt-5 px-6 py-2.5 border border-white/15 text-white/60 text-xs tracking-[0.25em] rounded-full hover:bg-white hover:text-black transition-colors duration-300">
            LISTEN NOW
          </button>
        </div>
      </section>

      {/* ── RELEASES TABLE ── */}
      <section id="releases" className="tracks-section py-20 px-6 md:px-16" style={{ background: "#050810" }}>
        <div className="fade-up mb-10">
          <span className="text-[11px] tracking-[0.4em] text-white/25 block mb-2">DISCOGRAPHY</span>
          <h2 className="text-5xl md:text-6xl font-black">Releases</h2>
        </div>
        <div className="border-t border-white/[0.07]">
          <div className="grid grid-cols-[auto_1fr_1fr_1fr_auto] gap-4 py-3 px-4 text-[11px] tracking-[0.3em] text-white/20 uppercase">
            <span className="w-8" /><span>Track</span><span>Artist(s)</span>
            <span className="hidden md:block">Genre</span><span className="hidden sm:block text-right">Duration</span>
          </div>
          {TRACKS.map((track, i) => (
            <div key={i} className="track-row grid grid-cols-[auto_1fr_1fr_1fr_auto] gap-4 items-center py-4 px-4 border-t border-white/[0.05] rounded-lg cursor-pointer">
              <button onClick={playTrackSelect} onMouseEnter={playHover} className="btn-scale w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/35 hover:border-white/40 hover:text-white transition-all">
                <span className="text-[9px] ml-0.5">▶</span>
              </button>
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-md flex-shrink-0 overflow-hidden">
                  <div className="w-full h-full" style={{ background: `linear-gradient(135deg, ${ARTISTS[i]?.accent || "#6366f1"}44, #000)` }} />
                </div>
                <span className="font-semibold text-white/75 truncate text-sm">{track.title}</span>
              </div>
              <span className="text-white/45 text-sm">{track.artist}</span>
              <span className="hidden md:block text-white/25 text-xs">{track.genre}</span>
              <span className="hidden sm:block text-white/25 text-xs font-mono text-right">{track.duration}</span>
            </div>
          ))}
        </div>
        <div className="fade-up mt-6">
          <button className="btn-scale text-[11px] tracking-[0.3em] text-white/25 hover:text-white transition-colors flex items-center gap-2">
            VIEW ALL RELEASES <span className="opacity-40">→</span>
          </button>
        </div>
      </section>

      {/* ── AUDIO VISUALIZER ── */}
      <section className="py-28 flex flex-col items-center justify-center gap-6 px-6 relative overflow-hidden" style={{ background: "#060c09" }}>
        <div className="relative z-10 flex flex-col items-center gap-6 w-full">
          <span className="fade-up text-[11px] tracking-[0.4em] text-white/25 uppercase">Now Playing</span>
          <h2 className="fade-up text-3xl md:text-4xl font-black">The Sound of SONIX</h2>
          <AudioVisualizer barCount={52} />
          <div className="fade-up flex flex-col items-center gap-1 mt-2">
            <span className="text-xs tracking-[0.35em] text-white/40">AURA — ULTRAVIOLET DREAMS</span>
            <span className="text-[10px] tracking-[0.3em] text-white/20">03:47 · UNRELEASED</span>
          </div>
        </div>
      </section>

      {/* ── ARTISTS — Full-bleed image cards ── */}
      <section id="artists" className="bg-black">
        <div className="px-6 md:px-16 py-12">
          <div className="fade-up mb-10">
            <span className="text-[11px] tracking-[0.4em] text-white/25 block mb-2">THE ROSTER</span>
            <h2 className="text-5xl md:text-7xl font-black">Our Artists</h2>
          </div>
        </div>

        <div className="flex flex-col">
          {ARTISTS.map((artist, i) => (
            <div key={i}
              className="artist-card group relative overflow-hidden cursor-pointer"
              style={{ height: "clamp(260px, 45vh, 480px)" }}>
              {/* Background image */}
              <img src={artist.image} alt={artist.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out scale-105 group-hover:scale-110"
                style={{ filter: "brightness(0.45) saturate(1.15)" }} />

              {/* Color accent overlay */}
              <div className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                style={{ background: `radial-gradient(ellipse at 20% 50%, ${artist.accent}22, transparent 60%)` }} />

              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

              {/* Hover line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-white/0 group-hover:bg-white/10 transition-colors duration-500" />

              {/* Content */}
              <div className="relative z-10 h-full flex items-end px-8 md:px-14 pb-8 md:pb-10">
                <div className="flex items-end justify-between w-full">
                  <div>
                    <div className="flex items-center gap-4 mb-2">
                      <span className="font-mono text-[11px] text-white/25">{artist.number}</span>
                      <span className="text-[10px] tracking-[0.3em] text-white/25 uppercase">{artist.genre}</span>
                    </div>
                    <h3 className="font-black leading-none text-white"
                        style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}>
                      {artist.name}
                    </h3>
                    <p className="mt-3 text-white/0 group-hover:text-white/50 transition-all duration-500 text-sm max-w-md leading-relaxed">
                      {artist.bio}
                    </p>
                  </div>

                  <button onClick={playClick} onMouseEnter={playHover}
                    className="btn-scale mb-1 shrink-0 ml-6 w-12 h-12 md:w-14 md:h-14 border border-white/15 rounded-full flex items-center justify-center text-white/40 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-300">
                    <span className="text-sm">→</span>
                  </button>
                </div>
              </div>

              {/* Bottom border */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.06]" />
            </div>
          ))}
        </div>
      </section>

      {/* ── SECOND MARQUEE ── */}
      <div className="overflow-hidden py-3 border-y border-white/[0.04]" style={{ background: "#06090d" }}>
        <div className="marquee-track-reverse flex">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-4 mr-4 shrink-0 text-[11px] tracking-[0.35em] text-white/15 uppercase">
              {item}<span className="text-white/10">—</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── LABEL PRINCIPLES (ZIG-ZAG) ── */}
      <section id="about" className="py-20 px-6 md:px-16 overflow-hidden relative" style={{ background: "#050810" }}>
        {/* 3D floating geometry — decorative top-right */}
        <div className="absolute top-0 right-0 w-72 h-72 md:w-[420px] md:h-[420px] pointer-events-none"
          style={{ opacity: 0.45, mixBlendMode: "screen" }}>
          <PrincipleScene3D />
        </div>
        {/* Faint teal glow behind the 3D */}
        <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 80% 20%, rgba(20,184,166,0.06), transparent 60%)" }} />

        <div className="fade-up mb-16 relative z-10">
          <span className="text-[11px] tracking-[0.4em] text-white/25 block mb-2">OUR PHILOSOPHY</span>
          <h2 className="text-5xl md:text-7xl font-black">How We Work</h2>
        </div>

        {PRINCIPLES.map((item, i) => (
          <div key={i}
            className={`zigzag-item relative flex ${i % 2 === 0 ? "justify-start" : "justify-end"} py-14 border-b border-white/[0.06]`}>

            {/* Giant ghostly background number */}
            <div className="absolute inset-0 flex items-center overflow-hidden pointer-events-none"
              style={{ justifyContent: i % 2 === 0 ? "flex-end" : "flex-start", paddingInline: "2vw" }}>
              <span
                className="font-black text-white select-none"
                style={{ fontSize: "clamp(7rem,18vw,15rem)", lineHeight: 1, opacity: 0.028 }}>
                {item.num}
              </span>
            </div>

            <div className={`relative z-10 max-w-xl ${i % 2 === 0 ? "text-left" : "text-right"}`}>
              {/* Animated teal accent line */}
              <div
                className={`principle-line h-px mb-5 ${i % 2 === 0 ? "" : "ml-auto"}`}
                style={{
                  width: 0,
                  background: "linear-gradient(90deg, rgba(20,184,166,0.7), transparent)",
                  transform: i % 2 === 1 ? "scaleX(-1)" : "none",
                  transformOrigin: i % 2 === 1 ? "right" : "left",
                }}
              />
              <span className="font-mono text-[11px] text-teal-500/40 tracking-[0.3em]">{item.num}</span>
              <h3 className="text-4xl md:text-6xl font-black mt-2 mb-4 leading-tight">{item.title}</h3>
              <p className="text-white/30 text-base leading-relaxed max-w-md">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ── CTA ── */}
      <section id="contact" className="py-32 px-6 text-center relative overflow-hidden" style={{ background: "linear-gradient(180deg, #050810 0%, #04070d 100%)" }}>
        <div className="relative z-10">
          <p className="fade-up text-[11px] tracking-[0.4em] text-white/20 mb-6">WORK WITH US</p>
          <h2 className="fade-up text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-10">
            Ready to make<br />
            something real?
          </h2>
          <button onClick={playClick} onMouseEnter={playHover} className="fade-up btn-scale px-10 py-4 bg-white text-black text-xs tracking-[0.35em] rounded-full font-bold hover:bg-white/90 transition-colors">
            GET IN TOUCH
          </button>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/[0.06] pt-16 pb-10 px-6 md:px-16" style={{ background: "#030508" }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div>
            <h2 className="font-black leading-none mb-3" style={{ fontSize: "clamp(3rem,6vw,5rem)" }}>
              SONIX<sup className="text-[0.28em] text-white/25 font-bold">®</sup>
            </h2>
            <p className="text-white/20 text-sm tracking-wide flex items-center gap-2">
              <span className="w-4 h-px bg-white/15 inline-block" /> Dynamic Record Label
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.35em] text-white/20 mb-6 uppercase">Explore</p>
            <nav className="flex flex-col gap-3">
              {["Home", "Artists", "Releases", "About", "Careers"].map((link) => (
                <a key={link} href="#" className="text-lg font-semibold text-white/50 hover:text-white transition-colors w-fit">{link}</a>
              ))}
            </nav>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.35em] text-white/20 mb-6 uppercase">Follow</p>
            <nav className="flex flex-col gap-3">
              {["Twitter", "Instagram", "Spotify", "YouTube"].map((link) => (
                <a key={link} href="#" className="text-lg font-semibold text-white/50 hover:text-white transition-colors w-fit">{link}</a>
              ))}
            </nav>
          </div>
        </div>
        <div className="mt-16 pt-6 border-t border-white/[0.05] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-white/10 text-xs tracking-wide">© 2025 Sonix Labs. All rights reserved.</p>
          <p className="text-white/10 text-xs tracking-wide">Built with sound.</p>
        </div>
      </footer>
    </main>
    </>
  );
}
