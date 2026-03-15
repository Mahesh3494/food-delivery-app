import React from 'react';

export default function CheckoutSuccessScreen({ onBackHome }) {
  return (
    <div className="flex flex-col items-center justify-center px-5 text-center transition-all page-transition" style={{ background: '#0D0D0D', minHeight: '100vh' }}>
      <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mb-8 border-4 border-green-500">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      
      <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: 1 }}>
        Order Placed!
      </h1>
      
      <p className="text-gray-400 text-lg mb-12 max-w-[280px]">
        Your food is being prepared and will be delivered shortly.
      </p>

      <div className="w-full space-y-4">
        <button 
          onClick={onBackHome}
          className="w-full py-4 rounded-2xl font-bold text-lg text-white transition-all active:scale-95 shadow-lg"
          style={{ background: '#F97316', boxShadow: '0 4px 14px 0 rgba(249, 115, 22, 0.39)' }}
        >
          Track Order
        </button>
        <button 
          onClick={onBackHome}
          className="w-full py-4 rounded-2xl font-bold text-lg text-gray-300 transition-all active:scale-95 bg-[#1E1E1E]"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
