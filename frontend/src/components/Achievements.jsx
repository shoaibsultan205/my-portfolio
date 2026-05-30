import { motion } from "framer-motion";
import { Award, Trophy, Star, ChevronRight } from "lucide-react";
import { SectionTitle } from "./ui/SectionTitle";
import { achievements } from "../data/portfolio";

export function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const getIcon = (iconStr) => {
    switch (iconStr) {
      case "🎓": return <Award size={24} />;
      case "🥈": return <Trophy size={24} />;
      default: return <Star size={24} />;
    }
  };

  return (
    <section id="achievements" className="section-padding relative bg-[var(--bg-primary)] overflow-hidden">
      <div className="blob w-[300px] h-[300px] bg-indigo-500 top-10 right-10 animate-float" style={{ animationDelay: "-2s" }} />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Honors & Awards"
          title="Milestones &"
          highlight="Achievements"
          description="Academic distinction awards, cash prize hackathons, and competitive programming credentials."
          center
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {achievements.map((item, idx) => {
            const isCyan = item.color === "cyan";

            return (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                className={`glass-card p-8 border border-[var(--border-color)] relative overflow-hidden group hover:shadow-card-dark transition-all duration-300 ${
                  isCyan ? "hover:shadow-glow-cyan hover:border-cyan-500/40" : "hover:shadow-glow-purple hover:border-purple-500/40"
                }`}
              >
                {/* Visual accents */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${
                  isCyan ? "from-cyan-500/10" : "from-purple-500/10"
                } to-transparent pointer-events-none`} />

                <div className="space-y-6">
                  {/* Top Header Row */}
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isCyan ? "bg-cyan-500/10 text-cyan-500 border border-cyan-500/20" : "bg-purple-500/10 text-purple-500 border border-purple-500/20"
                    } shadow-inner-glow`}>
                      {getIcon(item.icon)}
                    </div>

                    {/* Achievement highlight Badge */}
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono border ${
                      isCyan
                        ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"
                        : "bg-purple-500/10 border-purple-500/20 text-purple-400"
                    }`}>
                      {item.badge}
                    </span>
                  </div>

                  {/* Title specs */}
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-black text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-[var(--text-muted)] font-mono">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
