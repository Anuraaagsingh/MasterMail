import React from 'react';

export default function Sidebar(props) {
  const { accounts, selectedAccount, setSelectedAccount, onAddAccount, collapsed, setCollapsed, darkMode, vipList, toggleVIP } = props;
  const acct = accounts.find(a => a.id === selectedAccount) || accounts[0];

  return (
    <aside className={collapsed ? 'hidden md:block md:col-span-3 lg:col-span-2' : 'block md:col-span-3 lg:col-span-2'}>
      <div className="sticky top-20">
        <div className={darkMode ? 'bg-slate-800 border border-slate-700 rounded-md p-3 space-y-4' : 'bg-white border border-slate-200 rounded-md p-3 space-y-4'}>
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white w-12 h-12 rounded-full flex items-center justify-center">AS</div>
            <div className="flex-1">
              <div className={darkMode ? 'text-white font-medium' : 'text-slate-900 font-medium'}>{acct.name}</div>
              <div className="text-xs text-slate-400">{acct.email}</div>
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-2">Switch account</label>
            <select value={selectedAccount} onChange={(e) => setSelectedAccount(Number(e.target.value))} className={darkMode ? 'bg-slate-700 text-white border-slate-600 w-full rounded-md px-3 py-2 border' : 'bg-white border-slate-200 w-full rounded-md px-3 py-2 border'}>
              {accounts.map(a => <option key={a.id} value={a.id}>{a.name + ' — ' + a.email}</option>)}
            </select>
            <div className="mt-2"><button onClick={onAddAccount} className="text-sm underline text-indigo-500">Add account</button></div>
          </div>

          <div className="pt-3 border-t border-slate-100/60 flex items-center justify-between">
            <div className="flex-1">
              <div className="font-medium mb-2">Settings</div>
              <div className="text-sm">AI integration</div>
            </div>
            <button onClick={() => setCollapsed(c => !c)} className="px-2 py-1 rounded border">{collapsed ? 'Show' : 'Hide'}</button>
          </div>

          <div className="mt-3 pt-3 border-t">
            <div className="font-medium mb-2">VIP</div>
            <div className="space-y-2">
              <label className="flex items-center justify-between">
                <span>Add sender to VIP</span>
                <input type="text" placeholder="sender@example.com" className="border rounded px-2 py-1" onKeyDown={(e) => { if (e.key === 'Enter') { toggleVIP(e.target.value); e.target.value = ''; } }} />
              </label>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
