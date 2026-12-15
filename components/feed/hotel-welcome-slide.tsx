'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronUp } from 'lucide-react'

export type HotelWelcomePosition =
  | 'top-left' | 'top-center' | 'top-right'
  | 'middle-left' | 'middle-center' | 'middle-right'
  | 'bottom-left' | 'bottom-center' | 'bottom-right'

type Props = {
  hotelName: string
  image: string
  isActive: boolean
  position?: HotelWelcomePosition
  logo?: string
  text?: string
  displayMode?: 'logo' | 'text' | 'both'
}

export function HotelWelcomeSlide({ hotelName, image, isActive }: Props) {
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
          alt={`Welcome artwork for ${hotelName}`}
          fill
          priority
          unoptimized={image.startsWith('https://') || image.startsWith('data:')}
          sizes="(max-width:640px) 100vw,480px"
          className="object-cover"
        />
      </motion.div>

      <div className="relative z-10 flex h-full flex-col items-center justify-end">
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
