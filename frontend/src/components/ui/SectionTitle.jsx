import { motion } from "framer-motion";

export function SectionTitle({ subtitle, title, highlight, description, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${center ? "text-center" : ""}`}
    >
      {subtitle && (
        <div className={`flex items-center gap-3 mb-3 ${center ? "justify-center" : ""}`}>
          <div className="h-px w-8 bg-gradient-to-r from-cyan-500 to-indigo-500" />
          <span
            className="text-sm font-semibold tracking-widest uppercase"
            style={{ color: "var(--accent-primary)", fontFamily: '"Fira Code", monospace' }}
          >
            {subtitle}
          </span>
          <div className="h-px w-8 bg-gradient-to-r from-indigo-500 to-purple-500" />
        </div>
      )}
      <h2 className="text-4xl md:text-5xl font-bold" style={{ color: "var(--text-primary)" }}>
        {title}{" "}
        {highlight && <span className="gradient-text-cyan">{highlight}</span>}
      </h2>
      {description && (
        <p className={`mt-4 text-lg max-w-2xl ${center ? "mx-auto" : ""}`} style={{ color: "var(--text-secondary)" }}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
