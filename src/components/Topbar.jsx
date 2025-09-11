import React from 'react';

export default function Topbar({ query, setQuery, onCompose, darkMode, setDarkMode, primaryColorClass }) {
  return (
    <header className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} sticky top-0 z-20 border-b`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <div className="font-semibold text-lg">MasterMail</div>
          </div>

          <div className="flex-1 px-4">
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  type="search"
                  placeholder="Search mail or people..."
                  className={`w-full rounded-md border ${darkMode ? 'border-slate-600 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-900'} px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-slate-300`}
                />
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={onCompose} className={`${primaryColorClass} text-white px-3 py-2 rounded-md shadow-sm`}>Compose</button>

            <button
              onClick={() => setDarkMode(s => !s)}
              className="p-2 rounded-md hover:bg-slate-100/5"
              aria-label="Toggle theme"
              title="Toggle dark / light"
            >
              {darkMode ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
