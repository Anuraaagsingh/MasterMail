import React from 'react';

export default function Sidebar({ accounts, selectedAccount, setSelectedAccount, darkMode, onAddAccount, primaryColorClass, privacySettings, setPrivacySettings }) {
  return (
    <aside className="hidden md:block md:col-span-3 lg:col-span-2">
      <div className="sticky top-20">
        <div className={`${darkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-slate-200'} rounded-md p-3 space-y-4`}>
          <div className="flex items-center gap-3">
            <div className={`${primaryColorClass} text-white flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-semibold`}>AS</div>
            <div className="flex-1 min-w-0">
              <div className={`${darkMode ? 'text-white' : 'text-slate-900'} text-sm font-medium`}>Anurag Singh</div>
              <div className="text-xs text-slate-400">anurag@example.com</div>
            </div>
            <div>
              <button onClick={onAddAccount} className="text-sm text-indigo-500 underline">Add account</button>
            </div>
          </div>

          <label className="block text-xs text-slate-400 mb-2">Select account</label>
          <select
            value={selectedAccount}
            onChange={(e) => setSelectedAccount(Number(e.target.value))}
            className={`w-full rounded-md px-3 py-2 text-sm border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-200'}`}
          >
            {accounts.map(a => <option key={a.id} value={a.id}>{`${a.name} — ${a.email}`}</option>)}
          </select>

          <div className="pt-3 border-t border-slate-100/60">
            <button className={`w-full text-left rounded-md px-3 py-2 ${darkMode ? 'hover:bg-slate-700/50' : 'hover:bg-slate-50'}`}>Inbox</button>

            <nav className="mt-2 space-y-1 text-sm">
              <a className={`flex items-center justify-between px-3 py-2 rounded ${darkMode ? 'hover:bg-slate-700/50' : 'hover:bg-slate-50'}`}>
                <span>Starred</span><span className="text-xs text-slate-400">3</span>
              </a>
              <a className={`flex items-center justify-between px-3 py-2 rounded ${darkMode ? 'hover:bg-slate-700/50' : 'hover:bg-slate-50'}`}>
                <span>Sent</span><span className="text-xs text-slate-400">—</span>
              </a>
            </nav>

            <div className="mt-3 pt-3 border-t text-sm">
              <div className="font-medium mb-2">Settings</div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between px-3 py-2 rounded">
                  <div><div className="text-sm">AI integration</div><div className="text-xs text-slate-400">Enable LLM integrations (off by default)</div></div>
                  <input type="checkbox" />
                </div>

                <div className="pt-2">
                  <div className="text-sm font-medium">Privacy (placeholders)</div>
                  <div className="mt-2 space-y-2 text-sm">
                    <label className="flex items-center justify-between"><span>End-to-end encryption</span><input type="checkbox" checked={privacySettings.e2e} onChange={(e)=>setPrivacySettings(s=>({...s,e2e:e.target.checked}))} /></label>
                    <label className="flex items-center justify-between"><span>Telemetry</span><input type="checkbox" checked={privacySettings.telemetry} onChange={(e)=>setPrivacySettings(s=>({...s,telemetry:e.target.checked}))} /></label>
                    <label className="flex items-center justify-between"><span>Store message bodies</span><input type="checkbox" checked={privacySettings.storeMessages} onChange={(e)=>setPrivacySettings(s=>({...s,storeMessages:e.target.checked}))} /></label>
                    <label className="flex items-center justify-between"><span>Share anonymized reports</span><input type="checkbox" checked={privacySettings.shareAnonymized} onChange={(e)=>setPrivacySettings(s=>({...s,shareAnonymized:e.target.checked}))} /></label>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t text-sm">
              <div className="font-medium mb-2">Tags</div>
              <div className="flex flex-wrap gap-2">
                <span className={`${darkMode ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'} px-2 py-1 rounded-full text-xs`}>Banking</span>
                <span className={`${darkMode ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'} px-2 py-1 rounded-full text-xs`}>Subscriptions</span>
                <span className={`${darkMode ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'} px-2 py-1 rounded-full text-xs`}>Promotions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
