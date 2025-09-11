import React from 'react';
export default function ComposerModal({ open, mode, mail, onClose, send }) {
  const [body, setBody] = React.useState('');
  React.useEffect(()=>{ if(open) setBody(mode==='reply'? `\n\nOn ${mail.time} ${mail.sender}:\n${mail.body}` : `\n\n---------- Forwarded message ----------\nFrom: ${mail.sender} <${mail.email}>\nSubject: ${mail.subject}\n\n${mail.body}`); }, [open, mode, mail]);
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative w-full max-w-2xl rounded-md p-4 bg-white text-slate-900 z-10 border">
        <div className="flex items-center justify-between mb-2">
          <div className="font-medium">{mode==='reply'? 'Reply':'Forward'}</div>
          <button onClick={onClose} className="px-2 py-1 rounded border">Close</button>
        </div>
        <textarea value={body} onChange={(e)=>setBody(e.target.value)} className="w-full h-48 border rounded p-2" />
        <div className="mt-2 flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 rounded border">Cancel</button>
          <button onClick={()=>{ send(body); onClose(); }} className="px-3 py-1 rounded bg-indigo-600 text-white">Send</button>
        </div>
      </div>
    </div>
  );
}
