import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { SectionTitle } from "./ui/SectionTitle";
import { experience } from "../data/portfolio";

export function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  return (
    <section id="experience" className="section-padding relative bg-[var(--bg-primary)] overflow-hidden">
      <div className="blob w-[300px] h-[300px] bg-purple-500 top-10 left-1/3 animate-float" style={{ animationDelay: "-3s" }} />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Work History"
          title="Professional"
          highlight="Experience"
          description="Internships in Artificial Intelligence and Machine Learning, applying theory directly to scale-up systems and production architectures."
          center
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline center line */}
          <div className="timeline-line hidden md:block" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12 md:space-y-16"
          >
            {experience.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  {/* Circle Pin Icon on timeline line */}
                  <div className="absolute left-[20px] top-[14px] transform -translate-x-1/2 hidden md:flex items-center justify-center w-8 h-8 rounded-full border-4 border-[var(--bg-primary)] bg-gradient-to-tr from-cyan-500 to-indigo-500 shadow-glow-cyan z-20">
                    <Briefcase size={12} className="text-white" />
                  </div>

                  {/* Left layout placeholder to offset timeline nicely on desktop */}
                  <div className={`hidden md:block md:col-span-5 ${isEven ? "order-1 text-right" : "order-3"}`}>
                    <div className="pt-2">
                      <span className="font-mono text-sm font-bold text-[var(--accent-primary)] bg-[rgba(6,182,212,0.06)] border border-cyan-500/20 px-4 py-2 rounded-xl">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Center space spacer column */}
                  <div className="hidden md:block md:col-span-2 order-2" />

                  {/* Timeline Card */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, x: isEven ? 50 : -50 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
                    }}
                    className={`col-span-12 md:col-span-5 order-3 md:order-1 glass-card p-6 md:p-8 border border-[var(--border-color)] shadow-card-dark relative group overflow-hidden`}
                  >
                    {/* Glowing card outline effect */}
                    <div className="absolute top-0 left-0 w-2.5 h-full bg-gradient-to-b from-cyan-500 to-indigo-500" />

                    <div className="pl-4 space-y-4">
                      {/* Mobile period display */}
                      <div className="inline-flex md:hidden items-center gap-1.5 font-mono text-xs font-bold text-[var(--accent-primary)] mb-2">
                        <Calendar size={12} />
                        {exp.period}
                      </div>

                      {/* Header block */}
                      <div>
                        <h3 className="text-xl md:text-2xl font-black text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-[var(--accent-secondary)] mt-0.5">
                          {exp.company}
                        </p>
                      </div>

                      {/* Timeline Bullets */}
                      <ul className="space-y-2.5 pt-2">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                            <span className="mt-1 flex-shrink-0 text-cyan-500">
                              <CheckCircle2 size={14} />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
