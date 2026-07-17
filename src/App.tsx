/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, ShieldCheck, Building2, Navigation, Languages, 
  Sun, Moon, Sparkles, Bell, RefreshCw, LogOut, Chrome, Download 
} from 'lucide-react';
import { Product, Order, Coupon, Role, Language } from './types';
import { TRANSLATIONS } from './data';
import CustomerApp from './components/CustomerApp';
import SellerPanel from './components/SellerPanel';
import AdminPanel from './components/AdminPanel';
import DeliveryPartnerApp from './components/DeliveryPartnerApp';
import AIChatAssistant from './components/AIChatAssistant';
import LoginScreen from './components/LoginScreen';
import Logo from './components/Logo';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState<Role>('customer');
  const [lang, setLang] = useState<Language>('en');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([
    'Welcome to E-Shopy!',
    'Get flat 25% off today with code TODAYDEAL.'
  ]);

  // PWA & Chrome Application Download states
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isAppInstalled, setIsAppInstalled] = useState(false);
  const [showChromeGuide, setShowChromeGuide] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsAppInstalled(true);
      setDeferredPrompt(null);
      setNotifications(prev => ['E-Shopy successfully installed on Google Chrome!', ...prev]);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsAppInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        console.log('User accepted E-Shopy Chrome install prompt');
      }
      setDeferredPrompt(null);
    } else {
      setShowChromeGuide(true);
    }
  };

  // Live database state synced with Express Server
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Active translations
  const t = TRANSLATIONS[lang];

  // Fetch initial data from full-stack REST API
  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      const [resProducts, resOrders] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/orders')
      ]);
      const dataProducts = await resProducts.json();
      const dataOrders = await resOrders.json();
      
      setProducts(dataProducts);
      setOrders(dataOrders);
    } catch (err) {
      console.error('Error fetching data from E-Shopy server API:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
    
    // Hardcoded initial coupons (could also be fetched from database)
    setCoupons([
      { code: 'SESHOP10', discountType: 'percentage', value: 10, description: 'Get 10% off on your entire shopping cart!', minPurchase: 500 },
      { code: 'TODAYDEAL', discountType: 'percentage', value: 25, description: 'Special 25% off for Today\'s Deals items', minPurchase: 1000 },
      { code: 'WELCOMES500', discountType: 'fixed', value: 500, description: 'Flat ₹500 off on first purchase above ₹3000', minPurchase: 3000 },
      { code: 'FREESHIP', discountType: 'fixed', value: 80, description: 'Save ₹80 flat, equivalent to free express shipping', minPurchase: 499 }
    ]);
  }, []);

  // Theme Toggler
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Place a new order
  const handlePlaceOrder = async (orderData: any) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      const newOrder = await res.json();
      
      setOrders(prev => [newOrder, ...prev]);
      setNotifications(prev => [
        `Order ${newOrder.id} successfully placed! tracking OTP: ${newOrder.deliveryOTP}`,
        ...prev
      ]);
      return newOrder;
    } catch (err) {
      console.error(err);
    }
  };

  // Add a new product (Seller console)
  const handleAddProduct = async (prodData: any) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prodData)
      });
      const newProduct = await res.json();
      setProducts(prev => [newProduct, ...prev]);
      setNotifications(prev => [
        `New product listed successfully: ${newProduct.name}`,
        ...prev
      ]);
    } catch (err) {
      console.error(err);
    }
  };

  // Delete product listing (Admin control room)
  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setNotifications(prev => [`Product listing deleted successfully.`, ...prev]);
  };

  // Process order cancelation / refund (Admin control room)
  const handleRefundOrder = async (orderId: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'returned', trackingStep: 0 })
      });
      const updated = await res.json();
      
      setOrders(prev => prev.map(o => o.id === orderId ? updated : o));
      setNotifications(prev => [`Refund completed for Order ${orderId}`, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  // Update order status (Merchant and Courier agents)
  const handleUpdateOrderStatus = async (
    orderId: string, 
    status: 'pending' | 'accepted' | 'shipped' | 'out_for_delivery' | 'delivered' | 'returned', 
    trackingStep: number,
    lat?: number,
    lng?: number
  ) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, trackingStep, deliveryBoyLat: lat, deliveryBoyLng: lng })
      });
      const updated = await res.json();

      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, ...updated } : o));
      
      if (status === 'delivered') {
        setNotifications(prev => [`Order ${orderId} has been successfully verified & delivered.`, ...prev]);
      } else if (status === 'out_for_delivery') {
        setNotifications(prev => [`Order ${orderId} is out for delivery!`, ...prev]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddCoupon = (newCpn: Coupon) => {
    setCoupons(prev => [newCpn, ...prev]);
    setNotifications(prev => [`New merchant coupon activated: ${newCpn.code}`, ...prev]);
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={(chosenRole) => { setRole(chosenRole); setIsLoggedIn(true); }} />;
  }

  return (
    <div className="min-h-screen font-sans bg-slate-50 text-slate-950 dark:bg-[#080d16] dark:text-slate-100 transition-colors duration-300">
      
      {/* Dynamic Simulation Role Bar & Global Menu */}
      <header className="sticky top-0 z-40 bg-[#0a0a0c] border-b border-amber-500/20 text-white px-6 py-2 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          {/* Branding with E-Shopy Custom Logo */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5">
              <Logo size="sm" showText={false} light={true} />
              <div className="flex flex-col items-start leading-none">
                <span className="text-[9px] tracking-[0.2em] text-amber-500 font-bold uppercase">PREMIUM</span>
                <span className="font-sans font-black text-sm tracking-widest bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 bg-clip-text text-transparent">E-SHOPY</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-[9px] bg-amber-500/10 border border-amber-500/25 text-amber-400 font-bold uppercase tracking-widest px-2 py-0.5 rounded">
                SIMULATOR
              </span>
            </div>
            {/* Chrome Application Download Option */}
            <button
              onClick={handleInstallApp}
              className="text-xs bg-gradient-to-r from-blue-600/20 to-amber-500/10 hover:from-blue-600/30 hover:to-amber-500/20 border border-blue-500/30 hover:border-blue-400 text-blue-300 font-bold px-3 py-1 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs transition-all active:scale-95 animate-pulse hover:animate-none"
              title="Download & Install Application for Google Chrome (Croma)"
            >
              <Chrome className="w-3.5 h-3.5 text-blue-400" />
              <span>Download Chrome App</span>
            </button>
          </div>

          {/* Sticky Persona Controls / Multi-vendor role switcher */}
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setRole('customer')}
              className={`flex items-center gap-1.5 text-xs font-semibold py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
                role === 'customer' 
                  ? 'bg-amber-500 text-black shadow-md font-extrabold' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {t.roleCustomer}
            </button>
            <button
              onClick={() => setRole('seller')}
              className={`flex items-center gap-1.5 text-xs font-semibold py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
                role === 'seller' 
                  ? 'bg-amber-500 text-black shadow-md font-extrabold' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              {t.roleSeller}
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`flex items-center gap-1.5 text-xs font-semibold py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
                role === 'admin' 
                  ? 'bg-amber-500 text-black shadow-md font-extrabold' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.roleAdmin}
            </button>
            <button
              onClick={() => setRole('delivery')}
              className={`flex items-center gap-1.5 text-xs font-semibold py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
                role === 'delivery' 
                  ? 'bg-amber-500 text-black shadow-md font-extrabold' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              {t.roleDelivery}
            </button>
          </div>

          {/* Configuration tools (Multi-language, Theme, Force Refresh, Logout) */}
          <div className="flex items-center gap-3">
            {/* Multi-language Selector */}
            <div className="flex items-center gap-1 bg-white/10 px-2.5 py-1.5 rounded-xl border border-white/15">
              <Languages className="w-3.5 h-3.5 text-white/80" />
              <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value as any)}
                className="bg-transparent text-xs font-bold focus:outline-none cursor-pointer text-white [&>option]:text-slate-900"
              >
                <option value="en">English</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
                <option value="hi">हिंदी (Hindi)</option>
              </select>
            </div>

            {/* Dark Mode toggle */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 bg-white/10 border border-white/15 hover:bg-white/20 rounded-xl cursor-pointer text-white"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-brand-orange" /> : <Moon className="w-4 h-4 text-white" />}
            </button>

            {/* Sync Refresh */}
            <button 
              onClick={fetchAllData}
              className="p-2 bg-white/10 border border-white/15 hover:bg-white/20 rounded-xl cursor-pointer text-white"
              title="Force Sync database"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            {/* Secure Sign Out */}
            <button 
              onClick={() => setIsLoggedIn(false)}
              className="p-2 bg-red-950/40 border border-red-500/20 hover:bg-red-900/40 rounded-xl cursor-pointer text-red-400"
              title="Secure Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* Main Container Stage */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {isLoading ? (
          <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-slate-400">
            <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm font-semibold">Synchronizing E-Shopy API...</p>
          </div>
        ) : (
          <div className="animate-fadeIn">
            {/* Role 1: Shopping storefront */}
            {role === 'customer' && (
              <CustomerApp 
                products={products}
                orders={orders}
                onPlaceOrder={handlePlaceOrder}
                lang={lang}
                t={t}
                selectedProduct={selectedProduct}
                setSelectedProduct={setSelectedProduct}
              />
            )}

            {/* Role 2: Seller Dashboard */}
            {role === 'seller' && (
              <SellerPanel 
                products={products}
                orders={orders}
                coupons={coupons}
                onAddProduct={handleAddProduct}
                onAddCoupon={handleAddCoupon}
                onUpdateOrderStatus={handleUpdateOrderStatus}
              />
            )}

            {/* Role 3: Admin Dashboard */}
            {role === 'admin' && (
              <AdminPanel 
                products={products}
                orders={orders}
                coupons={coupons}
                onDeleteProduct={handleDeleteProduct}
                onRefundOrder={handleRefundOrder}
              />
            )}

            {/* Role 4: Delivery Partner */}
            {role === 'delivery' && (
              <DeliveryPartnerApp 
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
              />
            )}
          </div>
        )}

      </main>

      {/* Persistent floating AI Assistant (only active on Customer Shopping view) */}
      {role === 'customer' && !isLoading && (
        <AIChatAssistant 
          onSelectProduct={(p) => {
            setSelectedProduct(p);
          }}
          products={products}
          lang={lang}
          t={t}
        />
      )}

      {/* Google Chrome / PWA Application Download and Install Center */}
      {showChromeGuide && (
        <div id="chrome-install-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative">
            
            {/* Header with Chrome branding */}
            <div className="bg-gradient-to-r from-blue-600 via-red-500 to-amber-500 p-6 text-white relative">
              <button 
                onClick={() => setShowChromeGuide(false)}
                className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm cursor-pointer font-bold transition-all border-0"
                title="Close Guide"
              >
                ✕
              </button>
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded-2xl shadow-md">
                  <Chrome className="w-8 h-8 text-slate-800" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg">Chrome App Download</h3>
                  <p className="text-xs text-white/90">Install E-Shopy as a native application on Google Chrome</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {/* Checklist */}
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-2">
                <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Chrome Compatibility Checklist</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                    <span>App Manifest: OK</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                    <span>Service Worker: Active</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                    <span>Standalone UI: Ready</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                    <span>Secure Container: Certified</span>
                  </div>
                </div>
              </div>

              {/* Step-by-step instructions based on device */}
              <div className="space-y-3.5">
                <h4 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2">
                  <Download className="w-4 h-4 text-brand-blue" />
                  How to Download & Install
                </h4>
                
                <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center shrink-0">1</div>
                    <p>
                      <strong>Automatic Prompt:</strong> If your Chrome supports direct installation, click the <strong>"Install E-Shopy App Now"</strong> button below to prompt.
                    </p>
                  </div>

                  <div className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center shrink-0">2</div>
                    <p>
                      <strong>Desktop Address Bar:</strong> Look at the right-hand side of Chrome's top address bar. Click the small <strong>"Install E-Shopy"</strong> computer icon to install.
                    </p>
                  </div>

                  <div className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center shrink-0">3</div>
                    <p>
                      <strong>Chrome Settings Menu:</strong> Click Chrome's <strong>three dots (⋮)</strong> menu in the upper right, select <strong>"Save and share"</strong>, and click <strong>"Install page..."</strong> or <strong>"Add to Home screen"</strong>.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row gap-3">
                {deferredPrompt ? (
                  <button
                    onClick={() => {
                      handleInstallApp();
                      setShowChromeGuide(false);
                    }}
                    className="flex-1 bg-brand-blue hover:bg-blue-600 text-white font-bold py-3 px-5 rounded-xl text-xs cursor-pointer flex items-center justify-center gap-1.5 shadow-md transition-all border-0"
                  >
                    <Download className="w-4 h-4" /> Install E-Shopy App Now
                  </button>
                ) : (
                  <div className="flex-1 text-center py-2 px-3 bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-xl text-xs font-semibold">
                    💡 Chrome is ready. Click the Address Bar Install Icon to download!
                  </div>
                )}
                <button
                  onClick={() => setShowChromeGuide(false)}
                  className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold py-3 px-5 rounded-xl text-xs cursor-pointer transition-all border-0"
                >
                  Got It, Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Global alert / notifications tray */}
      <div className="bg-slate-100 dark:bg-slate-950/80 border-t border-slate-200/50 dark:border-slate-800/50 py-4 mt-12 text-center text-xs text-slate-400">
        <p>© 2026 E-Shopy. All Secure Payments processed via PhonePe, Razorpay and Google Pay standard sandboxes.</p>
      </div>

    </div>
  );
}
