import React from 'react'
import { motion } from 'framer-motion'

export default function MagicDialog({ open, onClose, children, className='' }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 6 }}
        transition={{ duration: 0.18 }}
        className={`relative z-10 w-full max-w-3xl rounded-xl shadow-lg ${className}`}
      >
        {children}
      </motion.div>
    </div>
  )
}
