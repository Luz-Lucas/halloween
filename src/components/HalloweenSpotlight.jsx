import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { halloweenContent } from '../data/halloweenContent'

export default function HalloweenSpotlight() {
  const spotlight = halloweenContent.spotlight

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  const colorMap = {
    pumpkin: 'from-pumpkinBright/30 to-pumpkin/20',
    blood: 'from-bloodBright/30 to-blood/20',
    cyan: 'from-cyanBright/30 to-cyan/20',
    candle: 'from-candleBright/30 to-candle/20'
  }

  const badgeColorMap = {
    pumpkin: 'bg-pumpkinBright text-void border-pumpkinBright',
    blood: 'bg-bloodBright text-bone border-blood',
    cyan: 'bg-cyanBright text-void border-cyanBright',
    candle: 'bg-candleBright text-void border-candleBright'
  }

  const imageMap = [
    `${import.meta.env.BASE_URL}content/0e52333a605206cc1b5c1e69a380c9bb.jpg`,
    `${import.meta.env.BASE_URL}content/304eb7fbedb113425d5db003a01bac0d.jpg`,
    `${import.meta.env.BASE_URL}content/310fcf0eea4d0698bdbad17157d3bad3.jpg`,
    `${import.meta.env.BASE_URL}content/45ab96a1a1c38ed3a6ee6c7eefbfb56e.jpg`
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-b from-void to-black border-t-4 border-pumpkinBright">
      {/* Background atmosphere - VIVID */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ opacity: [0.1, 0.25, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 right-0 w-96 h-96 bg-toxicBright/30 rounded-full filter blur-3xl"
        ></motion.div>
        <motion.div
          animate={{ opacity: [0.08, 0.2, 0.08] }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
          className="absolute bottom-20 left-0 w-96 h-96 bg-pumpkinBright/20 rounded-full filter blur-3xl"
        ></motion.div>
      </div>

      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 text-center sm:text-left"
        >
          <h2 className="section-title text-4xl sm:text-5xl lg:text-6xl text-pumpkinBright mb-3">
            HALLOWEEN SPOTLIGHT
          </h2>
          <p className="meta-text text-base text-candleBright">🎃 Cursed premieres await 🎃</p>
        </motion.div>

        {/* Card grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {spotlight.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ scale: 1.08, rotate: -1 }}
              className="group"
            >
              <div className={`framed-section bg-gradient-to-br ${colorMap[item.color]} p-6 h-full flex flex-col justify-between cursor-pointer hover:shadow-cinematic transition-all duration-500 border-4 ${badgeColorMap[item.color].split(' ')[2]}`}>
                {/* Image area */}
                <div className="relative h-40 sm:h-48 rounded-lg overflow-hidden mb-4 border-3 border-black">
                  <img 
                    src={imageMap[idx] || `${import.meta.env.BASE_URL}content/0e52333a605206cc1b5c1e69a380c9bb.jpg`}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40"></div>
                </div>

                {/* Top content */}
                <div>
                  {/* Badge */}
                  <div className="mb-4">
                    <span className={`badge ${badgeColorMap[item.color]} text-xs`}>
                      {item.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-display font-black uppercase tracking-tight mb-2 text-pumpkinBright group-hover:text-candleBright transition-colors text-shadow">
                    {item.title}
                  </h3>

                  {/* Type */}
                  <p className="meta-text text-xs mb-3 text-candleBright">{item.type}</p>

                  {/* Description */}
                  <p className="description-text text-xs sm:text-sm line-clamp-3">
                    {item.description}
                  </p>
                </div>

                {/* Bottom - metadata and button */}
                <div className="mt-6 pt-4 border-t-2 border-black flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="meta-text text-xs text-candleBright">{item.year}</p>
                    <p className="meta-text text-xs text-candleBright">{item.episodes}</p>
                  </div>
                  <button className={`p-2 ${badgeColorMap[item.color].split(' ')[0]} ${badgeColorMap[item.color].split(' ')[1]} rounded-lg hover:shadow-glow-pumpkin transition-all border-2 border-black transform hover:scale-110`}>
                    <Play className="w-5 h-5 fill-current" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
