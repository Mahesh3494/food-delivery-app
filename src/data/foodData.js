export const categories = [
  { id: 'all', label: 'All' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'sushi', label: 'Sushi' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'salads', label: 'Salads' },
];

export const featuredItems = [
  {
    id: 1,
    name: 'Spicy Margherita',
    category: 'pizza',
    price: 350.00,
    rating: 4.9,
    reviews: 320,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
    description: 'Classic Italian pizza with fresh mozzarella, hand-crushed San Marzano tomatoes, fresh basil, and a drizzle of extra virgin olive oil on our signature crispy crust.',
    calories: 480,
    time: 20,
  },
  {
    id: 2,
    name: 'Smash Burger',
    category: 'burgers',
    price: 280.00,
    rating: 4.8,
    reviews: 540,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
    description: 'Double smashed beef patty with American cheese, caramelized onions, pickles, and our secret burger sauce on a toasted brioche bun.',
    calories: 720,
    time: 15,
  },
  {
    id: 3,
    name: 'Salmon Nigiri',
    category: 'sushi',
    price: 450.00,
    rating: 4.7,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80',
    description: 'Premium Norwegian salmon over perfectly seasoned Japanese short-grain rice, finished with a light brush of soy glaze and fresh wasabi.',
    calories: 380,
    time: 10,
  },
  {
    id: 4,
    name: 'Mango Cheesecake',
    category: 'desserts',
    price: 220.00,
    rating: 4.9,
    reviews: 180,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80',
    description: 'Creamy New York-style cheesecake with a tropical mango coulis, graham cracker crust, and fresh mango slices on top.',
    calories: 520,
    time: 5,
  },
];

export const premiumItems = [
  {
    id: 5,
    name: 'Truffle Pasta',
    category: 'pasta',
    price: 550.00,
    rating: 4.9,
    reviews: 95,
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80',
    description: 'Fresh tagliatelle tossed in black truffle butter, aged parmesan, and topped with shaved black truffle.',
    calories: 640,
    time: 25,
  },
  {
    id: 6,
    name: 'Wagyu Beef Bowl',
    category: 'burgers',
    price: 850.00,
    rating: 5.0,
    reviews: 67,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
    description: 'A5 Wagyu beef slices over steamed jasmine rice with pickled vegetables, soft-boiled egg, and yuzu ponzu.',
    calories: 780,
    time: 30,
  },
  {
    id: 7,
    name: 'Dragon Roll',
    category: 'sushi',
    price: 520.00,
    rating: 4.8,
    reviews: 143,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80',
    description: 'Tempura shrimp inside with avocado and cucumber, topped with sliced avocado and spicy mayo.',
    calories: 420,
    time: 15,
  },
];

export const restaurants = [
  {
    id: 'r0',
    name: 'Telugu ruchulu',
    rating: 4.9,
    reviews: 1540,
    deliveryTime: '30-45 min',
    tags: ['Biryani', 'Indian', 'Authentic'],
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&q=80', // Biryani placeholder
    menu: [
      { id: 10, name: 'Chicken Dum Biryani', price: 350.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', description: 'Authentic Hyderabadi chicken dum biryani cooked to perfection with aromatic spices.', calories: 850, time: 30 },
      { id: 11, name: 'Mutton Dum Biryani', price: 450.00, rating: 4.9, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400&q=80', description: 'Tender mutton pieces layered with fragrant basmati rice and traditional spices.', calories: 950, time: 40 },
      { id: 12, name: 'Prawn Biryani', price: 420.00, rating: 4.7, image: 'https://images.unsplash.com/photo-1552590635-27c2c2128abf?w=400&q=80', description: 'Flavorful prawn biryani with a blend of coastal spices.', calories: 780, time: 35 }
    ]
  },
  {
    id: 'r1',
    name: 'Sushi Master',
    rating: 4.8,
    reviews: 1240,
    deliveryTime: '20-30 min',
    tags: ['Sushi', 'Japanese'],
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80',
    menu: [
      { id: 3, name: 'Salmon Nigiri', price: 450.00, rating: 4.7, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80', description: 'Premium Norwegian salmon...', calories: 380, time: 10 },
      { id: 7, name: 'Dragon Roll', price: 520.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80', description: 'Tempura shrimp inside...', calories: 420, time: 15 },
    ]
  },
  {
    id: 'r2',
    name: 'Burger Joint',
    rating: 4.6,
    reviews: 850,
    deliveryTime: '15-25 min',
    tags: ['Burgers', 'American'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
    menu: [
      { id: 2, name: 'Smash Burger', price: 280.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', description: 'Double smashed beef patty...', calories: 720, time: 15 },
      { id: 6, name: 'Wagyu Beef Bowl', price: 850.00, rating: 5.0, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80', description: 'A5 Wagyu beef slices...', calories: 780, time: 30 }
    ]
  },
  {
    id: 'r3',
    name: 'Pizza Heaven',
    rating: 4.9,
    reviews: 2100,
    deliveryTime: '25-40 min',
    tags: ['Pizza', 'Italian'],
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
    menu: [
      { id: 1, name: 'Spicy Margherita', price: 350.00, rating: 4.9, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', description: 'Classic Italian pizza...', calories: 480, time: 20 },
      { id: 5, name: 'Truffle Pasta', price: 550.00, rating: 4.9, image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80', description: 'Fresh tagliatelle tossed in black truffle...', calories: 640, time: 25 },
    ]
  }
];
