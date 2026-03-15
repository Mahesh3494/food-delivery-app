import React from 'react';

export default function SplashScreen({ onGetStarted }) {
  return (
    <div className="relative w-full h-screen flex flex-col overflow-hidden page-transition" style={{ background: '#0D0D0D' }}>
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80"
          alt="food"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(13,13,13,0.55) 0%, rgba(13,13,13,0.3) 40%, rgba(13,13,13,0.85) 75%, #0D0D0D 100%)'
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full px-6">
        {/* Logo */}
        <div className="pt-16">
          <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 42, letterSpacing: 4, color: 'white' }}>
            FOODIFY
          </h1>
        </div>

        {/* Bottom text */}
        <div className="mt-auto pb-16">
          <p className="text-gray-300 text-base mb-2 font-light tracking-wide">Savor Every Moment</p>
          <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 56, lineHeight: 1.05, color: '#F97316' }}>
            ORDER FOOD<br />TODAY!
          </h2>

          <button
            onClick={onGetStarted}
            className="mt-8 w-full py-4 rounded-full font-semibold text-base tracking-wide transition-transform active:scale-95"
            style={{ background: 'white', color: '#F97316', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
