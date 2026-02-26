function DialogueBox({ question, levelName, questionNumber }) {
  return (
    <div className="glass-panel p-5">
      <p className="text-[11px] uppercase tracking-[0.35em] text-arena-cyan/80">
        {levelName} • Question {questionNumber}
      </p>
      <p className="mt-3 text-lg font-semibold text-white leading-relaxed">
        {question || "Preparing your next prompt..."}
      </p>
    </div>
  );
}

export default DialogueBox;
