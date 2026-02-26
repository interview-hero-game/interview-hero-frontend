import { motion } from "framer-motion";

function RecordControls({ isRecording, isBusy, onStart, onStop }) {
  const handleClick = () => {
    if (isRecording) {
      onStop();
    } else {
      onStart();
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        whileTap={{ scale: 0.92 }}
        whileHover={{ scale: 1.08 }}
        onClick={handleClick}
        disabled={isBusy}
        aria-label={isRecording ? "Stop recording" : "Start recording"}
        className={`h-20 w-20 rounded-full transition-all duration-300 border-4 border-blue-600/40 comic-wiggle ${
          isBusy ? "bg-gray-300 shadow-lg" : "mic-shell shadow-card"
        } ${isRecording ? "mic-active animate-pulseSoft" : ""}`}
      >
        <div className="mx-auto h-7 w-3 rounded-full bg-gradient-to-b from-blue-600 to-orange-500 shadow-glow" />
      </motion.button>
      <p className="text-xs uppercase tracking-[0.25em] text-gray-700 font-extrabold">
        {isRecording ? "Recording" : "Tap to Speak"}
      </p>
    </div>
  );
}

export default RecordControls;
