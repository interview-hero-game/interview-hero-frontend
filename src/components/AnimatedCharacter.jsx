import { motion } from "framer-motion";

function AnimatedCharacter({ mode = "normal", className = "" }) {
  const boss = mode === "boss";
  return (
    <motion.div
      animate={{ y: [0, -10, 0], scale: boss ? [1, 1.03, 1] : [1, 1.02, 1] }}
      transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
      className={`mx-auto w-44 h-44 rounded-full border flex items-center justify-center ${
        boss ? "border-arena-crimson/60 shadow-crimson" : "border-arena-cyan/60 shadow-glow"
      } ${className}`}
    >
      <div
        className={`w-28 h-28 rounded-full border ${
          boss ? "border-arena-crimson/70" : "border-arena-cyan/70"
        }`}
        style={{
          background: boss
            ? "radial-gradient(circle, rgba(255, 23, 68, 0.3), rgba(13, 17, 23, 0.2))"
            : "radial-gradient(circle, rgba(0, 229, 255, 0.3), rgba(13, 17, 23, 0.2))",
          boxShadow: boss
            ? "0 0 22px rgba(255, 23, 68, 0.25)"
            : "0 0 22px rgba(0, 229, 255, 0.25)",
        }}
      />
    </motion.div>
  );
}

export default AnimatedCharacter;
