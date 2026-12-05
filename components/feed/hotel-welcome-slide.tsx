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
      <div className="flex flex-1 flex-col items-center justify-center px-7 text-center">
        <motion.p
          initial={false}
          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 12 }}
          transition={{ duration: 1, delay: .15 }}
          className="text-[10px] font-medium uppercase tracking-[.35em] text-champagne"
        >
          A personal welcome
        </motion.p>
        <motion.h1
          initial={false}
          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 16 }}
          transition={{ duration: 1.2, delay: .3 }}
          className="mt-7 max-w-full font-serif text-[clamp(2.8rem,10vw,5.6rem)] font-light leading-[.97] tracking-[.035em] text-ivory"
          style={{ textShadow: '0 2px 18px rgba(0,0,0,.7)' }}
        >
          {hotelName}
        </motion.h1>
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: isActive ? 1 : 0 }}
          transition={{ duration: 1.1, delay: .7 }}
          className="mt-9 h-px w-16 origin-center bg-champagne"
        />
        <motion.p
          initial={false}
          animate={{ opacity: isActive ? 1 : 0 }}
          transition={{ duration: 1, delay: .9 }}
          className="mt-7 font-serif text-xl italic text-ivory/90"
        >
          Welcome. This is your private guide.
        </motion.p>
      </div>
      <motion.div
        initial={false}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: .8, delay: 1.1 }}
        className="flex flex-col items-center gap-3 pb-[max(2.5rem,env(safe-area-inset-bottom))]"
      >
        <motion.span
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/20 backdrop-blur-md"
          aria-hidden="true"
        >
          <ChevronUp className="size-4 stroke-[1.5] text-champagne" />
        </motion.span>
        <span className="text-[10px] uppercase tracking-[.3em] text-ivory/85">
          Swipe to enter
        </span>
      </motion.div>
    </SlideShell>
  )
}
