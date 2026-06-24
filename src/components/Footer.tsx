"use client";

import { Mail, Code2, Heart, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const SOCIAL = [
  { icon: GithubIcon, href: "https://github.com/SarveshCodes398", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/sarveshcodes398", label: "LinkedIn" },
  { icon: Code2, href: "https://leetcode.com/u/sarveshmathur1520/", label: "LeetCode" },
  { icon: Mail, href: "mailto:mathursarvesh722@gmail.com", label: "Email" },
];

const LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#080808] py-16 overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="font-display text-3xl text-white">SARVESH</div>
            <p className="text-white/40 text-sm leading-relaxed">
              Full-Stack Developer & AI Enthusiast.<br />
              Building the future, one commit at a time.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="social-btn"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white/60 text-xs uppercase tracking-widest mb-4">Navigation</h4>
            <div className="space-y-2">
              {LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  className="block text-white/40 hover:text-white text-sm transition-colors"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/60 text-xs uppercase tracking-widest mb-4">Reach Out</h4>
            <div className="space-y-3">
              <a
                href="mailto:mathursarvesh722@gmail.com"
                className="block text-white/40 hover:text-violet-400 text-sm transition-colors"
              >
                mathursarvesh722@gmail.com
              </a>
              <a
                href="https://github.com/SarveshCodes398"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/30 hover:text-white text-sm transition-colors"
              >
                <ExternalLink size={12} />
                View Source on GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Sarvesh Mathur. All rights reserved.
          </p>
          <p className="text-white/25 text-xs flex items-center gap-1">
            Built with <Heart size={10} className="text-violet-400 mx-1" /> using Next.js, Three.js & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
