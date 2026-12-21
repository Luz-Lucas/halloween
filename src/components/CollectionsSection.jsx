import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { halloweenContent } from '../data/halloweenContent'

export default function CollectionsSection() {
  const collections = halloweenContent.collections

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  }

  const colorVariants = [
    { bg: 'bg-pumpkinBright/30 border-pumpkinBright', glow: 'shadow-glow-pumpkin' },
    { bg: 'bg-toxicBright/30 border-toxicBright', glow: 'shadow-glow-toxic' },
    { bg: 'bg-bloodBright/30 border-bloodBright', glow: 'shadow-glow-blood' },
    { bg: 'bg-cyanBright/30 border-cyanBright', glow: 'shadow-glow-cyan' },
    { bg: 'bg-candleBright/30 border-candleBright', glow: 'shadow-glow-candle' }
  ]

  const imageMap = [
    `${import.meta.env.BASE_URL}content/45ab96a1a1c38ed3a6ee6c7eefbfb56e.jpg`,
    `${import.meta.env.BASE_URL}content/abe1acba308de37e97eefde079752cf6.jpg`,
    `${import.meta.env.BASE_URL}content/d9aecc4e420de0f0abfe110106e0e436.jpg`,
    `${import.meta.env.BASE_URL}content/dcacad36f90b12cfa63a1e0e5abdcc57.jpg`,
    `${import.meta.env.BASE_URL}content/e2b4b48a5747a65b75bb101b8fbb8201.jpg`
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden border-t-4 border-toxicBright">
      {/* Background */}
      <div className="absolute inset-0 crypt-gradient"></div>
      
      {/* Atmospheric glow - VIVID */}
      <motion.div
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-bloodBright/25 rounded-full filter blur-3xl"
      ></motion.div>

      <motion.div
        animate={{ opacity: [0.08, 0.25, 0.08] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute top-20 right-0 w-80 h-80 bg-toxicBright/25 rounded-full filter blur-3xl"
      ></motion.div>

      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="section-title text-4xl sm:text-5xl lg:text-6xl text-pumpkinBright mb-3">
            CURATED COLLECTIONS
          </h2>
          <p className="meta-text text-base text-candleBright">🌙 Journey through the darkness 🌙</p>
        </motion.div>

        {/* Collections grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {collections.map((collection, idx) => {
            const variant = colorVariants[idx % colorVariants.length]
            return (
              <motion.div
                key={collection.id}
                variants={cardVariants}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className="group cursor-pointer"
              >
                <div className={`framed-section h-full p-6 flex flex-col justify-between border-4 ${variant.bg.split(' ')[1]} bg-gradient-to-br ${variant.bg.split(' ')[0]} hover:${variant.glow} transition-all duration-500 ${variant.glow}`}>
                  {/* Image preview */}
                  <div className="relative h-32 rounded-lg overflow-hidden mb-4 border-3 border-black">
                    <img 
                      src={imageMap[idx] || `${import.meta.env.BASE_URL}content/0e52333a605206cc1b5c1e69a380c9bb.jpg`}
                      alt={collection.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50"></div>
                  </div>

                  {/* Top content */}
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-black uppercase tracking-tight mb-2 text-pumpkinBright group-hover:text-candleBright transition-colors text-shadow">
                      {collection.title}
                    </h3>
                    <p className="description-text text-sm mb-4">
                      {collection.description}
                    </p>
                  </div>

                  {/* Featured titles preview */}
                  <div className="py-4 border-t-2 border-black space-y-2">
                    {collection.featured.map((title, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs">
                        <div className="w-2 h-2 bg-pumpkinBright rounded-full"></div>
                        <span className="text-bone opacity-80 truncate font-semibold">{title}</span>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="pt-4 border-t-2 border-black flex items-center justify-between mt-4">
                    <span className="meta-text text-candleBright font-black">{collection.count}</span>
                    <motion.div
                      whileHover={{ x: 6 }}
                      className="text-pumpkinBright text-2xl"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
