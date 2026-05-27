import RecommendationCard from './RecommendationCard'

export default function WhatsNextPanel({ items }) {
  return (
    <div className="bg-black/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border-4 border-pumpkinBright shadow-glow-pumpkin">
      <h3 className="text-lg sm:text-2xl font-display font-black uppercase tracking-wider mb-4 text-pumpkinBright text-shadow">
        WHAT'S NEXT?
      </h3>
      <div className="space-y-3">
        {items.map((item) => (
          <RecommendationCard key={item.id} item={item} />
        ))}
      </div>
      <button className="w-full mt-4 py-2 border-2 border-pumpkinBright text-pumpkinBright hover:bg-pumpkinBright hover:text-void rounded-lg transition-all duration-300 text-sm font-black transform hover:scale-105">
        VIEW MORE
      </button>
    </div>
  )
}
