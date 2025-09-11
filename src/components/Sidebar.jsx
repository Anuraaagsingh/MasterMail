import React from 'react';
export default function Sidebar({ accounts, selectedAccount, setSelectedAccount, darkMode, onAddAccount, collapsed, setCollapsed, primaryColorClass, privacySettings, setPrivacySettings }) {
  const acct = accounts.find(a=>a.id===selectedAccount);
  return (
    <aside className={`${collapsed ? 'hidden' : 'block'} md:block md:col-span-3 lg:col-span-2`}>
      <div className="sticky top-20">
        <div className={`${darkMode? 'bg-slate-800 border border-slate-700' : 'bg-white border border-slate-200'} rounded-md p-3 space-y-4`}>
          <div className="flex items-center gap-3">
            <div className={`${primaryColorClass} text-white w-12 h-12 rounded-full flex items-center justify-center font-semibold`}>AS</div>
            <div className="flex-1">
              <div className={`${darkMode? 'text-white' : 'text-slate-900'} font-medium`}>{acct.name} <span className="text-sm text-slate-400">({acct.id===2? 'Work':''})</span></div>
              <div className="text-xs text-slate-400">{acct.email}</div>
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-2">Switch account</label>
            <select value={selectedAccount} onChange={(e)=>setSelectedAccount(Number(e.target.value))} className={`${darkMode? 'bg-slate-700 text-white border-slate-600':'bg-white border-slate-200'} w-full rounded-md px-3 py-2 border`}>
              {accounts.map(a=> <option key={a.id} value={a.id}>{a.name + ' — ' + a.email}</option>)}
            </select>
            <div className="mt-2"><button onClick={onAddAccount} className="text-sm underline text-indigo-500">Add account</button></div>
          </div>

          <div className="pt-3 border-t border-slate-100/60 flex items-center justify-between">
            <div className="flex-1">
              <div className="font-medium mb-2">Settings</div>
              <div className="text-sm">AI integration</div>
            </div>
            <button onClick={()=>setCollapsed(c=>!c)} className="px-2 py-1 rounded border">{collapsed? 'Show':'Hide'}</button>
          </div>

          <div className="mt-3 pt-3 border-t text-sm">
            <div className="font-medium mb-2">Privacy (placeholders)</div>
            <label className="flex items-center justify-between"><span>End-to-end encryption</span><input type="checkbox" checked={privacySettings.e2e} onChange={(e)=>setPrivacySettings(s=>({...s,e2e:e.target.checked}))} /></label>
            <label className="flex items-center justify-between"><span>Telemetry</span><input type="checkbox" checked={privacySettings.telemetry} onChange={(e)=>setPrivacySettings(s=>({...s,telemetry:e.target.checked}))} /></label>
          </div>

          <div className="mt-3 pt-3 border-t text-sm">
            <div className="font-medium mb-2">Tags</div>
            <div className="flex flex-wrap gap-2">
              <span className={`${darkMode? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'} px-2 py-1 rounded-full text-xs`}>Banking</span>
              <span className={`${darkMode? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'} px-2 py-1 rounded-full text-xs`}>Subscriptions</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
