import React, { useState } from 'react';

export default function FoodDetailScreen({ food, onBack, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (onAddToCart) onAddToCart(food, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh' }}>
      {/* Image hero */}
      <div className="relative h-72">
        <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(13,13,13,0.4) 0%, rgba(13,13,13,0.1) 40%, rgba(13,13,13,0.9) 100%)'
        }} />
        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-12 left-5 w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <polyline points="15,18 9,12 15,6"/>
          </svg>
        </button>
        {/* Bell */}
        <button className="absolute top-12 right-5 w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
        </button>
        {/* Order label */}
        <div className="absolute bottom-4 left-5">
          <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 32, color: 'white', letterSpacing: 2 }}>Order</h1>
        </div>
      </div>

      {/* Detail content */}
      <div className="px-5 pt-5 pb-32">
        {/* Title & rating */}
        <div className="flex items-start justify-between mb-3">
          <h2 className="text-white font-bold text-2xl flex-1 pr-4">{food.name}</h2>
          <div className="flex items-center gap-1 flex-shrink-0 mt-1">
            <span className="text-yellow-400 text-sm">★</span>
            <span className="text-white text-sm font-semibold">{food.rating}</span>
            <span className="text-gray-400 text-xs ml-1">{food.reviews} ratings</span>
          </div>
        </div>

        {/* Description */}
        <div className="mb-4">
          <h3 className="text-white font-semibold text-sm mb-1">Description</h3>
          <p className="text-gray-400 text-sm leading-relaxed">{food.description}</p>
        </div>

        {/* Info tags */}
        <div className="flex gap-2 mb-5 flex-wrap">
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium"
            style={{ background: '#1E1E1E', color: '#9ca3af' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            Location
          </div>
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium"
            style={{ background: '#1E1E1E', color: '#9ca3af' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
            </svg>
            {food.calories} Kcal
          </div>
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium"
            style={{ background: '#1E1E1E', color: '#9ca3af' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
            </svg>
            {food.time} min
          </div>
        </div>

        {/* Price + quantity */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-white font-bold text-3xl">₹{(food.price * qty).toFixed(2)}</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQty(q => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full flex items-center justify-center border"
              style={{ borderColor: '#3A3A3A', color: 'white' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
            <span className="text-white font-bold text-lg w-6 text-center">{qty}</span>
            <button
              onClick={() => setQty(q => q + 1)}
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: '#F97316' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky bottom buttons */}
      <div className="fixed bottom-0 left-0 right-0 px-5 pb-8 pt-4"
        style={{ background: 'linear-gradient(to top, #0D0D0D 70%, transparent)', maxWidth: 430, margin: '0 auto' }}>
        <div className="flex gap-3">
          <button
            onClick={handleAddToCart}
            className="flex-1 py-4 rounded-2xl font-semibold text-sm transition-all active:scale-95"
            style={{ background: '#1E1E1E', color: added ? '#F97316' : 'white', border: added ? '1.5px solid #F97316' : '1.5px solid #3A3A3A' }}
          >
            {added ? '✓ Added!' : 'Add to Cart'}
          </button>
          <button
            className="flex-1 py-4 rounded-2xl font-semibold text-sm transition-all active:scale-95"
            style={{ background: '#F97316', color: 'white' }}
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}
