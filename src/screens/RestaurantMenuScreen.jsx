import React from 'react';
import FoodCard from '../components/FoodCard';

export default function RestaurantMenuScreen({ restaurant, onBack, onSelectFood }) {
  return (
    <div className="page-transition" style={{ background: '#0D0D0D', minHeight: '100vh', paddingBottom: 100 }}>
      {/* Header Image */}
      <div className="relative h-60">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0D0D0D 0%, transparent 100%)' }} />
        
        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-12 left-5 w-9 h-9 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-md"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <polyline points="15,18 9,12 15,6"/>
          </svg>
        </button>
      </div>

      {/* Restaurant Info */}
      <div className="px-5 -mt-8 relative z-10 mb-8">
        <div className="bg-[#1E1E1E] p-5 rounded-3xl shadow-xl">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-white text-2xl font-bold">{restaurant.name}</h1>
            <div className="flex items-center gap-1 bg-yellow-500/20 px-2 py-1 rounded-full">
              <span className="text-yellow-500 text-sm">★</span>
              <span className="text-white font-bold text-sm">{restaurant.rating}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-gray-400 text-sm mb-4">
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              {restaurant.deliveryTime}
            </span>
            <span>•</span>
            <span>{restaurant.reviews}+ ratings</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {restaurant.tags.map((tag, i) => (
              <span key={i} className="text-xs text-orange-400 bg-orange-400/10 px-3 py-1 rounded-full font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Options */}
      <div className="px-5">
        <h2 className="text-white font-bold text-xl mb-4" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: 1 }}>Menu</h2>
        <div className="flex flex-col gap-4">
          {restaurant.menu.map(item => (
            <FoodCard key={item.id} item={item} onClick={onSelectFood} size="sm" />
          ))}
        </div>
      </div>
    </div>
  );
}
