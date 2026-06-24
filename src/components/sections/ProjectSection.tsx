"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import dynamic from "next/dynamic";

const FloatingGeometry = dynamic(() => import("@/components/three/FloatingGeometry"), { ssr: false });

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: "live" | "in-progress" | "github-only";
  color: number;
  accentColor: number;
  accentHex: string;
  index: number;
}

interface Props {
  project: Project;
}

export default function ProjectSection({ project }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = project.index % 2 === 0;

  return (
    <section
      id={`project-${project.id}`}
      ref={ref}
      className="min-h-screen flex items-center relative overflow-hidden py-24"
    >
      {/* Dynamic bg glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: `${project.accentHex}08` }}
      />

      <div
        className={`max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16 items-center ${
          isEven ? "" : "md:[direction:rtl]"
        }`}
      >
        {/* Text content */}
        <div
          className={`space-y-6 ${isEven ? "" : "md:[direction:ltr]"} transition-all duration-1000`}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : `translateX(${isEven ? "-40px" : "40px"})`,
          }}
        >
          {/* Label */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-px" style={{ background: project.accentHex }} />
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: project.accentHex }}>
              {project.status === "live" ? "🟢 Live" : project.status === "in-progress" ? "🟡 In Progress" : "⚫ GitHub"}
            </span>
          </div>

          <h2 className="font-display text-5xl md:text-6xl text-white leading-tight">
            {project.title}
          </h2>

          <p className="text-xl text-white/50 font-light">{project.tagline}</p>

          <p className="text-white/55 leading-relaxed">{project.description}</p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="tech-badge">
                {t}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ background: `linear-gradient(135deg, ${project.accentHex}cc, ${project.accentHex}88)` }}
              >
                <ExternalLink size={15} />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <GithubIcon size={15} />
                Source Code
              </a>
            )}
          </div>
        </div>

        {/* 3D Visual */}
        <div
          className={`${isEven ? "" : "md:[direction:ltr]"} relative h-[500px] transition-all duration-1000 delay-200`}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0) scale(1)" : "translateY(30px) scale(0.95)",
          }}
        >
          {/* Browser mockup */}
          <div className="glass-card overflow-hidden h-full flex flex-col group project-card-hover border-white/5">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/2 shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <div className="ml-4 flex-1 px-3 py-1 rounded-md bg-white/5 text-xs text-white/30 truncate">
                {project.liveUrl || project.githubUrl || "localhost:3000"}
              </div>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white/60 transition-colors">
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>

            {/* 3D canvas */}
            <div className="flex-1 relative">
              <FloatingGeometry color={project.color} accentColor={project.accentColor} />
              
              {/* Overlay with project info */}
              <div className="absolute inset-0 flex items-end p-6 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div>
                  <div className="text-white font-semibold">{project.title}</div>
                  <div className="text-white/50 text-sm">{project.tagline}</div>
                </div>
              </div>

              {/* Status badge */}
              <div className="absolute top-4 right-4 text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50">
                {project.status === "live" ? "● Live" : project.status === "in-progress" ? "◐ In Progress" : "◯ GitHub"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
