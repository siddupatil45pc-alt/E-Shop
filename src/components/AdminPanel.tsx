/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, ShoppingCart, IndianRupee, ShieldAlert, Layers, ShieldCheck, 
  Trash2, Search, ArrowUpRight, BarChart3, PieChart, Activity, RefreshCw,
  Download
} from 'lucide-react';
import { Product, Order, Coupon } from '../types';
import { CATEGORIES } from '../data';
import { downloadOrderInvoice, downloadSalesReport, downloadProductCatalog } from '../utils/download';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  onDeleteProduct: (id: string) => void;
  onRefundOrder: (id: string) => void;
}

export default function AdminPanel({ 
  products, orders, coupons, onDeleteProduct, onRefundOrder 
}: AdminPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'products' | 'categories' | 'payments' | 'merchants'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const downloadPlatformAuditReport = () => {
    const reportData = {
      timestamp: new Date().toISOString(),
      platformName: 'E-Shopy Sandbox Control Room',
      metrics: {
        grossSales,
        totalOrders: orders.length,
        totalUsers,
        totalSellers,
        complianceScore: '99.8%'
      },
      orders: orders.map(o => ({
        id: o.id,
        customerName: o.address.name,
        total: o.total,
        status: o.status,
        date: o.createdAt
      })),
      products: products.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        stock: p.stock
      }))
    };
    
    const content = JSON.stringify(reportData, null, 2);
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `eshopy_admin_audit_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Calculations
  const grossSales = orders.reduce((sum, o) => sum + o.total, 0);
  const totalSellers = 6; // Simulated sellers
  const totalUsers = 1420; // Simulated active shoppers

  // Filter products
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Payment methods chart simulation
  const paymentSplits = orders.reduce((acc, o) => {
    acc[o.paymentMethod] = (acc[o.paymentMethod] || 0) + o.total;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      {/* Top Admin Greeting bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="border-l-4 border-brand-orange pl-3">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            E-Shopy Control Room
          </h2>
          <p className="text-xs text-slate-400">Manage products, multi-vendor sellers, payment audits, and platform configurations.</p>
        </div>

        {/* Sub-navigation & Export Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl">
            {(['overview', 'products', 'categories', 'payments', 'merchants'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`text-xs font-semibold py-1.5 px-3.5 rounded-lg capitalize cursor-pointer transition-all ${
                  activeSubTab === tab 
                    ? 'bg-white dark:bg-slate-900 shadow-xs text-brand-blue font-bold' 
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button
            onClick={downloadPlatformAuditReport}
            className="bg-brand-blue hover:bg-blue-600 text-white text-xs font-bold py-1.5 px-3 rounded-lg cursor-pointer flex items-center gap-1 shadow-xs transition-colors"
            title="Download Full Platform Audit Log"
          >
            <Download className="w-3.5 h-3.5" /> Export Audit
          </button>
        </div>
      </div>

      {/* Tab content 1: Overview Dashboard */}
      {activeSubTab === 'overview' && (
        <div className="space-y-6">
          {/* Bento metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 dark:bg-slate-950/40 p-4.5 rounded-2xl border border-slate-150 dark:border-slate-800/60">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-semibold uppercase">Platform Gross Volume</span>
                <IndianRupee className="w-4 h-4 text-brand-blue" />
              </div>
              <h3 className="text-2xl font-bold mt-2">₹{grossSales.toLocaleString()}</h3>
              <p className="text-[10px] text-emerald-500 flex items-center gap-1 mt-1 font-semibold">
                <ArrowUpRight className="w-3.5 h-3.5" /> +28% week-over-week
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950/40 p-4.5 rounded-2xl border border-slate-150 dark:border-slate-800/60">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-semibold uppercase">Global Orders count</span>
                <ShoppingCart className="w-4 h-4 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-bold mt-2">{orders.length}</h3>
              <p className="text-[10px] text-slate-400 mt-1">Includes completed & pending dispatches</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950/40 p-4.5 rounded-2xl border border-slate-150 dark:border-slate-800/60">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-semibold uppercase">Platform Registered Users</span>
                <Users className="w-4 h-4 text-emerald-500" />
              </div>
              <h3 className="text-2xl font-bold mt-2">{totalUsers}</h3>
              <p className="text-[10px] text-slate-400 mt-1">Live customer registration sessions</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950/40 p-4.5 rounded-2xl border border-slate-150 dark:border-slate-800/60">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-semibold uppercase">Active Merchants</span>
                <Users className="w-4 h-4 text-indigo-500" />
              </div>
              <h3 className="text-2xl font-bold mt-2">{totalSellers}</h3>
              <p className="text-[10px] text-indigo-500 font-semibold mt-1">Multi-Vendor Marketplace</p>
            </div>
          </div>

          {/* Quick Orders List with moderation / refund */}
          <div className="border border-slate-150 dark:border-slate-800 rounded-2xl p-5">
            <h3 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2 border-l-4 border-brand-orange pl-3">
              Global Orders & Refund Auditing
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-400">
                    <th className="py-2.5 px-3">Order ID</th>
                    <th className="py-2.5 px-3">Customer</th>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Total Amount</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Invoice</th>
                    <th className="py-2.5 px-3 text-right">Moderation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                  {orders.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                      <td className="py-3 px-3 font-mono font-bold text-slate-700 dark:text-slate-300">{order.id}</td>
                      <td className="py-3 px-3 text-slate-800 dark:text-slate-200">{order.address.name}</td>
                      <td className="py-3 px-3 text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="py-3 px-3 font-semibold text-slate-800 dark:text-white">₹{order.total}</td>
                      <td className="py-3 px-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold capitalize ${
                          order.status === 'delivered' 
                            ? 'bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-400' 
                            : order.status === 'returned'
                            ? 'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400'
                            : 'bg-brand-orange/10 text-brand-orange'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <button
                          onClick={() => downloadOrderInvoice(order)}
                          className="text-xs text-brand-blue hover:text-blue-600 font-semibold flex items-center gap-1 cursor-pointer"
                          title="Download Tax Invoice"
                        >
                          <Download className="w-3.5 h-3.5" /> HTML
                        </button>
                      </td>
                      <td className="py-3 px-3 text-right">
                        {order.status !== 'returned' && (
                          <button 
                            onClick={() => onRefundOrder(order.id)}
                            className="text-xs bg-red-50 hover:bg-red-100 text-red-600 px-2.5 py-1 rounded-lg cursor-pointer font-semibold"
                          >
                            Cancel & Refund
                          </button>
                        )}
                        {order.status === 'returned' && (
                          <span className="text-xs text-red-500 font-semibold">Refund Processed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab content 2: Manage Products Catalog */}
      {activeSubTab === 'products' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products, category or brand..."
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none"
              />
            </div>
            <span className="text-xs text-slate-400 font-medium">Showing {filteredProducts.length} listings</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-400">
                  <th className="py-2.5 px-3">Product Name</th>
                  <th className="py-2.5 px-3">Brand</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Price</th>
                  <th className="py-2.5 px-3">Current Stock</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {filteredProducts.map(prod => (
                  <tr key={prod.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                    <td className="py-3 px-3 flex items-center gap-3">
                      <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" className="w-9 h-9 object-cover rounded-lg" />
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">{prod.name}</p>
                        <span className="text-[10px] text-slate-400 font-mono">ID: {prod.id}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-400 font-medium">{prod.brand}</td>
                    <td className="py-3 px-3 text-slate-500 uppercase text-xs">{prod.category}</td>
                    <td className="py-3 px-3 font-semibold text-slate-800 dark:text-white">₹{prod.price}</td>
                    <td className="py-3 px-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${prod.stock < 10 ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-600'}`}>
                        {prod.stock} items
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button 
                        onClick={() => onDeleteProduct(prod.id)}
                        className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg cursor-pointer"
                        title="Delete product"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab content 3: Categories Sector Mapping */}
      {activeSubTab === 'categories' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {CATEGORIES.map(cat => {
              const count = products.filter(p => p.category === cat.id).length;
              return (
                <div key={cat.id} className="bg-slate-50 dark:bg-slate-950/30 p-4 rounded-xl border border-slate-150 dark:border-slate-800/50 flex items-center gap-3.5">
                  <span className="text-2xl">{cat.icon}</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white">{cat.label}</h4>
                    <span className="text-[11px] text-slate-400">{count} products listed</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab content 4: Payments splits */}
      {activeSubTab === 'payments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-slate-150 dark:border-slate-800 p-5 rounded-xl">
            <div className="flex justify-between items-center mb-4 border-b border-slate-50 dark:border-slate-850 pb-2">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <PieChart className="w-4.5 h-4.5 text-brand-blue" />
                Payment Volume Split
              </h3>
              <button
                onClick={() => downloadSalesReport(orders, 'global_payments_ledger')}
                className="text-xs bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-brand-blue dark:text-blue-400 py-1 px-2.5 rounded-lg font-bold cursor-pointer flex items-center gap-1 transition-all"
                title="Download CSV Ledger"
              >
                <Download className="w-3.5 h-3.5" /> CSV Ledger
              </button>
            </div>
            <div className="space-y-4">
              {Object.entries(paymentSplits).map(([method, amt]) => {
                const percentage = ((amt / grossSales) * 100).toFixed(1);
                return (
                  <div key={method}>
                    <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                      <span>{method}</span>
                      <span>₹{amt.toLocaleString()} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-brand-blue h-full" 
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border border-slate-150 dark:border-slate-800 p-5 rounded-xl flex flex-col justify-between">
            <div>
              <h3 className="font-bold mb-2 text-sm flex items-center gap-2">
                <ShieldAlert className="w-4.5 h-4.5 text-brand-orange" />
                Fraud Prevention & Verification Audits
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                All digital transactions are protected via strict merchant SSL protocols, Razorpay secure gateway API handshakes, and Delivery OTP confirmation codes. Zero fraud indicators flagged over the last 30 days.
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-950/30 p-3 rounded-xl border border-green-100 dark:border-green-900/40 text-xs text-green-700 dark:text-green-400 flex items-center gap-2.5 mt-4">
              <ShieldCheck className="w-5 h-5 flex-shrink-0" />
              <span>Platform security standard compliance score: <strong>99.8% Perfect</strong></span>
            </div>
          </div>
        </div>
      )}

      {/* Tab content 5: Merchants audit */}
      {activeSubTab === 'merchants' && (
        <div className="border border-slate-150 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-950 p-4 border-b border-slate-150 dark:border-slate-800">
            <h3 className="font-bold text-sm">Listed Marketplace Merchants</h3>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
            <div className="p-4 flex items-center justify-between text-sm">
              <div>
                <p className="font-bold text-slate-800 dark:text-white">Siddu Retailers</p>
                <span className="text-xs text-slate-400">GST: 29AAAAA1111A1Z1 | Bengaluru, KA</span>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2.5 py-0.5 rounded-full font-bold">Premium Tier</span>
            </div>
            <div className="p-4 flex items-center justify-between text-sm">
              <div>
                <p className="font-bold text-slate-800 dark:text-white">UrbanCraft Denim Store</p>
                <span className="text-xs text-slate-400">GST: 27BBBBB2222B1Z2 | Mumbai, MH</span>
              </div>
              <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-bold">Verified</span>
            </div>
            <div className="p-4 flex items-center justify-between text-sm">
              <div>
                <p className="font-bold text-slate-800 dark:text-white">OrgaVita Direct</p>
                <span className="text-xs text-slate-400">GST: 33CCCCC3333C1Z3 | Chennai, TN</span>
              </div>
              <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-bold">Verified</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
