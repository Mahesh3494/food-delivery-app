# Foodify - Modern Food Delivery Application

## 1. Project Title
**Foodify** - A Premium Food Delivery Web Application

## 2. Project Overview
Foodify is a modern, single-page web application (SPA) designed to simulate a premium food delivery experience. It provides users with a seamless, interactive interface to browse food categories, view popular restaurants, search for specific dishes, manage a shopping cart, and complete a simulated checkout process. The project was built for a college assignment to demonstrate proficiency in modern frontend web development, state management, and responsive UI design.

## 3. Features of the Application
- **Dynamic User Interface**: Smooth, custom CSS keyframe animations (fade-in and slide-up) on every page transition for a native app feel.
- **Interactive Restaurant Menus**: Browse horizontally scrolling restaurant cards (e.g., "Telugu ruchulu", "Sushi Master") and view dedicated restaurant menu screens.
- **Real-time Search**: An interactive search bar on the home screen that instantly filters popular and premium food items.
- **Cart Management**: Users can add items to their cart, adjust quantities, and see real-time subtotal calculations formatted in Indian Rupees (₹).
- **Multi-step Checkout Flow**: A complete checkout simulation including a delivery address selection screen (Home/Work) and an order success confirmation page.
- **Profile Dashboard**: A dedicated user profile screen featuring order history and account settings.

## 4. Technologies Used
- **React.js (v18)**: The core library used for building the modular component-based user interface and managing application state (using Hooks like `useState`).
- **Tailwind CSS**: A utility-first CSS framework utilized for rapid UI styling, ensuring the application is responsive and visually stunning with a dark-mode aesthetic.
- **JavaScript (ES6+)**: Used for application logic, array filtering, and conditional rendering.
- **Node.js & npm**: The runtime environment and package manager used to initialize the project and manage dependencies.

## 5. Project Structure
The application is organized into a clean, modular structure:
- `/src/components/` - Reusable UI components (e.g., `FoodCard.jsx`, `BottomNav.jsx`).
- `/src/screens/` - Main page views corresponding to navigation states (e.g., `HomeScreen.jsx`, `CartScreen.jsx`, `CheckoutAddressScreen.jsx`).
- `/src/data/` - Static JSON-like data providing mock food items, categories, and restaurant details (`foodData.js`).
- `/src/App.jsx` - The root component that manages global state (cart items, current active screen) and conditional routing.
- `/src/index.css` - Global styles and custom `@keyframes` for page transitions.

## 6. Installation and Running Instructions
To run this project locally on your machine, follow these steps:

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your system.

### Steps
1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   ```
2. **Navigate to the project directory:**
   ```bash
   cd foodapp
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Start the development server:**
   ```bash
   npm start
   ```
5. **View the app:** Open your browser and navigate to `http://localhost:3000` (or the port specified in your terminal, often `3001`).

## 7. Future Improvements
- **Backend Integration**: Replace the static `foodData.js` file with a real REST API or GraphQL backend (e.g., Node.js/Express, Firebase) to fetch data dynamically.
- **User Authentication**: Implement registration and login functionality so users can securely save their delivery addresses and order history.
- **Payment Gateway**: Integrate a sandbox payment processor (like Stripe or Razorpay) to simulate actual financial transactions during checkout.
- **Responsive Web Design**: Further optimize the UI layout to support larger desktop viewports in addition to the current mobile-first design.

## 8. Conclusion
The Foodify project successfully demonstrates the ability to build a robust, interactive, and visually appealing frontend application using modern React practices. By combining React's component-driven architecture with Tailwind CSS's rapid styling capabilities, the resulting application provides a highly polished user experience that meets the criteria of a professional-grade college submission.
