import { useState } from 'react';
import { usePriceChaos } from '../../hooks/useChaos';

const RestaurantCard = ({ restaurant }) => {
  const [fav, setFav] = useState(false);
  const chaoticPrice = usePriceChaos(restaurant.price || 15.0);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all cursor-pointer relative group" id={`restaurant-card-${restaurant.id}`}>
      <div className="relative h-48 overflow-hidden">
        <img src={restaurant.img} alt={restaurant.name} className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105" />
        <div
          className={`absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-sm cursor-pointer transition-colors ${fav ? 'bg-orange-500 text-white' : 'hover:bg-orange-500 hover:text-white'}`}
          onClick={(e) => { e.stopPropagation(); setFav(!fav); }}
          id={`fav-btn-${restaurant.id}`}
        >
          {fav ? '❤️' : '🤍'}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-base font-bold mb-2 text-gray-900">{restaurant.name}</h3>
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="text-orange-500 font-semibold">⭐ {restaurant.rating}</span>
          <span>🕐 {restaurant.deliveryTime}</span>
          <span className="text-red-500 font-bold transition-colors">💰 ₹{chaoticPrice.toFixed(0)}</span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {restaurant.tags?.map((tag, i) => (
            <span key={i} className="bg-gray-100 px-2 py-1 rounded-full text-[10px] text-gray-500 font-medium">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const PopularNearYou = ({ restaurants }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedRestaurants = showAll ? restaurants : restaurants.slice(0, 6);

  return (
    <section className="px-6 md:px-12 py-12 max-w-7xl mx-auto" id="popular-section">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Popular Near You</h2>
        <button 
          className="text-orange-500 font-semibold text-sm hover:underline" 
          id="see-all-btn"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Show Less ←' : 'See All →'}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {displayedRestaurants.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
      </div>
    </section>
  );
};

export default PopularNearYou;
