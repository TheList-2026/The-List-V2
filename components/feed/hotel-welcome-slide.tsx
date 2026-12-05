'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronUp } from 'lucide-react'

type Props = {
  hotelName: string
  image: string
  isActive: boolean
}

export function HotelWelcomeSlide({ hotelName, image, isActive }: Props) {
  const isVineta = /vineta/i.test(hotelName)
  const wordmark = hotelName.toLocaleUpperCase('en-US')

  return (
    <section
      aria-label={`Welcome to ${hotelName}`}
      className="relative h-dvh w-full snap-start snap-always overflow-hidden bg-ink"
    >
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ scale: isActive ? 1 : 1.045 }}
        transition={{ duration: 8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={image}
          alt={`The facade of ${hotelName}`}
          fill
          priority
          unoptimized={image.startsWith('https://') || image.startsWith('data:')}
          sizes="(max-width:640px) 100vw,480px"
          className="object-cover"
        />
      </motion.div>

      {/* A minimal veil to support the wordmark without hiding the architecture. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/5 to-black/45"
      />

      <div className="relative z-10 flex h-full flex-col items-center">
        <div className="flex w-full flex-1 items-start justify-center px-5 pt-[20dvh] text-center">
          {isVineta ? (
            <motion.div
              initial={false}
              animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 8 }}
              transition={{ duration: 1.3, delay: .15, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[min(82vw,380px)] w-[min(82vw,380px)] max-w-full"
              style={{ filter: 'drop-shadow(0 2px 13px rgba(0,0,0,.5))' }}
            >
              <Image src="/images/vineta-emblem-preview.svg" alt="The Vineta Hotel, Palm Beach emblem" fill sizes="380px" className="object-contain" />
            </motion.div>
          ) : (
          <motion.h1
            initial={false}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 8 }}
            transition={{ duration: 1.35, delay: .12, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-full whitespace-nowrap font-serif text-[clamp(1.8rem,7vw,2.75rem)] font-normal leading-none tracking-[.15em] text-ivory"
            style={{
              textShadow: '0 2px 12px rgba(0,0,0,.65)',
              fontVariantLigatures: 'common-ligatures',
            }}
          >
            {wordmark}
          </motion.h1>
          )}
        </div>

        <motion.div
          initial={false}
          animate={{ opacity: isActive ? .85 : 0 }}
          transition={{ duration: 1, delay: .9 }}
          className="pb-[max(2.25rem,env(safe-area-inset-bottom))]"
        >
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-9 w-9 items-center justify-center"
            aria-hidden="true"
          >
            <ChevronUp className="size-[18px] stroke-[1] text-ivory" />
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}
