import { motion } from 'framer-motion'
import FeaturedMeta from './FeaturedMeta'
import CTAButtons from './CTAButtons'
import { halloweenContent } from '../data/halloweenContent'

export default function SecondaryHero() {
  const featured = halloweenContent.secondaryFeatured

  const contentVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20 relative overflow-hidden border-t-4 border-candleBright">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-void to-black"></div>

      {/* Atmospheric elements - VIVID */}
      <motion.div
        animate={{ opacity: [0.15, 0.4, 0.15] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/2 right-0 w-96 h-96 bg-candleBright/30 rounded-full filter blur-3xl"
      ></motion.div>

      <motion.div
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        className="absolute top-1/4 left-1/4 w-80 h-80 bg-pumpkinBright/20 rounded-full filter blur-3xl"
      ></motion.div>

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Candlelit visual showcase */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="cinematic-hero h-96 sm:h-[500px] lg:h-[550px] relative">
              {/* Background with actual image */}
              <div className="absolute inset-0 bg-black rounded-3xl overflow-hidden">
                <img 
                  src={`${import.meta.env.BASE_URL}content/310fcf0eea4d0698bdbad17157d3bad3.jpg`} 
                  alt="Candlelit Horror"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent opacity-30"></div>
              </div>

              {/* Glow effect - VIVID */}
              <motion.div
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 rounded-3xl shadow-glow-candle pointer-events-none"
              ></motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={contentVariants}
            className="order-1 lg:order-2 space-y-6 sm:space-y-8"
          >
            {/* Badge */}
            <div className="inline-block">
              <span className="badge-tertiary text-lg">
                {featured.status}
              </span>
            </div>

            {/* Title */}
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black uppercase tracking-tighter text-candleBright leading-none text-shadow-lg">
                {featured.title}
              </h2>
              <p className="text-lg sm:text-2xl text-pumpkinBright font-display font-black mt-4 uppercase tracking-wider">
                {featured.subtitle}
              </p>
            </div>

            {/* Metadata */}
            <FeaturedMeta
              year={featured.year}
              rating={featured.rating}
              duration={featured.duration}
              genre={featured.genre}
            />

            {/* Description */}
            <p className="description-text max-w-xl text-sm sm:text-base leading-relaxed">
              {featured.description}
            </p>

            {/* Badges list */}
            <div className="flex flex-wrap gap-2">
              {featured.badges.map((badge, idx) => (
                <span key={idx} className="badge-tertiary text-xs">
                  {badge}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div>
              <CTAButtons />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
