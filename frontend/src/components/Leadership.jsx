import { motion } from "framer-motion";
import { Users, Award, ShieldAlert, Check } from "lucide-react";
import { SectionTitle } from "./ui/SectionTitle";
import { leadership } from "../data/portfolio";

export function Leadership() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <section id="leadership" className="section-padding relative bg-[var(--bg-secondary)] overflow-hidden">
      {/* Visual background details */}
      <div className="blob w-[300px] h-[300px] bg-cyan-600 bottom-10 right-10 animate-float" style={{ animationDelay: "-5s" }} />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Team & Coordination"
          title="Leadership &"
          highlight="Management"
          description="Fostering community growth, steering student associations, and directing national campus outreach pipelines."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto"
        >
          {leadership.map((item, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
              }}
              className="glass-card gradient-border p-8 md:p-10 shadow-card-dark relative overflow-hidden group border border-[var(--border-color)]"
            >
              <div className="absolute top-0 right-0 p-8 text-cyan-500/5 group-hover:text-cyan-500/10 pointer-events-none transition-colors">
                <Users size={180} />
              </div>

              {/* Layout Content */}
              <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                {/* Visual badge/icon representation */}
                <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 shadow-inner-glow">
                  <span className="text-3xl filter drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]">
                    {item.icon}
                  </span>
                </div>

                {/* Text specs */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    <p className="text-sm font-semibold text-[var(--accent-primary)] font-mono">
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {item.highlights.map((highlight, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-center gap-2.5 p-3 rounded-xl border border-[var(--border-color)] bg-[rgba(255,255,255,0.01)]"
                      >
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                          <Check size={12} />
                        </span>
                        <span className="text-sm font-semibold text-[var(--text-secondary)]">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
