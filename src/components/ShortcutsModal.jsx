import React from 'react';

export default function ShortcutsModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative w-full max-w-md rounded-md p-4 bg-white text-slate-900 z-10 border">
        <h3 className="text-lg font-semibold mb-2">Keyboard Shortcuts</h3>
        <ul className="list-disc ml-5">
          <li><strong>j / k</strong> — Next / previous message</li>
          <li><strong>o / Enter</strong> — Open message</li>
          <li><strong>r</strong> — Reply</li>
          <li><strong>f</strong> — Forward</li>
          <li><strong>c</strong> — Compose</li>
          <li><strong>u</strong> — Archive</li>
          <li><strong>s</strong> — Star</li>
        </ul>
        <div className="mt-3 flex justify-end"><button onClick={onClose} className="px-3 py-1 rounded border">Close</button></div>
      </div>
    </div>
  );
}
