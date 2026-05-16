import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Shield, Users, FolderOpen, CreditCard, 
  Settings, LogOut, Zap, Plus, Edit, Trash2, 
  CheckCircle, XCircle, Clock, Eye, BarChart3,
  Image as ImageIcon, Video, Layers, MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';

import AdminUsers from './AdminUsers.tsx';
import AdminProjects from './AdminProjects.tsx';
import AdminTemplates from './AdminTemplates.tsx';
import AdminMessages from './AdminMessages.tsx';
import { useAuth } from '../components/AuthContext.tsx';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Analytics', icon: BarChart3, path: '/admin' },
    { name: 'Blueprints', icon: Layers, path: '/admin/templates' },
    { name: 'Deployments', icon: FolderOpen, path: '/admin/projects' },
    { name: 'Users', icon: AdminUsersLink, path: '/admin/users' },
    { name: 'Support', icon: MessageSquare, path: '/admin/messages' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex overflow-hidden">
      {/* Admin Sidebar */}
      <motion.aside
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-[#0c0c0c] border-r border-white/5 flex flex-col z-50"
      >
        <div className="p-6">
          <Link to="/" className="flex items-center space-x-3 overflow-hidden">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0">
              <Shield size={24} className="text-black" />
            </div>
            {isSidebarOpen && (
              <span className="font-display font-bold text-lg uppercase italic tracking-tighter">
                Akrit <span className="opacity-40">Admin</span>
              </span>
            )}
          </Link>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon as any;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-4 p-4 rounded-xl transition-all ${isActive ? 'bg-white text-black' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
              >
                {typeof item.icon === 'string' ? <Users size={20} /> : <Icon size={20} />}
                {isSidebarOpen && <span className="font-bold text-[10px] uppercase tracking-[0.2em]">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <Link to="/login" className="w-full flex items-center space-x-4 p-4 rounded-xl text-white/40 hover:text-white transition-all">
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-bold text-[10px] uppercase tracking-[0.2em]">Exit Console</span>}
          </Link>
        </div>
      </motion.aside>

      {/* Admin Main */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-[#050505]">
          <h2 className="text-xs uppercase font-bold tracking-[0.5em] text-white/40">System Operator Instance</h2>
          <div className="flex items-center space-x-4">
             <div className="flex items-center space-x-2 px-3 py-1 bg-neon-green/10 rounded-full">
                <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse" />
                <span className="text-[10px] font-bold text-neon-green uppercase tracking-widest italic">Live Status</span>
             </div>
             <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center font-display font-bold font-italic uppercase italic">{(user?.email || 'A').charAt(0)}</div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-12 bg-[radial-gradient(circle_at_top_right,_#1a1a1a_0%,_transparent_50%)]">
          <Routes>
            <Route path="/" element={<AdminConsoleHome />} />
            <Route path="/templates" element={<AdminTemplates />} />
            <Route path="/users" element={<AdminUsers />} />
            <Route path="/projects" element={<AdminProjects />} />
            <Route path="/messages" element={<AdminMessages />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function AdminUsersLink() {
   return <Users size={20} />;
}

function AdminConsoleHome() {
  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="font-display text-6xl font-bold uppercase italic tracking-tighter mb-4">Operations Center</h1>
          <p className="text-white/40 text-sm uppercase tracking-widest font-bold">Real-time oversight of Akrit Web Studio infrastructure.</p>
        </div>
        <div className="bg-white/5 p-6 rounded-[2rem] border border-white/10">
           <p className="text-[10px] text-white/30 uppercase font-bold mb-2 tracking-widest">Total Revenue (MTD)</p>
           <h4 className="text-4xl font-display font-bold text-neon-green">₹48,50,000</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-3 gap-6">
               {[
                 { label: 'Active Users', value: '452', trend: '+12%', color: 'text-white' },
                 { label: 'Pending Projects', value: '24', trend: '+4', color: 'text-amber-400' },
                 { label: 'Completion Rate', value: '98%', trend: 'Optimum', color: 'text-neon-green' },
               ].map((c, i) => (
                 <div key={i} className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5">
                    <p className="text-[10px] uppercase font-bold text-white/20 tracking-widest mb-2">{c.label}</p>
                    <h5 className={`text-4xl font-display font-bold uppercase italic ${c.color}`}>{c.value}</h5>
                    <p className="text-[9px] mt-2 text-white/40 font-bold uppercase tracking-widest">{c.trend}</p>
                 </div>
               ))}
            </div>

            <div className="bg-[#0c0c0c] rounded-[3rem] p-10 border border-white/5">
               <h3 className="font-display text-2xl font-bold uppercase italic mb-8">Active Project Flow</h3>
               <div className="space-y-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 group">
                       <div className="flex items-center space-x-6">
                          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center font-display font-bold text-white/20">#{1000+i}</div>
                          <div>
                             <h4 className="font-bold text-sm uppercase tracking-widest italic mb-1">Cyberpunk Hub for Tesla Enthusiasts</h4>
                             <p className="text-[10px] text-white/30 uppercase font-bold">Client: Elon M. / Budget: ₹45,000</p>
                          </div>
                       </div>
                       <div className="flex items-center space-x-8">
                          <div className="text-right">
                             <div className="flex items-center space-x-1 text-amber-500 mb-1">
                                <Clock size={12} />
                                <span className="text-[9px] font-bold uppercase tracking-widest">In Design</span>
                             </div>
                             <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                                <div className="w-2/3 h-full bg-amber-500" />
                             </div>
                          </div>
                          <button className="p-3 bg-white text-black rounded-xl opacity-0 group-hover:opacity-100 transition-all">
                             <Edit size={16} />
                          </button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         <div className="space-y-8">
            <div className="bg-neon-green p-10 rounded-[3rem] text-black">
               <Zap size={32} className="mb-6" />
               <h3 className="font-display text-4xl font-bold uppercase italic tracking-tighter leading-none mb-4">Urgent Actions</h3>
               <p className="text-sm font-bold uppercase tracking-widest mb-8 opacity-60">System requires your immediate oversight.</p>
               <button className="w-full py-4 bg-black text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest">View 5 Alerts</button>
            </div>
            
            <div className="bg-[#0c0c0c] p-8 rounded-[3rem] border border-white/5">
                <h3 className="font-display text-xl font-bold uppercase italic mb-6 tracking-tight">System Performance</h3>
                <div className="space-y-6">
                   {[
                     { l: 'Server Load', v: '15%' },
                     { l: 'API Latency', v: '44ms' },
                     { l: 'CDN Health', v: '99.9%' },
                   ].map((s, i) => (
                     <div key={i}>
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2 px-1">
                           <span className="text-white/40">{s.l}</span>
                           <span className="text-neon-green">{s.v}</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                           <div className="h-full bg-neon-green w-[70%]" />
                        </div>
                     </div>
                   ))}
                </div>
            </div>
         </div>
      </div>
    </div>
  );
}

