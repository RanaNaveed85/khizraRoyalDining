import { FoodItem, Testimonial, GalleryItem } from './types';

export const FOOD_ITEMS: FoodItem[] = [
  {
    id: 'breakfast-01',
    name: 'Special Lahori Halwa Puri',
    description: 'Freshly fried puffed golden puris served with traditional semolina halwa, spicy Lahore-style chickpea curry (cholay), and sour mango pickle.',
    category: 'breakfast',
    categoryLabel: 'Breakfast',
    price: 390,
    image: '/src/assets/images/halwa_puri_1779477798130.png',
    rating: 4.8,
    reviewsCount: 156,
    tags: ['Traditional', 'Breakfast Special'],
    isPopular: true,
    isFeatured: false
  },
  {
    id: 'breakfast-02',
    name: 'Crispy Lachha Paratha & Omelette',
    description: 'Delectable flaky, multi-layered clarified butter paratha served with a double-egg Lahori omelette stuffed with fresh coriander, green chilies, and onions.',
    category: 'breakfast',
    categoryLabel: 'Breakfast',
    price: 290,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewsCount: 112,
    tags: ['Crispy Only', 'Clay Baked Option'],
    isPopular: false,
    isFeatured: false
  },
  {
    id: 'lunch-01',
    name: 'Shahi Beef Nihari',
    description: 'Slow-cooked beef shank simmered overnight in flour-thickened marrow gravy, topped with julienned ginger, crisp lemon, and hot bullet chilies.',
    category: 'lunch',
    categoryLabel: 'Lunch',
    price: 890,
    image: '/src/assets/images/beef_nihari_1779477823362.png',
    rating: 4.9,
    reviewsCount: 178,
    tags: ['Rich Gravy', 'Must Try'],
    isPopular: true,
    isFeatured: true
  },
  {
    id: 'lunch-02',
    name: 'Lahori Degi Haleem',
    description: 'Authentic rich, slow-simmered mixture of shredded beef, wheat, barley, and organic lentils, beaten to a smooth texture and topped with golden caramelized onions.',
    category: 'lunch',
    categoryLabel: 'Lunch',
    price: 550,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewsCount: 92,
    tags: ['Slow Cooked', 'Traditional'],
    isPopular: false,
    isFeatured: false
  },
  {
    id: 'karahi-01',
    name: 'Special Lahori Chicken Karahi',
    description: 'Half/Full Lahori Chicken cooked in a traditional iron wok with vine-ripened tomatoes, julienned ginger, fragrant green chilies, and our house-roasted spice blend.',
    category: 'dinner',
    categoryLabel: 'Dinner',
    price: 1450,
    originalPrice: 1650,
    image: '/src/assets/images/chicken_karahi_1779477771735.png', // gourmet laporian karahi
    rating: 4.9,
    reviewsCount: 182,
    tags: ['Best Seller', 'Lahore Heritage', 'Spicy'],
    isPopular: true,
    isFeatured: true,
    specialOfferText: 'Save 12%'
  },
  {
    id: 'karahi-02',
    name: 'Peshawari Mutton Karahi',
    description: 'Premium cuts of tender mutton pan-seared with minimal spices, fresh tomatoes, animal fat base, green chilies, and fresh black pepper for an authentic northern taste.',
    category: 'dinner',
    categoryLabel: 'Dinner',
    price: 1850,
    image: '/src/assets/images/mutton_karahi_1779521456566.png', // high quality karahi
    rating: 4.9,
    reviewsCount: 88,
    tags: ['Authentic', 'Rich Dinner'],
    isPopular: true,
    isFeatured: false
  },
  {
    id: 'biryani-01',
    name: 'Shahi Mutton Biryani',
    description: 'Aromatic layered basmati rice infused with premium saffron, tender cooked mutton, mint leaves, and caramelized onions. Served with traditional raita.',
    category: 'dinner',
    categoryLabel: 'Dinner',
    price: 1190,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600', // premium biryani
    rating: 4.8,
    reviewsCount: 245,
    tags: ['Chef Special', 'Aromatic'],
    isPopular: true,
    isFeatured: true
  },
  {
    id: 'bbq-01',
    name: 'KHIZRA Royal BBQ Platter',
    description: 'An ultimate assortment of 4 Seekh Kebabs, 4 pieces of Malai Boti, 4 Haryali Boti, and 2 premium Lamb Chops. Served with hot mint chutney and freshly baked garlic naans.',
    category: 'bbq',
    categoryLabel: 'BBQ',
    price: 2490,
    originalPrice: 2990,
    image: '/src/assets/images/bbq_platter_1779477847959.png', // rich bbq / skewers
    rating: 5.0,
    reviewsCount: 310,
    tags: ['Must Try', 'Signature', 'Feast'],
    isPopular: true,
    isFeatured: true,
    specialOfferText: 'Save 17%'
  },
  {
    id: 'bbq-02',
    name: 'Sizzling Beef Seekh Kebab',
    description: 'Four luxury flame-kissed skewers of organic minced beef seasoned with toasted coriander, fresh ginger paste, mint, and house kebab spice blend.',
    category: 'bbq',
    categoryLabel: 'BBQ',
    price: 755,
    image: '/src/assets/images/bbq_platter_1779477847959.png',
    rating: 4.8,
    reviewsCount: 167,
    tags: ['Smoked', 'Charcoal Hot'],
    isPopular: false,
    isFeatured: false
  },
  {
    id: 'burger-01',
    name: 'Crispy Crunch Zinger Burger',
    description: 'Crispy-fried, heavily hand-breaded golden chicken thigh fillet topped with crisp iceberg lettuce, cheddar cheese, and signature spice-fused mayo on a toasted brioche bun.',
    category: 'fastfood',
    categoryLabel: 'Fast Food',
    price: 650,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600', // burger
    rating: 4.7,
    reviewsCount: 154,
    tags: ['Crispy Mode', 'Fast Food'],
    isPopular: false,
    isFeatured: false
  },
  {
    id: 'pizza-01',
    name: 'Lahori Chicken Tikka Pizza',
    description: 'Tender tandoori chicken tikka chunks, sliced bell peppers, red onions, bullet chilies, and a rich layer of low-moisture mozzarella cheese on an artisanal sourdough base.',
    category: 'fastfood',
    categoryLabel: 'Fast Food',
    price: 1250,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600', // premium pizza
    rating: 4.6,
    reviewsCount: 121,
    tags: ['Fusion Flavor'],
    isPopular: false,
    isFeatured: true
  },
  {
    id: 'dessert-01',
    name: 'Warm Rabri Gulab Jamun Duo',
    description: 'Two soft, cardamom-scented cottage cheese dumplings fried to golden brown, soaked in hot saffron sugar syrup, finished with premium chilled rabri, pistachios and almonds.',
    category: 'dessert',
    categoryLabel: 'Desserts',
    price: 490,
    image: '/src/assets/images/gulab_jamun_1779477872753.png', // luxury rabri gulab jamun
    rating: 4.9,
    reviewsCount: 98,
    tags: ['Traditional', 'Sweet Premium'],
    isPopular: true,
    isFeatured: false
  },
  {
    id: 'drinks-01',
    name: 'Frozen Mint Margarita',
    description: 'A cooling, finely blended mocktail with fresh crushed garden mint leaves, ice slush, squeezed lime juice, and a sparkling citrus spritz.',
    category: 'drinks',
    categoryLabel: 'Fresh Drinks',
    price: 320,
    image: '/src/assets/images/mint_margarita_1779518099930.png', // mint margarita
    rating: 4.8,
    reviewsCount: 130,
    tags: ['Ice Cold', 'Refreshing'],
    isPopular: true,
    isFeatured: false
  },
  {
    id: 'drinks-02',
    name: 'Shahi Badami Lassi (Sweet)',
    description: 'Traditional thick yogurt beverage, whipped to a rich froth with sweet cream, cold milk, and crushed almonds, served in a traditional heavy tumbler.',
    category: 'drinks',
    categoryLabel: 'Fresh Drinks',
    price: 390,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=600', // badami milk badam
    rating: 4.9,
    reviewsCount: 195,
    tags: ['Traditional', 'Creamy'],
    isPopular: true,
    isFeatured: false
  },
  {
    id: 'drinks-03',
    name: 'Special Karak Saffron Chai',
    description: 'Strong, slow-brewed black tea cooked over high flame with fresh milk, green cardamom pod oil infusion, and premium Kashmiri saffron threads.',
    category: 'drinks',
    categoryLabel: 'Chai & Tea',
    price: 180,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600', // karak saffron chai
    rating: 4.9,
    reviewsCount: 140,
    tags: ['Authentic Hot', 'All Season'],
    isPopular: true,
    isFeatured: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Zainab Fatima',
    role: 'Food Critique, Lahore Chronicles',
    review: 'KHIZRA Royal Dining has completely elevated the Lahori dining experience. The Chicken Karahi had the perfect balance of fresh ginger and hand-roasted spices without being excessively oily. An absolute chef masterpiece!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't-2',
    name: 'Ali Imran',
    role: 'Local Foodie & Influencer',
    review: 'Their BBQ Platter is a massive feast! The Malai Boti was literally melting in my mouth, and the lamb chops had that beautiful wood-smoked bark. Excellent hospitality and modern ambiance.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't-3',
    name: 'Sarah Sheikh',
    role: 'Corporate Event Planner',
    review: 'I booked a reservation table for 15 executives here. The online reservation process was seamless, and the special offers on the royal platters saved us a significant amount of money. The service staff is remarkably professional.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-front-view',
    title: 'The KHIZRA Royal Dining Mall Road Facade',
    category: 'exterior',
    image: '/src/assets/images/restaurant_facade_1779478906416.png'
  },
  {
    id: 'gal-interior-hall',
    title: 'Premium Glass Roof Dining Hall',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-bbq-dish',
    title: 'Wood-Smoked Seekh Kebab & Tikka',
    category: 'bbq',
    image: '/src/assets/images/bbq_platter_1779477847959.png'
  },
  {
    id: 'gal-karahi-dish',
    title: 'Legendary Live Chicken Karahi',
    category: 'karahi',
    image: '/src/assets/images/chicken_karahi_1779477771735.png'
  },
  {
    id: 'gal-pizza-dish',
    title: 'Lahori Chicken Tikka Fusion Pizza',
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-burger-dish',
    title: 'Double-Breaded Crispy Zinger Bun',
    category: 'burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-dessert-dish',
    title: 'Chilled Sweet Almond Rabri',
    category: 'dessert',
    image: '/src/assets/images/gulab_jamun_1779477872753.png'
  },
  {
    id: 'gal-drink-dish',
    title: 'Refreshing Ice Frozen Mint Margarita',
    category: 'drinks',
    image: '/src/assets/images/mint_margarita_1779518099930.png'
  },
  {
    id: 'gal-chef-cooking',
    title: 'Chef Live Firewood Furnace Tandoor',
    category: 'chef',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-interior-vip-cabin',
    title: 'Shahi Mughal VIP Private Room',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-saffron-biryani',
    title: 'Premium Saffron Mutton Biryani Layers',
    category: 'karahi',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-bbq-skewers-smoke',
    title: 'Sizzling Live Charcoal BBQ Skewers',
    category: 'bbq',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800'
  }
];
