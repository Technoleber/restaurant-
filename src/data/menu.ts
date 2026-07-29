export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  tags: string[]; // ['veg','spicy','popular']
}

export const menuCategories = [
  'All', 'Starters', 'Chinese', 'Main Course', 'Rice', 'Noodles', 'Breads', 'Desserts', 'Beverages'
];

export const menuItems: MenuItem[] = [
  // Starters
  { id: 1, name: 'Dim Sum Selection', description: 'Handcrafted shrimp dumplings, siu mai, char siu buns, and har gow steamed to perfection.', price: '₹ 449', image: '/uploads/food/dish-dumplings.jpg', category: 'Starters', tags: ['veg', 'popular'] },
  { id: 2, name: 'Crispy Spring Rolls', description: 'Golden-fried rolls filled with fresh vegetables, tofu, and a hint of ginger and garlic.', price: '₹ 289', image: '/uploads/food/dish-springroll.jpg', category: 'Starters', tags: ['veg'] },
  { id: 3, name: 'Hot Chili Chicken', description: 'Tender chicken bite-sized pieces tossed with fresh chilies, garlic, and soy glaze.', price: '₹ 379', image: '/uploads/food/dish-chicken.jpg', category: 'Starters', tags: ['spicy', 'popular'] },
  { id: 4, name: 'Chicken Lollipop', description: 'Marinated chicken wings with a tangy sweet-chili coating, served with mayo dip.', price: '₹ 349', image: '/uploads/food/dish-chicken.jpg', category: 'Starters', tags: ['spicy'] },

  // Chinese
  { id: 5, name: 'Peking Roast Duck', description: 'Traditional Beijing-style duck with ultra-crispy skin, served with pancakes, cucumber, and hoisin.', price: '₹ 899', image: '/uploads/food/dish-duck.jpg', category: 'Chinese', tags: ['popular'] },
  { id: 6, name: 'Kung Pao Chicken', description: 'Wok-tossed chicken with peanuts, dried red chilies, and Sichuan peppercorns.', price: '₹ 549', image: '/uploads/food/dish-chicken.jpg', category: 'Chinese', tags: ['spicy', 'popular'] },
  { id: 7, name: 'Schezuan Mapo Tofu', description: 'Silky tofu in a rich fermented bean and chili oil sauce with minced pork.', price: '₹ 429', image: '/uploads/food/dish-dumplings.jpg', category: 'Chinese', tags: ['spicy', 'veg'] },
  { id: 8, name: 'Mongolian Beef Stir-Fry', description: 'Tender beef strips wok-fried with bell peppers, onion, and savory soy-ginger glaze.', price: '₹ 629', image: '/uploads/food/dish-beef.jpg', category: 'Chinese', tags: ['popular'] },
  { id: 9, name: 'Sweet & Sour Pork', description: 'Crispy pork chunks in a tangy pineapple and bell pepper sauce with sesame seeds.', price: '₹ 499', image: '/uploads/food/dish-chicken.jpg', category: 'Chinese', tags: ['popular'] },

  // Main Course
  { id: 10, name: 'Butter Garlic Prawns Special', description: 'Chef\'s crown jewel — jumbo prawns in golden butter garlic sauce with fresh herbs.', price: '₹ 749', image: '/uploads/food/chef-special.jpg', category: 'Main Course', tags: ['popular', 'spicy'] },
  { id: 11, name: 'Salt & Pepper Squid', description: 'Lightly battered calamari rings with scallions and chili, served with lime.', price: '₹ 549', image: '/uploads/food/dish-beef.jpg', category: 'Main Course', tags: ['spicy'] },
  { id: 12, name: 'Wok-Fired Prawns & Veggies', description: 'Fresh prawns, snap peas, mushrooms, and baby corn in oyster sauce.', price: '₹ 629', image: '/uploads/food/dish-noodles.jpg', category: 'Main Course', tags: ['veg'] },

  // Rice
  { id: 13, name: 'Yangzhou Fried Rice', description: 'Classic fried rice with egg, peas, corn, carrots, and scallions.', price: '₹ 359', image: '/uploads/food/dish-rice.jpg', category: 'Rice', tags: ['veg', 'popular'] },
  { id: 14, name: 'Singapore Nasi Goreng', description: 'Spicy Indonesian-style fried rice with shrimp, beans, and a fried egg on top.', price: '₹ 429', image: '/uploads/food/dish-rice.jpg', category: 'Rice', tags: ['spicy', 'popular'] },
  { id: 15, name: 'Thai Basil Chicken Rice', description: 'Thai-style minced chicken stir-fry with holy basil over steamed jasmine rice.', price: '₹ 399', image: '/uploads/food/dish-rice.jpg', category: 'Rice', tags: ['spicy'] },

  // Noodles
  { id: 16, name: 'Hand-Pulled Ramen', description: 'Rich beef broth with tender noodles, soft-boiled egg, green onion, and chili oil.', price: '₹ 449', image: '/uploads/food/dish-noodles.jpg', category: 'Noodles', tags: ['popular'] },
  { id: 17, name: 'Chow Mein with Veggies', description: 'Crispy egg noodles tossed with fresh mixed vegetables and light soy glaze.', price: '₹ 379', image: '/uploads/food/dish-noodles.jpg', category: 'Noodles', tags: ['veg'] },
  { id: 18, name: 'Dragon Noodles Spicy', description: 'Wok-fired noodles with chili oil, garlic, tofu, and crispy noodles.', price: '₹ 429', image: '/uploads/food/dish-noodles.jpg', category: 'Noodles', tags: ['spicy', 'veg'] },

  // Breads
  { id: 19, name: 'Steamed Bao Buns', description: 'Fluffy steamed buns filled with barbecue pork, cheese, or sweet red bean.', price: '₹ 249', image: '/uploads/food/dish-dumplings.jpg', category: 'Breads', tags: ['veg', 'popular'] },
  { id: 20, name: 'Garlic Chili Naan', description: 'Tandoori-style naan brushed with garlic butter, chili flakes, and herbs.', price: '₹ 189', image: '/uploads/food/dish-dumplings2.jpg', category: 'Breads', tags: ['veg'] },

  // Desserts
  { id: 21, name: 'Mango Pudding Supreme', description: 'Silky mango pudding with fresh mango slices, coconut cream, and mint.', price: '₹ 219', image: '/uploads/food/dish-dessert.jpg', category: 'Desserts', tags: ['veg', 'popular'] },
  { id: 22, name: 'Sesame Tofu Delight', description: 'Creamy sesame tofu pudding with caramel drizzle and toasted seeds.', price: '₹ 199', image: '/uploads/food/dish-dessert.jpg', category: 'Desserts', tags: ['veg'] },

  // Beverages
  { id: 23, name: 'Oolong Tea Selection', description: 'Handpicked oolong teas brewed in traditional ceramic pots.', price: '₹ 149', image: '/uploads/food/dish-tea.jpg', category: 'Beverages', tags: ['veg', 'popular'] },
  { id: 24, name: 'Lychee Iced Tea', description: 'Refreshing lychee and green tea blend with fresh mint over crushed ice.', price: '₹ 199', image: '/uploads/food/dish-tea.jpg', category: 'Beverages', tags: ['veg'] },
];
