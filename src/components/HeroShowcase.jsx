import { motion } from 'framer-motion'
import FeaturedMeta from './FeaturedMeta'
import CTAButtons from './CTAButtons'
import WhatsNextPanel from './WhatsNextPanel'
import { halloweenContent } from '../data/halloweenContent'

export default function HeroShowcase() {
  const featured = halloweenContent.featured
  const whatsNext = halloweenContent.whatsNext

  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  return (
    <section className="relative min-h-screen flex items-center pt-24 sm:pt-32 pb-12 sm:pb-16 overflow-hidden">
      {/* Background gradients and atmosphere */}
      <div className="absolute inset-0">
        {/* Vivid comic-book gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-void via-black to-coal"></div>
        
        {/* Fog layers with vivid colors */}
        <div className="absolute inset-0 bg-gradient-to-t from-pumpkin/10 via-transparent to-transparent opacity-50"></div>
        
        {/* Animated fog overlay */}
        <motion.div
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-b from-toxicBright/5 via-transparent to-pumpkinBright/10"
        ></motion.div>

        {/* Glow accent - top right - VIVID PUMPKIN */}
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 right-0 w-96 h-96 bg-pumpkinBright/40 rounded-full filter blur-3xl"
        ></motion.div>

        {/* Glow accent - bottom left - VIVID TOXIC */}
        <motion.div
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-toxicBright/30 rounded-full filter blur-3xl"
        ></motion.div>
      </div>

      {/* Content */}
      <div className="hero-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Title and content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={titleVariants}
            className="space-y-6 sm:space-y-8"
          >
            {/* Badge */}
            <div className="inline-block">
              <span className="badge-primary animate-pulse text-lg">
                {featured.status}
              </span>
            </div>

            {/* Main title */}
            <div>
              <h1 className="hero-title text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-pumpkinBright leading-none">
                {featured.title}
              </h1>
              <p className="text-lg sm:text-2xl text-candleBright font-display font-black mt-4 uppercase tracking-wider">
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

            {/* CTA Buttons */}
            <div>
              <CTAButtons />
            </div>
          </motion.div>

          {/* Right: Visual showcase and What's Next */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Main feature visual - using actual image */}
            <div className="cinematic-hero h-96 sm:h-[500px] lg:h-[600px] relative mb-6 lg:mb-0">
              {/* Background with vivid colors and image */}
              <div className="absolute inset-0 bg-black rounded-3xl overflow-hidden">
                <img 
                  src={`${import.meta.env.BASE_URL}content/0e52333a605206cc1b5c1e69a380c9bb.jpg`} 
                  alt="Featured Horror Content"
                  className="w-full h-full object-cover"
                />
                {/* Overlay for additional effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent opacity-20"></div>
              </div>

              {/* Floating glow - VIVID */}
              <motion.div
                animate={{ opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 rounded-3xl shadow-glow-pumpkin pointer-events-none"
              ></motion.div>
            </div>

            {/* What's Next panel - overlapped positioning */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="lg:absolute lg:bottom-6 lg:right-6 lg:w-80 z-20"
            >
              <WhatsNextPanel items={whatsNext} />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-pumpkinBright opacity-80 text-xs font-black">
          <span>SCROLL</span>
          <div className="w-6 h-10 border-3 border-pumpkinBright rounded-full flex items-center justify-center">
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-pumpkinBright rounded-full"
            ></motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
