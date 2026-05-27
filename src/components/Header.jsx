import { Search, Menu, User } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [searchActive, setSearchActive] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b-3 border-pumpkinBright">
      <div className="header-container">
        <nav className="flex items-center justify-between py-4 sm:py-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-3xl sm:text-4xl font-display font-black tracking-tighter">
              <span className="text-4xl sm:text-5xl">🎃</span>
              <span className="text-pumpkinBright ml-2 text-shadow">HALLOWEEN</span>
            </div>
          </div>

          {/* Navigation Links - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="meta-text text-pumpkinBright hover:text-candleBright font-black text-xs sm:text-sm">
              BROWSE
            </a>
            <a href="#" className="meta-text text-pumpkinBright hover:text-candleBright font-black text-xs sm:text-sm">
              NEW & HOT
            </a>
            <a href="#" className="meta-text text-pumpkinBright hover:text-candleBright font-black text-xs sm:text-sm">
              COLLECTIONS
            </a>
          </div>

          {/* Right side controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search */}
            <div className="relative flex items-center">
              {searchActive && (
                <input
                  type="text"
                  placeholder="Search titles..."
                  className="absolute right-10 top-1/2 -translate-y-1/2 w-48 px-3 py-2 bg-void2 border-2 border-pumpkinBright rounded text-bone placeholder-mist focus:outline-none focus:border-candleBright focus:shadow-glow-pumpkin"
                  autoFocus
                  onBlur={() => setSearchActive(false)}
                />
              )}
              <button
                onClick={() => setSearchActive(!searchActive)}
                className="p-2 hover:bg-pumpkinBright/20 rounded transition-colors border-2 border-transparent hover:border-pumpkinBright"
                aria-label="Search"
              >
                <Search className="w-5 h-5 text-pumpkinBright hover:text-candleBright transition-colors" />
              </button>
            </div>

            {/* Menu */}
            <button className="p-2 hover:bg-pumpkinBright/20 rounded transition-colors border-2 border-transparent hover:border-pumpkinBright md:hidden" aria-label="Menu">
              <Menu className="w-5 h-5 text-pumpkinBright hover:text-candleBright transition-colors" />
            </button>

            {/* Profile */}
            <button className="p-2 hover:bg-pumpkinBright/20 rounded transition-colors border-2 border-transparent hover:border-pumpkinBright" aria-label="Profile">
              <User className="w-5 h-5 text-pumpkinBright hover:text-candleBright transition-colors" />
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
