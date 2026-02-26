import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import GameScreen from "./screens/GameScreen";
import IntroScreen from "./screens/IntroScreen";
import ScoreScreen from "./screens/ScoreScreen";
import { processAnswer, startGame } from "./api/api";
import { playBossSound, playStartSound, playStarSound } from "./utils/soundEffects";

const initialGameState = {
  sessionId: "",
  currentLevel: 1,
  levelName: "Know Yourself",
  questionNumber: 1,
  question: "",
  transcript: "",
  aiText: "",
  confidenceScore: 0,
  sentimentScore: 0,
  sentimentLabel: "neutral",
  totalStars: 0,
  confidenceHistory: [],
  sentimentHistory: [],
};

function App() {
  const [screen, setScreen] = useState("intro");
  const [game, setGame] = useState(initialGameState);
  const [isBusy, setIsBusy] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [bossCinematicOpen, setBossCinematicOpen] = useState(false);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("en-US");

  const recognitionRef = useRef(null);

  const resetGame = () => {
    setScreen("intro");
    setGame(initialGameState);
    setIsBusy(false);
    setIsRecording(false);
    setBossCinematicOpen(false);
    setError("");
  };

  const handleStartJourney = async () => {
    setError("");
    setIsBusy(true);
    playStartSound();
    try {
      const data = await startGame();
      setGame((prev) => ({
        ...prev,
        sessionId: data.session_id,
        currentLevel: data.level,
        levelName: data.level_name,
        questionNumber: data.question_number,
        question: data.next_question,
        totalStars: data.total_stars,
      }));
      setScreen("game");
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to start game. Check backend connection.");
    } finally {
      setIsBusy(false);
    }
  };

  const playAiVoice = (text, lang = "en-US") => {
    if (!text) return;
    if (!("speechSynthesis" in window)) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.volume = 0.9;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Intentionally ignore speech synthesis issues.
    }
  };

  const handleTranscriptSubmission = async (transcript) => {
    if (!game.sessionId) {
      setError("No active game session.");
      return;
    }

    if (!transcript || transcript.trim().length === 0) {
      setError("Please provide an answer before submitting.");
      return;
    }

    setIsBusy(true);
    setError("");

    try {
      const data = await processAnswer(game.sessionId, transcript);

      setGame((prev) => ({
        ...prev,
        transcript: transcript,
        aiText: data.ai_text,
        confidenceScore: data.confidence_score,
        sentimentScore: data.sentiment_score,
        sentimentLabel: data.sentiment_label,
        totalStars: data.total_stars,
        confidenceHistory: [...(prev.confidenceHistory || []), data.confidence_score],
        sentimentHistory: [...(prev.sentimentHistory || []), data.sentiment_score],
        currentLevel: data.level ?? prev.currentLevel,
        levelName: data.level_name ?? prev.levelName,
        questionNumber: data.question_number ?? prev.questionNumber,
        question: data.next_question ?? prev.question,
      }));

      if (data.stars_awarded > 0) {
        for (let i = 0; i < data.stars_awarded; i += 1) {
          setTimeout(() => playStarSound(), i * 120);
        }
      }

      if (data.boss_unlocked) {
        playBossSound();
        setBossCinematicOpen(true);
        setTimeout(() => setBossCinematicOpen(false), 2500);
      }

      playAiVoice(data.ai_text, language);

      if (data.game_completed) {
        setTimeout(() => setScreen("score"), 600);
      }
    } catch (err) {
      setError(err?.response?.data?.detail || "Answer processing failed. Try again.");
    } finally {
      setIsBusy(false);
    }
  };

  const startRecording = () => {
    if (isBusy || isRecording) return;
    setError("");

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Web Speech API not supported in this browser. Use Chrome, Edge, or Safari.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      setIsRecording(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || "";
      setIsRecording(false);
      if (transcript.trim()) {
        handleTranscriptSubmission(transcript);
      } else {
        setError("Could not capture speech. Please try again.");
      }
    };

    recognition.onerror = (event) => {
      setIsRecording(false);
      if (event.error === "network") {
        setError("Network error. Check your internet connection.");
      } else if (event.error === "no-speech") {
        setError("No speech detected. Please try again.");
      } else if (event.error === "not-allowed") {
        setError("Microphone permission denied. Allow microphone access in browser settings.");
      } else {
        setError(`Speech recognition error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (err) {
      setError("Failed to start microphone. Check permissions.");
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const confidenceAvg = game.confidenceHistory.length
    ? game.confidenceHistory.reduce((sum, v) => sum + v, 0) / game.confidenceHistory.length
    : 0;
  const sentimentAvg = game.sentimentHistory.length
    ? game.sentimentHistory.reduce((sum, v) => sum + v, 0) / game.sentimentHistory.length
    : 0;

  const renderScreen = () => {
    if (screen === "intro") {
      return <IntroScreen onBegin={handleStartJourney} />;
    }

    if (screen === "score") {
      return (
        <ScoreScreen
          totalStars={game.totalStars}
          confidenceAvg={confidenceAvg}
          sentimentAvg={sentimentAvg}
          levelName={game.levelName}
          onEndGame={resetGame}
        />
      );
    }

    return (
      <GameScreen
        currentLevel={game.currentLevel}
        levelName={game.levelName}
        questionNumber={game.questionNumber}
        question={game.question}
        transcript={game.transcript}
        aiText={game.aiText}
        confidenceScore={game.confidenceScore}
        sentimentScore={game.sentimentScore}
        sentimentLabel={game.sentimentLabel}
        totalStars={game.totalStars}
        isRecording={isRecording}
        isBusy={isBusy}
        onStartRecording={startRecording}
        onStopRecording={stopRecording}
        bossCinematicOpen={bossCinematicOpen}
        error={error}
        language={language}
        onLanguageChange={setLanguage}
      />
    );
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={screen}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4 }}
      >
        {renderScreen()}
      </motion.div>
    </AnimatePresence>
  );
}

export default App;
