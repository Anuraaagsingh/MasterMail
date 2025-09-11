import React, { useState, useEffect } from 'react';
import Topbar from './components/Topbar';
import Sidebar from './components/Sidebar';
import MagicAnimatedList from './components/MagicAnimatedList';
import MagicDialog from './components/MagicDialog';
import MagicComposerBar from './components/MagicComposerBar';
import Composer from './components/Composer';
import ShortcutsModal from './components/ShortcutsModal';
import { db } from './db';
import { isAfter, parseISO } from 'date-fns';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  useEffect(() => {
    const s = localStorage.getItem('mm:theme');
    if (s) setDarkMode(s === 'dark');
  }, []);
  useEffect(() => {
    localStorage.setItem('mm:theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const accounts = [
    { id: 1, name: 'Anurag Singh', email: 'anurag@example.com' },
    { id: 2, name: 'Work (Anurag)', email: 'anurag@work.com' }
  ];
  const [selectedAccount, setSelectedAccount] = useState(1);
  const colorClasses = ['#7c3aed', '#10b981', '#ef4444', '#ec4899', '#f59e0b', '#06b6d4'];
  useEffect(() => {
    const color = colorClasses[(selectedAccount - 1) % colorClasses.length];
    document.documentElement.style.setProperty('--mm-primary', color);
  }, [selectedAccount]);

  const initialEmails = Array.from({ length: 8 }).map((_, i) => ({
    id: i + 1,
    sender: ['Google Pay', 'Flipkart', 'Rajat', 'DripD'][i % 4],
    email: ['a@pay.com', 'hello@flip.com', 'raj@f.com', 'news@dripd.in'][i % 4],
    subject: `Placeholder ${i + 1}`,
    body: `Body ${i + 1}`,
    time: ['Now', '1h', '3h', 'Yesterday'][i % 4],
    unread: i % 2 === 0,
    tags: i % 3 === 0 ? ['Banking'] : [],
    starred: i % 5 === 0,
    scheduledAt: null,
    reminderAt: null
  }));

  const [emails, setEmails] = useState(initialEmails);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [tags, setTags] = useState(['Banking', 'Promotions', 'Subscriptions']);
  const [activeTag, setActiveTag] = useState(null);
  const [vipList, setVipList] = useState([]);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    (async () => {
      const t = await db.templates.toArray();
      if (t.length) setTemplates(t);
      const saved = await db.emails.toArray();
      if (saved && saved.length) setEmails(saved);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      await db.transaction('rw', db.emails, async () => {
        await db.emails.clear();
        if (emails && emails.length) await db.emails.bulkAdd(emails);
      });
    })();
  }, [emails]);

  useEffect(() => {
    const id = setInterval(() => processSchedules(), 15000);
    processSchedules();
    return () => clearInterval(id);
  }, [emails]);

  function processSchedules() {
    const now = new Date();
    const toSend = emails.filter(e => e.scheduledAt && isAfter(now, parseISO(e.scheduledAt)));
    if (toSend.length) {
      setEmails(prev => prev.map(e => (toSend.find(s => s.id === e.id) ? { ...e, scheduledAt: null, time: 'Now' } : e)));
    }
    const toRemind = emails.filter(e => e.reminderAt && isAfter(now, parseISO(e.reminderAt)));
    if (toRemind.length) {
      toRemind.forEach(r => alert('Reminder: ' + r.subject));
      setEmails(prev => prev.map(e => (toRemind.find(s => s.id === e.id) ? { ...e, reminderAt: null } : e)));
    }
  }

  function openMail(id) {
    setOpenId(id);
    setDialogOpen(true);
    setEmails(p => p.map(m => (m.id === id ? { ...m, unread: false } : m)));
  }
  function closeMail() {
    setDialogOpen(false);
    setOpenId(null);
  }

  const filtered = emails.filter(e => {
    if (activeTag) return e.tags?.includes(activeTag);
    if (!query) return true;
    const q = query.toLowerCase();
    return e.sender.toLowerCase().includes(q) || e.subject.toLowerCase().includes(q) || e.body.toLowerCase().includes(q);
  });

  function toggleStar(id) {
    setEmails(p => p.map(m => (m.id === id ? { ...m, starred: !m.starred } : m)));
  }
  function sendCompose(obj) {
    const newEmail = {
      id: emails.length + 1,
      sender: accounts.find(a => a.id === selectedAccount).name,
      email: obj.to || 'x@y.com',
      subject: obj.subject || '(no subject)',
      body: obj.body || '',
      time: 'Now',
      unread: false,
      tags: [],
      starred: false,
      scheduledAt: obj.sendLater || null,
      reminderAt: null
    };
    setEmails(p => [newEmail, ...p]);
    setComposerOpen(false);
  }
  function saveTemplate(name, body) {
    setTemplates(t => [...t, { id: Date.now(), name, body }]);
  }
  function scheduleSend(id, datetime) {
    setEmails(prev => prev.map(e => (e.id === id ? { ...e, scheduledAt: datetime } : e)));
  }
  function addReminder(id, days) {
    const when = new Date();
    when.setDate(when.getDate() + Number(days));
    setEmails(prev => prev.map(e => (e.id === id ? { ...e, reminderAt: when.toISOString() } : e)));
    alert('Reminder set');
  }
  function addTag(t) {
    setTags(s => (s.includes(t) ? s : [...s, t]));
    setActiveTag(t);
  }
  function toggleVIP(sender) {
    setVipList(v => (v.includes(sender) ? v : [...v, sender]));
    alert('Added to VIP');
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className={darkMode ? 'min-h-screen bg-slate-900 text-white' : 'min-h-screen bg-slate-50 text-slate-900'}>
        <Topbar query={query} setQuery={setQuery} onCompose={() => setComposerOpen(true)} tags={tags} activeTag={activeTag} setActiveTag={setActiveTag} addTag={addTag} goHome={() => { setActiveTag(null); setQuery(''); }} darkMode={darkMode} toggleTheme={() => setDarkMode(s => !s)} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <Sidebar accounts={accounts} selectedAccount={selectedAccount} setSelectedAccount={setSelectedAccount} onAddAccount={() => {}} collapsed={collapsed} setCollapsed={setCollapsed} darkMode={darkMode} vipList={vipList} toggleVIP={toggleVIP} />
            <main className="md:col-span-9 lg:col-span-10">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border" />
                    <button className="px-3 py-1 text-sm rounded border hover:bg-slate-100/5">Archive</button>
                    <button className="px-3 py-1 text-sm rounded border hover:bg-slate-100/5">Snooze</button>
                    <button className="px-3 py-1 text-sm rounded border hover:bg-slate-100/5">Tag</button>
                  </div>
                  <div className="text-sm text-slate-400">{emails.length} messages</div>
                </div>

                <div>
                  <MagicAnimatedList
                    items={filtered}
                    renderItem={(m) => (
                      <div className={`cursor-pointer flex items-start gap-4 p-4 rounded-md ${m.unread ? (darkMode ? 'bg-slate-800/40' : 'bg-slate-50') : ''}`} onClick={() => openMail(m.id)}>
                        <div className="flex-shrink-0 w-11 h-11 rounded-full bg-indigo-100 dark:bg-indigo-700 flex items-center justify-center text-indigo-700 font-medium overflow-hidden">{m.sender[0]}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-4">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 text-sm">
                                <div className="font-medium truncate">{m.sender}</div>
                                {m.tags?.length > 0 && <div className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">{m.tags.join(', ')}</div>}
                              </div>
                              <div className="mt-1 text-sm text-slate-600 truncate">{m.subject}</div>
                            </div>
                            <div className="shrink-0 text-right text-sm text-slate-400 flex flex-col items-end gap-2">
                              <div>{m.time}</div>
                              <div className="flex items-center gap-2">
                                <button onClick={(e) => { e.stopPropagation(); toggleStar(m.id); }} className={`p-1 rounded ${m.starred ? 'bg-yellow-100' : 'hover:bg-slate-100/5'}`} title="Star">{m.starred ? '★' : '☆'}</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  />
                </div>

                <MagicComposerBar onComposeClick={() => setComposerOpen(true)} darkMode={darkMode} />

                <MagicDialog open={dialogOpen} onClose={closeMail} className={darkMode ? 'bg-slate-800 text-white border border-slate-700' : 'bg-white text-slate-900'}>
                  {(() => {
                    const mail = emails.find(e => e.id === openId);
                    if (!mail) return <div className="p-4">No message</div>;
                    return (
                      <div className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-700 flex items-center justify-center text-indigo-700 font-medium">{mail.sender[0]}</div>
                            <div>
                              <div className="text-lg font-semibold">{mail.subject}</div>
                              <div className="text-xs text-slate-400">{mail.sender} • {mail.time}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button onClick={() => toggleStar(mail.id)} className="px-3 py-1 rounded border">{mail.starred ? 'Starred' : 'Star'}</button>
                            <button onClick={() => { setComposerOpen(true); }} className="px-3 py-1 rounded bg-indigo-600 text-white">Reply</button>
                            <button onClick={closeMail} className="px-2 py-1 rounded border">Close</button>
                          </div>
                        </div>
                        <div className="mt-4 whitespace-pre-line">{mail.body}</div>

                        <div className="mt-4 flex items-center gap-2">
                          <input type="datetime-local" className="border rounded px-2 py-1" onKeyDown={() => {}} />
                          <button className="px-2 py-1 rounded bg-indigo-600 text-white">Send Later</button>
                        </div>
                      </div>
                    );
                  })()}
                </MagicDialog>

                <Composer open={composerOpen} onClose={() => setComposerOpen(false)} accounts={accounts} selectedAccount={selectedAccount} sendCompose={sendCompose} templates={templates} saveTemplate={saveTemplate} darkMode={darkMode} primaryColorClass={'bg-indigo-600'} />
                <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
