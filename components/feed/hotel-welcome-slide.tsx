'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronUp } from 'lucide-react'

export type HotelWelcomePosition =
  | 'top-left' | 'top-center' | 'top-right'
  | 'middle-left' | 'middle-center' | 'middle-right'
  | 'bottom-left' | 'bottom-center' | 'bottom-right'

const POSITION_CLASSES: Record<HotelWelcomePosition, string> = {
  // This is a horizontal flex row: justify-* controls left/centre/right,
  // and items-* controls top/middle/bottom.
  'top-left': 'justify-start items-start pt-[max(2rem,env(safe-area-inset-top))]',
  'top-center': 'justify-center items-start pt-[max(2rem,env(safe-area-inset-top))]',
  'top-right': 'justify-end items-start pt-[max(2rem,env(safe-area-inset-top))]',
  'middle-left': 'justify-start items-center',
  'middle-center': 'justify-center items-center',
  'middle-right': 'justify-end items-center',
  'bottom-left': 'justify-start items-end pb-[max(5rem,env(safe-area-inset-bottom))]',
  'bottom-center': 'justify-center items-end pb-[max(5rem,env(safe-area-inset-bottom))]',
  'bottom-right': 'justify-end items-end pb-[max(5rem,env(safe-area-inset-bottom))]',
}

type Props = {
  hotelName: string
  image: string
  isActive: boolean
  position?: HotelWelcomePosition
  logo?: string
  text?: string
  displayMode?: 'logo' | 'text' | 'both'
}

export function HotelWelcomeSlide({ hotelName, image, isActive, position = 'top-right', logo, text, displayMode }: Props) {
  const isVineta = /vineta/i.test(hotelName)
  const selectedLogo = logo || (isVineta ? '/images/vineta-emblem-preview.svg' : undefined)
  const mode = displayMode || (selectedLogo ? 'logo' : 'text')
  const wordmark = text || hotelName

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
        <div className={`flex w-full flex-1 px-5 text-center ${POSITION_CLASSES[position]}`}>
          <motion.div
            initial={false}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 8 }}
            transition={{ duration: 1.3, delay: .15, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-w-full flex-col items-center gap-1"
          >
            {(mode === 'logo' || mode === 'both') && selectedLogo && (
              <div
                className="relative h-[clamp(112px,33vw,158px)] w-[clamp(112px,33vw,158px)] shrink-0"
                style={{ filter: 'drop-shadow(0 2px 13px rgba(0,0,0,.5))' }}
              >
                <Image
                  src={selectedLogo}
                  alt={`${hotelName} logo`}
                  fill
                  unoptimized={selectedLogo.startsWith('https://') || selectedLogo.startsWith('data:')}
                  sizes="158px"
                  className="object-contain"
                />
              </div>
            )}
            {(mode === 'text' || mode === 'both') && (
              <h1
                className="max-w-full break-words font-serif text-[clamp(1.4rem,5.5vw,2.2rem)] font-normal leading-tight tracking-[.1em] text-ivory"
                style={{ textShadow: '0 2px 12px rgba(0,0,0,.65)' }}
              >
                {wordmark}
              </h1>
            )}
          </motion.div>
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
