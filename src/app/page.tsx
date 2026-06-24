import Navbar from "@/components/nav/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectSection, { type Project } from "@/components/sections/ProjectSection";
import SkillsSection from "@/components/sections/SkillsSection";
import TimelineSection from "@/components/sections/TimelineSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";
import InProgressSection from "@/components/sections/InProgressSection";

const PROJECTS: Project[] = [
  {
    id: "uib",
    title: "Underrated Indian Businesses",
    tagline: "Spotlight for hidden gems across India",
    description:
      "A full-stack TypeScript platform that curates and showcases underrated Indian businesses — helping them reach a wider audience. Features search, filtering, business profiles, and a clean, accessible UI.",
    tech: ["TypeScript", "React", "Next.js", "Node.js", "Vercel"],
    liveUrl: "https://uibvercelapp.vercel.app/",
    githubUrl: "https://github.com/SarveshCodes398",
    status: "live",
    color: 0x7C3AED,
    accentColor: 0x06B6D4,
    accentHex: "#7C3AED",
    index: 0,
  },
  {
    id: "neonstake",
    title: "NEONSTAKE",
    tagline: "Neon-lit casino experience platform",
    description:
      "A visually stunning casino-style platform with real-time stake tracking, animated UI elements, and immersive neon aesthetics. Built for performance and engagement with smooth interactions.",
    tech: ["React", "JavaScript", "CSS Animations", "Replit"],
    liveUrl: "https://stake-tracker--mathursarvesh72.replit.app/",
    githubUrl: "https://github.com/SarveshCodes398",
    status: "live",
    color: 0xEC4899,
    accentColor: 0xF59E0B,
    accentHex: "#EC4899",
    index: 1,
  },
  {
    id: "image-recognition",
    title: "Image Recognition Site",
    tagline: "AI-powered visual intelligence at your fingertips",
    description:
      "A computer vision web application that leverages machine learning models to recognize and classify objects in images. Upload any photo and get instant AI-powered analysis with confidence scores.",
    tech: ["Python", "TensorFlow", "React", "FastAPI", "Vercel"],
    liveUrl: "https://image-recognition-site-seven.vercel.app/",
    githubUrl: "https://github.com/SarveshCodes398",
    status: "live",
    color: 0x06B6D4,
    accentColor: 0x7C3AED,
    accentHex: "#06B6D4",
    index: 2,
  },
  {
    id: "resume-builder",
    title: "AI Resume Builder",
    tagline: "Craft the perfect resume with AI assistance",
    description:
      "An AI-powered resume builder that generates tailored, ATS-optimized resumes based on your input. Features smart suggestions, multiple templates, PDF export, and interview question generation.",
    tech: ["Next.js", "OpenAI API", "TypeScript", "Supabase", "Vercel"],
    liveUrl: "https://interviewbuildervercelapp.vercel.app/",
    githubUrl: "https://github.com/SarveshCodes398",
    status: "live",
    color: 0x10B981,
    accentColor: 0x06B6D4,
    accentHex: "#10B981",
    index: 3,
  },
  {
    id: "geopolitics-chatbot",
    title: "Geopolitics Chatbot",
    tagline: "AI that knows the world's pulse",
    description:
      "An intelligent chatbot fine-tuned for geopolitical discussions. Uses LLM technology to answer questions about global events, international relations, and political analysis with nuanced, context-aware responses.",
    tech: ["Python", "LangChain", "OpenAI", "FastAPI", "NLP"],
    githubUrl: "https://github.com/SarveshCodes398/Geopolitics_Chatbot",
    status: "github-only",
    color: 0xF59E0B,
    accentColor: 0xEC4899,
    accentHex: "#F59E0B",
    index: 4,
  },
];

export default function Home() {
  return (
    <main className="noise-bg">
      <Navbar />
      <HeroSection />
      <AboutSection />

      {/* Projects section wrapper */}
      <div id="projects">
        {PROJECTS.map((project) => (
          <ProjectSection key={project.id} project={project} />
        ))}
        <InProgressSection />
      </div>

      <SkillsSection />
      <TimelineSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
