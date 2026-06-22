import React, { useState, useEffect, useRef } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  Sparkles, 
  Code, 
  Server, 
  Layout, 
  Award, 
  Cpu, 
  Layers, 
  Send, 
  Terminal as TerminalIcon, 
  ArrowUpRight, 
  Check, 
  ExternalLink, 
  MessageSquare, 
  Linkedin, 
  Github, 
  Mail, 
  FileText, 
  Brain, 
  Phone, 
  Shield, 
  Zap, 
  BookOpen, 
  GraduationCap, 
  ChevronRight,
  Maximize2,
  X,
  MapPin,
  CheckCircle2,
  Loader2,
  Heart,
  Briefcase,
  Trophy
} from "lucide-react";
import { STATS, EXPERIENCES, PROJECTS, SKILL_GROUPS, ACHIEVEMENTS } from "./data";
import { Project } from "./types";

export default function App() {
  // Application states
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<Project | null>(null);
  
  // Custom contact form states
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactSending, setContactSending] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSimulated, setContactSimulated] = useState(false);

  // Simulate loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  // Filter projects by category
  const filteredProjects = activeTab === "all" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category.toLowerCase().includes(activeTab) || p.tech.some(t => t.toLowerCase().includes(activeTab)));

  // Submit Contact Form
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMsg.trim() || !contactEmail.trim() || !contactName.trim()) return;

    setContactSending(true);
    setContactError(null);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          message: contactMsg
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setContactSubmitted(true);
        setContactSimulated(!!data.simulated);
        setContactName("");
        setContactEmail("");
        setContactMsg("");
      } else {
        throw new Error(data.error || "Failed to dispatch email.");
      }
    } catch (err: any) {
      console.error("Error submitting contact form:", err);
      setContactError(err.message || "Something went wrong. Please connect with Yashwanth directly over email.");
    } finally {
      setContactSending(false);
    }
  };

  return (
    <div id="app" className="relative min-h-screen bg-dark-bg text-white selection:bg-indigo-500 selection:text-white">
      
      {/* 1. Loader Layer */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-dark-bg"
          >
            <div className="absolute inset-0 radial-blur-indigo opacity-30 animate-pulse-slow" />
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center"
            >
              {/* Sci Fi Core Loader */}
              <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/30">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                  className="absolute inset-2 border-t border-b border-indigo-500 rounded-full"
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: "linear" }}
                  className="absolute inset-4 border-l border-r border-cyan-400 rounded-full"
                />
                <Sparkles className="h-8 w-8 text-indigo-400" />
              </div>
              
              <h2 className="font-display text-2xl font-bold tracking-wider text-white">
                YASHWANTH KUMMAGIRI
              </h2>
              <p className="mt-2 text-xs font-mono tracking-[0.25em] text-muted uppercase">
                AI Agent & Full-Stack Platform Core
              </p>

              {/* Status metrics code loader */}
              <div className="mt-8 overflow-hidden w-48 h-1 rounded-full bg-zinc-900 border border-white/5 relative">
                <motion.div 
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                  className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-indigo-500 to-cyan-400"
                />
              </div>
              <p className="mt-4 text-[10px] font-mono text-indigo-400 bg-indigo-950/40 px-3 py-1 rounded border border-indigo-900/30">
                INIT_ORCHESTRATOR: ONLINE
              </p>
            </motion.div>

            {/* Subdued disclaimer */}
            <div className="absolute bottom-6 text-[10px] font-mono text-zinc-600">
              STABLE_RELEASE // v2.5.0-AISTUDIO-BUILD
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] radial-blur-indigo opacity-20 pointer-events-none" />
      <div className="absolute top-[800px] right-1/4 h-[600px] w-[600px] radial-blur-cyan opacity-15 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 h-[500px] w-[500px] radial-blur-indigo opacity-20 pointer-events-none" />

      {/* 2. Sticky Glass Header Nav */}
      <header className="sticky top-0 z-40 w-full bg-dark-bg/60 backdrop-blur-xl border-b border-white/5 transition-all">
        <div id="navbar" className="mx-auto flex max-w-7xl h-16 items-center justify-between px-6">
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 p-[1px] group-hover:rotate-6 transition-transform">
              <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-dark-bg">
                <Sparkles className="h-4 w-4 text-indigo-400 group-hover:text-cyan-400 transition-colors" />
              </div>
            </div>
            <span className="font-display font-bold text-lg tracking-wider bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              YK.AI
            </span>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">01. About</a>
            <a href="#experience" className="hover:text-white transition-colors">02. Experience</a>
            <a href="#projects" className="hover:text-white transition-colors">03. Projects</a>
            <a href="#skills" className="hover:text-white transition-colors">04. Stack</a>
          </nav>

          <div className="flex items-center gap-4">
            <a 
              href="#contact" 
              className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-mono font-medium rounded-lg shadow-lg shadow-indigo-500/20 transition-all border border-indigo-400/20 flex items-center gap-1.5"
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-24">
        
        {/* 3. Hero Section */}
        <section id="hero" className="min-h-[85vh] flex flex-col justify-center pt-8 pb-16 relative">
          <div className="z-10 max-w-4xl">
            {/* Status pill availability */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.3, duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-full mb-8 text-xs font-mono shadow-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              AVAILABLE FOR ELITE FULL-STACK / AI AGENT ROLES
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.05]"
            >
              Building Softwares,
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent underline decoration-indigo-500/40">
                Products &amp; Experiences
              </span>
              <br />
              That Scale.
            </motion.h1>

            {/* Subheadline description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.7, duration: 1.0 }}
              className="mt-8 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed font-sans"
            >
              Data Analyst and AI Consultant at Deloitte, specializing in advanced data intelligence, full-stack visualization dashboards, and state-of-the-art multi-agent solutions. Passionate about bridging analytics and scalable cloud systems.
            </motion.p>

            {/* Main call to actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.9, duration: 1.0 }}
              className="mt-12 flex flex-wrap gap-4"
            >
              <a 
                href="#projects" 
                className="px-6 py-3.5 bg-white text-zinc-950 font-medium rounded-xl hover:bg-zinc-200 transition-all flex items-center gap-2 group shadow-xl"
              >
                View Selected Work
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="px-6 py-3.5 bg-indigo-600 border border-indigo-500/30 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all flex items-center gap-2"
              >
                Let&apos;s Connect
              </a>
            </motion.div>

            {/* Dynamic floating technology badges list from user request */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.1, duration: 1.2 }}
              className="mt-16 border-t border-white/5 pt-8"
            >
              <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">
                Core Stack Foundations &amp; Agentic AI Orchestration
              </p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Full Stack Development", "Frontend Engineering", "UI/UX Design",
                  "Python", "LangChain", "LangGraph", "React.js", "Node.js", 
                  "AWS", "PostgreSQL", "LLMs", "RAG", "Agentic AI"
                ].map((tech, idx) => (
                  <div
                    key={tech}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 text-zinc-300 text-xs font-mono rounded-lg hover:border-indigo-500/40 transition-all"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    {tech}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 4. About Bento Section */}
        <section id="about" className="py-20 border-t border-white/5 scroll-mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Header intro column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-indigo-400 mb-4">
                <GraduationCap className="h-5 w-5" />
                <span className="font-mono text-xs uppercase tracking-widest">01 / Profile overview</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6">
                Yashwanth Kummagiri
              </h2>
              <p className="text-zinc-400 text-base leading-relaxed mb-6">
                I hold a B.Tech in Artificial Intelligence &amp; Machine Learning, holding an elite cumulative profile with a <strong className="text-indigo-400">9.43 CGPA</strong>, and am currently working at <strong className="text-indigo-400">Deloitte</strong> as a Data Analyst.
              </p>
              <p className="text-zinc-400 text-base leading-relaxed mb-8">
                My passion lies at the intersection of complex machine intelligence architectures and production-grade software development. I specialize in shipping high-throughput SaaS dashboards, interactive voice agents, low-latency API route systems, and cognitive enterprise RAG pipelines that operate with absolute runtime guarantees.
              </p>

              {/* CGPA Performance highlight banner */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center gap-4">
                <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-lg border border-cyan-500/20">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Academic Placement</h4>
                  <p className="text-sm font-medium text-white">Top 1% Academic Performer across AIML cohort</p>
                </div>
              </div>

              {/* Bio summary block bullet points */}
              <div className="mt-8">
                <h4 className="text-xs font-mono text-zinc-350 uppercase tracking-widest mb-4">Deep Production Competence</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-zinc-400">
                  {[
                    "AI Healthcare Voice Agents",
                    "Enterprise ERP CRM Systems",
                    "Advanced RAG Query Pipelines",
                    "Multi-Agent Orchestrations",
                    "Native Mobile Form Apps",
                    "Scalable Postgres SQL Schemas"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Visual Portrait & Metrics columns */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6">
              
              {/* Portrait container image */}
              <div className="sm:col-span-7 overflow-hidden rounded-2xl glow-card p-2 group bg-zinc-900 border border-white/10 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
                <img 
                  src="https://res.cloudinary.com/de2mz3esj/image/upload/v1782147256/yashpic_yhtszm.jpg"
                  alt="Yashwanth Kummagiri Senior portrait representation"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 sm:h-[420px] object-cover rounded-xl transition-all duration-700 hover:scale-105"
                />
                
                {/* Floating academic performance ribbon */}
                <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-center bg-zinc-950/90 backdrop-blur border border-white/10 p-3.5 rounded-xl">
                  <div>
                    <h3 className="text-white text-sm font-semibold">TCS CodeVita</h3>
                    <p className="text-xs text-indigo-400">Top 1% Competitive Coder</p>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 bg-indigo-500/20 text-indigo-300 border border-indigo-500/35 rounded uppercase">
                    Round 2 Qualifier
                  </span>
                </div>
              </div>

              {/* Grid of stats columns */}
              <div className="sm:col-span-5 flex flex-col gap-4">
                {STATS.map((stat, idx) => (
                  <div 
                    key={stat.label} 
                    className="p-5 rounded-xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all"
                  >
                    <div className="text-3xl sm:text-4xl font-display font-extrabold text-white bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-indigo-400 mt-1">
                      {stat.label}
                    </div>
                    <div className="text-xs text-zinc-400 mt-2">
                      {stat.detail}
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </section>

        {/* 5. Career Journey & Experience Section */}
        <section id="experience" className="py-20 border-t border-white/5 scroll-mt-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-indigo-400 mb-4 justify-center md:justify-start">
              <Briefcase className="h-5 w-5" />
              <span className="font-mono text-xs uppercase tracking-widest">02 / EXPERIENCE</span>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-12 text-center md:text-left">
              Professional Journey
            </h2>

            <div className="space-y-12 relative before:absolute before:left-4 md:before:left-12 before:top-4 before:bottom-4 before:w-[1px] before:bg-zinc-800">
              {EXPERIENCES.map((exp, expIdx) => (
                <div key={exp.company} className="relative pl-12 md:pl-24 group">
                  
                  {/* Timeline indicator node */}
                  <div className="absolute left-2.5 md:left-10.5 top-1.5 h-3 w-3 rounded-full bg-zinc-900 border-2 border-indigo-500 group-hover:bg-indigo-400 transition-colors z-10" />

                  <div className="p-6 rounded-2xl glow-card relative overflow-hidden">
                    {/* Corner gradient lights */}
                    <div className={`absolute -top-12 -right-12 h-24 w-24 rounded-full blur-2xl opacity-10 bg-indigo-400`} />

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
                          {exp.period}
                        </span>
                        <h3 className="text-xl font-bold text-white mt-1">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-zinc-300 font-semibold mt-0.5">
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {exp.techUsed?.slice(0, 3).map(t => (
                          <span key={t} className="text-[10px] font-mono bg-white/[0.04] px-2 py-0.5 rounded text-zinc-400">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ul className="mt-6 space-y-2.5 text-zinc-400 text-sm">
                      {exp.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start">
                          <CheckCircle2 className="h-4.5 w-4.5 text-indigo-400 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.techUsed && (
                      <div className="mt-6 pt-4 border-t border-white/5">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-2">
                          Utilized Stack Context:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.techUsed.map((t) => (
                            <span key={t} className="text-xs font-mono px-2 py-1 bg-white/[0.01] border border-white/5 hover:border-white/10 text-zinc-300 rounded">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Featured Projects Section */}
        <section id="projects" className="py-20 border-t border-white/5 scroll-mt-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-indigo-400 mb-3">
                <Layers className="h-5 w-5" />
                <span className="font-mono text-xs uppercase tracking-widest">03 / REAL WORLD CODE</span>
              </div>
              <h2 className="font-display text-4xl font-bold tracking-tight text-white">
                Featured Projects
              </h2>
            </div>

            {/* Filter Tabs menu */}
            <div className="flex overflow-x-auto gap-2 p-1 bg-white/[0.02] border border-white/10 rounded-xl max-w-full">
              {[
                { id: "all", label: "All Works" },
                { id: "ai", label: "AI & GenAI" },
                { id: "saas", label: "SaaS Platforms" },
                { id: "mobile", label: "Mobile Apps" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-1.5 text-xs font-mono rounded-lg transition-all shrink-0 ${
                    activeTab === tab.id 
                    ? "bg-white text-zinc-950 font-semibold" 
                    : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={project.id}
                  className="rounded-2xl glow-card overflow-hidden flex flex-col h-full bg-zinc-900 border border-white/5 group"
                >
                  {/* Glowing header thumbnail mock */}
                  <div className={`h-40 bg-gradient-to-br ${project.bgColor || 'from-indigo-950 to-slate-900'} relative p-6 flex flex-col justify-between overflow-hidden shrink-0`}>
                    <div className="absolute inset-0 bg-black/40 z-0" />
                    
                    {/* Flowing atmospheric lights */}
                    <div className="absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-cyan-400/20 blur-xl group-hover:scale-150 transition-all duration-700" />
                    
                    <div className="relative z-10 flex justify-between items-start">
                      <span className="text-[10px] font-mono tracking-wider bg-black/60 backdrop-blur px-2.5 py-1 rounded-full border border-white/10 text-white font-semibold">
                        {project.category}
                      </span>
                      {project.links && (
                        <div className="flex gap-2">
                          {project.links.github && (
                            <a 
                              href={project.links.github} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="p-1.5 bg-black/60 rounded-lg hover:bg-black text-zinc-300 hover:text-white border border-white/10 transition-colors"
                              title="View Code on GitHub"
                            >
                              <Github className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.links.demo && (
                            <a 
                              href={project.links.demo} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="p-1.5 bg-black/60 rounded-lg hover:bg-black text-zinc-300 hover:text-white border border-white/10 transition-colors"
                              title="Go to Live Site"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.links.playStore && (
                            <a 
                              href={project.links.playStore} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="p-1.5 bg-black/60 rounded-lg hover:bg-black text-indigo-400 border border-white/10"
                              title="View Play Store Listing"
                            >
                              <PlayAndroidIcon />
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="relative z-10">
                      <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest">CODE // WORKSPACE</span>
                      <h3 className="font-display font-bold text-lg text-white mt-0.5 leading-tight group-hover:text-indigo-300 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Copy */}
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                        {project.description}
                      </p>

                      <div className="space-y-2 mb-6">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">Key Engineering Aspects:</span>
                        {project.highlights.slice(0, 2).map((h, i) => (
                          <div key={i} className="flex gap-2 text-xs text-zinc-350 items-start">
                            <span className="text-indigo-400 shrink-0 mt-0.5">▪</span>
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 mb-4">
                        {project.tech.map(t => (
                          <span key={t} className="text-[10px] font-mono bg-zinc-950 px-2 py-0.5 rounded text-zinc-400 border border-white/5">
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Case study & GitHub links trigger row */}
                      <div className="flex gap-2.5">
                        <button
                          onClick={() => setSelectedCaseStudy(project)}
                          className="flex-grow py-2 bg-white/[0.02] hover:bg-indigo-600 hover:text-white rounded-lg border border-white/15 text-xs font-semibold text-center text-zinc-300 transition-all flex items-center justify-center gap-1.5"
                        >
                          <Maximize2 className="h-3 w-3" /> Explore Spec
                        </button>
                        {project.links?.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-2 bg-zinc-850 hover:bg-zinc-850/80 hover:text-white text-zinc-300 rounded-lg border border-white/10 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shrink-0"
                            title="GitHub Repository"
                          >
                            <Github className="h-3 w-3" />
                            <span>Code</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* Case Study Details Overlay Modal */}
        <AnimatePresence>
          {selectedCaseStudy && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Cover backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCaseStudy(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />

              {/* Central Card content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="relative bg-[#111] border border-white/10 p-6 md:p-8 max-w-2xl w-full rounded-2xl z-10 max-h-[85vh] overflow-y-auto"
              >
                <button
                  onClick={() => setSelectedCaseStudy(null)}
                  className="absolute top-4 right-4 p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white border border-white/10 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                <div>
                  <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-1">
                    {selectedCaseStudy.category}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white">
                    {selectedCaseStudy.title}
                  </h3>

                  <p className="text-zinc-400 text-sm leading-relaxed mt-4">
                    {selectedCaseStudy.description}
                  </p>

                  <div className="mt-8">
                    <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3">Project Deliverables &amp; Highlights</h4>
                    <div className="space-y-2.5">
                      {selectedCaseStudy.highlights.map((h, i) => (
                        <div key={i} className="flex gap-3 items-start text-sm text-zinc-300 bg-white/[0.01] p-2.5 rounded-lg border border-white/5">
                          <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10">
                    <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">Primary Core Technologies utilized</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCaseStudy.tech.map((t) => (
                        <span key={t} className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-xs font-mono text-indigo-300 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {selectedCaseStudy.links?.github && (
                      <a 
                        href={selectedCaseStudy.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Github className="h-3.5 w-3.5 text-zinc-400" /> View on GitHub
                      </a>
                    )}
                    {selectedCaseStudy.links?.demo && (
                      <a 
                        href={selectedCaseStudy.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Visit Live Site
                      </a>
                    )}
                    {selectedCaseStudy.links?.caseStudy && (
                      <a 
                        href={selectedCaseStudy.links.caseStudy}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-white/5"
                      >
                        Secondary Context URL
                      </a>
                    )}
                    {selectedCaseStudy.links?.playStore && (
                      <a 
                        href={selectedCaseStudy.links.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
                      >
                        Install on Android
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 8. Skills / The Stack Section */}
        <section id="skills" className="py-20 border-t border-white/5 scroll-mt-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-indigo-400 mb-4 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/25">
              <Cpu className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-widest">05 / CORE ENGINEERING POWER</span>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              The Architecture Stack
            </h2>
            
            <p className="text-zinc-400 text-sm leading-relaxed">
              Leveraging advanced agent loops, scalable data structures, and optimized modern web workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_GROUPS.map((group, groupIdx) => {
              // Custom header icons based on generic group definitions
              const renderGroupIcon = () => {
                switch(group.icon) {
                  case "Sparkles": return <Sparkles className="h-5 w-5 text-indigo-400" />;
                  case "Code": return <Code className="h-5 w-5 text-cyan-400" />;
                  case "Server": return <Server className="h-5 w-5 text-purple-400" />;
                  case "Layout": return <Layout className="h-5 w-5 text-emerald-400" />;
                  default: return <Cpu className="h-5 w-5 text-indigo-400" />;
                }
              };

              return (
                <div key={group.name} className="p-6 rounded-2xl glow-card relative overflow-hidden bg-zinc-900 border border-white/5">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-white/[0.02] border border-white/10 rounded-xl">
                      {renderGroupIcon()}
                    </div>
                    <h3 className="font-display font-medium text-sm text-white">
                      {group.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono px-2.5 py-1.5 bg-white/[0.01] border border-white/5 rounded-lg text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 9. Achievements Section */}
        <section id="achievements" className="py-20 border-t border-white/5 scroll-mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-indigo-400 mb-4 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/25 w-max">
                <Trophy className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">06 / VERIFIED MERIT</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6">
                Notable Accomplishments
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                Representing top-tier aptitude scores, global competitive benchmark placement in TCS CodeVita, and validated professional vendor system literacy certificates. 
              </p>
              <div className="p-5 rounded-2xl glow-card bg-zinc-900 flex justify-between items-center group">
                <div>
                  <h4 className="text-sm font-bold text-white">Certified Cloud Engineer</h4>
                  <p className="text-xs text-zinc-400 mt-1">AWS Academy certified cloud foundation frameworks</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ACHIEVEMENTS.map((ach) => (
                <div 
                  key={ach.title} 
                  className="p-6 rounded-2xl bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all flex gap-4 items-start"
                >
                  <div className="p-2.5 bg-indigo-500/5 text-indigo-400 rounded-xl border border-indigo-500/10 shrink-0">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-white text-base font-semibold leading-tight">{ach.title}</h3>
                    <span className="text-[10px] font-mono text-zinc-500 block mt-0.5 uppercase tracking-wider">{ach.issuer}</span>
                    <p className="text-zinc-400 text-xs mt-3 leading-relaxed">{ach.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 10. Let's Build Something / Contact Section */}
        <section id="contact" className="py-20 border-t border-white/5 scroll-mt-12">
          <div className="p-8 md:p-16 rounded-[2.5rem] bg-gradient-to-br from-[#111115] to-[#0A0A0A] border border-zinc-800 relative overflow-hidden mx-auto max-w-4xl text-center">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-400/5 blur-[120px] pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
                Let&apos;s build something <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent italic font-semibold">intelligent</span> together.
              </h2>
              
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl">
                Whether you are planning to hire an AI Engineer for production LLM voice receptionists, build structured RAG pipelines, or scale robust SaaS dashboards, my inbox is open for high-impact roles.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                <a 
                  href="mailto:yashwanthkummagiri@gmail.com" 
                  className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-zinc-300 hover:text-white transition-all text-sm font-mono group justify-center hover:border-indigo-500 hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 text-indigo-400" />
                  <span>yashwanthkummagiri@gmail.com</span>
                </a>

                <a 
                  href="https://linkedin.com/in/kyashwanth" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-zinc-300 hover:text-white transition-all text-sm font-mono group justify-center hover:border-indigo-500 hover:bg-white/10"
                >
                  <Linkedin className="h-4 w-4 text-indigo-400" />
                  <span>linkedin.com/in/kyashwanth</span>
                </a>

                <a 
                  href="https://github.com/Yashwanth1124" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-zinc-300 hover:text-white transition-all text-sm font-mono group justify-center hover:border-indigo-500 hover:bg-white/10"
                >
                  <Github className="h-4 w-4 text-indigo-400" />
                  <span>github.com/Yashwanth1124</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* 11. Footer Elements */}
      <footer className="border-t border-white/5 py-12 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <span className="font-display font-bold text-lg tracking-wider text-white">
                YASHWANTH KUMMAGIRI
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 rounded">
                AI Engineer
              </span>
            </div>
          </div>

          <div className="flex gap-6 text-xs font-mono text-zinc-500">
            <a href="https://linkedin.com/in/kyashwanth" target="_blank" rel="noopener" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="https://github.com/Yashwanth1124" target="_blank" rel="noopener" className="hover:text-white transition-colors">GitHub</a>
            <a href="mailto:yashwanthkummagiri@gmail.com" className="hover:text-white transition-colors">Email</a>
          </div>

          <div className="text-xs font-mono text-zinc-600">
            &copy; {new Date().getFullYear()} Yashwanth Kummagiri. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}

// Inline helper icons for clean delivery
function PlayAndroidIcon() {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="h-3.5 w-3.5"
    >
      <path d="M5 17h14M5 12h14M5 7h14" />
    </svg>
  );
}
