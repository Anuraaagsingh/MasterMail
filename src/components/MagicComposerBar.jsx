import React from 'react'
import { motion } from 'framer-motion'
import { Plus, Send } from 'lucide-react'

export default function MagicComposerBar({ onComposeClick, darkMode }) {
  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.24 }}>
        <div className={`flex items-center gap-3 px-4 py-2 rounded-full shadow-lg ${darkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-900'}`}>
          <button onClick={onComposeClick} className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full magic-accent flex items-center justify-center text-white"><Plus size={16} /></span>
            <span className="hidden sm:inline">Compose</span>
          </button>
          <button onClick={onComposeClick} className="ml-2 px-3 py-1 rounded-md bg-indigo-600 text-white hidden md:inline-flex items-center gap-2">
            <Send size={14} /> New
          </button>
        </div>
      </motion.div>
    </div>
  )
}
