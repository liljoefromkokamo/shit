'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'

const JosephusCosmos = dynamic(
  () => import('@/components/JosephusCosmos'),
  { ssr: false }
)

export default function Home() {
  return (
    <main className="relative min-h-screen p-8 md:p-16 bg-gradient-to-br from-obsidian via-nebula to-obsidian">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        <h1 className="font-serif text-6xl md:text-8xl text-solargold mb-4">
          Josēphus
        </h1>
        <p className="font-sans text-xl text-white/70 tracking-widest uppercase">
          Soul Base 44: Bridging Ancient Stars & The Future
        </p>
      </motion.header>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 2 }}
        className="mt-12"
      >
        <JosephusCosmos />
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1.5 }}
        className="mt-12 max-w-2xl"
      >
        <h2 className="font-serif text-3xl text-solargold mb-4">
          The Creation Engine
        </h2>
        <p className="text-white/80 leading-relaxed mb-6">
          Your birth chart is not just data; it is wearable destiny. Enter your
          coordinates below to generate your unique soul aesthetic, and imprint
          it upon physical artifacts.
        </p>
        <button className="px-8 py-4 bg-solargold text-obsidian font-bold uppercase tracking-wider rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl">
          Enter the Studio
        </button>
      </motion.div>
    </main>
  )
}