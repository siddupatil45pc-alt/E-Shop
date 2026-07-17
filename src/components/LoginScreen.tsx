import React, { useState } from 'react';
import { Shield, Key, Sparkles, ShoppingCart, User, Truck, Settings, Mail, Phone } from 'lucide-react';
import { Role } from '../types';
import Logo from './Logo';

interface LoginScreenProps {
  onLogin: (role: Role) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [selectedRole, setSelectedRole] = useState<Role>('customer');
  const [loginType, setLoginType] = useState<'email' | 'mobile'>('email');
  const [loginId, setLoginId] = useState('guest@siddhivinayak.com');
  const [password, setPassword] = useState('siddhivinayak123');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');

  const getPrefillValue = (role: Role, type: 'email' | 'mobile') => {
    if (type === 'email') {
      if (role === 'customer') return 'guest@siddhivinayak.com';
      if (role === 'seller') return 'owner@siddhivinayak.com';
      if (role === 'admin') return 'admin@siddhivinayak.com';
      if (role === 'delivery') return 'logistics@siddhivinayak.com';
    } else {
      if (role === 'customer') return '+91 98765 43210';
      if (role === 'seller') return '+91 88888 77777';
      if (role === 'admin') return '+91 99999 99999';
      if (role === 'delivery') return '+91 77777 66666';
    }
    return '';
  };

  // Prefill helper based on role selection
  const handleRoleChange = (role: Role) => {
    setSelectedRole(role);
    setLoginId(getPrefillValue(role, loginType));
    if (role === 'customer') {
      setPassword('siddhivinayak123');
    } else if (role === 'seller') {
      setPassword('ownersecure777');
    } else if (role === 'admin') {
      setPassword('admincontrol999');
    } else if (role === 'delivery') {
      setPassword('deliverypartner2026');
    }
  };

  const handleLoginTypeChange = (type: 'email' | 'mobile') => {
    setLoginType(type);
    setLoginId(getPrefillValue(selectedRole, type));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate high-end backend auth synchronization steps
    const steps = [
      'Establishing secure handshake... 🔒',
      'Verifying digital merchant credentials... 📂',
      'Loading E-Shopy catalog database... 📦',
      'Granting simulated clearance... Welcome!'
    ];

    let currentStep = 0;
    setLoadingStep(steps[currentStep]);

    const interval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setLoadingStep(steps[currentStep]);
      } else {
        clearInterval(interval);
        onLogin(selectedRole);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] text-slate-100 p-4 relative overflow-hidden font-sans">
      
      {/* Absolute Background Traditional Aesthetic Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Background traditional grid decoration */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

      {/* Main Container */}
      <div className="w-full max-w-5xl bg-[#121214] border border-amber-500/20 rounded-2xl shadow-[0_25px_50px_-12px_rgba(212,175,55,0.15)] overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[600px] relative z-10">
        
        {/* Left Side: Stunning Golden Brand Identity Card */}
        <div className="md:col-span-5 bg-gradient-to-b from-[#18181c] to-[#0d0d0f] p-8 flex flex-col justify-between border-r border-amber-500/10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05),transparent_70%)]"></div>
          
          {/* Top subtle visual corner decoration */}
          <div className="text-amber-500/30 text-xs font-serif tracking-widest flex items-center justify-between w-full">
            <span>⚜</span>
            <span>SIDDHIVINAYAK SIMULATION GATEWAY</span>
            <span>⚜</span>
          </div>

          {/* Majestic Large Logo Component */}
          <div className="my-auto py-8">
            <Logo size="lg" showText={true} light={true} />
          </div>

          {/* Bottom assurance footer */}
          <div className="space-y-2 mt-auto">
            <p className="text-[10px] text-slate-500 uppercase tracking-widest leading-relaxed">
              Premium Ethnic Wear & Accessories Marketplace
            </p>
            <div className="flex justify-center gap-2 text-slate-400 text-xs">
              <span className="bg-amber-500/10 border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded font-mono text-[9px]">
                v2.6 Stable
              </span>
              <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-mono text-[9px]">
                Full-Stack Synced
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Role-Based Credentials Entry */}
        <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center bg-[#111112]">
          
          {isSubmitting ? (
            /* Immersive Synchronization Loading Screen */
            <div className="flex flex-col items-center justify-center text-center space-y-6 py-12 animate-fadeIn">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Logo size="sm" showText={false} />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-amber-400 font-serif">Auspicious Connection</h3>
                <p className="text-xs text-slate-400 font-mono min-h-[20px]">{loadingStep}</p>
              </div>
            </div>
          ) : (
            /* Interactive Login Form */
            <div className="space-y-6">
              
              {/* Heading */}
              <div>
                <h2 className="text-2xl font-bold font-serif text-amber-100 flex items-center gap-2">
                  Merchant & Customer Access
                </h2>
                <p className="text-xs text-slate-400">Select your simulation persona role to log in with secure sandboxed access.</p>
              </div>

              {/* Persona Select Grid */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
                  Select Simulation Persona Role
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'customer', label: 'Customer', icon: <ShoppingCart className="w-3.5 h-3.5" />, color: 'hover:border-amber-500 hover:text-amber-400' },
                    { id: 'seller', label: 'Store Owner', icon: <User className="w-3.5 h-3.5" />, color: 'hover:border-blue-500 hover:text-blue-400' },
                    { id: 'admin', label: 'Admin', icon: <Settings className="w-3.5 h-3.5" />, color: 'hover:border-red-500 hover:text-red-400' },
                    { id: 'delivery', label: 'Delivery', icon: <Truck className="w-3.5 h-3.5" />, color: 'hover:border-green-500 hover:text-green-400' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleRoleChange(tab.id as Role)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-semibold gap-1.5 transition-all cursor-pointer ${
                        selectedRole === tab.id
                          ? 'bg-amber-500/10 border-amber-500 text-amber-400 font-extrabold shadow-[0_0_15px_rgba(212,175,55,0.1)]'
                          : 'bg-[#18181b] border-slate-800 text-slate-400 ' + tab.color
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Login Method Toggle */}
              <div className="flex bg-[#18181b] p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => handleLoginTypeChange('email')}
                  className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    loginType === 'email'
                      ? 'bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email ID</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleLoginTypeChange('mobile')}
                  className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    loginType === 'mobile'
                      ? 'bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Mobile Number</span>
                </button>
              </div>

              {/* Login Form Inputs */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Email Address or Mobile Number */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold tracking-widest text-slate-400 uppercase flex items-center justify-between">
                    <span>{loginType === 'email' ? 'Email Address' : 'Mobile Number'}</span>
                    <span className="text-[9px] font-mono text-amber-500/60 lowercase font-normal">sandboxed credential</span>
                  </label>
                  <div className="relative">
                    {loginType === 'email' ? (
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    ) : (
                      <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    )}
                    <input 
                      type={loginType === 'email' ? 'email' : 'text'} 
                      required
                      value={loginId}
                      onChange={(e) => setLoginId(e.target.value)}
                      className="w-full bg-[#18181b] border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-amber-500/50 text-slate-100"
                      placeholder={loginType === 'email' ? 'name@siddhivinayak.com' : '+91 98765 43210'}
                    />
                  </div>
                </div>

                {/* Password / Access Key */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold tracking-widest text-slate-400 uppercase flex items-center justify-between">
                    <span>Secure Access Key</span>
                    <span className="text-[9px] font-mono text-amber-500/60 lowercase font-normal">sandboxed pass</span>
                  </label>
                  <div className="relative">
                    <Key className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#18181b] border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-amber-500/50 text-slate-100 font-mono"
                      placeholder="••••••••••••"
                    />
                  </div>
                </div>

                {/* Secure Gateway Information */}
                <div className="flex items-center gap-2 text-[11px] text-slate-400 bg-amber-500/5 border border-amber-500/10 p-2.5 rounded-lg">
                  <Shield className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>
                    Simulating <strong>{selectedRole.toUpperCase()}</strong> backend role with persistent Firestore sandbox ledger.
                  </span>
                </div>

                {/* Submit Action */}
                <div className="pt-2 flex flex-col gap-3">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-black font-extrabold py-3 px-6 rounded-xl text-xs uppercase tracking-widest cursor-pointer transition-all shadow-[0_4px_15px_rgba(212,175,55,0.2)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-black animate-pulse" />
                    Secure Sign In & Synced Entry
                  </button>
                  
                  {/* Direct Guest/Customer Mode Bypass */}
                  <button
                    type="button"
                    onClick={() => {
                      handleRoleChange('customer');
                      onLogin('customer');
                    }}
                    className="w-full bg-transparent hover:bg-white/5 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold py-2.5 px-6 rounded-xl text-xs uppercase tracking-wider cursor-pointer transition-all"
                  >
                    Skip & Explore Store as Guest
                  </button>
                </div>

              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
