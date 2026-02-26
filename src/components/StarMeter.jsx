import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function StarMeter({ value, max = 9 }) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const id = setInterval(() => {
      current += 1;
      setVisibleCount(Math.min(current, value));
      if (current >= value) {
        clearInterval(id);
      }
    }, 130);
    return () => clearInterval(id);
  }, [value]);

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {Array.from({ length: max }).map((_, idx) => {
        const filled = idx < visibleCount;
        return (
          <motion.span
            key={idx}
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{
              scale: filled ? [1, 1.25, 1] : 1,
              opacity: filled ? 1 : 0.35,
            }}
            transition={{ duration: 0.35 }}
            className="text-2xl"
          >
            ⭐
          </motion.span>
        );
      })}
    </div>
  );
}

export default StarMeter;
