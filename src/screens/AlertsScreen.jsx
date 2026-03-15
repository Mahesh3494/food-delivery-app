import React from 'react';

export default function AlertsScreen() {
  const alerts = [
    { id: 1, title: 'Order Delivered!', desc: 'Your Spicy Margherita has arrived. Enjoy your meal!', time: '10 min ago', color: '#10B981' },
    { id: 2, title: 'Promo Code', desc: 'Use WINTER25 for 25% off your next order over $40.', time: '2 hours ago', color: '#F97316' },
    { id: 3, title: 'Rate your last order', desc: 'How was the Smash Burger? Leave a rating to help others.', time: '1 day ago', color: '#3B82F6' }
  ];

  return (
    <div className="px-5 pt-12 pb-32 page-transition" style={{ background: '#0D0D0D', minHeight: '100vh' }}>
      <h1 className="text-white text-3xl font-bold mb-6" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: 1 }}>Alerts</h1>
      
      <div className="space-y-4">
        {alerts.map(alert => (
          <div key={alert.id} className="bg-[#1E1E1E] p-4 rounded-2xl flex gap-4 items-start relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: alert.color }}></div>
            <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${alert.color}20` }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={alert.color} strokeWidth="2">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 01-3.46 0"></path>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold mb-1">{alert.title}</h3>
              <p className="text-gray-400 text-sm leading-snug mb-2">{alert.desc}</p>
              <span className="text-xs text-gray-500">{alert.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
