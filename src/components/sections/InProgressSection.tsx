"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Clock } from "lucide-react";
import { GithubIcon } from "@/components/icons";

const IN_PROGRESS = [
  {
    title: "Vibe Coder",
    description: "An AI-assisted coding companion that understands your vibe — choose your mood and get matched code style, suggestions, and ambient music.",
    tech: ["Next.js", "OpenAI", "TypeScript"],
    icon: "🎵",
    color: "violet",
  },
  {
    title: "Lookism AI",
    description: "Computer vision-powered personal style analyzer. Upload a photo and get AI-driven fashion and grooming recommendations.",
    tech: ["Python", "PyTorch", "FastAPI", "React"],
    icon: "👁️",
    color: "pink",
  },
  {
    title: "Blockchain Project",
    description: "A decentralized application exploring smart contracts, NFT minting, and Web3 integration with a premium UI/UX.",
    tech: ["Solidity", "Ethers.js", "Next.js", "Hardhat"],
    icon: "⛓️",
    color: "cyan",
  },
];

const CARD_COLORS: Record<string, string> = {
  violet: "border-violet-500/20 hover:border-violet-500/40 hover:bg-violet-500/5",
  pink: "border-pink-500/20 hover:border-pink-500/40 hover:bg-pink-500/5",
  cyan: "border-cyan-500/20 hover:border-cyan-500/40 hover:bg-cyan-500/5",
};

const BADGE_COLORS: Record<string, string> = {
  violet: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  pink: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
};

export default function InProgressSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="py-24 relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-pink-500/4 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div
          className="mb-12 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)" }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-pink-400" />
            <span className="text-pink-400 text-sm font-medium tracking-widest uppercase flex items-center gap-2">
              <Clock size={14} />
              What&apos;s Brewing
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Work in <span className="gradient-text">Progress</span>
          </h2>
          <p className="text-white/40 mt-3">
            Exciting projects currently in development — watch this space.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {IN_PROGRESS.map((project, i) => (
            <div
              key={project.title}
              className={`glass-card p-6 space-y-4 transition-all duration-700 group cursor-default ${CARD_COLORS[project.color]}`}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(30px)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <span className="text-3xl">{project.icon}</span>
                <span className={`text-xs px-2 py-1 rounded-full border ${BADGE_COLORS[project.color]} flex items-center gap-1`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                  In Progress
                </span>
              </div>

              <h3 className="font-semibold text-white text-lg">{project.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{project.description}</p>

              {/* Tech */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="tech-badge text-xs">{t}</span>
                ))}
              </div>

              {/* Coming soon */}
              <div className="flex items-center gap-2 text-white/25 text-xs pt-2">
                <GithubIcon size={12} />
                <span>Source coming soon</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
