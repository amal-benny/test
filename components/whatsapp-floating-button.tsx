"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { WhatsAppModal } from "./whatsapp-modal"

export function WhatsAppFloatingButton() {
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false)

  return (
    <>
      <motion.button
        className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover-glow"
        onClick={() => setIsWhatsAppModalOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle size={24} />
      </motion.button>
      <WhatsAppModal isOpen={isWhatsAppModalOpen} onClose={() => setIsWhatsAppModalOpen(false)} />
    </>
  )
}
