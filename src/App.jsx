import React, { useState } from 'react';
import SplashScreen from './screens/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import FoodDetailScreen from './screens/FoodDetailScreen';
import CartScreen from './screens/CartScreen';
import ProfileScreen from './screens/ProfileScreen';
import AlertsScreen from './screens/AlertsScreen';
import RestaurantMenuScreen from './screens/RestaurantMenuScreen';
import CheckoutAddressScreen from './screens/CheckoutAddressScreen';
import CheckoutSuccessScreen from './screens/CheckoutSuccessScreen';
import BottomNav from './components/BottomNav';
export default function App() {
  const [screen, setScreen] = useState('splash');
  const [selectedFood, setSelectedFood] = useState(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item, qty) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { ...item, qty }];
    });
  };
  const handleGetStarted = () => setScreen('home');

  const handleSelectFood = (food) => {
    setSelectedFood(food);
    setScreen('detail');
  };

  const handleSelectRestaurant = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setScreen('restaurant-menu');
  };

  const handleBack = () => {
    if (screen === 'detail' && selectedRestaurant) {
      setScreen('restaurant-menu');
    } else if (screen === 'checkout-address') {
      setScreen('home'); // return to cart
      setActiveTab('cart');
    } else {
      setScreen('home');
    }
  };

  const handleCheckout = () => {
    setScreen('checkout-address');
  };

  const handleConfirmOrder = () => {
    setScreen('checkout-success');
    setCartItems([]); // clear cart
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setScreen('home');
  };

  return (
    <div style={{ maxWidth: 430, margin: '0 auto', minHeight: '100vh', background: '#0D0D0D', position: 'relative', overflow: 'hidden' }}>
      {screen === 'splash' && <SplashScreen onGetStarted={handleGetStarted} />}

      {screen === 'home' && (
        <>
          {activeTab === 'home' && (
            <HomeScreen 
              onSelectFood={handleSelectFood} 
              onSelectRestaurant={handleSelectRestaurant}
              onProfileClick={() => handleTabChange('profile')} 
            />
          )}
          {activeTab === 'cart' && <CartScreen cartItems={cartItems} onCheckout={handleCheckout} />}
          {activeTab === 'profile' && <ProfileScreen />}
          {activeTab === 'notifs' && <AlertsScreen />}
          <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
        </>
      )}

      {screen === 'restaurant-menu' && selectedRestaurant && (
        <RestaurantMenuScreen 
          restaurant={selectedRestaurant} 
          onBack={handleBack} 
          onSelectFood={handleSelectFood} 
        />
      )}

      {screen === 'detail' && selectedFood && (
        <FoodDetailScreen food={selectedFood} onBack={handleBack} onAddToCart={addToCart} />
      )}

      {screen === 'checkout-address' && (
        <CheckoutAddressScreen 
          cartItems={cartItems} 
          onBack={handleBack} 
          onConfirmOrder={handleConfirmOrder} 
        />
      )}

      {screen === 'checkout-success' && (
        <CheckoutSuccessScreen onBackHome={() => handleTabChange('home')} />
      )}
    </div>
  );
}
