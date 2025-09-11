import React from 'react';
export default function MailModal({ mail, onClose, darkMode, primaryColorClass, toggleStar, onReply, onForward }) {
  if (!mail) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className={`${darkMode? 'bg-slate-800 text-white' : 'bg-white text-slate-900'} relative w-full max-w-3xl rounded-md p-4 z-10 border`}>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className={`${primaryColorClass} w-12 h-12 rounded-full flex items-center justify-center text-white`}>{mail.sender[0]}</div>
            <div>
              <div className="text-lg font-semibold">{mail.subject}</div>
              <div className="text-xs text-slate-400">{mail.sender} &lt;{mail.email}&gt; • {mail.time}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toggleStar(mail.id)} className="px-2 py-1 rounded border">{mail.starred? 'Starred':'Star'}</button>
            <button onClick={()=>onReply(mail)} className="px-3 py-1 rounded bg-indigo-600 text-white">Reply</button>
            <button onClick={()=>onForward(mail)} className="px-3 py-1 rounded border">Forward</button>
            <button onClick={onClose} className="px-2 py-1 rounded border">Close</button>
          </div>
        </div>
        <div className="mt-4 whitespace-pre-line">{mail.body}</div>
      </div>
    </div>
  );
}
