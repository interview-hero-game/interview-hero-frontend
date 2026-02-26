import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ParticleBackground from "../components/ParticleBackground";

const introText =
  "Welcome to Interview Hero, the confidence arena designed to measure clarity, confidence, and composure under pressure.";

function IntroScreen({ onBegin }) {
  const [typed, setTyped] = useState("");
  const [isStarting, setIsStarting] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setTyped(introText.slice(0, index));
      if (index >= introText.length) clearInterval(interval);
    }, 18);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const speakIntro = () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(introText);
        utterance.rate = 0.95;
        utterance.pitch = 1;
        utterance.volume = 0.75;
        window.speechSynthesis.speak(utterance);
      }
    };

    const timer = setTimeout(speakIntro, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleBegin = async () => {
    setIsStarting(true);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setTimeout(() => onBegin(), 300);
  };

  return (
    <div className="relative min-h-screen arena-page flex items-center justify-center px-6 py-12">
      <ParticleBackground />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-panel w-full max-w-3xl p-10 text-center border-4 border-blue-600/30 shadow-glowStrong comic-pop"
      >
        <h1 className="mt-4 text-5xl md:text-6xl font-bold uppercase arena-heading">
          Interview Hero
        </h1>
        <p className="mt-3 text-lg uppercase tracking-[0.3em] text-orange-500 font-extrabold">
          Confidence Arena
        </p>

        <div className="mt-10 mb-8 flex items-center justify-center">
          <div className="w-40 h-40 rounded-full arena-outline flex items-center justify-center comic-float">
            <div className="w-24 h-24 rounded-full bg-white border-4 border-blue-600 shadow-card" />
          </div>
        </div>

        <p className="min-h-20 text-gray-700 text-base md:text-lg leading-relaxed">{typed}</p>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleBegin}
          disabled={isStarting}
          className={`mt-8 px-10 py-4 rounded-xl font-bold uppercase tracking-widest transition duration-300 text-white border-4 border-blue-700/20 comic-shimmer ${
            isStarting
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-glow hover:shadow-glowStrong"
          }`}
        >
          {isStarting ? "Initializing Arena" : "Start Challenge"}
        </motion.button>
      </motion.div>
    </div>
  );
}

export default IntroScreen;
