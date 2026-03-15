import React, { useState } from 'react';

export default function CheckoutAddressScreen({ onBack, onConfirmOrder, cartItems }) {
  const [address, setAddress] = useState('home');
  
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const deliveryFee = 40.00;
  const total = subtotal + deliveryFee;

  return (
    <div className="px-5 pt-12 pb-32 page-transition" style={{ background: '#0D0D0D', minHeight: '100vh', overflowY: 'auto' }}>
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1E1E1E] active:scale-95 transition-transform"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <polyline points="15,18 9,12 15,6" />
          </svg>
        </button>
        <h1 className="text-white text-3xl font-bold" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: 1 }}>Checkout</h1>
      </div>

      {/* Address Selection */}
      <h2 className="text-white font-bold text-lg mb-4">Delivery Address</h2>
      <div className="space-y-3 mb-8">
        <button 
          onClick={() => setAddress('home')}
          className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${address === 'home' ? 'border-[#F97316] bg-[#F97316]/10' : 'border-transparent bg-[#1E1E1E]'}`}
        >
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${address === 'home' ? 'bg-[#F97316]/20' : 'bg-[#2A2A2A]'}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={address === 'home' ? '#F97316' : '#9ca3af'} strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </div>
          <div className="flex-1 text-left">
            <p className="text-white font-bold text-base">Home</p>
            <p className="text-gray-400 text-sm truncate">123 Main St, Apartment 4B</p>
          </div>
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${address === 'home' ? 'border-[#F97316]' : 'border-gray-500'}`}>
            {address === 'home' && <div className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />}
          </div>
        </button>

        <button 
          onClick={() => setAddress('work')}
          className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${address === 'work' ? 'border-[#F97316] bg-[#F97316]/10' : 'border-transparent bg-[#1E1E1E]'}`}
        >
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${address === 'work' ? 'bg-[#F97316]/20' : 'bg-[#2A2A2A]'}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={address === 'work' ? '#F97316' : '#9ca3af'} strokeWidth="2">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
            </svg>
          </div>
          <div className="flex-1 text-left">
            <p className="text-white font-bold text-base">Work</p>
            <p className="text-gray-400 text-sm truncate">456 Corporate Blvd, Floor 12</p>
          </div>
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${address === 'work' ? 'border-[#F97316]' : 'border-gray-500'}`}>
            {address === 'work' && <div className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />}
          </div>
        </button>
      </div>

      {/* Order Summary */}
      <h2 className="text-white font-bold text-lg mb-4">Order Summary</h2>
      <div className="bg-[#1E1E1E] p-5 rounded-2xl space-y-3 mb-8">
        <div className="flex justify-between text-gray-300 text-sm">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-300 text-sm">
          <span>Delivery Fee</span>
          <span>₹{deliveryFee.toFixed(2)}</span>
        </div>
        <div className="h-px w-full bg-[#3A3A3A] my-2" />
        <div className="flex justify-between text-white font-bold text-lg">
          <span>Total</span>
          <span className="text-[#F97316]">₹{total.toFixed(2)}</span>
        </div>
      </div>

      {/* Confirm Button */}
      <button 
        onClick={onConfirmOrder}
        className="fixed bottom-8 left-5 right-5 w-[calc(100%-40px)] py-4 rounded-2xl font-bold text-lg text-white transition-all hover:scale-[1.02] active:scale-95 shadow-lg z-50"
        style={{ background: '#F97316', boxShadow: '0 4px 14px 0 rgba(249, 115, 22, 0.39)' }}
      >
        Confirm Order • ₹{total.toFixed(2)}
      </button>
    </div>
  );
}
