export default function FeaturedMeta({ year, rating, duration, genre }) {
  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm">
      <span className="meta-text text-candleBright font-black">{year}</span>
      <span className="w-2 h-2 bg-candleBright rounded-full opacity-70"></span>
      <span className="meta-text text-candleBright font-black">{rating}</span>
      <span className="w-2 h-2 bg-candleBright rounded-full opacity-70"></span>
      <span className="meta-text text-candleBright font-black">{duration}</span>
      <span className="w-2 h-2 bg-candleBright rounded-full opacity-70"></span>
      <span className="meta-text text-candleBright font-black">{genre}</span>
    </div>
  )
}
