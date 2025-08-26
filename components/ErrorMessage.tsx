'use client'

import { motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'

interface ErrorMessageProps {
  message: string
}

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-morphism rounded-2xl p-6 w-full max-w-md mx-auto text-white"
    >
      <div className="flex items-center space-x-3 mb-3">
        <AlertCircle size={24} className="text-red-400" />
        <h3 className="text-lg font-semibold">Error</h3>
      </div>
      <p className="text-white/80">{message}</p>
    </motion.div>
  )
}

export default ErrorMessage