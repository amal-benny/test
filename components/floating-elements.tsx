"use client"

import { motion } from "framer-motion"
import { Sparkles, Star, Award } from "lucide-react"

export function FloatingElements() {
  const elements = [
    { Icon: Sparkles, delay: 0, x: "10vw", y: "20vh" },
    { Icon: Star, delay: 1, x: "80vw", y: "30vh" },
    { Icon: Award, delay: 2, x: "15vw", y: "70vh" },
    { Icon: Sparkles, delay: 3, x: "85vw", y: "80vh" },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {elements.map(({ Icon, delay, x, y }, index) => (
        <motion.div
          key={index}
          className="absolute text-gold/20"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 4,
            delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 8,
            ease: "easeInOut",
          }}
        >
          <Icon size={24} />
        </motion.div>
      ))}
    </div>
  )
}
