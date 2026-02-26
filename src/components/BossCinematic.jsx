import { motion, AnimatePresence } from "framer-motion";

function BossCinematic({ open }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center"
        >
          <div className="absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-arena-crimson/30 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-arena-crimson/30 to-transparent" />
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center screen-shake"
          >
            <p className="text-xs uppercase tracking-[0.6em] text-arena-crimson/80">System Alert</p>
            <h2 className="mt-4 text-4xl md:text-6xl font-semibold text-arena-crimson">
              Trial of Fire Initiated
            </h2>
            <p className="mt-3 text-sm uppercase tracking-[0.35em] text-white/60">
              Boss Level Unlocked
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default BossCinematic;
