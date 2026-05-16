import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingBag, MessageSquare, Settings as SettingsIcon, 
  LogOut, Zap, Search, Bell, Menu, X, Plus, Crown, Star, Heart, CreditCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import DashboardHome from './DashboardHome.tsx';
import Orders from './Orders.tsx';
import Messages from './Messages.tsx';
import SettingsPage from './Settings.tsx';
import Favorites from './Favorites.tsx';
import Marketplace from './Marketplace.tsx';

import { AuthProvider, useAuth } from '../components/AuthContext.tsx';
import { auth, db } from '../lib/firebase.ts';
import { signOut } from 'firebase/auth';
import { collection, query, where, getDocs } from 'firebase/firestore';

export default function Dashboard() {
  const { profile } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const menuItems = [
    { name: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Blueprints', icon: ShoppingBag, path: '/dashboard/marketplace' },
    { name: 'Deployments', icon: Zap, path: '/dashboard/orders' },
    { name: 'Analytics', icon: Star, path: '/dashboard' }, // Placeholder icon/path
    { name: 'Favorites', icon: Heart, path: '/dashboard/favorites' },
    { name: 'Invoices', icon: CreditCard, path: '/dashboard/invoices' },
    { name: 'Messages', icon: MessageSquare, path: '/dashboard/messages' },
    { name: 'Support', icon: Bell, path: '/dashboard/messages' }, // Reusing messages for support for now
    { name: 'Settings', icon: SettingsIcon, path: '/dashboard/settings' },
  ];

  return (
    <div className="min-h-screen bg-premium-black text-white flex overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="relative bg-premium-gray border-r border-white/5 flex flex-col z-40"
      >
        <div className="p-6 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 overflow-hidden whitespace-nowrap">
            <div className="w-10 h-10 bg-neon-green rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(57,255,20,0.3)]">
              <Zap size={22} className="text-black" />
            </div>
            {isSidebarOpen && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-display font-bold text-lg uppercase italic tracking-tighter"
              >
                Akrit <span className="text-neon-green">Studio</span>
              </motion.span>
            )}
          </Link>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-4 p-4 rounded-2xl transition-all group overflow-hidden whitespace-nowrap ${isActive ? 'bg-neon-green text-black shadow-[0_0_20px_rgba(57,255,20,0.3)]' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
              >
                <item.icon size={22} className={isActive ? 'text-black' : 'group-hover:text-neon-green'} />
                {isSidebarOpen && <span className="font-bold text-[10px] uppercase tracking-widest">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-4 p-4 rounded-2xl text-white/40 hover:bg-red-500/10 hover:text-red-400 transition-all overflow-hidden whitespace-nowrap"
          >
            <LogOut size={22} />
            {isSidebarOpen && <span className="font-bold text-[10px] uppercase tracking-widest">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-premium-black border-b border-white/5 flex items-center justify-between px-8 z-30">
          <div className="flex items-center space-x-4 flex-1">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-lg text-white/40"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="text" 
                placeholder="Search premium templates..." 
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-12 pr-4 text-sm outline-none focus:border-neon-green/50 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative p-2 hover:bg-white/5 rounded-full text-white/40">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-neon-green rounded-full shadow-[0_0_10px_#39FF14]" />
            </button>
            <div className="h-8 w-[1px] bg-white/10" />
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold uppercase tracking-widest">{profile?.name || 'User Instance'}</p>
                <p className="text-[10px] text-neon-green uppercase font-bold italic">{profile?.role || 'Standard'} Plan</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-white/20 flex items-center justify-center font-display font-bold text-neon-green overflow-hidden">
                {(profile?.name || 'U').substring(0, 2).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic View */}
        <main className="flex-1 overflow-y-auto bg-[#0a0a0a] p-8 no-scrollbar">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/invoices" element={<Orders />} /> {/* Reusing orders for invoices for now */}
          </Routes>
        </main>
      </div>
    </div>
  );
}

// End of file
