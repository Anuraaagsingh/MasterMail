import React from 'react';

export default function Composer(props) {
  const { open, onClose, accounts, selectedAccount, sendCompose, templates, saveTemplate, darkMode, primaryColorClass } = props;
  const [to, setTo] = React.useState('');
  const [subject, setSubject] = React.useState('');
  const [body, setBody] = React.useState('');
  const [showTemplates, setShowTemplates] = React.useState(false);
  const [tempName, setTempName] = React.useState('');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className={darkMode ? 'relative w-full max-w-2xl rounded-md p-4 border bg-slate-800 text-white' : 'relative w-full max-w-2xl rounded-md p-4 border bg-white text-slate-900'}>
        <div className="flex items-center justify-between mb-3">
          <div className="text-lg font-medium">New Message</div>
          <button onClick={onClose} className="p-2">✕</button>
        </div>

        <div className="space-y-2">
          <div>
            <label className="text-xs">From</label>
            <div className="text-sm font-medium">{accounts.find(a => a.id === selectedAccount).name} &lt;{accounts.find(a => a.id === selectedAccount).email}&gt;</div>
          </div>

          <div>
            <label className="text-xs">To</label>
            <input value={to} onChange={(e) => setTo(e.target.value)} className="w-full rounded-md px-3 py-2 text-sm border" />
          </div>

          <div>
            <label className="text-xs">Subject</label>
            <input value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-md px-3 py-2 text-sm border" />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs">Message</label>
              <div className="flex items-center gap-2">
                <button onClick={() => setShowTemplates(s => !s)} className="px-2 py-1 rounded border">Snippets</button>
                <input type="datetime-local" id="sendLaterCompose" className="border rounded px-2 py-1" />
              </div>
            </div>

            <textarea value={body} onChange={(e) => setBody(e.target.value)} className="w-full rounded-md px-3 py-2 text-sm h-44 border" />

            {showTemplates && (
              <div className="mt-2 space-y-2">
                <div className="flex gap-2 items-center">
                  <input placeholder="Template name" value={tempName} onChange={(e) => setTempName(e.target.value)} className="border rounded px-2 py-1" />
                  <button onClick={() => { if (tempName && body) { saveTemplate(tempName, body); setTempName(''); } }} className="px-2 py-1 rounded bg-indigo-600 text-white">Save template</button>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {templates.map(t => (
                    <button key={t.id} onClick={() => setBody(b => b + '\n\n' + t.body)} className="text-left px-2 py-1 rounded border">{t.name}</button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 justify-end">
            <button onClick={() => { const dt = document.getElementById('sendLaterCompose').value; sendCompose({ to, subject, body, sendLater: dt || null }); onClose(); }} className={`${primaryColorClass} text-white px-3 py-1 rounded`}>Send</button>
            <button onClick={onClose} className="px-3 py-1 rounded border">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
