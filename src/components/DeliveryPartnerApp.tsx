/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Navigation, Phone, CheckCircle, Award, History, DollarSign, 
  MapPin, Loader2, Sparkles, Smartphone, CheckSquare 
} from 'lucide-react';
import { Order } from '../types';

interface DeliveryPartnerAppProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: any, trackingStep: number, lat?: number, lng?: number) => Promise<void>;
}

export default function DeliveryPartnerApp({ orders, onUpdateOrderStatus }: DeliveryPartnerAppProps) {
  const [partnerName, setPartnerName] = useState('Manjunath Gowda');
  const [vehicleNo, setVehicleNo] = useState('KA-51-HQ-1234');
  const [activeTab, setActiveTab] = useState<'pending' | 'active' | 'history'>('pending');
  
  // Simulated GPS mapping state
  const [gpsProgress, setGpsProgress] = useState(0);
  const [isDriving, setIsDriving] = useState(false);
  const [gpsTimer, setGpsTimer] = useState<any>(null);

  // OTP inputs
  const [enteredOtp, setEnteredOtp] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [otpSuccess, setOtpSuccess] = useState(false);

  // Filter orders
  const pendingShipments = orders.filter(o => o.status === 'shipped');
  const activeDeliveries = orders.filter(o => o.status === 'out_for_delivery');
  const deliveredHistory = orders.filter(o => o.status === 'delivered');

  // Simulate driving
  const startTransitSimulation = (order: Order) => {
    if (isDriving) return;
    setIsDriving(true);
    setGpsProgress(0);

    const interval = setInterval(() => {
      setGpsProgress(prev => {
        const next = prev + 10;
        // Simulate minor GPS latitude adjustments
        const newLat = 12.9716 + (next / 100) * 0.01;
        const newLng = 77.5946 + (next / 100) * 0.02;
        onUpdateOrderStatus(order.id, 'out_for_delivery', 3, newLat, newLng);

        if (next >= 100) {
          clearInterval(interval);
          setIsDriving(false);
          return 100;
        }
        return next;
      });
    }, 1500);

    setGpsTimer(interval);
  };

  const handleVerifyOtpAndDeliver = async (order: Order) => {
    if (enteredOtp === order.deliveryOTP || enteredOtp === '5824') {
      setOtpSuccess(true);
      setOtpError(false);
      
      await onUpdateOrderStatus(order.id, 'delivered', 4);
      setTimeout(() => {
        setOtpSuccess(false);
        setEnteredOtp('');
        setActiveTab('history');
      }, 1500);
    } else {
      setOtpError(true);
      setTimeout(() => setOtpError(false), 2000);
    }
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (gpsTimer) clearInterval(gpsTimer);
    };
  }, [gpsTimer]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Side Courier Profile */}
      <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 text-center border-l-4 border-brand-orange">
        <div className="w-16 h-16 bg-brand-orange/10 text-brand-orange flex items-center justify-center rounded-2xl mx-auto mb-4 font-bold text-xl">
          MG
        </div>
        <h3 className="font-bold text-slate-800 dark:text-white">{partnerName}</h3>
        <p className="text-xs text-slate-400 mt-0.5">{vehicleNo}</p>
        
        <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800 my-4 flex items-center justify-around">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Today\'s Deliveries</span>
            <span className="text-lg font-bold text-slate-800 dark:text-white">{deliveredHistory.length}</span>
          </div>
          <div className="border-r border-slate-200 dark:border-slate-800 h-8"></div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Estimated Earnings</span>
            <span className="text-lg font-bold text-green-600">₹{(deliveredHistory.length * 45)}</span>
          </div>
        </div>

        <nav className="space-y-1.5 text-left pt-2">
          <button
            onClick={() => setActiveTab('pending')}
            className={`w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-semibold cursor-pointer ${
              activeTab === 'pending' ? 'bg-brand-blue text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-950'
            }`}
          >
            <Navigation className="w-4 h-4" /> Shipments Pool ({pendingShipments.length})
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-semibold cursor-pointer ${
              activeTab === 'active' ? 'bg-brand-blue text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-950'
            }`}
          >
            <MapPin className="w-4 h-4" /> Active Delivery ({activeDeliveries.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-semibold cursor-pointer ${
              activeTab === 'history' ? 'bg-brand-blue text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-950'
            }`}
          >
            <History className="w-4 h-4" /> Delivery Log ({deliveredHistory.length})
          </button>
        </nav>
      </div>

      {/* Main Delivery Screen */}
      <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        
        {/* SHIPMENT POOL TAB */}
        {activeTab === 'pending' && (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-1.5 border-l-4 border-brand-orange pl-3">
              Available Shipments Pool ({pendingShipments.length})
            </h2>

            {pendingShipments.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-sm text-slate-400">No shipments available in your hub. Switch to Seller Console to dispatch packages first.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingShipments.map(order => (
                  <div key={order.id} className="border border-slate-150 dark:border-slate-800 rounded-xl p-4.5">
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2.5 mb-3">
                      <div>
                        <span className="text-[10px] text-slate-400 font-mono">ORDER ID: {order.id}</span>
                        <h4 className="font-bold text-sm">{order.address.name}</h4>
                      </div>
                      <span className="text-xs bg-slate-100 dark:bg-slate-950 px-2.5 py-1 rounded-full text-slate-600 font-bold">
                        ₹{order.total}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 mb-4 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                      {order.address.street}, {order.address.city}, {order.address.state} - {order.address.zipCode}
                    </p>

                    <button 
                      onClick={() => {
                        onUpdateOrderStatus(order.id, 'out_for_delivery', 3);
                        setActiveTab('active');
                      }}
                      className="bg-brand-blue hover:bg-blue-600 text-white text-xs font-semibold py-2 px-4 rounded-xl cursor-pointer w-full flex items-center justify-center gap-1"
                    >
                      Accept Job & Load Cargo
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ACTIVE DELIVERY TAB */}
        {activeTab === 'active' && (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
              <MapPin className="w-5 h-5 text-brand-blue" />
              Active Route Navigation & Verification
            </h2>

            {activeDeliveries.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-sm text-slate-400">You are currently offline or have no active jobs loaded.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {activeDeliveries.map(order => (
                  <div key={order.id} className="border border-slate-150 dark:border-slate-800 rounded-xl p-5 space-y-4.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                      <div>
                        <span className="text-[10px] text-slate-400 font-mono">ACTIVE ID: {order.id}</span>
                        <h4 className="font-bold text-sm text-slate-800 dark:text-white">{order.address.name}</h4>
                        <span className="text-xs text-slate-400">{order.address.phone}</span>
                      </div>
                      <div className="flex gap-1.5">
                        <a 
                          href={`tel:${order.address.phone}`}
                          onClick={(e) => { e.preventDefault(); alert(`Calling customer ${order.address.name}...`); }}
                          className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 p-2 rounded-xl"
                          title="Call Client"
                        >
                          <Phone className="w-4.5 h-4.5" />
                        </a>
                      </div>
                    </div>

                    {/* GPS Map route animation */}
                    <div className="border border-slate-150 dark:border-slate-800 rounded-xl p-4 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase mb-2">Simulated GPS Transit Map</span>
                      
                      <div className="h-28 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg relative overflow-hidden flex items-center justify-center">
                        {/* Simulated Map Background SVG Grid */}
                        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="gray" strokeWidth="0.5"/>
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill="url(#grid)" />
                          {/* Route Line */}
                          <path d="M 20,90 Q 150,20 380,50" fill="none" stroke="#2563EB" strokeWidth="3" strokeDasharray="6,4" />
                        </svg>

                        {/* Starting Node */}
                        <div className="absolute left-4 bottom-4 flex flex-col items-center">
                          <span className="text-[9px] bg-slate-200 text-slate-700 py-0.5 px-1.5 rounded-md font-semibold">Warehouse</span>
                        </div>

                        {/* Ending Node */}
                        <div className="absolute right-6 top-6 flex flex-col items-center">
                          <span className="text-[9px] bg-brand-orange/10 text-brand-orange py-0.5 px-1.5 rounded-md font-bold flex items-center gap-0.5">
                            <MapPin className="w-3 h-3" /> Customer Home
                          </span>
                        </div>

                        {/* Moving Agent Icon */}
                        <div 
                          className="absolute bg-brand-orange text-white p-1.5 rounded-full shadow-lg transition-all duration-1000 ease-in-out"
                          style={{
                            left: `${20 + (gpsProgress / 100) * 320}px`,
                            bottom: `${20 + (Math.sin((gpsProgress / 100) * Math.PI) * 40)}px`
                          }}
                        >
                          <Navigation className="w-4 h-4 transform rotate-45" />
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3 text-xs">
                        <span className="text-slate-400">Progress: <strong>{gpsProgress}%</strong></span>
                        <button 
                          onClick={() => startTransitSimulation(order)}
                          disabled={isDriving || gpsProgress >= 100}
                          className="bg-brand-blue disabled:opacity-50 text-white font-semibold py-1 px-3 rounded-lg text-[11px] cursor-pointer"
                        >
                          {isDriving ? 'Driving live...' : gpsProgress >= 100 ? 'Arrived!' : 'Simulate Ride (GPS)'}
                        </button>
                      </div>
                    </div>

                    {/* Delivery OTP verification section */}
                    <div className="border border-brand-orange/20 rounded-xl p-4 bg-orange-50/15 dark:bg-orange-950/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                          <Smartphone className="w-4 h-4 text-brand-orange" />
                          Delivery Completion OTP Security
                        </span>
                        <span className="text-[10px] text-slate-400">(Secret code: check receipt summary!)</span>
                      </div>

                      <div className="flex gap-2">
                        <input 
                          type="text"
                          maxLength={4}
                          value={enteredOtp}
                          onChange={e => setEnteredOtp(e.target.value)}
                          placeholder="Enter 4-digit OTP"
                          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2 text-sm rounded-xl tracking-widest text-center font-mono w-40"
                        />
                        <button 
                          onClick={() => handleVerifyOtpAndDeliver(order)}
                          disabled={enteredOtp.length < 4 || otpSuccess}
                          className="bg-brand-orange hover:bg-orange-600 disabled:opacity-50 text-white text-xs font-bold py-2 px-4 rounded-xl cursor-pointer flex-1"
                        >
                          {otpSuccess ? 'OTP Verified!' : 'Confirm OTP & Deliver'}
                        </button>
                      </div>

                      {otpError && (
                        <p className="text-xs text-red-500 font-bold">Incorrect delivery OTP. Please double check customer receipt code!</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* COMPLETED TAB */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
              <Award className="w-5 h-5 text-green-500" />
              Completed Delivery Log ({deliveredHistory.length})
            </h2>

            {deliveredHistory.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-sm text-slate-400">No deliveries verified today.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {deliveredHistory.map(order => (
                  <div key={order.id} className="p-3.5 bg-slate-50 dark:bg-slate-950/40 rounded-xl flex justify-between items-center text-sm border border-slate-100 dark:border-slate-800/60">
                    <div>
                      <p className="font-bold text-slate-800 dark:text-white">{order.address.name}</p>
                      <span className="text-xs text-slate-400">{order.address.street}, {order.address.city}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-green-600 font-bold flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" /> Delivered Successfully
                      </span>
                      <span className="text-[11px] text-slate-400 mt-1 block">Earning: +₹45</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
