function Meter({ label, value, colorClass }) {
  const percentage = Math.round((value || 0) * 100);
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs uppercase tracking-[0.25em] text-gray-700 font-extrabold">
        <span>{label}</span>
        <span className="text-blue-700">{percentage}%</span>
      </div>
      <div className="h-2.5 rounded-full bg-gray-200 overflow-hidden border-2 border-gray-300/70">
        <div
          className={`h-full ${colorClass} shadow-glow transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function getBadge(totalStars) {
  if (totalStars >= 9) return "ULTIMATE LEGEND";
  if (totalStars >= 6) return "CHAMPION";
  if (totalStars >= 3) return "RISING";
  return "ROOKIE";
}

function GameHUD({ confidenceScore, sentimentScore, sentimentLabel, totalStars, currentLevel, levelName }) {
  return (
    <div className="flex flex-col justify-between h-full space-y-4 comic-float-alt">
      {/* Metrics HUD */}
      <div className="glass-panel p-5 flex-none border-4 border-blue-600/25 shadow-card">
        <h3 className="text-xs uppercase tracking-[0.3em] text-blue-700 mb-4 font-extrabold">Metrics HUD</h3>
        <div className="space-y-4">
          <Meter label="Confidence" value={confidenceScore} colorClass="bg-gradient-to-r from-blue-500 to-blue-600" />
          <Meter label="Sentiment" value={sentimentScore} colorClass="bg-gradient-to-r from-purple-500 to-purple-600" />
          <div className="text-xs uppercase tracking-[0.3em] text-gray-700 font-extrabold">
            Label: <span className="text-blue-700 font-extrabold">{sentimentLabel || "neutral"}</span>
          </div>
        </div>
      </div>

      {/* Star Score */}
      <div className="glass-panel p-5 flex-none border-4 border-purple-500/20 shadow-card">
        <p className="text-xs uppercase tracking-[0.3em] text-gray-700 font-extrabold">Star Score</p>
        <p className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 -webkit-background-clip-text -webkit-text-fill-transparent bg-clip-text mt-3">{totalStars} / 9</p>
      </div>

      {/* Rank & Level */}
      <div className="glass-panel p-5 flex-1 min-h-0 flex flex-col justify-center border-4 border-orange-500/20 shadow-card">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gray-700 font-extrabold">Rank</p>
          <p className="text-xl font-extrabold glow-text mt-2">{getBadge(totalStars)}</p>
        </div>
        <div className="mt-5 pt-4 border-t-2 border-gray-300/60">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-600 font-extrabold">Current Level</p>
          <p className="text-base text-gray-700 mt-2 font-extrabold">
            {currentLevel}. {levelName}
          </p>
        </div>
      </div>
    </div>
  );
}

export default GameHUD;
