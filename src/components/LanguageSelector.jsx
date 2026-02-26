function LanguageSelector({ selectedLanguage, onLanguageChange }) {
  const languages = [
    { code: "en-US", label: "English" },
    { code: "ta-IN", label: "Tamil" },
  ];

  return (
    <div className="glass-panel p-4 flex items-center justify-center gap-4 border-4 border-blue-600/20 shadow-card comic-pop">
      <label className="text-xs uppercase tracking-[0.3em] text-gray-700 font-extrabold">Language:</label>
      <div className="flex gap-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onLanguageChange(lang.code)}
            className={`px-4 py-2 rounded-lg border-4 text-xs uppercase tracking-[0.25em] font-extrabold transition-all duration-300 ${
              selectedLanguage === lang.code
                ? "border-blue-600 bg-yellow-50 text-blue-700 shadow-glow"
                : "border-gray-300 bg-white text-gray-700 hover:border-blue-500 hover:bg-blue-50/60"
            }`}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default LanguageSelector;
