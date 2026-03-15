import React from 'react';

const HomeIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? '#F97316' : 'none'} stroke={active ? '#F97316' : '#6b7280'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/>
  </svg>
);
const CartIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#F97316' : '#6b7280'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.94-1.5l1.62-7.5H6"/>
  </svg>
);
const ProfileIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#F97316' : '#6b7280'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const BellIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#F97316' : '#6b7280'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
  </svg>
);

const tabs = [
  { id: 'home', Icon: HomeIcon, label: 'Home' },
  { id: 'cart', Icon: CartIcon, label: 'Cart' },
  { id: 'profile', Icon: ProfileIcon, label: 'Profile' },
  { id: 'notifs', Icon: BellIcon, label: 'Alerts' },
];

export default function BottomNav({ activeTab, setActiveTab }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center px-4 py-3 border-t border-gray-800"
      style={{ background: '#161616', maxWidth: 430, margin: '0 auto' }}>
      {tabs.map(({ id, Icon, label }) => (
        <button
          key={id}
          onClick={() => setActiveTab(id)}
          className="flex flex-col items-center gap-1 min-w-[56px] py-1"
        >
          <Icon active={activeTab === id} />
          <span className="text-[10px]" style={{ color: activeTab === id ? '#F97316' : '#6b7280' }}>
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
