import { motion } from 'framer-motion'
import { Instagram, Twitter, Facebook } from 'lucide-react'
import { halloweenContent } from '../data/halloweenContent'

export default function Footer() {
  const footer = halloweenContent.footer

  const socialIcons = {
    instagram: Instagram,
    twitter: Twitter,
    facebook: Facebook
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <footer className="relative overflow-hidden bg-coal border-t-4 border-pumpkinBright">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-void to-black"></div>

      {/* Festive glow - VIVID */}
      <motion.div
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-pumpkinBright/25 rounded-full filter blur-3xl"
      ></motion.div>

      <div className="section-container relative z-10 py-12 sm:py-16 lg:py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="space-y-12"
        >
          {/* Festive message */}
          <motion.div variants={itemVariants} className="text-center">
            <p className="text-xl sm:text-2xl font-display font-black text-pumpkinBright uppercase tracking-wider">
              {footer.festive}
            </p>
          </motion.div>

          {/* Main content grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Brand section */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-3xl font-display font-black uppercase tracking-tight text-pumpkinBright text-shadow">
                HALLOWEEN
              </h3>
              <p className="text-candleBright font-black uppercase text-sm tracking-wider">
                {footer.brandLine}
              </p>
              <p className="text-bone opacity-80 italic text-shadow">
                "{footer.tagline}"
              </p>
            </motion.div>

            {/* Navigation links */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h4 className="text-bone font-display font-black uppercase tracking-wider mb-4 text-shadow">
                Explore
              </h4>
              {footer.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="block text-candleBright hover:text-pumpkinBright hover:text-shadow transition-all text-sm font-bold"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>

            {/* Social icons */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h4 className="text-bone font-display font-black uppercase tracking-wider text-shadow">
                Follow
              </h4>
              <div className="flex gap-4">
                {footer.social.map((social, idx) => {
                  const Icon = socialIcons[social.icon]
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      className="p-3 bg-pumpkinBright hover:bg-candleBright text-void rounded-lg transition-all duration-300 border-2 border-black shadow-glow-pumpkin hover:shadow-glow-candle transform hover:scale-110"
                      aria-label={social.icon}
                    >
                      <Icon className="w-5 h-5 font-bold" />
                    </a>
                  )
                })}
              </div>
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div
            variants={itemVariants}
            className="h-1 bg-gradient-to-r from-pumpkinBright via-candleBright to-pumpkinBright"
          ></motion.div>

          {/* Bottom section */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-bone opacity-80"
          >
            <p className="font-bold">{footer.legal}</p>
            <div className="flex gap-4 font-bold">
              <a href="#" className="hover:text-pumpkinBright transition-colors">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-pumpkinBright transition-colors">
                Terms of Service
              </a>
              <span>•</span>
              <a href="#" className="hover:text-pumpkinBright transition-colors">
                Contact
              </a>
            </div>
          </motion.div>

          {/* Decorative element */}
          <motion.div
            variants={itemVariants}
            className="text-center text-pumpkinBright opacity-60 text-2xl mt-6 font-black"
          >
            <p>🎃 🕷️ 👻 🕯️ 🌙 🕷️ 🎃</p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}
