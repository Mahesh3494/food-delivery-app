import React from 'react';

export default function CartScreen({ cartItems, onCheckout }) {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="px-5 pt-12 pb-32 page-transition" style={{ background: '#0D0D0D', minHeight: '100vh', overflowY: 'auto' }}>
      <h1 className="text-white text-3xl font-bold mb-6" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: 1 }}>My Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-32">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#3A3A3A" strokeWidth="1.5" className="mb-4">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.94-1.5l1.62-7.5H6"/>
          </svg>
          <p className="text-gray-400 text-lg">Your cart is empty.</p>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-8">
            {cartItems.map((item, index) => (
              <div key={index} className="flex items-center gap-4 bg-[#1E1E1E] p-3 rounded-2xl">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                <div className="flex-1">
                  <h3 className="text-white font-bold text-sm sm:text-base">{item.name}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm mb-2">₹{item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 bg-[#3A3A3A] px-2 py-1 rounded-md">Qty: {item.qty}</span>
                  </div>
                </div>
                <div className="text-white font-bold">
                  ₹{(item.price * item.qty).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-[#3A3A3A] pt-4 mb-24">
            <div className="flex justify-between items-center text-white font-bold text-xl mb-6">
              <span>Total:</span>
              <span className="text-[#F97316]">₹{total.toFixed(2)}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full py-4 rounded-2xl font-bold text-lg text-white transition-all active:scale-95 shadow-lg"
              style={{ background: '#F97316', boxShadow: '0 4px 14px 0 rgba(249, 115, 22, 0.39)' }}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
