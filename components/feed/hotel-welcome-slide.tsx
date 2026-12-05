'use client'

import { motion } from 'framer-motion'
import { ChevronUp } from 'lucide-react'
import { SlideShell } from './slide-shell'

type Props = {
  hotelName: string
  image: string
  isActive: boolean
}

export function HotelWelcomeSlide({ hotelName, image, isActive }: Props) {
  return (
    <SlideShell
      image={image}
      alt={`Welcome to ${hotelName}`}
      isActive={isActive}
      priority
      label={`Welcome to ${hotelName}`}
      centered
    >
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={false}
          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 12 }}
          transition={{ duration: 1.3, delay: .2 }}
          className="max-w-full font-serif text-[clamp(3.25rem,12vw,6rem)] font-light leading-none tracking-[.035em] text-ivory"
          style={{ textShadow: '0 2px 22px rgba(0,0,0,.72)' }}
        >
          {hotelName}
        </motion.h1>
      </div>
      <motion.div
        initial={false}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: .9, delay: .8 }}
        className="flex items-center justify-center pb-[max(2.5rem,env(safe-area-inset-bottom))]"
      >
        <motion.span
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/20 backdrop-blur-md"
          aria-hidden="true"
        >
          <ChevronUp className="size-4 stroke-[1.5] text-champagne" />
        </motion.span>
      </motion.div>
    </SlideShell>
  )
}
