"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

const TIMELINE = [
  {
    year: "2024–Present",
    title: "Deep-Diving into AI Engineering",
    desc: "Exploring Large Language Models, LangChain, computer vision, and building AI-powered full-stack applications.",
    tags: ["LangChain", "OpenAI", "Python", "Data Science"],
    icon: "🧠",
    color: "violet",
  },
  {
    year: "2024",
    title: "Full-Stack Project Sprint",
    desc: "Shipped multiple full-stack products including the AI Resume Builder, NEONSTAKE casino platform, and Image Recognition site.",
    tags: ["Next.js", "Supabase", "TypeScript", "Vercel"],
    icon: "🚀",
    color: "cyan",
  },
  {
    year: "2023",
    title: "Underrated Indian Businesses Platform",
    desc: "Built and deployed a full-stack TypeScript platform to spotlight underrated Indian businesses across the country.",
    tags: ["TypeScript", "React", "Node.js"],
    icon: "💡",
    color: "pink",
  },
  {
    year: "2022–2023",
    title: "Started College & Coding Journey",
    desc: "Began computer science studies, fell in love with problem-solving on LeetCode, and picked up React + Node.js.",
    tags: ["C++", "Python", "React", "DSA"],
    icon: "🎓",
    color: "emerald",
  },
];

const DOT_COLORS: Record<string, string> = {
  violet: "bg-violet-500 shadow-violet-500/50",
  cyan: "bg-cyan-500 shadow-cyan-500/50",
  pink: "bg-pink-500 shadow-pink-500/50",
  emerald: "bg-emerald-500 shadow-emerald-500/50",
};

const TAG_COLORS: Record<string, string> = {
  violet: "border-violet-500/30 text-violet-400 bg-violet-500/10",
  cyan: "border-cyan-500/30 text-cyan-400 bg-cyan-500/10",
  pink: "border-pink-500/30 text-pink-400 bg-pink-500/10",
  emerald: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
};

export default function TimelineSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="journey"
      ref={ref}
      className="min-h-screen flex items-center relative overflow-hidden py-24"
    >
      {/* BG */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-violet-600/4 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 w-full">
        {/* Header */}
        <div
          className="text-center mb-20 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)" }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-violet-400" />
            <span className="text-violet-400 text-sm font-medium tracking-widest uppercase">Journey</span>
            <div className="w-8 h-px bg-violet-400" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-white">
            My <span className="gradient-text">Story</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/30 to-transparent hidden md:block" />

          <div className="space-y-12">
            {TIMELINE.map((item, i) => (
              <div
                key={i}
                className="flex gap-8 transition-all duration-700"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(-30px)",
                  transitionDelay: `${i * 150}ms`,
                }}
              >
                {/* Dot */}
                <div className="relative shrink-0 hidden md:flex flex-col items-center">
                  <div className={`w-4 h-4 rounded-full shadow-lg mt-1 ${DOT_COLORS[item.color]}`} />
                </div>

                {/* Card */}
                <div className="flex-1 glass-card p-6 space-y-4 hover:border-white/15 transition-colors duration-300">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <span className="text-2xl">{item.icon}</span>
                      <h3 className="font-semibold text-white text-lg mt-2">{item.title}</h3>
                    </div>
                    <span className="text-white/30 text-sm font-mono shrink-0">{item.year}</span>
                  </div>
                  <p className="text-white/55 text-sm leading-relaxed">{item.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <span key={t} className={`tech-badge ${TAG_COLORS[item.color]}`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
