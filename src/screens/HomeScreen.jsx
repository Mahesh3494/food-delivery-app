import React, { useState } from 'react';
import FoodCard from '../components/FoodCard';
import { categories, featuredItems, premiumItems, restaurants } from '../data/foodData';

export default function HomeScreen({ onSelectFood, onSelectRestaurant, onProfileClick }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Search logic
  const allFoods = [...featuredItems, ...premiumItems];
  const isSearching = searchQuery.trim().length > 0;
  const searchResults = isSearching 
    ? allFoods.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const categoryFiltered = activeCategory === 'all'
    ? featuredItems
    : featuredItems.filter(f => f.category === activeCategory);

  return (
    <div className="pb-24 page-transition" style={{ background: '#0D0D0D', minHeight: '100vh' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={onProfileClick}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-orange-400 active:scale-95 transition-transform"
            style={{ borderColor: '#F97316' }}>
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80"
              alt="avatar"
              className="w-full h-full object-cover"
            />
          </button>
          <div>
            <p className="text-white font-bold text-base leading-tight">Hello, Alex!</p>
            <p className="text-gray-400 text-xs">Let's find something delicious</p>
          </div>
        </div>
        <button className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: '#1E1E1E' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
        </button>
      </div>

      {/* Search bar */}
      <div className="px-5 mb-5">
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl transition-colors focus-within:ring-2 focus-within:ring-[#F97316]/50" style={{ background: '#1E1E1E' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input 
            type="text"
            placeholder="Search for food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-white w-full outline-none placeholder-gray-500 text-sm"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-gray-500 hover:text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      {isSearching ? (
        <div className="px-5">
          <h2 className="text-white font-bold text-lg mb-4">Search Results</h2>
          {searchResults.length > 0 ? (
            <div className="flex flex-col gap-4">
              {searchResults.map(item => (
                <FoodCard key={item.id} item={item} onClick={onSelectFood} size="sm" />
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm py-10 text-center">No foods found for "{searchQuery}"</p>
          )}
        </div>
      ) : (
        <>

      {/* Categories */}
      <div className="mb-5">
        <h2 className="text-white font-bold text-lg px-5 mb-3">Food Category</h2>
        <div className="flex gap-2 px-5 overflow-x-auto scrollbar-hide pb-1">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                background: activeCategory === cat.id ? '#F97316' : '#1E1E1E',
                color: activeCategory === cat.id ? 'white' : '#9ca3af',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Restaurants */}
      <div className="mb-6">
        <h2 className="text-white font-bold text-lg px-5 mb-3">Popular Restaurants</h2>
        <div className="flex gap-4 px-5 overflow-x-auto scrollbar-hide pb-2">
          {restaurants.map(restaurant => (
            <button
              key={restaurant.id}
              onClick={() => onSelectRestaurant(restaurant)}
              className="flex-shrink-0 w-60 bg-[#1E1E1E] rounded-2xl overflow-hidden text-left hover:scale-105 transition-transform duration-300 active:scale-95"
            >
              <div className="h-32 w-full relative">
                <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full flex items-center gap-1">
                  <span className="text-yellow-500 text-xs">★</span>
                  <span className="text-black font-bold text-xs">{restaurant.rating}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-bold text-lg mb-1">{restaurant.name}</h3>
                <div className="flex items-center gap-3 text-gray-400 text-xs mb-2">
                  <span className="flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    {restaurant.deliveryTime}
                  </span>
                </div>
                <div className="flex gap-2">
                  {restaurant.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] text-gray-300 bg-[#3A3A3A] px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Featured carousel */}
      <div className="mb-6">
        <div className="flex gap-4 px-5 overflow-x-auto scrollbar-hide pb-2">
          {(categoryFiltered.length > 0 ? categoryFiltered : featuredItems).map(item => (
            <FoodCard key={item.id} item={item} onClick={onSelectFood} size="md" />
          ))}
        </div>
        {/* Dots */}
        <div className="flex justify-center gap-1.5 mt-3">
          {[0,1,2].map(i => (
            <div key={i} className="h-1.5 rounded-full transition-all"
              style={{ width: i === 1 ? 20 : 6, background: i === 1 ? '#F97316' : '#3A3A3A' }} />
          ))}
        </div>
      </div>

      {/* Premium section */}
      <div className="px-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span>👑</span>
            <h2 className="text-white font-bold text-base">Premium Items</h2>
          </div>
          <button className="text-xs font-medium" style={{ color: '#F97316' }}>See all</button>
        </div>
        <div className="flex flex-col gap-3">
          {premiumItems.map(item => (
            <FoodCard key={item.id} item={item} onClick={onSelectFood} size="sm" />
          ))}
        </div>
      </div>
      </>
      )}
    </div>
  );
}
