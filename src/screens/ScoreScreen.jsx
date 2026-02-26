import { motion } from "framer-motion";
import ParticleBackground from "../components/ParticleBackground";

const getRank = (stars) => {
  if (stars >= 9) return "ULTIMATE LEGEND";
  if (stars >= 6) return "CONFIDENCE CHAMPION";
  if (stars >= 3) return "RISING WARRIOR";
  return "ROOKIE INITIATE";
};

function ScoreScreen({ totalStars, confidenceAvg, sentimentAvg, levelName, onEndGame }) {
  const maxStars = 9;
  const progress = Math.min(1, Math.max(0, totalStars / maxStars));
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const confidencePct = Math.round((confidenceAvg || 0) * 100);
  const sentimentPct = Math.round((sentimentAvg || 0) * 100);

  return (
    <div className="relative min-h-screen arena-page flex items-center justify-center px-6 py-12">
      <ParticleBackground />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-panel relative z-10 w-full max-w-4xl p-10 text-center border-4 border-blue-600/30 shadow-glowStrong comic-pop"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-blue-700 font-extrabold">Victory Panel</p>
        <h2 className="mt-4 text-5xl md:text-6xl font-extrabold uppercase arena-heading">Interview Hero Result</h2>
        <p className="mt-3 text-sm text-gray-700 font-semibold">Session complete. Review your performance metrics.</p>

        <div className="mt-8 flex flex-col items-center">
          <div className="relative w-56 h-56">
            <svg className="w-full h-full -rotate-90">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "rgb(59, 130, 246)", stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: "rgb(168, 85, 247)", stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <circle
                cx="112"
                cy="112"
                r={radius}
                stroke="rgb(229,229,229)"
                strokeWidth="14"
                fill="none"
              />
              <motion.circle
                cx="112"
                cy="112"
                r={radius}
                stroke="url(#gradient)"
                strokeWidth="14"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 0.8 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 -webkit-background-clip-text -webkit-text-fill-transparent bg-clip-text">{totalStars}</p>
              <p className="text-xs uppercase tracking-[0.4em] text-gray-500 font-semibold">of {maxStars}</p>
            </div>
          </div>
          <p className="mt-6 text-sm uppercase tracking-[0.3em] text-orange-500 font-extrabold">Rank</p>
          <p className="text-3xl font-extrabold glow-text mt-2">{getRank(totalStars)}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          <div className="glass-panel p-6 border-4 border-blue-600/15 shadow-card">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-600 font-bold">Confidence Avg</p>
            <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 -webkit-background-clip-text -webkit-text-fill-transparent bg-clip-text mt-3">{confidencePct}%</p>
          </div>
          <div className="glass-panel p-6 border-4 border-purple-600/15 shadow-card">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-600 font-bold">Sentiment Avg</p>
            <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 -webkit-background-clip-text -webkit-text-fill-transparent bg-clip-text mt-3">{sentimentPct}%</p>
          </div>
          <div className="glass-panel p-6 border-4 border-orange-500/20 shadow-card">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-600 font-bold">Total Stars</p>
            <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 -webkit-background-clip-text -webkit-text-fill-transparent bg-clip-text mt-3">{totalStars} / {maxStars}</p>
          </div>
          <div className="glass-panel p-5 border-4 border-blue-600/15 shadow-card">
            <p className="text-sm uppercase tracking-[0.25em] text-gray-600">Level Completed</p>
            <p className="text-xl font-semibold text-gray-700 mt-2">{levelName}</p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={onEndGame}
          className="mt-10 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-extrabold uppercase tracking-[0.3em] shadow-glow hover:shadow-glowStrong border-4 border-blue-700/20 comic-shimmer"
        >
          Exit Session
        </motion.button>
      </motion.div>
    </div>
  );
}

export default ScoreScreen;
