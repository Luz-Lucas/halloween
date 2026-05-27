import { Play, Heart, Info } from 'lucide-react'
import { useState } from 'react'

export default function CTAButtons({ variant = 'primary' }) {
  const [favorited, setFavorited] = useState(false)

  return (
    <div className="flex flex-wrap gap-3 sm:gap-4">
      <button className="premium-button-primary flex items-center gap-2 text-lg shadow-glow-pumpkin hover:shadow-glow-pumpkin">
        <Play className="w-6 h-6 fill-current" />
        <span className="font-black">PLAY NOW</span>
      </button>
      <button className="premium-button-secondary hidden sm:flex items-center gap-2 text-lg">
        <Info className="w-6 h-6" />
        <span className="font-black">WATCH TRAILER</span>
      </button>
      <button
        onClick={() => setFavorited(!favorited)}
        className={`premium-button-tertiary flex items-center gap-2 text-lg ${favorited ? 'bg-bloodBright text-void border-bloodBright shadow-glow-blood' : ''}`}
      >
        <Heart className={`w-6 h-6 ${favorited ? 'fill-current' : ''}`} />
        <span className="font-black">{favorited ? 'ADDED' : 'ADD'}</span>
      </button>
    </div>
  )
}
