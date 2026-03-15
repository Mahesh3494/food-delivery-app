import React from 'react';

export default function FoodCard({ item, onClick, size = 'md' }) {
  if (size === 'sm') {
    return (
      <button
        onClick={() => onClick(item)}
        className="flex items-center gap-3 w-full bg-[#1E1E1E] rounded-2xl p-3 hover:bg-[#2A2A2A] hover:scale-105 transition-all duration-300 text-left active:scale-95"
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-sm truncate">{item.name}</p>
          <p className="text-orange-400 font-bold text-sm mt-0.5" style={{ color: '#F97316' }}>
            ₹{item.price.toFixed(2)}
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-yellow-400 text-xs">★</span>
            <span className="text-gray-400 text-xs">{item.rating} ratings</span>
          </div>
        </div>
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: '#F97316' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={() => onClick(item)}
      className="flex-shrink-0 rounded-3xl overflow-hidden relative text-left hover:scale-105 transition-all duration-300 active:scale-95"
      style={{ width: 200, background: '#1E1E1E' }}
    >
      <div className="relative h-44 overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }} />
      </div>
      <div className="p-3">
        <p className="font-bold text-sm" style={{ color: '#F97316' }}>{item.name}</p>
        <p className="text-white font-semibold text-sm">₹{item.price.toFixed(2)}</p>
        <p className="text-gray-400 text-xs mt-1 line-clamp-2">{item.description}</p>
        <div className="flex items-center gap-1 mt-2">
          <span className="text-yellow-400 text-xs">★</span>
          <span className="text-gray-400 text-xs">{item.rating} ratings</span>
        </div>
      </div>
    </button>
  );
}
