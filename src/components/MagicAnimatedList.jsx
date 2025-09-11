import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function MagicAnimatedList({ items, renderItem }) {
  return (
    <div className="space-y-2">
      <AnimatePresence>
        {items.map(item => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6, scale: 0.995 }}
            layout
            transition={{ duration: 0.18 }}
            className="rounded-md"
          >
            {renderItem(item)}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
