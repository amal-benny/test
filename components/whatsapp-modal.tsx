"use client"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"

interface WhatsAppModalProps {
  isOpen: boolean
  onClose: () => void
}

export function WhatsAppModal({ isOpen, onClose }: WhatsAppModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-card p-8 rounded-lg max-w-md mx-4 glow-border relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              className="absolute top-4 right-4 text-warm-white hover:text-gold"
              variant="ghost"
              size="icon"
              onClick={onClose}
            >
              &times;
            </Button>
            <h3 className="text-2xl font-serif text-gold mb-6 text-center">Contact Us</h3>
            <p className="text-warm-white mb-6 text-center">Where would you like to contact?</p>
            <div className="space-y-4">
              <Button
                className="w-full bg-green-500 hover:bg-green-600 text-white"
                onClick={() => window.open("https://wa.me/971501234567", "_blank")}
              >
                <MapPin className="mr-2" size={16} />
                Dubai Store
              </Button>
              <Button
                className="w-full bg-green-500 hover:bg-green-600 text-white"
                onClick={() => window.open("https://wa.me/971507654321", "_blank")}
              >
                <MapPin className="mr-2" size={16} />
                Sharjah Store
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
