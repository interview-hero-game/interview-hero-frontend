const LEVELS = [
  { id: 1, label: "Know Yourself" },
  { id: 2, label: "Your Hero" },
  { id: 3, label: "You Are Hero !!!" },
];

function LevelSelector({ currentLevel = 1 }) {
  return (
    <div className="glass-panel p-5 h-full flex flex-col justify-center border-4 border-blue-600/25 shadow-card comic-float">
      <h3 className="text-xs uppercase tracking-[0.32em] text-blue-700 mb-6 font-extrabold">Progression</h3>
      <div className="space-y-5 border-l-4 border-blue-400/60 pl-5">
        {LEVELS.map((level) => {
          const locked = level.id > currentLevel;
          const active = level.id === currentLevel;
          return (
            <div key={level.id} className="relative group">
              <div
                className={`absolute -left-6 top-2 h-3.5 w-3.5 rounded-full border-2 transition-all ${
                  locked
                    ? "border-gray-300 bg-gray-200"
                    : active
                    ? "border-blue-700 bg-blue-600 shadow-glow animate-pulse"
                    : "border-blue-500/70 bg-blue-100"
                }`}
              />
              <div
                className={`rounded-xl border-4 px-4 py-3 transition-all duration-300 ${
                  locked
                    ? "border-gray-200 bg-gray-100 text-gray-400"
                    : active
                    ? "border-blue-600 bg-blue-50 text-blue-800 shadow-glow"
                    : "border-purple-300/70 bg-purple-50/30 text-gray-700 hover:border-blue-500/70 hover:bg-blue-50/40"
                }`}
              >
                <div className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-extrabold">Stage {level.id}</div>
                <div className="text-base font-extrabold mt-1.5">{level.label}</div>
                {locked && <div className="text-[10px] uppercase tracking-[0.25em] mt-2 text-gray-400 font-bold">Locked</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LevelSelector;
