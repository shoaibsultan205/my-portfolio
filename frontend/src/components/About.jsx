import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, User } from "lucide-react";
import { SectionTitle } from "./ui/SectionTitle";
import { education, profileInsights } from "../data/portfolio";

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="about" className="section-padding relative overflow-hidden bg-[var(--bg-secondary)]">
      {/* Background Blobs */}
      <div className="blob w-[350px] h-[350px] bg-purple-500 bottom-0 left-0 animate-float" style={{ animationDelay: "-2s" }} />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Overview"
          title="About"
          highlight="Myself"
          description="A highly dedicated Computer Science student building state-of-the-art AI systems, Deep Learning architectures, and Computer Vision models."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Column 1: Academic & Info Profile Card */}
          <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6">
            <div className="glass-card gradient-border p-8 shadow-card-dark relative overflow-hidden group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3.5 rounded-2xl bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 shadow-inner-glow">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">Education</h3>
                  <p className="text-sm text-[var(--text-muted)] font-mono">Academic Foundation</p>
                </div>
              </div>

              <div className="border-l-2 border-cyan-500/30 pl-6 space-y-4 relative">
                <div>
                  <h4 className="text-xl font-bold text-[var(--text-primary)]">
                    {education.degree}
                  </h4>
                  <p className="text-sm font-semibold text-[var(--accent-primary)] mb-1">
                    {education.institution}
                  </p>
                  <p className="text-xs font-mono text-[var(--text-muted)]">
                    {education.duration}
                  </p>
                </div>

                {/* Shimmering GPA Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 shadow-glow-cyan">
                  <Award size={18} className="text-cyan-400 animate-pulse" />
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    GPA: <span className="text-cyan-400">{education.gpa}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Coursework Card */}
            <div className="glass-card p-8 shadow-card-dark border border-[var(--border-color)]">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3.5 rounded-2xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">Core Coursework</h3>
                  <p className="text-sm text-[var(--text-muted)] font-mono">Theoretical & Applied Competence</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {education.coursework.map((course, idx) => (
                  <span key={idx} className="tech-badge">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Column 2: Profile Insight Card Grid */}
          <motion.div variants={itemVariants} className="lg:col-span-5 space-y-4">
            <div className="glass-card p-8 shadow-card-dark border border-[var(--border-color)] flex flex-col justify-between h-full relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 text-cyan-500/5 group-hover:text-cyan-500/10 transition-colors pointer-events-none">
                <User size={120} />
              </div>

              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                <span className="w-1.5 h-6 rounded-full bg-cyan-500" />
                Engineering Profile
              </h3>

              <div className="space-y-4">
                {profileInsights.map((insight, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border-color)] bg-[rgba(255,255,255,0.01)] hover:bg-[rgba(6,182,212,0.05)] hover:border-[var(--accent-primary)] hover:translate-x-1.5 transition-all duration-300"
                  >
                    <span className="text-2xl filter drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]">
                      {insight.icon}
                    </span>
                    <span className="text-base font-semibold text-[var(--text-primary)]">
                      {insight.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
