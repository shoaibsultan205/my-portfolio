import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Download, Eye, Mail, ArrowRight } from "lucide-react";
import { personalInfo, typingRoles } from "../data/portfolio";

export function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const particleCount = 70;
    const connectionDistance = 120;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(6, 182, 212, 0.4)";
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 md:py-32">
      {/* Interactive Neural Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Floating Neon Blobs */}
      <div className="blob w-[300px] h-[300px] bg-cyan-500 top-20 left-10 animate-float" />
      <div className="blob w-[400px] h-[400px] bg-indigo-600 bottom-10 right-10 animate-float" style={{ animationDelay: "-3s" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Area */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-4 px-3 py-1 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)]"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
            <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
              Open to Opportunities
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4"
          >
            Hi, I'm <br />
            <span className="gradient-text-cyan font-black tracking-tight">{personalInfo.name}</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl font-semibold mb-6 max-w-xl"
            style={{ color: "var(--text-secondary)" }}
          >
            {personalInfo.title}
          </motion.h2>

          {/* Typing sequence */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-3 font-mono text-base md:text-lg mb-8 px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[rgba(6,182,212,0.03)] backdrop-blur-xs"
          >
            <span className="text-cyan-500 font-bold">&gt;_</span>
            <TypeAnimation
              sequence={[
                ...typingRoles.flatMap((role) => [role, 2000]),
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="font-bold text-[var(--text-primary)]"
            />
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="btn-primary flex items-center justify-center gap-2 group w-full sm:w-auto"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Eye size={18} />
              View Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="btn-outline flex items-center justify-center gap-2 w-full sm:w-auto"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Mail size={18} />
              Contact Me
            </a>
            <a
              href={personalInfo.resumeLink}
              download
              className="btn-outline flex items-center justify-center gap-2 w-full sm:w-auto hover:bg-[rgba(99,102,241,0.05)] border-indigo-500/30 text-indigo-500 hover:text-indigo-400"
            >
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Profile Photo */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-72 h-72 md:w-96 md:h-96"
          >
            {/* Spinning external ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/30 animate-spin-slow" />
            {/* Second decorative ring */}
            <div className="absolute inset-3 rounded-full border border-indigo-500/20 animate-[spin_12s_linear_infinite_reverse]" />
            {/* Gradient glow behind photo */}
            <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-cyan-500/30 to-indigo-500/30 blur-xl animate-pulse-glow" />
            {/* Photo container */}
            <div className="absolute inset-6 rounded-full overflow-hidden border-2 border-cyan-500/40 shadow-glow-cyan">
              <img
                src="/assets/profile.jpg"
                alt="Shoaib Sultan — AI/ML Engineer"
                className="w-full h-full object-cover object-top"
                loading="eager"
              />
            </div>
            {/* Status badge */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[var(--glass-bg)] backdrop-blur-md border border-cyan-500/30 shadow-glow-cyan z-10">
              <span className="font-mono text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for Hire
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
