import React from 'react';

export default function MailView({ mail, darkMode, primaryColorClass, closeFullView, toggleStar, replyMode, setReplyMode, replyBody, setReplyBody, sendReply }) {
  if (!mail) return null;
  return (
    <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} mt-6 rounded-md p-4 border`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <button onClick={closeFullView} className="px-2 py-1 rounded border">Back</button>
          <div className={`${primaryColorClass} text-white w-12 h-12 rounded-full flex items-center justify-center`}>{mail.sender[0]}</div>
          <div>
            <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{mail.subject}</div>
            <div className="text-xs text-slate-400">{mail.sender} &lt;{mail.email}&gt; • {mail.time}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => toggleStar(mail.id)} className={`px-2 py-1 rounded ${mail.starred ? 'bg-yellow-100' : 'border'}`}>{mail.starred ? 'Starred' : 'Star'}</button>
          <button onClick={() => setReplyMode({type:'reply', id: mail.id})} className={`${primaryColorClass} text-white px-3 py-1 rounded`}>Reply</button>
          <button onClick={() => setReplyMode({type:'forward', id: mail.id})} className="px-3 py-1 rounded border">Forward</button>
        </div>
      </div>

      <div className={`whitespace-pre-line ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{mail.body}</div>

      {replyMode && replyMode.id === mail.id && (
        <div className={`mt-6 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'} p-3 rounded`}>
          <div className="text-sm mb-2">{replyMode.type === 'reply' ? `Replying to ${mail.sender}` : `Forwarding ${mail.subject}`}</div>
          <textarea value={replyBody} onChange={(e)=>setReplyBody(e.target.value)} className="w-full rounded-md p-2 h-32 text-sm border" placeholder="Write your reply here..."></textarea>
          <div className="flex items-center gap-2 mt-2 justify-end">
            <button onClick={()=>sendReply(mail.id, replyMode.type)} className={`${primaryColorClass} text-white px-3 py-1 rounded`}>Send</button>
            <button onClick={()=>{ setReplyMode(null); setReplyBody(''); }} className="px-3 py-1 rounded border">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
