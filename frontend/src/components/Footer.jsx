import { personalInfo } from "../data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-[var(--bg-primary)] border-t border-[var(--border-color)] text-center text-sm text-[var(--text-muted)] font-mono">
      <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {currentYear} Shoaib Sultan. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          <span>Built with</span>
          <span className="text-cyan-500 font-bold">&lt;React & FastAPI /&gt;</span>
        </p>
      </div>
    </footer>
  );
}
