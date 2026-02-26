import { motion } from "framer-motion";
import BossCinematic from "../components/BossCinematic";
import GameHUD from "../components/GameHUD";
import LanguageSelector from "../components/LanguageSelector";
import LevelSelector from "../components/LevelSelector";
import ParticleBackground from "../components/ParticleBackground";
import RecordControls from "../components/RecordControls";
import TypingText from "../components/TypingText";

function GameScreen({
  currentLevel,
  levelName,
  questionNumber,
  question,
  transcript,
  aiText,
  confidenceScore,
  sentimentScore,
  sentimentLabel,
  totalStars,
  isRecording,
  isBusy,
  onStartRecording,
  onStopRecording,
  bossCinematicOpen,
  error,
  language,
  onLanguageChange,
}) {
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <ParticleBackground />
      <BossCinematic open={bossCinematicOpen} />

      {/* 3-COLUMN GRID LAYOUT */}
      <div className="h-full w-full grid grid-cols-1 xl:grid-cols-[280px_1fr_320px]">
        
        {/* LEFT PANEL - Progression */}
        <aside className="hidden xl:block h-full border-r-2 border-blue-300/60 p-4">
          <LevelSelector currentLevel={currentLevel} />
        </aside>

        {/* CENTER PANEL - Main Arena */}
        <main className="h-full flex flex-col justify-between p-6 min-h-0">
          
          {/* TOP SECTION - Question */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.4 }}
            className="flex-none"
          >
            <div className="glass-panel p-4 border-2 border-blue-600/20 shadow-card comic-pop">
              <p className="text-xs uppercase tracking-[0.28em] text-blue-700 font-extrabold">
                {levelName} • Question {questionNumber}
              </p>
              <p className="mt-3 text-lg font-semibold text-gray-900 leading-snug line-clamp-3">
                {question || "Preparing your next prompt..."}
              </p>
            </div>
          </motion.div>

          {/* MIDDLE SECTION - Transcript & Feedback */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.4, delay: 0.05 }}
            className="flex-1 min-h-0 my-4"
          >
            <div className="glass-panel p-4 h-full flex flex-col min-h-0 border-2 border-blue-600/20 shadow-card comic-pop">
              <div className="flex-1 min-h-0 mb-3">
                <h4 className="text-xs uppercase tracking-[0.28em] text-blue-700 font-extrabold">Transcript</h4>
                <p className="text-base text-gray-700 mt-2 line-clamp-3">
                  {transcript || "Your live transcript will appear here."}
                </p>
              </div>
              <div className="border-t border-gray-300/60 pt-3 flex-1 min-h-0">
                <h4 className="text-xs uppercase tracking-[0.28em] text-purple-700 font-extrabold">Mentor Feedback</h4>
                <p className="text-base text-gray-700 mt-2 line-clamp-4">
                  {aiText ? (
                    <TypingText text={aiText} speed={25} className="text-gray-700" />
                  ) : (
                    "Mentor feedback will appear after your response."
                  )}
                </p>
              </div>
            </div>
          </motion.div>

          {/* BOTTOM SECTION - Language + Mic Controls */}
          <div className="flex-none space-y-3">
            <LanguageSelector selectedLanguage={language} onLanguageChange={onLanguageChange} />
            
            <div className="glass-panel p-4 border-2 border-blue-600/20 shadow-card comic-pop">
              <RecordControls
                isRecording={isRecording}
                isBusy={isBusy}
                onStart={onStartRecording}
                onStop={onStopRecording}
              />
              {isRecording && (
                <div className="flex items-center justify-center gap-2 mt-3">
                  <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="h-1.5 w-1.5 rounded-full bg-blue-600"
                  />
                  <p className="text-xs uppercase tracking-[0.25em] text-orange-500 font-extrabold">Listening</p>
                </div>
              )}
              {isBusy && <p className="text-center text-xs uppercase tracking-[0.25em] text-blue-700 mt-3 font-extrabold">Analyzing response</p>}
              {error && <p className="text-center text-xs uppercase tracking-[0.2em] text-red-500 mt-3 font-bold">{error}</p>}
            </div>
          </div>
        </main>

        {/* RIGHT PANEL - Metrics HUD */}
        <aside className="hidden xl:flex h-full border-l-2 border-blue-300/60 p-4 flex-col min-h-0">
          <GameHUD
            confidenceScore={confidenceScore}
            sentimentScore={sentimentScore}
            sentimentLabel={sentimentLabel}
            totalStars={totalStars}
            currentLevel={currentLevel}
            levelName={levelName}
          />
        </aside>
      </div>
    </div>
  );
}

export default GameScreen;
