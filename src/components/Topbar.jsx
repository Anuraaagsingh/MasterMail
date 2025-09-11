import React from 'react';

export default function Topbar(props) {
  const { query, setQuery, onCompose, tags, activeTag, setActiveTag, addTag, goHome, darkMode, toggleTheme } = props;
  const [adding, setAdding] = React.useState(false);
  const [sel, setSel] = React.useState('');

  return (
    <header className={darkMode ? 'bg-slate-800 border-slate-700 sticky top-0 z-30 border-b' : 'bg-white border-slate-200 sticky top-0 z-30 border-b'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="font-semibold text-lg cursor-pointer" onClick={goHome}>MasterMail</div>
          <div className="flex-1 px-4">
            <div className="max-w-2xl mx-auto">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search mail or people..."
                className={darkMode ? 'border-slate-700 bg-slate-800 text-white w-full rounded-md border px-3 py-2 text-sm' : 'border-slate-200 bg-white text-slate-900 w-full rounded-md border px-3 py-2 text-sm'}
              />
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button onClick={onCompose} className="px-3 py-2 rounded-md bg-indigo-600 text-white shadow">Compose</button>
            <button onClick={toggleTheme} className="p-2 rounded-md">{darkMode ? '🌙' : '☀️'}</button>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3 overflow-auto pb-2">
          <button onClick={() => setActiveTag(null)} className={activeTag === null ? 'px-3 py-1 rounded bg-indigo-600 text-white' : 'px-3 py-1 rounded'}>All</button>
          {tags.map(t => (
            <button key={t} onClick={() => setActiveTag(t)} className={activeTag === t ? 'px-3 py-1 rounded bg-indigo-600 text-white' : 'px-3 py-1 rounded'}>
              {t}
            </button>
          ))}
          <button onClick={() => setAdding(s => !s)} className="px-3 py-1 rounded border">+ Add tab</button>
        </div>

        {adding && (
          <div className="mt-2 mb-2 flex items-center gap-2">
            <select value={sel} onChange={(e) => setSel(e.target.value)} className="rounded border px-2 py-1">
              <option value=''>Select tag</option>
              <option value='Banking'>Banking</option>
              <option value='Promotions'>Promotions</option>
              <option value='Subscriptions'>Subscriptions</option>
              <option value='Social'>Social</option>
            </select>
            <button className="px-2 py-1 rounded bg-indigo-600 text-white" onClick={() => { if (sel) addTag(sel); setSel(''); setAdding(false); }}>Add</button>
            <button className="px-2 py-1 rounded border" onClick={() => { setAdding(false); setSel(''); }}>Cancel</button>
          </div>
        )}
      </div>
    </header>
  );
}
