"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "framer-motion";

const TechGlobe = dynamic(() => import("@/components/three/TechGlobe"), { ssr: false });

const SKILLS = [
  { name: "TypeScript / JavaScript", level: 90 },
  { name: "React / Next.js", level: 88 },
  { name: "Python / FastAPI", level: 80 },
  { name: "Node.js / Express", level: 82 },
  { name: "AI / ML Engineering", level: 72 },
  { name: "SQL / Supabase", level: 78 },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-white/70">{name}</span>
        <span className="text-violet-400">{level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill transition-all duration-1000 ease-out"
          style={{
            width: inView ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen flex items-center relative overflow-hidden py-24"
    >
      {/* BG glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full bg-violet-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Left — Bio */}
        <div
          className="space-y-8 transition-all duration-1000"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(-40px)",
          }}
        >
          {/* Section label */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-violet-400" />
            <span className="text-violet-400 text-sm font-medium tracking-widest uppercase">About Me</span>
          </div>

          <h2 className="font-display text-5xl md:text-6xl text-white leading-tight">
            Crafting the{" "}
            <span className="gradient-text">Future</span>,<br />
            One Line at a Time
          </h2>

          <p className="text-white/55 text-base leading-relaxed">
            I&apos;m a passionate full-stack developer and AI engineering enthusiast currently
            diving deep into Data Science and machine learning. I love building immersive
            digital experiences — from sleek frontend interfaces to intelligent backend systems.
          </p>

          <p className="text-white/55 text-base leading-relaxed">
            Whether it&apos;s a real-time web app, an AI-powered chatbot, or a blockchain
            solution, I bring curiosity and precision to every project. I&apos;m always
            exploring the intersection of <span className="text-violet-400">great design</span> and{" "}
            <span className="text-cyan-400">smart engineering</span>.
          </p>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { val: "5+", label: "Projects Shipped" },
              { val: "3+", label: "AI Apps Built" },
              { val: "∞", label: "Lines of Code" },
            ].map(({ val, label }) => (
              <div key={label} className="glass-card p-4 text-center">
                <div className="font-display text-3xl gradient-text">{val}</div>
                <div className="text-white/40 text-xs mt-1">{label}</div>
              </div>
            ))}
          </div>

          {/* Skills bars */}
          <div className="space-y-4">
            {SKILLS.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 100} />
            ))}
          </div>

          {/* CTA */}
          <div className="flex gap-4 flex-wrap">
            <a
              href="https://github.com/SarveshCodes398"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              GitHub Profile
            </a>
            <a
              href="https://www.linkedin.com/in/sarveshcodes398"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right — 3D Globe */}
        <div
          className="relative h-[500px] transition-all duration-1000 delay-300"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(40px)",
          }}
        >
          {/* Decorative ring */}
          <div className="absolute inset-0 rounded-full border border-violet-500/10 scale-75" />

          <TechGlobe />

          {/* Floating tags */}
          {[
            { label: "React", top: "15%", left: "0%", color: "cyan" },
            { label: "Python", top: "70%", left: "5%", color: "violet" },
            { label: "Next.js", top: "10%", right: "5%", color: "violet" },
            { label: "AI/ML", top: "75%", right: "0%", color: "cyan" },
          ].map((tag) => (
            <div
              key={tag.label}
              className={`absolute tech-badge border-${tag.color}-500/30 text-${tag.color}-400 bg-${tag.color}-500/10`}
              style={{ top: tag.top, left: tag.left, right: (tag as { right?: string }).right }}
            >
              {tag.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
