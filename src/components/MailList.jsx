import React from 'react';
export default function MailList({ filtered, darkMode, toggleStar, openMail, primaryColorClass }) {
  return (
    <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} rounded-md divide-y`}>
      {filtered.map(m => (
        <article key={m.id} onClick={() => openMail(m.id)} className={`cursor-pointer flex items-start gap-4 p-4 hover:${darkMode? 'bg-slate-700/40' : 'bg-slate-50'}`}>
          <div className={`${primaryColorClass} text-white flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center`}>{m.sender[0]}</div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2"><div className="font-medium truncate">{m.sender}</div>{m.tags.length>0 && <div className={`${darkMode? 'px-2 py-0.5 rounded-full bg-indigo-600 text-white text-xs' : 'text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700'}`}>{m.tags.join(', ')}</div>}</div>
                <div className="mt-1 text-sm truncate">{m.subject}</div>
              </div>
              <div className="text-xs text-slate-400">{m.time}</div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
