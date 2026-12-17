
'use client'

import { motion } from 'framer-motion'
import { ChevronUp } from 'lucide-react'
import { intro } from '@/lib/places'
import { SlideShell } from './slide-shell'

const ease = [.22, 1, .36, 1] as const

export function TitleSlide({
  isActive,
  count,
  hotelName,
}: {
  isActive: boolean
  count: number
  hotelName?: string
}) {
  return (
    <SlideShell
      image={intro.image}
      alt="A Mediterranean infinity pool at dusk"
      isActive={isActive}
      priority
      label="Welcome"
      centered
    >
      <div className={`flex flex-1 flex-col items-center justify-center px-8 text-center ${hotelName ? "relative -top-[min(7dvh,3.5rem)]" : ""}`}>
        <motion.p
          initial={false}
          animate={
            isActive
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 12 }
          }
          transition={{ duration: 1, delay: .2, ease }}
          className={`text-[10px] font-medium uppercase text-champagne ${hotelName ? "tracking-[0.3em]" : "tracking-[0.42em]"}`}
        >
          {hotelName ? 'Curated with the concierge at' : intro.eyebrow}
        </motion.p>

        {hotelName && (
          <motion.h2
            initial={false}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 1, delay: .2, ease }}
            className="mt-4 text-balance font-serif text-2xl font-light uppercase tracking-[0.12em] text-ivory"
          >
            {hotelName}
          </motion.h2>
        )}

        <h1 className="mt-6 whitespace-nowrap font-serif text-[3.25rem] font-light leading-none text-ivory">
          <motion.span
            className="block pl-[0.3em] tracking-[0.3em]"
            initial={{
              opacity: 0,
              letterSpacing: '.6em',
              filter: 'blur(10px)',
            }}
            animate={
              isActive
                ? {
                    opacity: 1,
                    letterSpacing: '.3em',
                    filter: 'blur(0px)',
                  }
                : {
                    opacity: 0,
                    letterSpacing: '.6em',
                    filter: 'blur(10px)',
                  }
            }
            transition={{ duration: 1.6, delay: .3, ease }}
          >
            {intro.title}
          </motion.span>
        </h1>

        <motion.span
          aria-hidden="true"
          className="mt-8 block h-px w-16 origin-center bg-champagne/70"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isActive ? 1 : 0 }}
          transition={{ duration: 1.2, delay: .9, ease }}
        />

        <motion.p
          initial={false}
          animate={
            isActive
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 12 }
          }
          transition={{ duration: 1, delay: 1.1, ease }}
          className="mt-8 max-w-[26ch] text-balance font-serif text-xl font-light italic leading-snug text-ivory/85"
        >
          {intro.tagline}
        </motion.p>
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="flex flex-col items-center gap-3 pb-[max(2.5rem,env(safe-area-inset-bottom))]"
      >
        <motion.span
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-xl"
          aria-hidden="true"
        >
          <ChevronUp className="size-4 stroke-[1.5] text-champagne" />
        </motion.span>

        <span className="text-[10px] uppercase tracking-[0.36em] text-ivory/70">
          {`Swipe to discover ${count} places`}
        </span>
      </motion.div>
    </SlideShell>
  )
}
