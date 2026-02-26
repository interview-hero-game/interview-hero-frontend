function TranscriptBox({ transcript, aiText }) {
  return (
    <div className="glass-panel p-5 space-y-4">
      <div>
        <h4 className="text-[11px] uppercase tracking-[0.35em] text-arena-cyan/80">Transcript</h4>
        <p className="text-sm text-white/85 mt-2 min-h-10">
          {transcript || "Your live transcript will appear here."}
        </p>
      </div>
      <div className="border-t border-white/10 pt-4">
        <h4 className="text-[11px] uppercase tracking-[0.35em] text-arena-purple/80">Mentor Feedback</h4>
        <p className="text-sm text-white/85 mt-2 min-h-10">
          {aiText || "Mentor feedback will appear after your response."}
        </p>
      </div>
    </div>
  );
}

export default TranscriptBox;
