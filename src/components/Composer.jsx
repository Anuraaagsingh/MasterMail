import React from 'react';

export default function Composer({ open, onClose, accounts, selectedAccount, composeTo, setComposeTo, composeSubject, setComposeSubject, composeBody, setComposeBody, sendCompose, darkMode, primaryColorClass }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className={`relative w-full max-w-2xl rounded-md p-4 ${darkMode ? 'bg-slate-800 text-slate-100' : 'bg-white text-slate-900'} border`}>
        <div className="flex items-center justify-between mb-3">
          <div className="text-lg font-medium">New Message</div>
          <button onClick={onClose} className="p-2">✕</button>
        </div>

        <div className="space-y-2">
          <div>
            <label className="text-xs">From</label>
            <div className="text-sm font-medium">{accounts.find(a=>a.id===selectedAccount).name} &lt;{accounts.find(a=>a.id===selectedAccount).email}&gt;</div>
          </div>

          <div>
            <label className="text-xs">To</label>
            <input value={composeTo} onChange={(e)=>setComposeTo(e.target.value)} className="w-full rounded-md px-3 py-2 text-sm border" />
          </div>

          <div>
            <label className="text-xs">Subject</label>
            <input value={composeSubject} onChange={(e)=>setComposeSubject(e.target.value)} className="w-full rounded-md px-3 py-2 text-sm border" />
          </div>

          <div>
            <label className="text-xs">Message</label>
            <textarea value={composeBody} onChange={(e)=>setComposeBody(e.target.value)} className="w-full rounded-md px-3 py-2 text-sm h-44 border" />
          </div>

          <div className="flex items-center gap-2 justify-end">
            <button onClick={()=>sendCompose(true)} className="px-3 py-1 rounded border">Save draft</button>
            <button onClick={()=>sendCompose(false)} className={`${primaryColorClass} text-white px-3 py-1 rounded`}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
