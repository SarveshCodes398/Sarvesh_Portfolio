"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import dynamic from "next/dynamic";

const ParticleField = dynamic(() => import("@/components/three/ParticleField"), { ssr: false });

const WORDS = ["Full-Stack Developer", "AI Enthusiast", "Creative Engineer", "Problem Solver"];

export default function HeroSection() {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = WORDS[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length - 1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % WORDS.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIdx]);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-16 overflow-hidden animated-gradient"
    >
      {/* Particle background */}
      <div className="absolute inset-0 z-0">
        <ParticleField />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 z-[1] grid-overlay opacity-40" />

      {/* Radial glow */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-600/8 blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-cyan-500/6 blur-[80px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/60 mb-10 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-glow" />
          Open to opportunities &amp; collaborations
        </div>

        {/* Main headline */}
        <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none mb-6">
          Sarvesh
          <br />
          <span className="gradient-text">Mathur</span>
        </h1>

        {/* Typewriter subtitle */}
        <div className="h-10 flex items-center justify-center mb-8">
          <p className="text-xl md:text-2xl text-white/60 font-light tracking-wide">
            <span className="text-white/90">{displayed}</span>
            <span className="inline-block w-0.5 h-5 bg-violet-400 ml-1 animate-pulse" />
          </p>
        </div>

        {/* Description */}
        <p className="text-base md:text-lg text-white/45 max-w-2xl mx-auto mb-12 leading-relaxed">
          Building immersive digital experiences and intelligent systems.
          Passionate about clean code, stunning interfaces, and pushing
          boundaries with AI &amp; 3D.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary"
          >
            View My Work
          </a>
          <a href="mailto:mathursarvesh722@gmail.com" className="btn-secondary">
            Get in Touch
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4">
          {[
            { icon: GithubIcon, href: "https://github.com/SarveshCodes398", label: "GitHub" },
            { icon: LinkedinIcon, href: "https://www.linkedin.com/in/sarveshcodes398", label: "LinkedIn" },
            { icon: Code2, href: "https://leetcode.com/u/sarveshmathur1520/", label: "LeetCode" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="social-btn w-12 h-12"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-55 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/80 hover:text-white/60 transition-colors z-10"
        aria-label="Scroll to about"
      >
        <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown size={18} className="scroll-bounce" />
      </button>

      {/* Corner decorations */}
      <div className="absolute top-24 right-12 w-32 h-32 rounded-full border border-violet-500/10 pointer-events-none" />
      <div className="absolute top-32 right-20 w-16 h-16 rounded-full border border-cyan-500/10 pointer-events-none" />
      <div className="absolute bottom-24 left-12 w-24 h-24 rounded-full border border-violet-500/8 pointer-events-none" />
    </section>
  );
}
