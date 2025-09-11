import React, { useState, useEffect } from 'react';
import Topbar from './components/Topbar';
import Sidebar from './components/Sidebar';
import MailList from './components/MailList';
import MailModal from './components/MailModal';
import Composer from './components/Composer';
import ComposerModal from './components/ComposerModal';
import { db } from './db';

export default function App(){
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true); // default dark per request
  useEffect(()=>{ const s=localStorage.getItem('mm:theme'); if(s) setDarkMode(s==='dark'); },[]);
  useEffect(()=>{ localStorage.setItem('mm:theme', darkMode? 'dark':'light'); },[darkMode]);

  const [accounts, setAccounts] = useState([{id:1,name:'Anurag Singh',email:'anurag@example.com'},{id:2,name:'Work (Anurag)',email:'anurag@work.com'}]);
  const [selectedAccount, setSelectedAccount] = useState(accounts[0].id);

  const colorClasses = ['bg-indigo-600','bg-emerald-600','bg-rose-600','bg-fuchsia-600','bg-yellow-600','bg-cyan-600'];
  const primaryColor = colorClasses[(selectedAccount-1) % colorClasses.length];

  const initialEmails = Array.from({length:12}).map((_,i)=>({ id:i+1, sender:['Google Pay','Flipkart','Rajat','DripD Updates','Twitter','Bank of India'][i%6], email:['payments@google.com','hello@flipkart.com','rajat@friends.com','news@dripd.in','noreply@twitter.com','no-reply@bankofindia.co.in'][i%6], subject:`Placeholder subject line #${i+1}`, body:`Full placeholder email body for message ${i+1}.\n\nRegards, Sender`, time:['Now','1h','3h','Yesterday','Sep 9','Aug 30'][i%6], unread:i%3===0, tags: i%4===0? ['Banking']: i%4===1? ['Promotions']: [], starred: i%5===0, snippet: '' }));

  const [emails, setEmails] = useState(initialEmails);
  const [query, setQuery] = useState('');
  const [openMailId, setOpenMailId] = useState(null);
  const [mailModalOpen, setMailModalOpen] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [composerModeOpen, setComposerModeOpen] = useState({open:false,mode:null,mail:null});
  const [tags, setTags] = useState(['Banking','Promotions','Subscriptions']);
  const [activeTag, setActiveTag] = useState(null);

  const [privacySettings, setPrivacySettings] = useState({e2e:false,telemetry:false,storeMessages:true,shareAnonymized:false});

  useEffect(()=>{ (async ()=>{ const items = await db.emails.toArray(); if(items && items.length) setEmails(items); })(); },[]);
  useEffect(()=>{ (async ()=>{ await db.transaction('rw', db.emails, async ()=>{ await db.emails.clear(); if(emails && emails.length) await db.emails.bulkAdd(emails); }); })(); },[emails]);

  const filtered = emails.filter(e=>{ if(activeTag) return e.tags.includes(activeTag); if(!query) return true; const q=query.toLowerCase(); return e.sender.toLowerCase().includes(q) || e.subject.toLowerCase().includes(q) || e.body.toLowerCase().includes(q); });

  function toggleStar(id){ setEmails(prev=>prev.map(m=> m.id===id? {...m, starred: !m.starred}: m)); }
  function openMail(id){ setOpenMailId(id); setMailModalOpen(true); setEmails(prev=> prev.map(m=> m.id===id? {...m, unread:false}:m)); }
  function closeMail(){ setMailModalOpen(false); setOpenMailId(null); }

  function sendCompose(sendAsDraft=false){ /* simple add */ const acct = accounts.find(a=>a.id===selectedAccount); const newEmail={ id: emails.length+1, sender:acct.name, email: 'you@dest.com', subject:'(no subject)', body:'(sent message)', time:'Now', unread:false, tags:[], starred:false, snippet:'' }; setEmails(p=>[newEmail,...p]); setComposerOpen(false); }

  function sendReply(body){ const target = emails.find(e=>e.id===openMailId); if(!target) return; const acct=accounts.find(a=>a.id===selectedAccount); const newEmail={ id: emails.length+1, sender:acct.name, email: target.email, subject:`Re: ${target.subject}`, body, time:'Now', unread:false, tags:[], starred:false, snippet:'' }; setEmails(p=>[newEmail,...p]); }

  function addTag(t){ setTags(s=> s.includes(t)? s : [...s,t]); setActiveTag(t); }

  function onReply(mail){ setComposerModeOpen({open:true,mode:'reply',mail}); }
  function onForward(mail){ setComposerModeOpen({open:true,mode:'forward',mail}); }
  function sendComposeMode(body){ /* send reply/forward */ const mail = composerModeOpen.mail; const acct = accounts.find(a=>a.id===selectedAccount); const newEmail={ id: emails.length+1, sender:acct.name, email: composerModeOpen.mode==='reply'? mail.email : '', subject: composerModeOpen.mode==='reply'? `Re: ${mail.subject}` : `Fwd: ${mail.subject}`, body, time:'Now', unread:false, tags:[], starred:false, snippet:'' }; setEmails(p=>[newEmail,...p]); setComposerModeOpen({open:false,mode:null,mail:null}); setMailModalOpen(false); }

  function addAccount(){ const id = accounts.length+1; const name = `New Account ${id}`; const email = `new${id}@example.com`; setAccounts(a=>[...a,{id,name,email}]); setSelectedAccount(id); }

  return (
    <div className={`${darkMode? 'dark':''}`}>
      <div className={`min-h-screen ${darkMode? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
        <Topbar query={query} setQuery={setQuery} onCompose={()=>setComposerOpen(true)} darkMode={darkMode} setDarkMode={setDarkMode} tags={tags} activeTag={activeTag} setActiveTag={setActiveTag} addTag={addTag} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <Sidebar accounts={accounts} selectedAccount={selectedAccount} setSelectedAccount={setSelectedAccount} darkMode={darkMode} onAddAccount={addAccount} collapsed={collapsed} setCollapsed={setCollapsed} primaryColorClass={primaryColor} privacySettings={privacySettings} setPrivacySettings={setPrivacySettings} />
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

                <MailList filtered={filtered} darkMode={darkMode} toggleStar={toggleStar} openMail={openMail} primaryColorClass={primaryColor} />

                <Composer open={composerOpen} onClose={()=>setComposerOpen(false)} accounts={accounts} selectedAccount={selectedAccount} composeTo={''} setComposeTo={()=>{}} composeSubject={''} setComposeSubject={()=>{}} composeBody={''} setComposeBody={()=>{}} sendCompose={sendCompose} darkMode={darkMode} primaryColorClass={primaryColor} />

                {mailModalOpen && <MailModal mail={emails.find(e=>e.id===openMailId)} onClose={closeMail} darkMode={darkMode} primaryColorClass={primaryColor} toggleStar={toggleStar} onReply={onReply} onForward={onForward} />}

                <ComposerModal open={composerModeOpen.open} mode={composerModeOpen.mode} mail={composerModeOpen.mail || {}} onClose={()=>setComposerModeOpen({open:false,mode:null,mail:null})} send={sendComposeMode} />

              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
