import { motion } from "framer-motion";
import { SectionTitle } from "./ui/SectionTitle";
import { skills } from "../data/portfolio";

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const getGlowClass = (color) => {
    switch (color) {
      case "cyan": return "hover:shadow-glow-cyan hover:border-cyan-500/50";
      case "purple": return "hover:shadow-glow-purple hover:border-purple-500/50";
      case "indigo": return "hover:shadow-glow-indigo hover:border-indigo-500/50";
      case "emerald": return "hover:shadow-glow-emerald hover:border-emerald-500/50";
      default: return "hover:shadow-glow-cyan hover:border-cyan-500/50";
    }
  };

  const getBarColor = (color) => {
    switch (color) {
      case "cyan": return "from-cyan-500 to-blue-500";
      case "purple": return "from-purple-500 to-pink-500";
      case "indigo": return "from-indigo-500 to-purple-500";
      case "emerald": return "from-emerald-500 to-teal-500";
      default: return "from-cyan-500 to-indigo-500";
    }
  };

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-[var(--bg-primary)]">
      {/* Visual background details */}
      <div className="blob w-[300px] h-[300px] bg-indigo-500 top-1/3 right-0 animate-float" style={{ animationDelay: "-4s" }} />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Competency"
          title="Skills &"
          highlight="Technologies"
          description="A versatile toolkit in state-of-the-art Artificial Intelligence, Deep Learning models, and modern full-stack web applications."
          center
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skills.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className={`glass-card p-8 transition-all duration-500 border border-[var(--border-color)] group ${getGlowClass(category.color)}`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-3xl filter drop-shadow-[0_0_5px_rgba(255,255,255,0.15)] group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                    {category.category}
                  </h3>
                  <div className="h-0.5 w-12 bg-gradient-to-r from-cyan-500 to-indigo-500 mt-1" />
                </div>
              </div>

              {/* Skills Progress Grid */}
              <div className="space-y-6">
                {category.items.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-semibold">
                      <span className="text-[var(--text-secondary)] font-mono">
                        {skill.name}
                      </span>
                      <span className="text-[var(--text-muted)] font-mono">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="skill-bar">
                      <motion.div
                        className={`skill-bar-fill bg-gradient-to-r ${getBarColor(category.color)}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: sIdx * 0.1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
