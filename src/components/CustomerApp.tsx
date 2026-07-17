/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, ShoppingCart, Heart, Sparkles, MapPin, Tag, ChevronRight, 
  Mic, Camera, Star, Share2, Info, Check, Plus, Minus, CreditCard, 
  Wallet, Trophy, Phone, Gift, Calendar, ArrowRight, Languages, Sun, Moon,
  Download, ClipboardList
} from 'lucide-react';
import { Product, CartItem, Address, Coupon, Order } from '../types';
import { CATEGORIES, MOCK_COUPONS } from '../data';
import { downloadOrderInvoice } from '../utils/download';

interface CustomerAppProps {
  products: Product[];
  orders: Order[];
  onPlaceOrder: (orderData: any) => Promise<any>;
  lang: 'en' | 'kn' | 'hi';
  t: Record<string, string>;
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
}

export default function CustomerApp({ 
  products, orders, onPlaceOrder, lang, t, selectedProduct, setSelectedProduct 
}: CustomerAppProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  // Modals
  const [zoomImage, setZoomImage] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [voiceSearchActive, setVoiceSearchActive] = useState(false);

  // Product page variations
  const [chosenColor, setChosenColor] = useState<string>('');
  const [chosenSize, setChosenSize] = useState<string>('');

  // Checkout configurations
  const [selectedAddressIdx, setSelectedAddressIdx] = useState(0);
  const [chosenPaymentMethod, setChosenPaymentMethod] = useState('UPI / GPay');
  const [activeCouponCode, setActiveCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [giftWrapAll, setGiftWrapAll] = useState(false);

  // Wallet and Loyalty Rewards
  const [walletBalance, setWalletBalance] = useState(1500); // INR
  const [rewardsPoints, setRewardsPoints] = useState(320); // Multi-tier loyalty

  // AI Personalized recommendations
  const [aiRecommendations, setAiRecommendations] = useState<Product[]>([]);
  const [loadingAi, setLoadingAi] = useState(false);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);

  const addresses: Address[] = [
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

  // Sync active order if orders change
  useEffect(() => {
    if (orders.length > 0) {
      // Find the most recent unfinished order to track
      const active = orders.find(o => o.status !== 'delivered' && o.status !== 'returned') || orders[0];
      setActiveOrder(active);
    }
  }, [orders]);

  // Load AI personalized suggestions based on cart history
  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoadingAi(true);
      try {
        const response = await fetch('/api/gemini/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cartItemNames: cart.map(item => item.product.name),
            recentlyViewedNames: selectedProduct ? [selectedProduct.name] : []
          })
        });
        const recommendedIds = await response.json();
        const items = products.filter(p => recommendedIds.includes(p.id));
        setAiRecommendations(items.length > 0 ? items : products.slice(0, 3));
      } catch (err) {
        console.error(err);
        setAiRecommendations(products.slice(0, 3));
      } finally {
        setLoadingAi(false);
      }
    };

    fetchRecommendations();
  }, [cart, selectedProduct, products]);

  // Voice search simulation
  const triggerVoiceSearch = () => {
    setVoiceSearchActive(true);
    // Simulate spoken voice command parsing after 2 seconds
    setTimeout(() => {
      setVoiceSearchActive(false);
      const voiceQueries = ['tea', 'shoes', 'phone', 'laptop', 'book'];
      const randomQuery = voiceQueries[Math.floor(Math.random() * voiceQueries.length)];
      setSearchQuery(randomQuery);
    }, 2000);
  };

  // Barcode / QR Scanner simulation
  const triggerScanner = (mockId: string) => {
    setShowScanner(false);
    const item = products.find(p => p.id === mockId);
    if (item) {
      setSelectedProduct(item);
      setChosenColor(item.variants?.colors?.[0] || '');
      setChosenSize(item.variants?.sizes?.[0] || '');
    }
  };

  // Cart operations
  const addToCart = (product: Product, color?: string, size?: string) => {
    setCart(prev => {
      const exists = prev.find(item => 
        item.product.id === product.id && 
        item.selectedColor === color && 
        item.selectedSize === size
      );
      if (exists) {
        return prev.map(item => 
          (item.product.id === product.id && item.selectedColor === color && item.selectedSize === size)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1, selectedColor: color, selectedSize: size }];
    });
    // Add reward points for engaging
    setRewardsPoints(prev => prev + 10);
  };

  const updateCartQty = (idx: number, delta: number) => {
    setCart(prev => prev.map((item, i) => {
      if (i === idx) {
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? { ...item, quantity: nextQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (idx: number) => {
    setCart(prev => prev.filter((_, i) => i !== idx));
  };

  const toggleWishlist = (id: string) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleApplyCoupon = () => {
    const code = activeCouponCode.trim().toUpperCase();
    const found = MOCK_COUPONS.find(c => c.code === code);
    if (found) {
      setAppliedCoupon(found);
    } else {
      alert('Invalid Coupon Code');
      setAppliedCoupon(null);
    }
  };

  // Math totals
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discount = Math.floor((subtotal * appliedCoupon.value) / 100);
    } else {
      discount = appliedCoupon.value;
    }
  }
  const shipping = subtotal > 499 || subtotal === 0 ? 0 : 80;
  const tax = Math.floor((subtotal - discount) * 0.18); // 18% GST standard
  const totalAmount = subtotal - discount + shipping + tax;

  const handlePlaceOrderSubmit = async () => {
    if (chosenPaymentMethod === 'E-Shopy Wallet' && walletBalance < totalAmount) {
      alert('Insufficient wallet balance! Please choose another payment method.');
      return;
    }

    const orderData = {
      items: cart,
      address: addresses[selectedAddressIdx],
      paymentMethod: chosenPaymentMethod,
      subtotal,
      discount,
      shipping,
      tax,
      total: totalAmount
    };

    try {
      const placedOrder = await onPlaceOrder(orderData);
      setLastPlacedOrder(placedOrder || null);
      
      // Update wallet if paid by wallet
      if (chosenPaymentMethod === 'E-Shopy Wallet') {
        setWalletBalance(prev => prev - totalAmount);
      }

      // Add major loyalty rewards
      setRewardsPoints(prev => prev + Math.floor(totalAmount / 10));
      
      setCart([]);
      setAppliedCoupon(null);
      setActiveCouponCode('');
      setCheckoutSuccess(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRedeemLoyalty = () => {
    if (rewardsPoints >= 100) {
      setWalletBalance(prev => prev + 50); // Redeem 100 pts for 50 INR
      setRewardsPoints(prev => prev - 100);
    } else {
      alert('Minimum 100 loyalty points required to redeem.');
    }
  };

  // Filter products by search and category
  const filteredProducts = products.filter(p => {
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Search Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-4 rounded-xl shadow-xs">
        {/* Brand slogan */}
        <div className="flex items-center gap-3">
          <div className="bg-[#2563EB]/10 p-2.5 rounded-xl">
            <Sparkles className="w-5.5 h-5.5 text-[#F97316] animate-bounce" />
          </div>
          <div>
            <span className="text-xs text-brand-blue dark:text-blue-450 font-bold tracking-widest uppercase">Live Platform</span>
            <p className="text-xs text-slate-500">{t.tagline}</p>
          </div>
        </div>

        {/* Dynamic Search Box */}
        <div className="flex items-center gap-2 flex-1 max-w-xl">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-lg pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:border-[#2563EB] text-slate-850 dark:text-slate-100"
            />
            {/* Voice microphone click */}
            <button 
              onClick={triggerVoiceSearch}
              className={`absolute right-3 top-3 p-1 rounded-lg text-slate-400 hover:text-brand-blue cursor-pointer ${voiceSearchActive ? 'text-brand-orange animate-ping' : ''}`}
              title={t.voiceSearch}
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>

          {/* Barcode/QR scan */}
          <button 
            onClick={() => setShowScanner(true)}
            className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:border-brand-orange transition-colors cursor-pointer"
            title={t.barcodeScanner}
          >
            <Camera className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Action icons (Wishlist, Cart) */}
        <div className="flex items-center gap-5">
          <button 
            onClick={() => alert(`Your Wishlist contains ${wishlist.length} item(s).`)}
            className="relative p-2 text-slate-600 dark:text-slate-400 hover:text-brand-orange cursor-pointer"
          >
            <Heart className="w-5.5 h-5.5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[9px] w-4.5 h-4.5 flex items-center justify-center rounded-full border border-white font-bold">
                {wishlist.length}
              </span>
            )}
          </button>

          <button 
            onClick={() => setShowCart(true)}
            className="relative p-2 text-slate-600 dark:text-slate-400 hover:text-brand-blue cursor-pointer"
          >
            <ShoppingCart className="w-5.5 h-5.5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[9px] w-4.5 h-4.5 flex items-center justify-center rounded-full border border-white font-bold">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Voice search listening overlay */}
      {voiceSearchActive && (
        <div className="p-4 bg-orange-50 dark:bg-orange-950/20 border border-brand-orange/30 rounded-xl text-center text-sm font-bold text-brand-orange flex items-center justify-center gap-2 animate-pulse">
          <LoaderSpinner /> Listening to speech input... (Kannada, English, Hindi supported)
        </div>
      )}

      {/* Hero Banner Slider */}
      <div className="relative rounded-xl overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950 p-8 md:p-12 text-white shadow-xl">
        <div className="absolute inset-0 bg-black/15"></div>
        <div className="relative max-w-md space-y-4 z-20">
          <span className="bg-[#F97316] text-white text-[10px] font-extrabold tracking-widest px-3 py-1 rounded uppercase">
            {t.flashSale} • FLAT 60% OFF
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none uppercase">UP TO 60% OFF</h1>
          <p className="text-sm text-slate-300 leading-relaxed">Premium Electronics & Modern Accessories with Express Logistics.</p>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                const specItem = products.find(p => p.id === 'prod_1');
                if (specItem) setSelectedProduct(specItem);
              }}
              className="bg-[#2563EB] hover:bg-blue-600 text-white font-extrabold py-2.5 px-6 rounded text-xs uppercase tracking-wider cursor-pointer transition-all flex items-center gap-1.5"
            >
              Shop Now <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        {/* Floating background glass elements */}
        <div className="absolute right-12 md:right-24 top-1/2 -translate-y-1/2 hidden sm:flex gap-4 z-10">
          <div className="w-24 h-32 md:w-32 md:h-40 bg-white/10 backdrop-blur-md rounded-lg border border-white/20"></div>
          <div className="w-24 h-32 md:w-32 md:h-40 bg-white/20 backdrop-blur-md rounded-lg border border-white/30 transform translate-y-4"></div>
        </div>
      </div>

      {/* Interactive Hub grid: Categories and Loyalty Wallet */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Categories navigation */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
            <h3 className="font-bold text-base flex items-center gap-2 border-l-4 border-brand-orange pl-3 text-slate-800 dark:text-white">
              {t.categories} ({CATEGORIES.length})
            </h3>
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#F97316] tracking-wide">
              <span className="animate-pulse text-[14px]">●</span> LIVE FLASH SALE
            </div>
          </div>
          
          <div className="flex overflow-x-auto gap-6 pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`flex-shrink-0 text-xs font-bold uppercase tracking-wider pb-2.5 cursor-pointer transition-all ${
                selectedCategory === 'all' 
                  ? 'text-[#2563EB] border-b-2 border-[#2563EB] font-extrabold' 
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 border-b-2 border-transparent'
              }`}
            >
              All Items
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex-shrink-0 text-xs font-bold uppercase tracking-wider pb-2.5 cursor-pointer transition-all flex items-center gap-1.5 ${
                  selectedCategory === cat.id 
                    ? 'text-[#2563EB] border-b-2 border-[#2563EB] font-extrabold' 
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 border-b-2 border-transparent'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Loyalty Rewards Wallet Card */}
        <div className="lg:col-span-1 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-xl p-4 border border-slate-800 shadow-lg flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Wallet Balance</span>
              <h4 className="text-xl font-bold flex items-center gap-1 mt-0.5">
                <Wallet className="w-5 h-5 text-brand-orange" />
                ₹{walletBalance}
              </h4>
            </div>
            <div className="bg-brand-orange/10 p-2 rounded-xl border border-brand-orange/30">
              <Trophy className="w-5 h-5 text-brand-orange animate-pulse" />
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center text-xs">
            <div>
              <span className="text-slate-400">Loyalty Points: <strong>{rewardsPoints} pts</strong></span>
            </div>
            {rewardsPoints >= 100 && (
              <button 
                onClick={handleRedeemLoyalty}
                className="bg-brand-orange hover:bg-orange-600 text-white font-bold py-1 px-2.5 rounded-lg text-[10px] cursor-pointer"
              >
                Redeem ₹50
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Catalog View (Today's Deals, Flash Sale, Best Sellers) */}
      <div className="space-y-4">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-lg font-bold border-l-4 border-[#F97316] pl-3 text-slate-800 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4.5 h-4.5 text-brand-orange" />
            Recommended Marketplace Listings
          </h3>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800">
            <p className="text-sm text-slate-400">No items listed match the selected category filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filteredProducts.map(prod => (
              <div 
                key={prod.id} 
                className="bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-100 dark:border-slate-800/80 overflow-hidden flex flex-col hover:shadow-md transition-shadow relative"
              >
                {/* Sale flag */}
                {prod.isFlashSale && (
                  <span className="absolute top-3 left-3 bg-[#F97316] text-[10px] font-bold text-white px-2 py-0.5 rounded z-10 uppercase tracking-wider">
                    {t.flashSale || "Flash Sale"}
                  </span>
                )}
                {prod.isTodayDeal && (
                  <span className="absolute top-3 left-3 bg-[#2563EB] text-[10px] font-bold text-white px-2 py-0.5 rounded z-10 uppercase tracking-wider">
                    {t.todayDeal || "Today's Deal"}
                  </span>
                )}

                <div 
                  onClick={() => {
                    setSelectedProduct(prod);
                    setChosenColor(prod.variants?.colors?.[0] || '');
                    setChosenSize(prod.variants?.sizes?.[0] || '');
                  }}
                  className="cursor-pointer flex flex-col"
                >
                  <div className="h-44 bg-slate-50 dark:bg-slate-950 relative overflow-hidden flex items-center justify-center">
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                    />
                  </div>
                  <div className="p-3.5 flex flex-col flex-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{prod.brand}</span>
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 line-clamp-1 mb-1">{prod.name}</h4>
                    
                    {/* Stars rating */}
                    <div className="flex items-center gap-1 mb-2">
                      <div className="flex text-yellow-400 text-[10px]">★★★★★</div>
                      <span className="text-[10px] text-slate-400 font-bold">(1.2k)</span>
                    </div>

                    <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800/50 flex items-center justify-between">
                      <div>
                        {prod.originalPrice > prod.price && (
                          <span className="text-xs text-slate-400 line-through block">₹{prod.originalPrice}</span>
                        )}
                        <p className="text-base font-bold text-slate-900 dark:text-white">₹{prod.price}</p>
                      </div>

                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(prod, prod.variants?.colors?.[0], prod.variants?.sizes?.[0]);
                        }}
                        className="bg-[#2563EB] hover:bg-blue-600 text-white font-bold p-2 rounded transition-all cursor-pointer shadow-sm"
                        title={t.addToCart}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Gemini AI Personalized Shopping Strip */}
      <div className="bg-gradient-to-r from-blue-50/50 to-orange-50/50 dark:from-slate-950/20 dark:to-slate-950/40 p-5 rounded-2xl border border-brand-blue/15 space-y-3.5">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4.5 h-4.5 text-brand-orange animate-pulse" />
            Frequently Bought Together (Personalized for Siddu)
          </h4>
          <span className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Driven by Gemini AI</span>
        </div>

        {loadingAi ? (
          <div className="text-center py-6 text-xs text-slate-400">Analyzing history...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {aiRecommendations.map(prod => (
              <div 
                key={prod.id}
                onClick={() => setSelectedProduct(prod)}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-2.5 flex items-center gap-3.5 cursor-pointer hover:border-brand-orange transition-colors"
              >
                <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" className="w-12 h-12 object-cover rounded-lg" />
                <div className="flex-1 min-w-0">
                  <h5 className="font-semibold text-xs text-slate-800 dark:text-white truncate">{prod.name}</h5>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-300">₹{prod.price}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Active Order tracking banner if any */}
      {activeOrder && (
        <div className="border border-brand-orange/25 p-4 rounded-xl bg-orange-50/10 dark:bg-orange-950/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-brand-orange animate-pulse" />
            <div>
              <h4 className="font-bold text-xs">Tracking Order {activeOrder.id}</h4>
              <span className="text-xs text-slate-500 capitalize">Courier Status: <strong>{activeOrder.status.replace(/_/g, ' ')}</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-400">
              <span className={`w-2.5 h-2.5 rounded-full ${activeOrder.trackingStep >= 1 ? 'bg-brand-blue' : 'bg-slate-200'}`}></span>
              <span>Packed</span>
              <ChevronRight className="w-3 h-3" />
              <span className={`w-2.5 h-2.5 rounded-full ${activeOrder.trackingStep >= 2 ? 'bg-brand-blue' : 'bg-slate-200'}`}></span>
              <span>Shipped</span>
              <ChevronRight className="w-3 h-3" />
              <span className={`w-2.5 h-2.5 rounded-full ${activeOrder.trackingStep >= 3 ? 'bg-brand-orange animate-ping' : 'bg-slate-200'}`}></span>
              <span>On Road</span>
            </div>

            {activeOrder.deliveryOTP && activeOrder.status === 'out_for_delivery' && (
              <div className="bg-brand-orange/20 text-brand-orange py-1 px-3 rounded-lg text-xs font-bold font-mono">
                {t.otp}: {activeOrder.deliveryOTP}
              </div>
            )}

            <button
              onClick={() => downloadOrderInvoice(activeOrder)}
              className="bg-brand-blue hover:bg-blue-600 text-white font-bold py-1 px-3 rounded-lg text-xs cursor-pointer flex items-center gap-1.5 transition-colors"
              title="Download Tax Invoice"
            >
              <Download className="w-3.5 h-3.5" /> Invoice
            </button>
          </div>
        </div>
      )}

      {/* Customer Order History & Invoice Center */}
      <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-5 rounded-2xl shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2 border-l-4 border-brand-blue pl-3">
          <ClipboardList className="w-4.5 h-4.5 text-brand-blue" />
          Your Orders & Invoices
        </h3>
        {orders.length === 0 ? (
          <p className="text-xs text-slate-400">You haven't placed any orders yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {orders.map(order => (
              <div key={order.id} className="border border-slate-100 dark:border-slate-800 rounded-xl p-3.5 flex flex-col justify-between hover:border-brand-blue/40 transition-colors bg-slate-50/30 dark:bg-slate-950/20">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block">ID: {order.id}</span>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white mt-0.5">
                      {order.items.length} item(s) • ₹{order.total}
                    </h4>
                    <span className="text-[10px] text-slate-500 block mt-1">
                      Placed: {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold capitalize ${
                    order.status === 'delivered' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400' 
                      : order.status === 'returned'
                      ? 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400'
                      : 'bg-brand-orange/10 text-brand-orange'
                  }`}>
                    {order.status}
                  </span>
                </div>
                
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 truncate max-w-[150px]">
                    Pay: {order.paymentMethod}
                  </span>
                  <button
                    onClick={() => downloadOrderInvoice(order)}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 hover:bg-brand-blue hover:text-white hover:border-brand-blue dark:hover:bg-brand-blue dark:hover:text-white text-slate-600 dark:text-slate-400 font-bold py-1.5 px-3 rounded-lg text-xs cursor-pointer flex items-center gap-1 transition-all"
                  >
                    <Download className="w-3 h-3" /> Invoice
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PRODUCT PAGE MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative flex flex-col md:flex-row gap-6">
            
            {/* Close button */}
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-full text-slate-500 cursor-pointer z-20"
            >
              <Minus className="w-5 h-5" />
            </button>

            {/* HD Image and Zoom */}
            <div className="md:w-1/2 space-y-3">
              <div 
                onClick={() => setZoomImage(!zoomImage)}
                className={`overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-950 aspect-square cursor-zoom-in relative ${zoomImage ? 'border-2 border-brand-orange' : ''}`}
              >
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-300 ${zoomImage ? 'scale-150' : ''}`} 
                />
                <span className="absolute bottom-3 right-3 bg-black/60 text-white text-[10px] px-2 py-1 rounded-lg">
                  Click to Zoom HD
                </span>
              </div>
            </div>

            {/* Description & Selection */}
            <div className="md:w-1/2 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs font-bold text-brand-blue uppercase">{selectedProduct.brand}</span>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white mt-1">{selectedProduct.name}</h2>

                {/* Rating */}
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="flex items-center gap-0.5 text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-lg">
                    {selectedProduct.rating} <Star className="w-3 h-3 fill-green-700" />
                  </span>
                  <span className="text-xs text-slate-400">({selectedProduct.reviewsCount} {t.reviews})</span>
                </div>

                <div className="flex items-baseline gap-2 mt-4">
                  <span className="text-xl font-extrabold text-slate-900 dark:text-white">₹{selectedProduct.price}</span>
                  <span className="text-xs text-slate-400 line-through">₹{selectedProduct.originalPrice}</span>
                </div>

                <p className="text-xs text-slate-500 mt-3.5 leading-relaxed">{selectedProduct.description}</p>

                {/* Variants Selection */}
                {selectedProduct.variants?.colors && (
                  <div className="mt-4">
                    <span className="text-xs font-semibold text-slate-400 block mb-1.5">Available Colors:</span>
                    <div className="flex gap-2">
                      {selectedProduct.variants.colors.map(col => (
                        <button
                          key={col}
                          onClick={() => setChosenColor(col)}
                          className={`text-xs px-3 py-1 rounded-lg border cursor-pointer ${chosenColor === col ? 'border-brand-blue bg-brand-blue/10 text-brand-blue font-semibold' : 'border-slate-200 text-slate-600'}`}
                        >
                          {col}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProduct.variants?.sizes && (
                  <div className="mt-4">
                    <span className="text-xs font-semibold text-slate-400 block mb-1.5">Select Size:</span>
                    <div className="flex gap-2">
                      {selectedProduct.variants.sizes.map(sz => (
                        <button
                          key={sz}
                          onClick={() => setChosenSize(sz)}
                          className={`text-xs px-3 py-1 rounded-lg border cursor-pointer ${chosenSize === sz ? 'border-brand-blue bg-brand-blue/10 text-brand-blue font-semibold' : 'border-slate-200 text-slate-600'}`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Specs List */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-3.5">
                <span className="text-xs font-bold text-slate-400 block uppercase mb-2">{t.specifications}</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(selectedProduct.specifications).map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-1">
                      <span className="text-slate-400">{k}</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2.5 pt-4">
                <button
                  onClick={() => {
                    addToCart(selectedProduct, chosenColor, chosenSize);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 bg-brand-blue hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-xl text-xs cursor-pointer flex items-center justify-center gap-1"
                >
                  <ShoppingCart className="w-4 h-4" /> Add to Shopping Cart
                </button>
                <button
                  onClick={() => {
                    toggleWishlist(selectedProduct.id);
                  }}
                  className="p-3 border border-slate-200 dark:border-slate-800 hover:border-brand-orange text-slate-500 hover:text-brand-orange rounded-xl cursor-pointer"
                >
                  <Heart className="w-5 h-5" />
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* SHOPPING CART DRAWER MODAL */}
      {showCart && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex justify-end">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-800 pb-3 mb-4">
                <h3 className="font-extrabold text-base flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-brand-blue" />
                  Your Shopping Cart ({cart.length})
                </h3>
                <button onClick={() => setShowCart(false)} className="p-1 hover:bg-slate-100 rounded-lg cursor-pointer">
                  <Minus className="w-5 h-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-sm text-slate-400 mb-4">{t.cartEmpty}</p>
                  <button 
                    onClick={() => setShowCart(false)}
                    className="bg-brand-blue text-white text-xs font-bold py-2 px-6 rounded-xl"
                  >
                    {t.shopNow}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3.5 border-b border-slate-50 dark:border-slate-800/50 pb-3">
                      <img src={item.product.image} alt={item.product.name} referrerPolicy="no-referrer" className="w-12 h-12 object-cover rounded-lg" />
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-xs text-slate-800 dark:text-white truncate">{item.product.name}</h4>
                        <span className="text-[10px] text-slate-400 block">
                          {item.selectedColor} {item.selectedSize ? `| ${item.selectedSize}` : ''}
                        </span>
                        <span className="text-xs font-extrabold text-slate-900 dark:text-slate-200">₹{item.product.price}</span>
                      </div>

                      <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 px-2 py-1 rounded-lg">
                        <button onClick={() => updateCartQty(idx, -1)} className="p-0.5 text-slate-500 hover:text-brand-blue">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateCartQty(idx, 1)} className="p-0.5 text-slate-500 hover:text-brand-blue">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Calculations and Checkouts */}
            {cart.length > 0 && (
              <div className="border-t border-slate-150 dark:border-slate-800 pt-4 mt-6 space-y-4">
                {/* Coupon Application */}
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={activeCouponCode}
                    onChange={e => setActiveCouponCode(e.target.value)}
                    placeholder={t.couponCode}
                    className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-blue uppercase"
                  />
                  <button 
                    onClick={handleApplyCoupon}
                    className="bg-brand-blue text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
                  >
                    {t.apply}
                  </button>
                </div>

                {appliedCoupon && (
                  <div className="bg-dashed bg-green-50/20 border border-green-500/30 p-2.5 rounded-xl flex justify-between items-center text-xs">
                    <span className="font-bold text-green-600">Applied: {appliedCoupon.code}</span>
                    <button onClick={() => setAppliedCoupon(null)} className="text-slate-400 hover:text-red-500">
                      <Minus className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>{t.discount}</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-500">
                    <span>{t.shipping}</span>
                    <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>{t.taxes} (18% GST)</span>
                    <span>₹{tax}</span>
                  </div>
                  <div className="flex justify-between text-slate-900 dark:text-white font-extrabold text-sm border-t border-slate-100 dark:border-slate-800 pt-2">
                    <span>{t.grandTotal}</span>
                    <span>₹{totalAmount}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowCart(false);
                    setShowCheckout(true);
                  }}
                  className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-3 rounded-xl text-xs cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <CreditCard className="w-4.5 h-4.5" /> Proceed to checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-2xl w-full p-6 rounded-3xl shadow-2xl relative space-y-5">
            <button onClick={() => setShowCheckout(false)} className="absolute top-4 right-4 p-1 bg-slate-100 dark:bg-slate-800 rounded-full cursor-pointer">
              <Minus className="w-5 h-5" />
            </button>

            <h3 className="font-extrabold text-lg border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-1.5">
              <Check className="w-5 h-5 text-amber-500" />
              E-Shopy Secure Checkout Payment
            </h3>

            {checkoutSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 bg-green-100 text-green-600 flex items-center justify-center rounded-full mx-auto animate-bounce">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-base text-slate-800 dark:text-white">Order placed successfully!</h4>
                <p className="text-xs text-slate-400">Tracking details, delivery OTP, and invoices mapped onto your account summary.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
                  {lastPlacedOrder && (
                    <button
                      onClick={() => downloadOrderInvoice(lastPlacedOrder)}
                      className="inline-flex items-center gap-1.5 bg-brand-blue hover:bg-blue-600 text-white text-xs font-bold py-2.5 px-5 rounded-xl cursor-pointer shadow-sm hover:shadow transition-all"
                    >
                      <Download className="w-4 h-4" /> Download Official Invoice
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setCheckoutSuccess(false);
                      setShowCheckout(false);
                    }}
                    className="inline-flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold py-2.5 px-5 rounded-xl cursor-pointer transition-all"
                  >
                    Close & Keep Shopping
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Addresses and delivery schedules */}
                <div className="space-y-4">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">{t.addressBook}</span>
                  <div className="space-y-2">
                    {addresses.map((addr, idx) => (
                      <div 
                        key={addr.id}
                        onClick={() => setSelectedAddressIdx(idx)}
                        className={`p-3 rounded-xl border cursor-pointer text-xs transition-colors ${selectedAddressIdx === idx ? 'border-brand-blue bg-blue-50/10' : 'border-slate-150'}`}
                      >
                        <p className="font-bold">{addr.name}</p>
                        <p className="text-slate-500 mt-0.5">{addr.street}, {addr.city}</p>
                        <span className="text-slate-400 block mt-1">{addr.phone}</span>
                      </div>
                    ))}
                  </div>

                  {/* Gift Wrap option */}
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="gift"
                      checked={giftWrapAll}
                      onChange={e => setGiftWrapAll(e.target.checked)}
                      className="rounded border-slate-300 text-brand-blue focus:ring-brand-blue h-4 w-4"
                    />
                    <label htmlFor="gift" className="text-xs text-slate-600 flex items-center gap-1">
                      <Gift className="w-4 h-4 text-brand-orange" />
                      Apply Premium Gift Wrapping (+₹30)
                    </label>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="space-y-4">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Payment Gateway Selection</span>
                  
                  <div className="grid grid-cols-1 gap-2">
                    {['UPI / GPay', 'PhonePe', 'Credit Card / Net Banking', 'E-Shopy Wallet', 'Cash on Delivery'].map(method => (
                      <div 
                        key={method}
                        onClick={() => setChosenPaymentMethod(method)}
                        className={`p-3 rounded-xl border cursor-pointer text-xs font-semibold flex items-center justify-between ${chosenPaymentMethod === method ? 'border-brand-orange bg-orange-50/10 text-brand-orange' : 'border-slate-150'}`}
                      >
                        <span>{method}</span>
                        {method === 'E-Shopy Wallet' && (
                          <span className="text-[10px] text-slate-400">(Bal: ₹{walletBalance})</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-slate-100 dark:border-slate-800 pt-3.5 text-xs text-slate-500">
                    <p>Standard delivery within: <strong>2 - 3 business days</strong></p>
                    <p className="mt-1 font-extrabold text-slate-800 dark:text-white">Amount due: ₹{totalAmount + (giftWrapAll ? 30 : 0)}</p>
                  </div>

                  <button 
                    onClick={handlePlaceOrderSubmit}
                    className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-3 rounded-xl text-xs cursor-pointer flex items-center justify-center gap-1"
                  >
                    Confirm & Place Order
                  </button>
                </div>

              </div>
            )}
          </div>
        </div>
      )}

      {/* BARCODE / QR SCANNER SIMULATION MODAL */}
      {showScanner && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl max-w-sm w-full p-6 text-center space-y-6">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h4 className="font-bold text-sm">Simulated QR / Barcode Scanner</h4>
              <button onClick={() => setShowScanner(false)} className="text-slate-400 hover:text-white">
                <Minus className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Align the target barcode within the lens box. Select an item below to simulate a live hardware camera handshake discovery scan:
            </p>

            <div className="h-44 border-2 border-dashed border-brand-orange rounded-2xl relative flex items-center justify-center overflow-hidden bg-black">
              {/* Target Scan Box */}
              <div className="w-40 h-24 border-2 border-brand-blue rounded-xl relative flex items-center justify-center">
                <span className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-brand-orange"></span>
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-brand-orange"></span>
                <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-brand-orange"></span>
                <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-brand-orange"></span>
                <div className="w-full h-0.5 bg-brand-orange animate-bounce"></div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Tap barcode to test</span>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => triggerScanner('prod_1')}
                  className="bg-slate-800 hover:bg-slate-700 text-xs py-2 px-3 rounded-xl font-mono"
                >
                  ||| S-Pro Phone
                </button>
                <button 
                  onClick={() => triggerScanner('prod_16')}
                  className="bg-slate-800 hover:bg-slate-700 text-xs py-2 px-3 rounded-xl font-mono"
                >
                  ||| Atomic Habits
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

function LoaderSpinner() {
  return (
    <div className="w-4 h-4 border-2 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
  );
}
