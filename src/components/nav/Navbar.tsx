"use client";

import { useState, useEffect } from "react";
import { Mail, Code2, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { icon: GithubIcon, href: "https://github.com/SarveshCodes398", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/sarveshcodes398", label: "LinkedIn" },
  { icon: Code2, href: "https://leetcode.com/u/sarveshmathur1520/", label: "LeetCode" },
  { icon: Mail, href: "mailto:mathursarvesh722@gmail.com", label: "Email" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = ["hero", "about", "projects", "skills", "journey", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[rgba(8,8,8,0.85)] backdrop-blur-xl border-b border-white/5 shadow-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-full mx-auto px-6 h-16 flex items-center justify-between relative">
          {/* Left — Nav links */}
          <div className="flex-1 flex items-center justify-start">
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeSection === link.href.replace("#", "")
                      ? "bg-violet-600/20 text-violet-400"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center — Logotype */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
            <button
              onClick={() => scrollTo("#hero")}
              className="font-display text-2xl tracking-tight text-white hover:opacity-80 transition-opacity"
            >
              SARVESH
            </button>
          </div>

          {/* Right — Socials + CTA & Mobile Hamburger */}
          <div className="flex-1 flex items-center justify-end">
            <div className="hidden md:flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="social-btn"
                >
                  <Icon size={16} />
                </a>
              ))}
              <a
                href="mailto:mathursarvesh722@gmail.com"
                className="btn-primary ml-2 !py-2 !px-5 !text-sm"
              >
                Get in Touch
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden social-btn ml-2"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 top-16 z-40 transition-all duration-300 md:hidden ${
          mobileOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="mx-4 glass-card p-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="w-full text-left px-4 py-3 rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all"
            >
              {link.label}
            </button>
          ))}
          <div className="flex items-center gap-3 pt-3 border-t border-white/5">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="social-btn"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
