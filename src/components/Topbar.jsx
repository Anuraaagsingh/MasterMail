import React, { useState } from 'react';
export default function Topbar({ query, setQuery, onCompose, darkMode, setDarkMode, tags, activeTag, setActiveTag, addTag }) {
  const [adding, setAdding] = useState(false);
  const [newTag, setNewTag] = useState('');
  return (
    <header className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} sticky top-0 z-30 border-b`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <button className="md:hidden p-2" aria-label="menu">☰</button>
            <div className="font-semibold text-lg cursor-pointer" onClick={() => { setActiveTag(null); setQuery(''); }}>MasterMail</div>
          </div>
          <div className="flex-1 px-4">
            <div className="max-w-2xl mx-auto">
              <input value={query} onChange={(e)=>setQuery(e.target.value)} type="search" placeholder="Search mail or people..." className={`${darkMode ? 'border-slate-600 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-900'} w-full rounded-md border px-3 py-2 text-sm focus:outline-none`} />
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button onClick={onCompose} className="px-3 py-2 rounded-md bg-indigo-600 text-white shadow">Compose</button>
            <button onClick={()=>setDarkMode(s=>!s)} className="p-2 rounded-md">{darkMode?'🌙':'☀️'}</button>
          </div>
        </div>

        {/* tags row */}
        <div className="mt-3 flex items-center gap-3 overflow-auto pb-2">
          <button onClick={()=>setActiveTag(null)} className={`px-3 py-1 rounded ${activeTag===null? 'bg-indigo-600 text-white':''}`}>All</button>
          {tags.map(t=> <button key={t} onClick={()=>setActiveTag(t)} className={`px-3 py-1 rounded ${activeTag===t? 'bg-indigo-600 text-white':''}`}>{t}</button>)}
          <button onClick={()=>setAdding(true)} className="px-3 py-1 rounded border">+ Add tab</button>
        </div>

        {adding && (
          <div className="mt-2">
            <div className="flex items-center gap-2">
              <select value={newTag} onChange={(e)=>setNewTag(e.target.value)} className="rounded border px-2 py-1">
                <option value="">Select tag</option>
                <option value="Banking">Banking</option>
                <option value="Promotions">Promotions</option>
                <option value="Subscriptions">Subscriptions</option>
                <option value="Social">Social</option>
                <option value="Updates">Updates</option>
              </select>
              <button onClick={() => { if(newTag) addTag(newTag); setAdding(false); setNewTag(''); }} className="px-2 py-1 rounded bg-indigo-600 text-white">Add</button>
              <button onClick={()=>{setAdding(false); setNewTag('');}} className="px-2 py-1 rounded border">Cancel</button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
