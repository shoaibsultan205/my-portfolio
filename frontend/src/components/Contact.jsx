import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertTriangle } from "lucide-react";
import { Github, Linkedin } from "./ui/SocialIcons";
import { SectionTitle } from "./ui/SectionTitle";
import { personalInfo } from "../data/portfolio";
import { sendContactEmail } from "../services/api";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      await sendContactEmail(form);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong. Please check connection and try again.");
    }
  };

  return (
    <section id="contact" className="section-padding relative bg-[var(--bg-secondary)] overflow-hidden">
      <div className="blob w-[300px] h-[300px] bg-cyan-600 top-1/2 left-0 animate-float" style={{ animationDelay: "-4s" }} />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Get In Touch"
          title="Contact"
          highlight="Shoaib"
          description="Let's build next-generation Artificial Intelligence systems together. Send a direct request."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Info Card Block */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-8 border border-[var(--border-color)] space-y-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/10 to-transparent pointer-events-none" />

              <div>
                <h3 className="text-2xl font-black text-[var(--text-primary)]">Contact Details</h3>
                <p className="text-sm text-[var(--text-muted)] font-mono">Let's coordinate</p>
              </div>

              {/* Specs */}
              <div className="space-y-6">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border-color)] bg-[rgba(255,255,255,0.01)] hover:border-cyan-500/40 hover:bg-cyan-500/5 hover:translate-x-1.5 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                    <Mail size={18} />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] font-bold font-mono text-[var(--text-muted)] block">EMAIL</span>
                    <span className="text-sm font-semibold text-[var(--text-secondary)]">{personalInfo.email}</span>
                  </div>
                </a>

                <a
                  href={`tel:${personalInfo.phone}`}
                  className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border-color)] bg-[rgba(255,255,255,0.01)] hover:border-indigo-500/40 hover:bg-indigo-500/5 hover:translate-x-1.5 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold font-mono text-[var(--text-muted)] block">PHONE</span>
                    <span className="text-sm font-semibold text-[var(--text-secondary)]">{personalInfo.phone}</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border-color)] bg-[rgba(255,255,255,0.01)]">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold font-mono text-[var(--text-muted)] block">LOCATION</span>
                    <span className="text-sm font-semibold text-[var(--text-secondary)]">{personalInfo.location}</span>
                  </div>
                </div>
              </div>

              {/* Social links row */}
              <div className="flex gap-4 pt-4">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-[var(--border-color)] bg-[var(--glass-bg)] hover:text-cyan-500 hover:border-cyan-500/40 transition-colors"
                >
                  <Github size={20} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-[var(--border-color)] bg-[var(--glass-bg)] hover:text-indigo-500 hover:border-indigo-500/40 transition-colors"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Direct message Form block */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-card p-8 border border-[var(--border-color)] space-y-6">
              <div>
                <h3 className="text-2xl font-black text-[var(--text-primary)]">Send Message</h3>
                <p className="text-sm text-[var(--text-muted)] font-mono">Fill out form below</p>
              </div>

              {/* Status overlays */}
              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-3 text-sm font-semibold"
                  >
                    <CheckCircle size={20} className="flex-shrink-0" />
                    <span>Your message has been sent successfully! I will reach out to you shortly.</span>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3 text-sm font-semibold"
                  >
                    <AlertTriangle size={20} className="flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Input fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-wider font-mono text-[var(--text-muted)]">NAME</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    disabled={status === "loading"}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-sm focus:outline-none focus:border-cyan-500/60 transition-all font-semibold"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-wider font-mono text-[var(--text-muted)]">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="name@company.com"
                    disabled={status === "loading"}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-sm focus:outline-none focus:border-cyan-500/60 transition-all font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold tracking-wider font-mono text-[var(--text-muted)]">MESSAGE BODY</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="How can I assist you with your machine learning or full-stack needs?"
                  disabled={status === "loading"}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-sm focus:outline-none focus:border-cyan-500/60 transition-all font-semibold resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary w-full py-4 rounded-xl flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
              >
                <Send size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                {status === "loading" ? "SENDING MESSAGE..." : "SUBMIT MESSAGE"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
