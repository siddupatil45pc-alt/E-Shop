/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Coupon, Address } from './types';

export const CATEGORIES = [
  { id: 'home_essentials', label: 'Home Essentials', icon: '🏠' },
  { id: 'grocery', label: 'Grocery', icon: '🥦' },
  { id: 'mens_fashion', label: "Men's Fashion", icon: '👕' },
  { id: 'womens_fashion', label: "Women's Fashion", icon: '👗' },
  { id: 'kids_fashion', label: "Kids Fashion", icon: '👶' },
  { id: 'footwear', label: 'Footwear', icon: '👟' },
  { id: 'beauty_makeup', label: 'Beauty & Makeup', icon: '💄' },
  { id: 'jewellery', label: 'Jewellery', icon: '💍' },
  { id: 'watches', label: 'Watches', icon: '⌚' },
  { id: 'electronics', label: 'Electronics', icon: '📱' },
  { id: 'computers', label: 'Computers & Accessories', icon: '💻' },
  { id: 'home_kitchen', label: 'Home & Kitchen', icon: '🏡' },
  { id: 'furniture', label: 'Furniture', icon: '🛏' },
  { id: 'toys_baby', label: 'Toys & Baby Products', icon: '🧸' },
  { id: 'pet_supplies', label: 'Pet Supplies', icon: '🐶' },
  { id: 'automotive', label: 'Automotive', icon: '🚗' },
  { id: 'health_care', label: 'Health Care', icon: '🏥' },
  { id: 'medicines', label: 'Medicines', icon: '💊' },
  { id: 'sports_fitness', label: 'Sports & Fitness', icon: '🏋' },
  { id: 'books_stationery', label: 'Books & Stationery', icon: '📚' },
  { id: 'gift_items', label: 'Gift Items', icon: '🎁' },
  { id: 'gardening', label: 'Gardening', icon: '🌿' },
  { id: 'hardware', label: 'Hardware', icon: '🛠' },
  { id: 'kitchen_appliances', label: 'Kitchen Appliances', icon: '🍽' },
  { id: 'beverages', label: 'Beverages', icon: '🥤' },
  { id: 'snacks', label: 'Snacks', icon: '🍫' },
  { id: 'cleaning_products', label: 'Cleaning Products', icon: '🧼' },
  { id: 'daily_essentials', label: 'Daily Essentials', icon: '🧻' },
];

export const MOCK_PRODUCTS: Product[] = [
  // Electronics
  {
    id: 'prod_1',
    name: 'S-Pro Phone 15 Max',
    description: 'Experience pure brilliance with the S-Pro Phone 15 Max. Features an elite dynamic screen, AI camera array, and all-day supercharged battery life.',
    price: 79999,
    originalPrice: 89999,
    rating: 4.8,
    reviewsCount: 1240,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop',
    category: 'electronics',
    brand: 'S-Brand',
    stock: 45,
    deliveryDate: 'Delivery in 2 Days',
    variants: {
      colors: ['Titanium', 'Obsidian', 'Emerald'],
      sizes: ['128GB', '256GB', '512GB']
    },
    specifications: {
      'Screen Size': '6.7 inches Super OLED',
      'Processor': 'A18 Ultra Chip',
      'RAM': '12 GB',
      'Camera': '108MP Quad Rear Camera System'
    },
    isBestSeller: true,
    isTrending: true
  },
  {
    id: 'prod_2',
    name: 'AcousticNoise Wireless Headphones',
    description: 'Immerse yourself in premium studio sound. Industry-leading active noise cancelling with an ultra-comfortable memory foam headband.',
    price: 14999,
    originalPrice: 19999,
    rating: 4.6,
    reviewsCount: 512,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop',
    category: 'electronics',
    brand: 'Acoustic',
    stock: 120,
    deliveryDate: 'Delivery Tomorrow',
    variants: {
      colors: ['Midnight Black', 'Platinum White', 'Forest Green']
    },
    specifications: {
      'Battery Life': 'Up to 40 Hours',
      'Connectivity': 'Bluetooth 5.3',
      'Noise Cancelling': 'Active Hybrid ANC',
      'Charging Port': 'USB Type-C'
    },
    isTodayDeal: true,
    isFlashSale: true
  },

  // Computers & Accessories
  {
    id: 'prod_3',
    name: 'S-Book Air Laptop Slim',
    description: 'Unbelievably thin and powerful. Engineered for professionals, designers, and students alike with the lightning-fast octa-core processor.',
    price: 64999,
    originalPrice: 74999,
    rating: 4.7,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1496181130204-755241544e35?q=80&w=600&auto=format&fit=crop',
    category: 'computers',
    brand: 'S-Brand',
    stock: 12,
    deliveryDate: 'Delivery in 3 Days',
    variants: {
      colors: ['Space Gray', 'Champagne Gold'],
      sizes: ['8GB/256GB', '16GB/512GB']
    },
    specifications: {
      'OS': 'Windows 11 Home',
      'Processor': 'Intel i7 13th Gen',
      'Weight': '1.18 kg',
      'Display': '14-inch IPS 2K Display'
    },
    isNewArrival: true
  },

  // Footwear
  {
    id: 'prod_4',
    name: 'Elite Runner Sports Shoes',
    description: 'Built for performance. Engineered with breathable mesh upper, responsive cushioning, and durable rubber traction outsoles.',
    price: 3499,
    originalPrice: 5999,
    rating: 4.5,
    reviewsCount: 840,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop',
    category: 'footwear',
    brand: 'Aero',
    stock: 200,
    deliveryDate: 'Delivery Tomorrow',
    variants: {
      colors: ['Volt Red', 'Ocean Blue', 'Classic Black'],
      sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10']
    },
    specifications: {
      'Sole Material': 'Phylon Cushion',
      'Outer Material': 'Engineered Mesh',
      'Weight': '240g',
      'Warranty': '3 Months Limited'
    },
    isTodayDeal: true,
    isTrending: true
  },

  // Watches
  {
    id: 'prod_5',
    name: 'Aero Active Smartwatch Pro',
    description: 'Track your health, receive push alerts, answer calls, and analyze your workout sleep. Beautiful high-resolution AMOLED dynamic touch screen.',
    price: 4999,
    originalPrice: 9999,
    rating: 4.4,
    reviewsCount: 2200,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop',
    category: 'watches',
    brand: 'Aero',
    stock: 140,
    deliveryDate: 'Delivery Tomorrow',
    variants: {
      colors: ['Jet Black', 'Rose Quartz', 'Desert Sand']
    },
    specifications: {
      'Display': '1.9" AMOLED Always-On',
      'Sensors': 'SpO2 Heart Rate Tracker',
      'Waterproof': 'IP68 Waterproof',
      'Battery Life': 'Up to 10 Days'
    },
    isFlashSale: true
  },

  // Grocery & Beverages & Snacks
  {
    id: 'prod_6',
    name: 'Premium Organic Green Tea',
    description: 'Handpicked fresh organic tea leaves sourced directly from Nilgiri gardens. Rich in antioxidants with a smooth refreshing taste.',
    price: 249,
    originalPrice: 349,
    rating: 4.7,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?q=80&w=600&auto=format&fit=crop',
    category: 'beverages',
    brand: 'OrgaVita',
    stock: 350,
    deliveryDate: 'Delivery Tomorrow',
    specifications: {
      'Weight': '250g',
      'Type': 'Loose Leaves',
      'Container': 'Eco-Friendly Resealable Bag'
    },
    isBestSeller: true
  },
  {
    id: 'prod_7',
    name: 'Crunchy Chocolate Almond Cookies',
    description: 'Baked to perfection with premium California almonds, premium Belgian cocoa, and organic unrefined cane sugar.',
    price: 180,
    originalPrice: 220,
    rating: 4.8,
    reviewsCount: 154,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=600&auto=format&fit=crop',
    category: 'snacks',
    brand: 'BakeJoy',
    stock: 500,
    deliveryDate: 'Delivery Tomorrow',
    specifications: {
      'Weight': '150g',
      'Diet Type': 'Vegetarian',
      'Allergen Info': 'Contains Nuts & Dairy'
    }
  },

  // Men's Fashion & Women's Fashion
  {
    id: 'prod_8',
    name: 'Casual Denim Jacket Premium',
    description: 'Crafted from premium heavy cotton denim. Features standard chest utility pockets and adjustable waist buttons for the ultimate fit.',
    price: 1899,
    originalPrice: 3499,
    rating: 4.5,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=600&auto=format&fit=crop',
    category: 'mens_fashion',
    brand: 'UrbanCraft',
    stock: 80,
    deliveryDate: 'Delivery in 2 Days',
    variants: {
      colors: ['Classic Blue', 'Vintage Indigo', 'Acid Black'],
      sizes: ['S', 'M', 'L', 'XL']
    },
    specifications: {
      'Material': '100% Cotton Denim',
      'Sleeve': 'Full Sleeve',
      'Fit': 'Regular Comfort Fit'
    },
    isTrending: true
  },
  {
    id: 'prod_9',
    name: 'Elegant Floral Summer Dress',
    description: 'Gracefully styled floral dress with premium lightweight fabric. Perfect for summer brunches, birthday celebrations, and casual outings.',
    price: 1499,
    originalPrice: 2499,
    rating: 4.6,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop',
    category: 'womens_fashion',
    brand: 'ZaraVibe',
    stock: 65,
    deliveryDate: 'Delivery in 3 Days',
    variants: {
      colors: ['Meadow Pink', 'Sky Blue', 'Sunny Yellow'],
      sizes: ['XS', 'S', 'M', 'L']
    },
    specifications: {
      'Material': 'Rayon Blend',
      'Length': 'Knee Length',
      'Pattern': 'Floral Print'
    },
    isNewArrival: true
  },

  // Beauty & Makeup
  {
    id: 'prod_10',
    name: 'Hydrating Matte Lip Tint Suite',
    description: 'Waterproof, smear-proof, and intensely pigmenting lip set. Keeps lips fully hydrated for 12 hours with integrated Jojoba extracts.',
    price: 899,
    originalPrice: 1599,
    rating: 4.7,
    reviewsCount: 780,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop',
    category: 'beauty_makeup',
    brand: 'GlowBoutique',
    stock: 150,
    deliveryDate: 'Delivery in 2 Days',
    variants: {
      colors: ['Royal Crimson', 'Nude Blush', 'Siren Red']
    },
    specifications: {
      'Finish': 'Matte Velvety',
      'Ingredients': 'Shea Butter, Jojoba Oil',
      'Cruelty Free': 'Yes'
    }
  },

  // Kids Fashion
  {
    id: 'prod_11',
    name: 'Cute Cartoon Cotton Tee Set',
    description: 'Super soft, 100% premium combed cotton t-shirts for kids. Breathable, sweat-absorbent, and features charming cute prints.',
    price: 599,
    originalPrice: 999,
    rating: 4.5,
    reviewsCount: 190,
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop',
    category: 'kids_fashion',
    brand: 'TinyTots',
    stock: 110,
    deliveryDate: 'Delivery Tomorrow',
    variants: {
      colors: ['Dino Yellow', 'Panda White', 'Fox Coral'],
      sizes: ['2-3 Years', '4-5 Years', '6-7 Years']
    },
    specifications: {
      'Material': '100% Cotton',
      'Pack Content': 'Set of 2 Tees',
      'Wash Care': 'Machine Wash'
    }
  },

  // Home & Kitchen
  {
    id: 'prod_12',
    name: 'Stainless Steel Air Fryer Duo',
    description: 'Cook delicious meals with up to 85% less oil. Double-basket technology allows frying and baking simultaneously with preset auto menus.',
    price: 6999,
    originalPrice: 11999,
    rating: 4.8,
    reviewsCount: 1650,
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=600&auto=format&fit=crop',
    category: 'kitchen_appliances',
    brand: 'KitchenCraft',
    stock: 22,
    deliveryDate: 'Delivery in 2 Days',
    specifications: {
      'Capacity': '5.5 Liters',
      'Wattage': '1700 Watts',
      'Temperature': '80°C - 200°C',
      'Warranty': '1 Year Brand Warranty'
    },
    isBestSeller: true
  },

  // Furniture
  {
    id: 'prod_13',
    name: 'Ergonomic Premium Office Chair',
    description: 'Engineered for healthy spinal alignment. Built-in adjustable 3D lumbar support, mesh ventilation, and smooth locking recline angles.',
    price: 8999,
    originalPrice: 14999,
    rating: 4.6,
    reviewsCount: 930,
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?q=80&w=600&auto=format&fit=crop',
    category: 'furniture',
    brand: 'FurniStyle',
    stock: 35,
    deliveryDate: 'Delivery in 4 Days',
    variants: {
      colors: ['Elite Black', 'Cloud Grey']
    },
    specifications: {
      'Base': 'Heavy-Duty Metal Spine',
      'Mechanism': 'Multi-function Tilt & Lock',
      'Casters': 'Nylon Dual-Wheel'
    }
  },

  // Medicines & Health Care
  {
    id: 'prod_14',
    name: 'S-Eshop Advanced First Aid Kit',
    description: 'An exhaustive, certified 120-piece medical kit designed to treat minor cuts, scrapes, and bruises. Perfect for home, office, and car.',
    price: 499,
    originalPrice: 799,
    rating: 4.9,
    reviewsCount: 450,
    image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?q=80&w=600&auto=format&fit=crop',
    category: 'health_care',
    brand: 'CarePlus',
    stock: 250,
    deliveryDate: 'Delivery Tomorrow',
    specifications: {
      'Approved Certs': 'ISO Certified',
      'Contains': 'Bandages, Antiseptics, Scissors, Cold Pack',
      'Expiry Date': 'July 2029'
    }
  },

  // Sports & Fitness
  {
    id: 'prod_15',
    name: 'Non-Slip Eco Yoga Mat',
    description: 'Premium biodegradable TPE yoga mat with dual-layer texturing for robust ground grip and excellent joint cushioning alignment.',
    price: 999,
    originalPrice: 1999,
    rating: 4.6,
    reviewsCount: 750,
    image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?q=80&w=600&auto=format&fit=crop',
    category: 'sports_fitness',
    brand: 'FitGo',
    stock: 180,
    deliveryDate: 'Delivery Tomorrow',
    variants: {
      colors: ['Lilac Purple', 'Emerald Forest', 'Sky Teal']
    },
    specifications: {
      'Thickness': '6mm Dual Foam',
      'Material': 'Eco-Friendly TPE',
      'Dimensions': '183cm x 61cm',
      'Carry Strap': 'Included'
    }
  },

  // Books & Stationery
  {
    id: 'prod_16',
    name: 'Atomic Habits (Paperback)',
    description: 'The revolutionary guide by James Clear on building good habits, breaking bad ones, and gaining 1% improvement everyday.',
    price: 399,
    originalPrice: 599,
    rating: 4.9,
    reviewsCount: 5200,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop',
    category: 'books_stationery',
    brand: 'Penguin',
    stock: 800,
    deliveryDate: 'Delivery Tomorrow',
    specifications: {
      'Author': 'James Clear',
      'Publisher': 'Penguin Random House',
      'Language': 'English',
      'Pages': '320'
    },
    isBestSeller: true
  }
];

export const MOCK_COUPONS: Coupon[] = [
  { code: 'SESHOP10', discountType: 'percentage', value: 10, description: 'Get 10% off on your entire shopping cart!', minPurchase: 500 },
  { code: 'TODAYDEAL', discountType: 'percentage', value: 25, description: 'Special 25% off for Today\'s Deals items', minPurchase: 1000 },
  { code: 'WELCOMES500', discountType: 'fixed', value: 500, description: 'Flat ₹500 off on first purchase above ₹3000', minPurchase: 3000 },
  { code: 'FREESHIP', discountType: 'fixed', value: 80, description: 'Save ₹80 flat, equivalent to free express shipping', minPurchase: 499 }
];

export const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr_1',
    name: 'Siddu Patil',
    phone: '+91 98765 43210',
    street: '12, Crescent Heights, MG Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    zipCode: '560001',
    isDefault: true
  },
  {
    id: 'addr_2',
    name: 'S. P. Patil (Home Office)',
    phone: '+91 91234 56789',
    street: 'Plot No 45, Greenfield Layout, Indira Nagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    zipCode: '560038',
    isDefault: false
  }
];

// Translatable content
export const TRANSLATIONS = {
  en: {
    appName: 'E-Shopy',
    tagline: 'Everything You Need, Delivered to Your Doorstep.',
    searchPlaceholder: 'Search for products, categories, brands...',
    categories: 'Categories',
    todaysDeals: "Today's Deals",
    flashSale: 'Flash Sale',
    newArrivals: 'New Arrivals',
    bestSellers: 'Best Sellers',
    trending: 'Trending Products',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    reviews: 'Reviews',
    specifications: 'Specifications',
    price: 'Price',
    originalPrice: 'M.R.P.',
    shipping: 'Shipping',
    taxes: 'Estimated Taxes',
    discount: 'Discount',
    grandTotal: 'Total Amount',
    checkout: 'Checkout',
    placeOrder: 'Place Order',
    cartEmpty: 'Your Cart is Empty',
    shopNow: 'Shop Now',
    apply: 'Apply',
    couponCode: 'Enter Coupon Code',
    addressBook: 'Delivery Address',
    addAddress: 'Add New Address',
    roleCustomer: 'Shopping App',
    roleSeller: 'Seller Console',
    roleAdmin: 'Control Room',
    roleDelivery: 'Courier Tracker',
    liveChat: 'AI Shopping Assistant',
    voiceSearch: 'Voice Search (Simulated)',
    barcodeScanner: 'Scan Code',
    orderHistory: 'Order History',
    returnsRefunds: 'Returns & Refunds',
    rewards: 'Loyalty Rewards',
    walletBalance: 'Wallet Balance',
    welcomeBack: 'Welcome Back!',
    notificationTitle: 'Notifications',
    deliveryBoy: 'Delivery Boy',
    eta: 'Estimated Time',
    otp: 'Delivery OTP',
    customerSupport: 'Support Desk'
  },
  kn: {
    appName: 'ಇ-ಶಾಪೀ (E-Shopy)',
    tagline: 'ನಿಮಗೆ ಬೇಕಾಗಿರುವುದೆಲ್ಲವೂ, ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲಿಗೆ.',
    searchPlaceholder: 'ಉತ್ಪನ್ನಗಳು, ವಿಭಾಗಗಳು, ಬ್ರ್ಯಾಂಡ್‌ಗಳಿಗಾಗಿ ಹುಡುಕಿ...',
    categories: 'ವಿಭಾಗಗಳು',
    todaysDeals: 'ಇಂದಿನ ಡೀಲ್‌ಗಳು',
    flashSale: 'ಫ್ಲ್ಯಾಶ್ ಸೇಲ್',
    newArrivals: 'ಹೊಸ ಆಗಮನಗಳು',
    bestSellers: 'ಹೆಚ್ಚು ಮಾರಾಟವಾಗುವವು',
    trending: 'ಟ್ರೆಂಡಿಂಗ್ ಉತ್ಪನ್ನಗಳು',
    addToCart: 'ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ',
    buyNow: 'ಈಗಲೇ ಖರೀದಿಸಿ',
    reviews: 'ವಿಮರ್ಶೆಗಳು',
    specifications: 'ವಿಶೇಷಣಗಳು',
    price: 'ಬೆಲೆ',
    originalPrice: 'ಮೂಲ ಬೆಲೆ',
    shipping: 'ಡೆಲಿವರಿ ಶುಲ್ಕ',
    taxes: 'ಅಂದಾಜು ತೆರಿಗೆಗಳು',
    discount: 'ರಿಯಾಯಿತಿ',
    grandTotal: 'ಒಟ್ಟು ಮೊತ್ತ',
    checkout: 'ಚೆಕೌಟ್',
    placeOrder: 'ಆರ್ಡರ್ ಮಾಡಿ',
    cartEmpty: 'ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ',
    shopNow: 'ಈಗಲೇ ಖರೀದಿಸಿ',
    apply: 'ಅನ್ವಯಿಸು',
    couponCode: 'ಕೂಪನ್ ಕೋಡ್ ಹಾಕಿ',
    addressBook: 'ಡೆಲಿವರಿ ವಿಳಾಸ',
    addAddress: 'ಹೊಸ ವಿಳಾಸ ಸೇರಿಸಿ',
    roleCustomer: 'ಗ್ರಾಹಕ ಆಪ್',
    roleSeller: 'ಮಾರಾಟಗಾರರ ಪ್ಯಾನೆಲ್',
    roleAdmin: 'ಆಡಳಿತ ಮಂಡಳಿ',
    roleDelivery: 'ಡೆಲಿವರಿ ಪಾಲುದಾರ',
    liveChat: 'AI ಶಾಪಿಂಗ್ ಸಹಾಯಕ',
    voiceSearch: 'ಧ್ವನಿ ಹುಡುಕಾಟ',
    barcodeScanner: 'ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
    orderHistory: 'ಆರ್ಡರ್ ಇತಿಹಾಸ',
    returnsRefunds: 'ರಿಟರ್ನ್ಸ್ ಮತ್ತು ಮರುಪಾವತಿಗಳು',
    rewards: 'ಲಾಯಲ್ಟಿ ಬಹುಮಾನಗಳು',
    walletBalance: 'ವ್ಯಾಲೆಟ್ ಬ್ಯಾಲೆನ್ಸ್',
    welcomeBack: 'ಮತ್ತೆ ಸ್ವಾಗತ!',
    notificationTitle: 'ಸೂಚನೆಗಳು',
    deliveryBoy: 'ಡೆಲಿವರಿ ಬಾಯ್',
    eta: 'ಅಂದಾಜು ಸಮಯ',
    otp: 'ಡೆಲಿವರಿ OTP',
    customerSupport: 'ಗ್ರಾಹಕ ಬೆಂಬಲ'
  },
  hi: {
    appName: 'ई-शॉपी (E-Shopy)',
    tagline: 'वह सब कुछ जो आपको चाहिए, आपके द्वार पर।',
    searchPlaceholder: 'उत्पादों, श्रेणियों, ब्रांडों की खोज करें...',
    categories: 'श्रेणियाँ',
    todaysDeals: 'आज के डील्स',
    flashSale: 'फ्लैश सेल',
    newArrivals: 'नए उत्पाद',
    bestSellers: 'सबसे लोकप्रिय',
    trending: 'ट्रेंडिंग उत्पाद',
    addToCart: 'कार्ट में डालें',
    buyNow: 'अभी खरीदें',
    reviews: 'समीक्षाएं',
    specifications: 'विशेष विवरण',
    price: 'कीमत',
    originalPrice: 'अंकित मूल्य',
    shipping: 'शिपिंग शुल्क',
    taxes: 'अनुमानित कर',
    discount: 'छूट',
    grandTotal: 'कुल राशि',
    checkout: 'चेकआउट',
    placeOrder: 'ऑर्डर दें',
    cartEmpty: 'आपकी कार्ट खाली है',
    shopNow: 'अभी खरीदें',
    apply: 'लागू करें',
    couponCode: 'कूपन कोड दर्ज करें',
    addressBook: 'डिलिवरी पता',
    addAddress: 'नया पता जोड़ें',
    roleCustomer: 'ग्राहक ऐप',
    roleSeller: 'विक्रेता पैनल',
    roleAdmin: 'प्रशासक पैनल',
    roleDelivery: 'डिलिवरी पार्टनर',
    liveChat: 'AI शॉपिंग सहायक',
    voiceSearch: 'आवाज से खोजें',
    barcodeScanner: 'कोड स्कैन करें',
    orderHistory: 'ऑर्डर इतिहास',
    returnsRefunds: 'रिटर्न और रिफंड',
    rewards: 'वफादारी पुरस्कार',
    walletBalance: 'वॉलेट बैलेंस',
    welcomeBack: 'आपका स्वागत है!',
    notificationTitle: 'सूचनाएं',
    deliveryBoy: 'डिलिवरी बॉय',
    eta: 'अनुमानित समय',
    otp: 'डिलिवरी ओटीपी',
    customerSupport: 'ग्राहक सहायता'
  }
};
