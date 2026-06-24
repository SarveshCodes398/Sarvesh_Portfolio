"use client";

import { useRef, useState, useTransition } from "react";
import { useInView } from "framer-motion";
import { Mail, Code2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { submitContact } from "@/app/actions/contact";

const CONTACT_LINKS = [
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "SarveshCodes398",
    href: "https://github.com/SarveshCodes398",
    color: "hover:text-white hover:border-white/40",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "sarveshcodes398",
    href: "https://www.linkedin.com/in/sarveshcodes398",
    color: "hover:text-blue-400 hover:border-blue-400/40",
  },
  {
    icon: Code2,
    label: "LeetCode",
    value: "sarveshmathur1520",
    href: "https://leetcode.com/u/sarveshmathur1520/",
    color: "hover:text-yellow-400 hover:border-yellow-400/40",
  },
  {
    icon: Mail,
    label: "Email",
    value: "mathursarvesh722@gmail.com",
    href: "mailto:mathursarvesh722@gmail.com",
    color: "hover:text-violet-400 hover:border-violet-400/40",
  },
];

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await submitContact(formData);
      if (result.success) {
        setStatus("success");
        formRef.current?.reset();
      } else {
        setStatus("error");
        setErrorMsg(result.error || "Something went wrong.");
      }
    });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="min-h-screen flex items-center relative overflow-hidden py-24"
    >
      {/* BG glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-violet-600/8 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16 items-start">
        {/* Left — Intro */}
        <div
          className="space-y-8 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(-40px)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-violet-400" />
            <span className="text-violet-400 text-sm font-medium tracking-widest uppercase">Contact</span>
          </div>

          <h2 className="font-display text-5xl md:text-6xl text-white leading-tight">
            Let&apos;s Build{" "}
            <span className="gradient-text">Together</span>
          </h2>

          <p className="text-white/55 leading-relaxed text-base">
            I&apos;m currently diving deep into Data Science and AI Engineering while
            honing my full-stack expertise. Open to opportunities and collaborations —
            feel free to reach out via LinkedIn, GitHub, or email.
          </p>

          <div className="space-y-3">
            {CONTACT_LINKS.map(({ icon: Icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 p-4 glass-card border-white/5 transition-all duration-300 group ${color}`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-white/10 transition-colors">
                  <Icon size={18} />
                </div>
                <div>
                  <div className="text-xs text-white/30 uppercase tracking-wider">{label}</div>
                  <div className="text-white/70 text-sm font-medium">{value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right — Form */}
        <div
          className="transition-all duration-700 delay-200"
          style={{ opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(40px)" }}
        >
          <div className="glass-card p-8">
            <h3 className="font-semibold text-white text-xl mb-6">Send me a message</h3>

            {status === "success" ? (
              <div className="flex flex-col items-center gap-4 py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <CheckCircle2 className="text-emerald-400" size={32} />
                </div>
                <h4 className="text-white font-semibold text-lg">Message Sent! 🎉</h4>
                <p className="text-white/50 text-sm">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="btn-secondary !text-sm"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Name</label>
                    <input type="text" name="name" placeholder="Your name" required className="form-input" />
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Email</label>
                    <input type="email" name="email" placeholder="your@email.com" required className="form-input" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Message</label>
                  <textarea
                    name="message"
                    placeholder="Tell me about your project or opportunity..."
                    required
                    rows={5}
                    className="form-input"
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl p-3">
                    <AlertCircle size={16} />
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
