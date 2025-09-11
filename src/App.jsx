import React, { useState, useEffect } from 'react';
import Topbar from './components/Topbar';
import Sidebar from './components/Sidebar';
import MailList from './components/MailList';
import MailView from './components/MailView';
import Composer from './components/Composer';
import { db } from './db';

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [fullPageView, setFullPageView] = useState(false);

  useEffect(()=> {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('mm:theme') : null;
    if (saved) setDarkMode(saved === 'dark');
  }, []);

  useEffect(()=> {
    if (typeof window !== 'undefined') localStorage.setItem('mm:theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const colorClasses = [
    { bg: 'bg-indigo-600', className: 'bg-indigo-600' },
    { bg: 'bg-emerald-600', className: 'bg-emerald-600' },
    { bg: 'bg-rose-600', className: 'bg-rose-600' },
    { bg: 'bg-fuchsia-600', className: 'bg-fuchsia-600' },
    { bg: 'bg-yellow-600', className: 'bg-yellow-600' },
    { bg: 'bg-cyan-600', className: 'bg-cyan-600' },
  ];

  const initialEmails = Array.from({ length: 12 }).map((_, i) => ({
    id: i+1,
    sender: ['Google Pay','Flipkart','Rajat','DripD Updates','Twitter','Bank of India'][i%6],
    email: ['payments@google.com','hello@flipkart.com','rajat@friends.com','news@dripd.in','noreply@twitter.com','no-reply@bankofindia.co.in'][i%6],
    subject: `Placeholder subject line #${i+1} — Quick summary of the message goes here`,
    snippet: 'This is a short preview snippet of the message.',
    body: `Full placeholder email body. This is where the email content would appear when a message is opened.\n\nRegards,\nSender`,
    time: ['Now','1h','3h','Yesterday','Sep 9','Aug 30'][i%6],
    unread: i%3===0,
    tags: i%4===0 ? ['Banking'] : i%4===1 ? ['Promotions'] : [],
    starred: i%5===0
  }));

  const [emails, setEmails] = useState(initialEmails);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);

  const [composeOpen, setComposeOpen] = useState(false);
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');

  const [replyMode, setReplyMode] = useState(null);
  const [replyBody, setReplyBody] = useState('');

  const accounts = [
    { id: 1, name: 'Anurag Singh', email: 'anurag@example.com' },
    { id: 2, name: 'Work (Anurag)', email: 'anurag@work.com' }
  ];
  const [selectedAccount, setSelectedAccount] = useState(accounts[0].id);
  const [privacySettings, setPrivacySettings] = useState({
    e2e:false, telemetry:false, storeMessages:true, shareAnonymized:false
  });

  // load persisted emails once
  useEffect(()=> {
    (async ()=> {
      const items = await db.emails.toArray();
      if (items && items.length) setEmails(items);
    })();
  }, []);

  // persist emails on change (simple replace)
  useEffect(()=> {
    (async ()=> {
      await db.transaction('rw', db.emails, async ()=> {
        await db.emails.clear();
        if (emails && emails.length) await db.emails.bulkAdd(emails);
      });
    })();
  }, [emails]);

  const filtered = emails.filter(e => {
    if (!query) return true;
    const q = query.toLowerCase();
    return e.sender.toLowerCase().includes(q) || e.email.toLowerCase().includes(q) || e.subject.toLowerCase().includes(q) || e.snippet.toLowerCase().includes(q) || e.body.toLowerCase().includes(q);
  });

  const primaryColor = colorClasses[(selectedAccount-1) % colorClasses.length].className;

  function toggleStar(id) {
    setEmails(prev => prev.map(m => m.id===id ? {...m, starred: !m.starred} : m));
  }

  function openMail(id) {
    setOpenId(id);
    setReplyMode(null);
    setFullPageView(true);
    setEmails(prev => prev.map(m => m.id===id ? {...m, unread:false} : m));
  }

  function closeFullView() {
    setFullPageView(false);
    setOpenId(null);
  }

  function sendCompose(sendAsDraft=false) {
    if (!composeTo) return alert('Please enter recipient');
    const newEmail = {
      id: emails.length+1,
      sender: accounts.find(a=>a.id===selectedAccount).name,
      email: composeTo,
      subject: composeSubject||'(no subject)',
      snippet: composeBody.slice(0,120),
      body: composeBody,
      time: 'Now',
      unread:false, tags:[], starred:false
    };
    setEmails(p=>[newEmail,...p]);
    setComposeOpen(false);
    setComposeTo(''); setComposeSubject(''); setComposeBody('');
  }

  function sendReply(id,type) {
    const target = emails.find(e=>e.id===id);
    if (!target) return;
    const newEmail = {
      id: emails.length+1,
      sender: accounts.find(a=>a.id===selectedAccount).name,
      email: type==='reply' ? target.email : '',
      subject: type==='reply' ? `Re: ${target.subject}` : `Fwd: ${target.subject}`,
      snippet: replyBody.slice(0,120),
      body: replyBody, time:'Now', unread:false, tags:[], starred:false
    };
    setEmails(p=>[newEmail,...p]);
    setReplyMode(null); setReplyBody('');
    setFullPageView(false); setOpenId(null);
  }

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className={`min-h-screen ${darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
        <Topbar query={query} setQuery={setQuery} onCompose={()=>setComposeOpen(true)} darkMode={darkMode} setDarkMode={setDarkMode} primaryColorClass={primaryColor} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <Sidebar accounts={accounts} selectedAccount={selectedAccount} setSelectedAccount={setSelectedAccount} darkMode={darkMode} onAddAccount={()=>alert('Add account - placeholder')} primaryColorClass={primaryColor} privacySettings={privacySettings} setPrivacySettings={setPrivacySettings} />

            <main className="md:col-span-9 lg:col-span-10">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border" />
                    <button className="px-3 py-1 text-sm rounded border hover:bg-slate-100/5">Archive</button>
                    <button className="px-3 py-1 text-sm rounded border hover:bg-slate-100/5">Snooze</button>
                    <button className="px-3 py-1 text-sm rounded border hover:bg-slate-100/5">Tag</button>
                  </div>

                  <div className="text-sm text-slate-500">{emails.length} messages</div>
                </div>

                <MailList emails={emails} filtered={filtered} darkMode={darkMode} toggleStar={toggleStar} openMail={openMail} primaryColorClass={primaryColor} />

                {fullPageView && openId && <MailView mail={emails.find(e=>e.id===openId)} darkMode={darkMode} primaryColorClass={primaryColor} closeFullView={closeFullView} toggleStar={toggleStar} replyMode={replyMode} setReplyMode={setReplyMode} replyBody={replyBody} setReplyBody={setReplyBody} sendReply={sendReply} />}

                <Composer open={composeOpen} onClose={()=>setComposeOpen(false)} accounts={accounts} selectedAccount={selectedAccount} composeTo={composeTo} setComposeTo={setComposeTo} composeSubject={composeSubject} setComposeSubject={setComposeSubject} composeBody={composeBody} setComposeBody={setComposeBody} sendCompose={sendCompose} darkMode={darkMode} primaryColorClass={primaryColor} />
              </div>
            </main>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-30 md:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />

            <div className={`absolute left-0 top-0 bottom-0 w-72 ${darkMode ? 'bg-slate-800 border-r border-slate-700' : 'bg-white border-r border-slate-200'} p-4 overflow-auto`}>
              <div className="flex items-center mb-4">
                <button onClick={() => setMobileOpen(false)} className="p-2 rounded-md hover:bg-slate-100">✕</button>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className={`${primaryColor} text-white w-12 h-12 rounded-full flex items-center justify-center font-semibold`}>AS</div>
                <div>
                  <div className="text-sm font-medium">Anurag Singh</div>
                  <div className="text-xs text-slate-400">anurag@example.com</div>
                </div>
              </div>

              <nav className="space-y-2">
                <a className="block px-3 py-2 rounded hover:bg-slate-50">Inbox</a>
                <a className="block px-3 py-2 rounded hover:bg-slate-50">Starred</a>
                <a className="block px-3 py-2 rounded hover:bg-slate-50">Sent</a>
                <a className="block px-3 py-2 rounded hover:bg-slate-50">Drafts</a>
                <a className="block px-3 py-2 rounded hover:bg-slate-50">Snoozed</a>
              </nav>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
