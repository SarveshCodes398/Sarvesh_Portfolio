"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

const SKILLS_DATA = [
  {
    category: "Frontend",
    color: "cyan",
    items: [
      { name: "React", icon: "⚛️" },
      { name: "Next.js", icon: "▲" },
      { name: "TypeScript", icon: "🔷" },
      { name: "Tailwind CSS", icon: "🎨" },
      { name: "Framer Motion", icon: "✨" },
      { name: "Three.js", icon: "🌐" },
    ],
  },
  {
    category: "Backend",
    color: "violet",
    items: [
      { name: "Node.js", icon: "🟢" },
      { name: "Express", icon: "⚡" },
      { name: "Python", icon: "🐍" },
      { name: "FastAPI", icon: "🚀" },
      { name: "REST APIs", icon: "🔗" },
      { name: "GraphQL", icon: "◈" },
    ],
  },
  {
    category: "AI / ML",
    color: "pink",
    items: [
      { name: "LangChain", icon: "🦜" },
      { name: "OpenAI API", icon: "🤖" },
      { name: "Hugging Face", icon: "🤗" },
      { name: "TensorFlow", icon: "🧠" },
      { name: "scikit-learn", icon: "📊" },
      { name: "Computer Vision", icon: "👁️" },
    ],
  },
  {
    category: "Tools & More",
    color: "emerald",
    items: [
      { name: "Git / GitHub", icon: "📦" },
      { name: "Supabase", icon: "💚" },
      { name: "PostgreSQL", icon: "🐘" },
      { name: "Docker", icon: "🐳" },
      { name: "Vercel", icon: "▲" },
      { name: "Figma", icon: "🖌️" },
    ],
  },
];

const COLOR_MAP: Record<string, string> = {
  cyan: "border-cyan-500/20 hover:border-cyan-500/50 hover:bg-cyan-500/5",
  violet: "border-violet-500/20 hover:border-violet-500/50 hover:bg-violet-500/5",
  pink: "border-pink-500/20 hover:border-pink-500/50 hover:bg-pink-500/5",
  emerald: "border-emerald-500/20 hover:border-emerald-500/50 hover:bg-emerald-500/5",
};

const HEADER_COLOR: Record<string, string> = {
  cyan: "text-cyan-400",
  violet: "text-violet-400",
  pink: "text-pink-400",
  emerald: "text-emerald-400",
};

export default function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="min-h-screen flex items-center relative overflow-hidden py-24"
    >
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/4 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* Header */}
        <div
          className="text-center mb-20 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)" }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-violet-400" />
            <span className="text-violet-400 text-sm font-medium tracking-widest uppercase">Skills</span>
            <div className="w-8 h-px bg-violet-400" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-white">
            My Tech <span className="gradient-text">Arsenal</span>
          </h2>
          <p className="text-white/40 mt-4 text-lg max-w-xl mx-auto">
            Tools and technologies I use to bring ideas to life.
          </p>
        </div>

        {/* Skill grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS_DATA.map((group, gi) => (
            <div
              key={group.category}
              className="space-y-4 transition-all duration-700"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(40px)",
                transitionDelay: `${gi * 100}ms`,
              }}
            >
              <h3 className={`text-sm font-semibold tracking-widest uppercase ${HEADER_COLOR[group.color]}`}>
                {group.category}
              </h3>
              <div className="space-y-2">
                {group.items.map((skill, si) => (
                  <div
                    key={skill.name}
                    className={`glass-card px-4 py-3 flex items-center gap-3 cursor-default transition-all duration-300 ${COLOR_MAP[group.color]}`}
                    style={{
                      opacity: inView ? 1 : 0,
                      transitionDelay: `${gi * 100 + si * 50}ms`,
                    }}
                  >
                    <span className="text-lg">{skill.icon}</span>
                    <span className="text-white/70 text-sm font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p
          className="text-center text-white/25 text-sm mt-16 transition-all duration-700 delay-500"
          style={{ opacity: inView ? 1 : 0 }}
        >
          …and always learning something new 🚀
        </p>
      </div>
    </section>
  );
}
