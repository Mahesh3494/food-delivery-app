import React from 'react';

export default function ProfileScreen() {
  return (
    <div className="px-5 pt-12 pb-32 page-transition" style={{ background: '#0D0D0D', minHeight: '100vh' }}>
      <h1 className="text-white text-3xl font-bold mb-8" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: 1 }}>Profile</h1>
      
      <div className="flex items-center gap-4 mb-10 bg-[#1E1E1E] p-4 rounded-3xl">
        <div className="w-20 h-20 rounded-full bg-[#3A3A3A] flex items-center justify-center overflow-hidden border-2 border-[#F97316]">
          <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80" alt="Profile" className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-white font-bold text-xl">Alex Johnson</h2>
          <p className="text-gray-400 text-sm">Foodie Enthusiast</p>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="mb-8">
        <h3 className="text-white font-bold text-lg mb-4">Recent Orders</h3>
        <div className="space-y-3">
          {[
            { id: '#1042', name: 'Spicy Margherita', price: 350.00, date: 'Today, 2:30 PM', status: 'Delivered' },
            { id: '#1039', name: 'Smash Burger (x2)', price: 560.00, date: 'Yesterday', status: 'Delivered' }
          ].map((order, i) => (
            <div key={i} className="bg-[#1E1E1E] p-4 rounded-2xl flex justify-between items-center">
              <div>
                <p className="text-white font-bold text-sm mb-1">{order.name}</p>
                <p className="text-gray-400 text-xs mb-1">Order {order.id} • {order.date}</p>
                <p className="text-green-500 text-xs font-semibold">{order.status}</p>
              </div>
              <div className="text-right">
                <p className="text-white font-bold">₹{order.price.toFixed(2)}</p>
                <button className="text-[#F97316] text-xs font-medium mt-1">Reorder</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* List Options */}
      <div className="space-y-4">
        {['Payment Methods', 'Delivery Addresses', 'Settings'].map((item, i) => (
          <div key={i} className="flex justify-between items-center bg-[#1E1E1E] p-4 rounded-2xl active:bg-[#2A2A2A] transition-colors cursor-pointer">
            <span className="text-white font-medium">{item}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-10 py-4 rounded-2xl font-bold text-red-500 bg-[#3A3A3A] bg-opacity-30 border border-red-500 border-opacity-30">
        Log Out
      </button>
    </div>
  );
}
