import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        return p + Math.random() * 12 + 4;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [onComplete]);

  // Neural network nodes
  const nodes = [
    { cx: 200, cy: 150 }, { cx: 400, cy: 100 }, { cx: 600, cy: 150 },
    { cx: 150, cy: 300 }, { cx: 350, cy: 280 }, { cx: 550, cy: 280 }, { cx: 700, cy: 300 },
    { cx: 200, cy: 420 }, { cx: 400, cy: 400 }, { cx: 600, cy: 420 },
    { cx: 300, cy: 200 }, { cx: 500, cy: 200 },
  ];
  const connections = [
    [0,1],[1,2],[0,3],[1,4],[2,5],[3,4],[4,5],[5,6],
    [3,7],[4,8],[5,8],[6,9],[7,8],[8,9],[0,4],[2,4],
    [1,10],[1,11],[10,3],[11,5],[10,8],[11,8],
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#020817" }}
        >
          {/* Neural Network SVG */}
          <div className="relative w-full max-w-2xl mb-8">
            <svg viewBox="0 0 800 500" className="w-full opacity-60">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.6" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Connections */}
              {connections.map(([a, b], i) => (
                <motion.line
                  key={i}
                  x1={nodes[a].cx} y1={nodes[a].cy}
                  x2={nodes[b].cx} y2={nodes[b].cy}
                  stroke="url(#lineGrad)"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{ duration: 1.5, delay: i * 0.05 }}
                />
              ))}

              {/* Nodes */}
              {nodes.map((node, i) => (
                <motion.g key={i} filter="url(#glow)">
                  <motion.circle
                    cx={node.cx} cy={node.cy} r="12"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="1.5"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                  />
                  <motion.circle
                    cx={node.cx} cy={node.cy} r="5"
                    fill="#06b6d4"
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.3, 1] }}
                    transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                  />
                </motion.g>
              ))}

              {/* Animated pulse along edges */}
              {connections.slice(0, 6).map(([a, b], i) => (
                <motion.circle
                  key={`pulse-${i}`}
                  r="4"
                  fill="#a855f7"
                  filter="url(#glow)"
                  initial={{ opacity: 0 }}
                  animate={{
                    cx: [nodes[a].cx, nodes[b].cx],
                    cy: [nodes[a].cy, nodes[b].cy],
                    opacity: [0, 1, 0],
                  }}
                  transition={{ duration: 2, delay: i * 0.4, repeat: Infinity, repeatDelay: 1 }}
                />
              ))}
            </svg>
          </div>

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mb-8"
          >
            <p className="font-mono text-sm mb-2" style={{ color: "#06b6d4" }}>
              &lt;initializing portfolio /&gt;
            </p>
            <h1 className="text-2xl font-bold text-white">Shoaib Sultan</h1>
            <p style={{ color: "#64748b" }} className="text-sm mt-1">AI/ML Engineer</p>
          </motion.div>

          {/* Progress bar */}
          <div className="w-64">
            <div className="flex justify-between text-xs mb-2" style={{ color: "#64748b" }}>
              <span>Loading...</span>
              <span>{Math.min(100, Math.floor(progress))}%</span>
            </div>
            <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #06b6d4, #6366f1)" }}
                animate={{ width: `${Math.min(100, progress)}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
