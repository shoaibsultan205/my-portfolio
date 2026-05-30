import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Cpu, Shield, HelpCircle, AlertCircle } from "lucide-react";
import { Github, Linkedin } from "./ui/SocialIcons";
import { SectionTitle } from "./ui/SectionTitle";
import { projects } from "../data/portfolio";

export function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <section id="projects" className="section-padding relative bg-[var(--bg-secondary)] overflow-hidden">
      {/* Mesh details */}
      <div className="blob w-[400px] h-[400px] bg-cyan-600 top-1/2 left-0 animate-float" style={{ animationDelay: "-1s" }} />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Portfolio Showcase"
          title="Featured AI"
          highlight="Projects"
          description="Explore cutting-edge computer vision systems, deep learning models, and complex AI pipeline integrations built with maximum performance."
          center
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {projects.map((project, idx) => {
            const isFeatured = project.featured;

            return (
              <motion.div
                key={project.id}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                className={`glass-card p-6 md:p-8 flex flex-col justify-between border border-[var(--border-color)] relative overflow-hidden group hover:shadow-card-dark transition-all duration-300 ${
                  isFeatured
                    ? "lg:col-span-12 hover:shadow-glow-cyan hover:border-cyan-500/40"
                    : "lg:col-span-6 hover:shadow-glow-indigo hover:border-indigo-500/40"
                }`}
              >
                {/* 3D Tilt Dynamic interactive light ray overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none z-0" />

                {/* Main Card Content Split */}
                <div className={`${isFeatured ? "grid grid-cols-1 lg:grid-cols-12 gap-8" : "space-y-6"} z-10`}>
                  {/* Left content block */}
                  <div className={isFeatured ? "lg:col-span-7 flex flex-col justify-between" : ""}>
                    <div>
                      {/* Top Badges */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="tech-badge">{project.subtitle}</span>
                        {project.highlights.map((highlight, hIdx) => (
                          <span
                            key={hIdx}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold font-mono"
                            style={{
                              background: "rgba(99, 102, 241, 0.1)",
                              border: "1px solid rgba(99, 102, 241, 0.2)",
                              color: "var(--accent-secondary)",
                            }}
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)] mb-4 flex items-center gap-2 group-hover:text-[var(--accent-primary)] transition-colors">
                        <span>{project.icon}</span>
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-muted)] font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right interactive visual/mesh representation */}
                  <div className={isFeatured ? "lg:col-span-5 relative" : "relative"}>
                    <div className="relative h-48 md:h-64 w-full rounded-2xl overflow-hidden bg-slate-950 border border-white/5 flex items-center justify-center">
                      {/* Cyberpunk vector scanning mesh grid background */}
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.3)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-40" />

                      {/* Tech Gradient glow blob */}
                      <div className={`absolute w-32 h-32 rounded-full bg-gradient-to-tr ${project.gradient} filter blur-3xl opacity-30 animate-pulse`} />

                      {/* Complex SVG representation depending on projects */}
                      <div className="relative z-10 w-full h-full flex items-center justify-center p-6 text-center select-none">
                        {project.id === 1 && (
                          <div className="relative w-full h-full flex flex-col items-center justify-center">
                            {/* Scanning box */}
                            <div className="absolute inset-x-8 inset-y-4 border border-cyan-500/40 rounded flex items-center justify-center">
                              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
                              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400" />
                              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400" />
                              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400" />
                              <div className="h-0.5 w-full bg-cyan-400 absolute animate-[shimmer_2s_infinite]" />
                              <span className="text-cyan-400 text-xs font-mono tracking-widest animate-pulse flex items-center gap-1.5 bg-black/60 px-3 py-1 rounded">
                                <Cpu size={14} className="animate-spin-slow" />
                                CLASSIFYING...
                              </span>
                            </div>
                            <span className="absolute bottom-6 right-10 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                              CONFIDENCE: 96%
                            </span>
                          </div>
                        )}
                        {project.id === 2 && (
                          <div className="relative w-full h-full flex items-center justify-center">
                            {/* YOLO tracking boxes */}
                            <div className="absolute top-6 left-12 border-2 border-purple-500 bg-purple-500/10 px-2 py-0.5 rounded text-[10px] font-mono text-purple-200">
                              Person [98%]
                            </div>
                            <div className="absolute bottom-8 right-16 border-2 border-pink-500 bg-pink-500/10 px-2 py-0.5 rounded text-[10px] font-mono text-pink-200">
                              Monkey [94%]
                            </div>
                          </div>
                        )}
                        {project.id === 3 && (
                          <div className="relative w-full h-full flex items-center justify-center">
                            {/* Crack lines scan */}
                            <svg className="w-full h-24 text-orange-500/40" viewBox="0 0 200 100" fill="none">
                              <path d="M10 50 L40 60 L70 30 L110 80 L150 40 L190 60" stroke="currentColor" strokeWidth="2" />
                              <path d="M10 50 L40 60 L70 30 L110 80 L150 40 L190 60" stroke="#f97316" strokeWidth="4" strokeDasharray="5,5" className="animate-[shimmer_1.5s_infinite]" />
                            </svg>
                            <span className="absolute top-4 right-6 text-[10px] font-mono text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                              <AlertCircle size={10} /> POTHOLE DETECTED
                            </span>
                          </div>
                        )}
                        {project.id === 4 && (
                          <div className="relative w-full h-full flex flex-col justify-between p-4">
                            <div className="flex justify-between items-center w-full">
                              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                                <Cpu size={10} /> ONNX RUNNING
                              </span>
                              <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                                WS Connected
                              </span>
                            </div>
                            {/* Visual dashboard mockup */}
                            <div className="grid grid-cols-3 gap-2 w-full mt-4">
                              <div className="bg-slate-900 border border-slate-800 p-2 rounded text-center">
                                <span className="text-[8px] text-slate-500 block font-mono">FPS</span>
                                <span className="text-xs font-bold text-cyan-400 font-mono">60.2</span>
                              </div>
                              <div className="bg-slate-900 border border-slate-800 p-2 rounded text-center">
                                <span className="text-[8px] text-slate-500 block font-mono">LATENCY</span>
                                <span className="text-xs font-bold text-indigo-400 font-mono">14ms</span>
                              </div>
                              <div className="bg-slate-900 border border-slate-800 p-2 rounded text-center">
                                <span className="text-[8px] text-slate-500 block font-mono">ACCURACY</span>
                                <span className="text-xs font-bold text-emerald-400 font-mono">98%</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Action buttons */}
                <div className={`mt-8 pt-6 border-t border-[var(--border-color)] flex items-center justify-between z-10`}>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--text-secondary)] hover:text-cyan-500 hover:border-cyan-500/40 transition-colors shadow-sm"
                      aria-label="GitHub Repository"
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href={project.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--text-secondary)] hover:text-indigo-500 hover:border-indigo-500/40 transition-colors shadow-sm"
                      aria-label="LinkedIn Showcase"
                    >
                      <Linkedin size={18} />
                    </a>
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    View Details
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
