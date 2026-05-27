export default function RecommendationCard({ item }) {
  return (
    <div className="card-hover group cursor-pointer transform hover:scale-105 active:scale-95">
      <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-pumpkinBright/20 transition-all duration-300 border-2 border-transparent hover:border-pumpkinBright">
        {/* Thumbnail placeholder */}
        <div className="relative flex-shrink-0">
          <div className="w-12 h-16 sm:w-14 sm:h-20 bg-gradient-to-br from-pumpkinBright/30 to-bloodBright/30 rounded border-2 border-pumpkinBright overflow-hidden">
            {/* Simulated poster aesthetic */}
            <div className="w-full h-full bg-gradient-to-br from-pumpkinBright/40 to-bloodBright/40 flex items-center justify-center text-center px-1">
              <span className="text-xs font-black text-candleBright text-shadow">
                {item.title.split(' ')[0]}
              </span>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="flex-grow min-w-0">
          <h4 className="font-black text-sm text-pumpkinBright group-hover:text-candleBright transition-colors text-shadow truncate">
            {item.title}
          </h4>
          <p className="text-xs text-candleBright opacity-80 truncate font-semibold">
            {item.type}
          </p>
          <div className="flex items-center gap-2 mt-1 text-xs">
            <span className="badge-secondary text-xs font-black">TV-{item.rating}</span>
            <span className="text-candleBright opacity-70 font-bold">{item.episodes}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
