'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'

const JosephusCosmos = dynamic(
  () => import('@/components/JosephusCosmos'),
  { ssr: false, loading: () => <div className="h-[80vh] bg-nebula animate-pulse rounded-3xl" /> }
)

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-obsidian via-nebula to-obsidian overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-solargold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-solargold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header Section */}
        <motion.header
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="pt-12 md:pt-20 px-6 md:px-16 text-center"
        >
          <motion.h1
            className="font-serif text-6xl md:text-8xl lg:text-9xl text-solargold mb-2 drop-shadow-lg tracking-tight"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            Josēphus
          </motion.h1>
          <motion.p
            className="font-sans text-lg md:text-2xl text-white/60 tracking-widest uppercase font-light mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Soul Base 44
          </motion.p>
          <motion.div
            className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-solargold to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          />
        </motion.header>

        {/* Main Content */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-12 md:mt-16 px-6 md:px-16 pb-20"
        >
          {/* 3D Visualization */}
          <motion.div variants={itemVariants} className="mb-16 md:mb-24">
            <JosephusCosmos />
          </motion.div>

          {/* Description Section */}
          <motion.div
            variants={itemVariants}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-solargold mb-6 leading-tight">
              The Creation Engine
            </h2>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-8 font-light">
              Your birth chart is not just data—it is wearable destiny. Enter your astrological coordinates
              to generate your unique soul aesthetic, then imprint it upon physical artifacts that carry
              your cosmic essence.
            </p>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            variants={itemVariants}
            className="max-w-2xl mx-auto flex flex-col md:flex-row gap-6 justify-center items-center"
          >
            <button
              onClick={() => setIsModalOpen(true)}
              className="group px-10 md:px-12 py-4 md:py-5 bg-gradient-to-r from-solargold to-yellow-400 text-obsidian font-bold uppercase tracking-wider rounded-full hover:shadow-2xl hover:shadow-solargold/50 transition-all duration-300 text-lg transform hover:scale-105 active:scale-95"
            >
              <span className="flex items-center gap-2">
                Enter the Studio
                <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </button>
            <a
              href="#info"
              className="px-10 md:px-12 py-4 md:py-5 border-2 border-solargold/50 text-solargold font-bold uppercase tracking-wider rounded-full hover:border-solargold hover:bg-solargold/10 transition-all duration-300 text-lg"
            >
              Learn More
            </a>
          </motion.div>
        </motion.section>

        {/* Info Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          id="info"
          className="px-6 md:px-16 py-20 md:py-32 border-t border-solargold/20"
        >
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
            {[
              {
                title: '3D Birth Chart',
                description: 'Interactive cosmic visualization of your astrological birth moment',
                icon: '🌌',
              },
              {
                title: 'Custom Merchandise',
                description: 'Transform your soul data into beautiful, wearable art',
                icon: '✨',
              },
              {
                title: 'Cosmic Connection',
                description: 'Connect with the universe through personalized celestial design',
                icon: '🌟',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="text-center p-6 rounded-xl border border-solargold/20 hover:border-solargold/50 hover:bg-solargold/5 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-serif text-2xl text-solargold mb-3">{feature.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gradient-to-br from-nebula to-obsidian rounded-2xl p-8 md:p-12 max-w-md w-full border border-solargold/30 shadow-2xl shadow-solargold/20"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-3xl text-solargold mb-4">Coming Soon</h3>
            <p className="text-white/70 mb-8 leading-relaxed">
              The studio is being aligned with the cosmos. Enter your birth details when we launch to generate
              your unique soul aesthetic.
            </p>
            <button
              onClick={() => setIsModalOpen(false)}
              className="w-full px-6 py-3 bg-solargold text-obsidian font-bold rounded-lg hover:bg-yellow-300 transition-all duration-300"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </main>
  )
}
