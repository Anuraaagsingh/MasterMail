import React, { useState, useEffect } from "react";

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [fullPageView, setFullPageView] = useState(false);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("mm:theme") : null;
    if (saved) setDarkMode(saved === "dark");
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("mm:theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const colorClasses = [
    { bg: "bg-indigo-600", ring: "ring-indigo-500" },
    { bg: "bg-emerald-600", ring: "ring-emerald-500" },
    { bg: "bg-rose-600", ring: "ring-rose-500" },
    { bg: "bg-fuchsia-600", ring: "ring-fuchsia-500" },
    { bg: "bg-yellow-600", ring: "ring-yellow-500" },
    { bg: "bg-cyan-600", ring: "ring-cyan-500" },
  ];

  const initialEmails = Array.from({ length: 12 }).map((_, i) => ({
    id: i + 1,
    sender: ["Google Pay", "Flipkart", "Rajat", "DripD Updates", "Twitter", "Bank of India"][i % 6],
    email: ["payments@google.com", "hello@flipkart.com", "rajat@friends.com", "news@dripd.in", "noreply@twitter.com", "no-reply@bankofindia.co.in"][i % 6],
    subject: `Placeholder subject line #${i + 1} — Quick summary of the message goes here`,
    snippet:
      "This is a short preview snippet of the message. It shows the first few words of the email body to help the user decide if they want to open it.",
    body: `Full placeholder email body. This is where the email content would appear when a message is opened. It can contain multiple paragraphs, links, and other content.

Regards,
Sender`,
    time: ["Now", "1h", "3h", "Yesterday", "Sep 9", "Aug 30"][i % 6],
    unread: i % 3 === 0,
    tags: i % 4 === 0 ? ["Banking"] : i % 4 === 1 ? ["Promotions"] : [],
    starred: i % 5 === 0,
  }));

  const [emails, setEmails] = useState(initialEmails);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null);

  const [composeOpen, setComposeOpen] = useState(false);
  const [composeTo, setComposeTo] = useState("");
  const [composeSubject, setComposeSubject] = useState("");
  const [composeBody, setComposeBody] = useState("");
  const [replyMode, setReplyMode] = useState(null);
  const [replyBody, setReplyBody] = useState("");

  const accounts = [
    { id: 1, name: "Anurag Singh", email: "anurag@example.com" },
    { id: 2, name: "Work (Anurag)", email: "anurag@work.com" },
  ];
  const [selectedAccount, setSelectedAccount] = useState(accounts[0].id);

  const [privacySettings, setPrivacySettings] = useState({
    e2e: false,
    telemetry: false,
    storeMessages: true,
    shareAnonymized: false,
  });

  const filtered = emails.filter((e) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      e.sender.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.subject.toLowerCase().includes(q) ||
      e.snippet.toLowerCase().includes(q) ||
      e.body.toLowerCase().includes(q)
    );
  });

  const primaryColor = colorClasses[(selectedAccount - 1) % colorClasses.length];

  function toggleStar(id) {
    setEmails((prev) => prev.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m)));
  }

  function openMail(id) {
    setOpenId(id);
    setReplyMode(null);
    setFullPageView(true);
    setEmails((prev) => prev.map((m) => (m.id === id ? { ...m, unread: false } : m)));
  }

  function closeFullView() {
    setFullPageView(false);
    setOpenId(null);
  }

  function sendCompose(sendAsDraft = false) {
    if (!composeTo) return alert("Please enter recipient");
    const newEmail = {
      id: emails.length + 1,
      sender: accounts.find((a) => a.id === selectedAccount).name,
      email: composeTo,
      subject: composeSubject || "(no subject)",
      snippet: composeBody.slice(0, 120),
      body: composeBody,
      time: "Now",
      unread: false,
      tags: [],
      starred: false,
    };

    setEmails((p) => [newEmail, ...p]);
    setComposeOpen(false);
    setComposeTo("");
    setComposeSubject("");
    setComposeBody("");
  }

  function sendReply(id, type) {
    const target = emails.find((e) => e.id === id);
    if (!target) return;
    const newEmail = {
      id: emails.length + 1,
      sender: accounts.find((a) => a.id === selectedAccount).name,
      email: type === "reply" ? target.email : "",
      subject: type === "reply" ? `Re: ${target.subject}` : `Fwd: ${target.subject}`,
      snippet: replyBody.slice(0, 120),
      body: replyBody,
      time: "Now",
      unread: false,
      tags: [],
      starred: false,
    };
    setEmails((p) => [newEmail, ...p]);
    setReplyMode(null);
    setReplyBody("");
    setFullPageView(false);
    setOpenId(null);
  }

  return (
    <div className={`${darkMode ? "dark" : ""}`}>
      <div className={`min-h-screen ${darkMode ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"}`}>
        <header className={`${darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"} sticky top-0 z-20 border-b`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileOpen(true)}
                  className="md:hidden p-2 rounded-md hover:bg-slate-100/5"
                  aria-label="Open menu"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                  <div className="font-semibold text-lg">MasterMail</div>
[TRUNCATED FOR BREVITY]
