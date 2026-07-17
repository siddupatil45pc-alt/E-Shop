/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Building2, Plus, Package, ClipboardList, BarChart3, Percent, 
  Upload, Sparkles, Check, TrendingUp, DollarSign, Layers, ShoppingBag,
  Download
} from 'lucide-react';
import { Product, Coupon, Order } from '../types';
import { CATEGORIES } from '../data';
import { downloadOrderInvoice, downloadSalesReport, downloadProductCatalog } from '../utils/download';

interface SellerPanelProps {
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  onAddProduct: (prod: any) => Promise<void>;
  onAddCoupon: (coupon: Coupon) => void;
  onUpdateOrderStatus: (orderId: string, status: any, trackingStep: number) => Promise<void>;
}

export default function SellerPanel({ 
  products, orders, coupons, onAddProduct, onAddCoupon, onUpdateOrderStatus 
}: SellerPanelProps) {
  const [isRegistered, setIsRegistered] = useState(true); // Default registered for easy demo
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'upload' | 'orders' | 'coupons'>('analytics');
  
  // Registration form
  const [shopName, setShopName] = useState('Siddu Retailers');
  const [gstNo, setGstNo] = useState('29AAAAA1111A1Z1');
  const [sellerEmail, setSellerEmail] = useState('siddupatil45pc@gmail.com');

  // Product upload form
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodOriginal, setProdOriginal] = useState('');
  const [prodStock, setProdStock] = useState('50');
  const [prodCategory, setProdCategory] = useState('electronics');
  const [prodBrand, setProdBrand] = useState('S-Brand');
  const [prodImage, setProdImage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Specifications
  const [specKey, setSpecKey] = useState('');
  const [specVal, setSpecVal] = useState('');
  const [specs, setSpecs] = useState<Record<string, string>>({
    'Warranty': '1 Year Seller Warranty',
    'Origin': 'Made in India'
  });

  // Coupon form
  const [cpnCode, setCpnCode] = useState('');
  const [cpnValue, setCpnValue] = useState('');
  const [cpnType, setCpnType] = useState<'percentage' | 'fixed'>('percentage');
  const [cpnMin, setCpnMin] = useState('499');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (shopName && gstNo) {
      setIsRegistered(true);
    }
  };

  const handleAddSpec = () => {
    if (specKey && specVal) {
      setSpecs(prev => ({ ...prev, [specKey]: specVal }));
      setSpecKey('');
      setSpecVal('');
    }
  };

  const handleUploadProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodPrice || !prodStock) return;

    setIsUploading(true);
    try {
      await onAddProduct({
        name: prodName,
        description: prodDesc || 'Premium product offered by Siddu Retailers.',
        price: Number(prodPrice),
        originalPrice: Number(prodOriginal || prodPrice),
        stock: Number(prodStock),
        category: prodCategory,
        brand: prodBrand,
        image: prodImage || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop',
        specifications: specs
      });

      setUploadSuccess(true);
      setTimeout(() => {
        setUploadSuccess(false);
        setActiveTab('products');
      }, 1500);

      // Clear form
      setProdName('');
      setProdDesc('');
      setProdPrice('');
      setProdOriginal('');
      setProdStock('50');
      setSpecs({ 'Warranty': '1 Year Seller Warranty', 'Origin': 'Made in India' });
    } catch (err) {
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cpnCode || !cpnValue) return;

    onAddCoupon({
      code: cpnCode.toUpperCase(),
      discountType: cpnType,
      value: Number(cpnValue),
      description: `${cpnType === 'percentage' ? cpnValue + '%' : '₹' + cpnValue} off with code ${cpnCode.toUpperCase()}`,
      minPurchase: Number(cpnMin)
    });

    setCpnCode('');
    setCpnValue('');
  };

  // Simple analytics metrics
  const totalSalesVal = orders
    .filter(o => o.status === 'delivered')
    .reduce((sum, o) => sum + o.total, 0);
  const pendingOrdersCount = orders.filter(o => o.status === 'pending' || o.status === 'accepted').length;

  if (!isRegistered) {
    return (
      <div className="max-w-xl mx-auto my-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-md">
        <div className="text-center mb-6">
          <Building2 className="w-12 h-12 text-amber-500 mx-auto mb-3" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Seller Registration</h2>
          <p className="text-sm text-slate-500 mt-1">Start managing your inventory on E-Shopy instantly</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Store / Shop Name</label>
            <input 
              type="text" 
              required
              value={shopName}
              onChange={e => setShopName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-sm" 
              placeholder="e.g. S-Elite Electronics"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">GSTIN Number</label>
            <input 
              type="text" 
              required
              value={gstNo}
              onChange={e => setGstNo(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-sm" 
              placeholder="e.g. 29AAAAA1111A1Z1"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Registered Email ID</label>
            <input 
              type="email" 
              required
              value={sellerEmail}
              onChange={e => setSellerEmail(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-sm" 
              placeholder="e.g. seller@eshop.com"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-brand-blue hover:bg-blue-600 text-white font-medium p-3 rounded-xl transition-all cursor-pointer mt-2"
          >
            Agree & Onboard Store
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      {/* Sidebar Controls */}
      <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 h-fit">
        <div className="flex items-center gap-3 p-2 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4 border-l-4 border-brand-orange pl-3">
          <div className="truncate">
            <h3 className="font-bold text-slate-800 dark:text-white truncate">{shopName}</h3>
            <span className="text-[11px] bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-400 py-0.5 px-2 rounded font-medium">
              Verified Seller
            </span>
          </div>
        </div>

        <nav className="space-y-1">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'analytics' 
                ? 'bg-brand-blue text-white' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Analytics
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'products' 
                ? 'bg-brand-blue text-white' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950'
            }`}
          >
            <Package className="w-4 h-4" />
            My Products
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'upload' 
                ? 'bg-brand-blue text-white' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950'
            }`}
          >
            <Plus className="w-4 h-4" />
            Upload Product
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'orders' 
                ? 'bg-brand-blue text-white' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Customer Orders
            {pendingOrdersCount > 0 && (
              <span className="ml-auto bg-brand-orange text-white text-[10px] py-0.5 px-2 rounded-full font-bold">
                {pendingOrdersCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('coupons')}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'coupons' 
                ? 'bg-brand-blue text-white' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950'
            }`}
          >
            <Percent className="w-4 h-4" />
            Manage Coupons
          </button>
        </nav>
      </div>

      {/* Main Panel Content */}
      <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        
        {/* TAB 1: Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-brand-blue" />
                Store Performance & Analytics
              </h2>
              <button
                onClick={() => downloadSalesReport(orders, 'seller_sales_ledger')}
                className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 text-xs font-bold py-2 px-3 rounded-lg cursor-pointer flex items-center gap-1 transition-all"
                title="Download Sales Ledger CSV"
              >
                <Download className="w-3.5 h-3.5" /> Download Ledger
              </button>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Total Revenue</span>
                  <DollarSign className="w-4 h-4 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold mt-2">₹{totalSalesVal}</h3>
                <span className="text-xs text-green-500 flex items-center gap-1 mt-1 font-medium">
                  <TrendingUp className="w-3.5 h-3.5" /> +14.2% this month
                </span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-semibold uppercase">My Catalog Items</span>
                  <Package className="w-4 h-4 text-brand-blue" />
                </div>
                <h3 className="text-2xl font-bold mt-2">{products.length}</h3>
                <span className="text-xs text-slate-400 mt-1 block">Spanning various sectors</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Pending Orders</span>
                  <ClipboardList className="w-4 h-4 text-brand-orange" />
                </div>
                <h3 className="text-2xl font-bold mt-2">{pendingOrdersCount}</h3>
                <span className="text-xs text-brand-orange mt-1 block">Awaiting packaging / dispatch</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Coupons Active</span>
                  <Percent className="w-4 h-4 text-indigo-500" />
                </div>
                <h3 className="text-2xl font-bold mt-2">{coupons.length}</h3>
                <span className="text-xs text-slate-400 mt-1 block">Drive customer conversion</span>
              </div>
            </div>

            {/* Sales performance details */}
            <div className="border border-slate-150 dark:border-slate-800 rounded-2xl p-5 mt-4">
              <h3 className="font-bold text-slate-800 dark:text-white mb-2">Live Store Activity Log</h3>
              <div className="space-y-3.5">
                <div className="flex items-center gap-3 text-sm p-2 bg-slate-50 dark:bg-slate-950 rounded-xl">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
                  <div className="flex-1">
                    <p className="font-medium text-slate-700 dark:text-slate-300">GST Invoice verified successfully</p>
                    <span className="text-xs text-slate-400">10 mins ago</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm p-2 bg-slate-50 dark:bg-slate-950 rounded-xl">
                  <span className="w-2.5 h-2.5 bg-blue-500 rounded-full"></span>
                  <div className="flex-1">
                    <p className="font-medium text-slate-700 dark:text-slate-300">New product listed: AcousticNoise Headphones</p>
                    <span className="text-xs text-slate-400">2 hours ago</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm p-2 bg-slate-50 dark:bg-slate-950 rounded-xl">
                  <span className="w-2.5 h-2.5 bg-brand-orange rounded-full animate-pulse"></span>
                  <div className="flex-1">
                    <p className="font-medium text-slate-700 dark:text-slate-300">Incoming Order ORD-4491 waiting for fulfillment</p>
                    <span className="text-xs text-slate-400">Yesterday</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Products List */}
        {activeTab === 'products' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Package className="w-5 h-5 text-brand-blue" />
                Active Inventory ({products.length})
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => downloadProductCatalog(products)}
                  className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 text-xs font-semibold py-2 px-3 rounded-lg cursor-pointer flex items-center gap-1 transition-all"
                  title="Download Product CSV"
                >
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
                <button 
                  onClick={() => setActiveTab('upload')}
                  className="bg-brand-blue hover:bg-blue-600 text-white text-xs font-semibold py-2 px-3 rounded-lg cursor-pointer flex items-center gap-1 shadow-xs transition-colors"
                >
                  <Plus className="w-4 h-4" /> Upload New
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-400">
                    <th className="py-3 px-4">Product Detail</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50 text-sm">
                  {products.map(prod => (
                    <tr key={prod.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img 
                          src={prod.image} 
                          alt={prod.name} 
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-100">{prod.name}</p>
                          <span className="text-xs text-slate-400">{prod.brand}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-600 dark:text-slate-400 uppercase text-xs">
                        {prod.category}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-800 dark:text-white">
                        ₹{prod.price}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`font-semibold ${prod.stock < 15 ? 'text-brand-orange' : 'text-slate-600 dark:text-slate-400'}`}>
                          {prod.stock} left
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[11px] bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full font-semibold">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: Upload Product Form */}
        {activeTab === 'upload' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-brand-blue" />
              Upload New Product Listing
            </h2>

            <form onSubmit={handleUploadProduct} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Product Title *</label>
                  <input 
                    type="text" 
                    required
                    value={prodName}
                    onChange={e => setProdName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-sm" 
                    placeholder="e.g. Premium Wireless Bluetooth Charger"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Brand Name</label>
                  <input 
                    type="text"
                    value={prodBrand}
                    onChange={e => setProdBrand(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-sm" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Product Description</label>
                <textarea 
                  rows={3}
                  value={prodDesc}
                  onChange={e => setProdDesc(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-sm" 
                  placeholder="Explain key features, materials, and quality guarantees..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Selling Price (₹) *</label>
                  <input 
                    type="number" 
                    required
                    value={prodPrice}
                    onChange={e => setProdPrice(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-sm" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">M.R.P. (₹)</label>
                  <input 
                    type="number"
                    value={prodOriginal}
                    onChange={e => setProdOriginal(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-sm" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Initial Stock *</label>
                  <input 
                    type="number" 
                    required
                    value={prodStock}
                    onChange={e => setProdStock(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-sm" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Category *</label>
                  <select 
                    value={prodCategory}
                    onChange={e => setProdCategory(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-sm"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Product Image URL</label>
                <input 
                  type="text"
                  value={prodImage}
                  onChange={e => setProdImage(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-sm" 
                  placeholder="https://images.unsplash.com/photo-..."
                />
              </div>

              {/* Specifications Sub-form */}
              <div className="border border-slate-150 dark:border-slate-800 rounded-xl p-4">
                <span className="block text-xs font-bold text-slate-500 uppercase mb-2">Specifications / Attributes</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-3">
                  <input 
                    type="text" 
                    placeholder="Key (e.g. Color)" 
                    value={specKey}
                    onChange={e => setSpecKey(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-xs"
                  />
                  <input 
                    type="text" 
                    placeholder="Value (e.g. Royal Blue)" 
                    value={specVal}
                    onChange={e => setSpecVal(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-xs"
                  />
                  <button 
                    type="button" 
                    onClick={handleAddSpec}
                    className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold py-2 px-3 rounded-xl cursor-pointer"
                  >
                    Add Specification
                  </button>
                </div>

                {Object.keys(specs).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {Object.entries(specs).map(([k, v]) => (
                      <span key={k} className="text-xs bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-400">
                        <strong>{k}:</strong> {v}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                disabled={isUploading || uploadSuccess}
                className="w-full bg-brand-blue hover:bg-blue-600 disabled:opacity-50 text-white font-semibold p-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {isUploading ? 'Uploading listing...' : uploadSuccess ? 'Successfully listed!' : 'Submit & List Product'}
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: Customer Orders */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-brand-blue" />
              Incoming Marketplace Orders ({orders.length})
            </h2>

            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="border border-slate-150 dark:border-slate-800 rounded-2xl p-5 hover:shadow-xs transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                    <div>
                      <span className="text-xs text-slate-400 font-mono">ID: {order.id}</span>
                      <h4 className="font-bold text-slate-800 dark:text-white text-sm">Placed: {new Date(order.createdAt).toLocaleDateString()}</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-brand-blue/10 text-brand-blue px-2.5 py-1 rounded-full font-semibold capitalize">
                        {order.status.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    {order.items.map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center gap-3">
                        <img src={item.product.image} alt={item.product.name} referrerPolicy="no-referrer" className="w-10 h-10 object-cover rounded-lg" />
                        <div>
                          <p className="text-xs font-semibold text-slate-800 dark:text-white">{item.product.name}</p>
                          <span className="text-[10px] text-slate-400">Qty: {item.quantity} | Total: ₹{item.product.price * item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Actions to update status */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800/60 pt-3 mt-3">
                    <div className="flex gap-2">
                      {order.status === 'pending' && (
                        <button 
                          onClick={() => onUpdateOrderStatus(order.id, 'accepted', 1)}
                          className="bg-brand-blue hover:bg-blue-600 text-white text-xs font-semibold py-2 px-4 rounded-xl cursor-pointer"
                        >
                          Accept & Pack Order
                        </button>
                      )}
                      {order.status === 'accepted' && (
                        <button 
                          onClick={() => onUpdateOrderStatus(order.id, 'shipped', 2)}
                          className="bg-brand-blue hover:bg-blue-600 text-white text-xs font-semibold py-2 px-4 rounded-xl cursor-pointer"
                        >
                          Dispatch / Ship Package
                        </button>
                      )}
                    </div>
                    <button
                      onClick={() => downloadOrderInvoice(order)}
                      className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 text-xs font-bold py-2 px-3.5 rounded-xl cursor-pointer flex items-center gap-1 transition-all"
                      title="Download Invoice PDF/HTML"
                    >
                      <Download className="w-3.5 h-3.5" /> Invoice / Bill
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Manage Coupons */}
        {activeTab === 'coupons' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Create Coupon form */}
            <div className="md:col-span-1 border-r border-slate-100 dark:border-slate-800 pr-6 space-y-4">
              <h3 className="font-bold text-slate-800 dark:text-white">Create New Coupon</h3>
              <form onSubmit={handleCreateCoupon} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Coupon Code *</label>
                  <input 
                    type="text" 
                    required
                    value={cpnCode}
                    onChange={e => setCpnCode(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-xs uppercase" 
                    placeholder="e.g. IND75"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Discount Type</label>
                  <select
                    value={cpnType}
                    onChange={e => setCpnType(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-xs"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Price (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Discount Value *</label>
                  <input 
                    type="number" 
                    required
                    value={cpnValue}
                    onChange={e => setCpnValue(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-xs" 
                    placeholder="e.g. 15 or 300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Min Cart Value (₹)</label>
                  <input 
                    type="number"
                    value={cpnMin}
                    onChange={e => setCpnMin(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-xs" 
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-brand-blue hover:bg-blue-600 text-white text-xs font-semibold p-2.5 rounded-xl cursor-pointer"
                >
                  Create & Activate Coupon
                </button>
              </form>
            </div>

            {/* Coupons list */}
            <div className="md:col-span-2 space-y-4">
              <h3 className="font-bold text-slate-800 dark:text-white">Active Store Coupons ({coupons.length})</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {coupons.map((c, idx) => (
                  <div key={idx} className="bg-dashed border border-brand-blue/30 p-3.5 rounded-xl bg-blue-50/20 dark:bg-slate-950/20 relative">
                    <span className="absolute top-2 right-2 text-[10px] bg-brand-blue/10 text-brand-blue py-0.5 px-2 rounded-full font-bold">
                      {c.discountType === 'percentage' ? `${c.value}%` : `₹${c.value}`}
                    </span>
                    <h4 className="font-mono text-sm font-bold text-brand-blue">{c.code}</h4>
                    <p className="text-xs text-slate-500 mt-1">{c.description}</p>
                    <span className="text-[10px] text-slate-400 mt-2 block">Min Purchase: ₹{c.minPurchase}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
