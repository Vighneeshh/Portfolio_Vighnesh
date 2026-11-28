import { motion } from "framer-motion";

/**
 * Fullscreen ambient background — Obsidian Emerald theme.
 * - Deep carbon-obsidian gradient base
 * - Subtle floating emerald & teal glow orbs
 * - Slowly rotating abstract geometric accents
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Ambient glow orbs */}
      <motion.div
        className="absolute -top-40 -left-40 h-[60rem] w-[60rem] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.15 162 / 0.42), transparent 62%)",
        }}
        animate={{ x: [0, 60, -30, 0], y: [0, 40, -20, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-60 -right-40 h-[55rem] w-[55rem] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.48 0.12 175 / 0.42), transparent 62%)",
        }}
        animate={{ x: [0, -50, 30, 0], y: [0, -40, 20, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.65 0.15 165 / 0.35), transparent 65%)",
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.24, 0.14] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Slow rotating abstract diamond */}
      <motion.svg
        className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
        viewBox="0 0 200 200"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id="diamondGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.92 0.08 162)" />
            <stop offset="100%" stopColor="oklch(0.58 0.15 170)" />
          </linearGradient>
        </defs>
        <polygon
          points="100,15 165,100 100,185 35,100"
          fill="none"
          stroke="url(#diamondGrad)"
          strokeWidth="0.8"
        />
        <polygon
          points="100,40 145,100 100,160 55,100"
          fill="url(#diamondGrad)"
          opacity="0.25"
        />
        <polygon
          points="100,60 130,100 100,140 70,100"
          fill="none"
          stroke="url(#diamondGrad)"
          strokeWidth="0.5"
        />
      </motion.svg>

      {/* Counter-rotating outer ring */}
      <motion.svg
        className="absolute left-1/2 top-1/2 h-[100vmin] w-[100vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.04]"
        viewBox="0 0 200 200"
        animate={{ rotate: -360 }}
        transition={{ duration: 140, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="oklch(0.88 0.08 162)"
          strokeWidth="0.3"
          strokeDasharray="2 6"
        />
      </motion.svg>

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, oklch(0.08 0.012 160 / 0.65) 100%)",
        }}
      />
    </div>
  );
}
