import React from 'react';

export default function MailList({ emails, filtered, darkMode, toggleStar, openMail, primaryColorClass }) {
  return (
    <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} rounded-md divide-y`}>
      {filtered.map(m => (
        <article key={m.id} onClick={() => openMail(m.id)} className={`cursor-pointer flex items-start gap-4 p-4 hover:${darkMode ? 'bg-slate-700/40' : 'bg-slate-50'} ${m.unread ? (darkMode ? 'bg-slate-700/30' : 'bg-slate-50') : ''}`}>
          <div className={`${primaryColorClass} text-white flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center font-medium overflow-hidden text-sm`}>
            {m.sender[0]}
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm">
                  <div className="font-medium truncate">{m.sender}</div>
                  {m.tags.length > 0 && (
                    <div className={`${darkMode ? 'px-2 py-0.5 rounded-full bg-indigo-600 text-white text-xs' : 'text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700'}`}>{m.tags.join(', ')}</div>
                  )}
                </div>

                <div className={`mt-1 text-sm ${darkMode ? 'text-slate-200' : 'text-slate-600'} truncate`}>{m.subject}</div>
              </div>

              <div className="shrink-0 text-right text-sm text-slate-400 flex flex-col items-end gap-2">
                <div>{m.time}</div>
                <div className="flex items-center gap-2">
                  <button onClick={(e)=>{e.stopPropagation(); toggleStar(m.id);}} className={`p-1 rounded ${m.starred ? 'bg-yellow-100' : 'hover:bg-slate-100/5'}`} title="Star">
                    {m.starred ? '★' : '☆'}
                  </button>
                </div>
              </div>
            </div>

            <div className={`mt-2 text-xs ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>{m.snippet}</div>
          </div>
        </article>
      ))}
    </div>
  );
}
