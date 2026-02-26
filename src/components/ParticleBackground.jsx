import { motion } from "framer-motion";

const particles = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  left: `${(i * 97) % 100}%`,
  duration: 6 + (i % 6),
  delay: (i % 8) * 0.35,
  size: 1 + (i % 3),
}));

function ParticleBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            background: "rgba(255, 59, 92, 0.35)",
            boxShadow: "0 0 12px rgba(255, 59, 92, 0.25)",
          }}
          animate={{ y: ["110vh", "-10vh"], opacity: [0.05, 0.4, 0.1] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

export default ParticleBackground;
