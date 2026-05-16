import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, Users, ShoppingCart, TrendingUp, Clock, 
  ArrowUpRight, Monitor, Smartphone, Globe, Eye, Zap
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { db, auth } from '../lib/firebase.ts';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-errors.ts';

const CHART_DATA = [
  { name: 'Mon', views: 4000, orders: 2400 },
  { name: 'Tue', views: 3000, orders: 1398 },
  { name: 'Wed', views: 2000, orders: 9800 },
  { name: 'Thu', views: 2780, orders: 3908 },
  { name: 'Fri', views: 1890, orders: 4800 },
  { name: 'Sat', views: 2390, orders: 3800 },
  { name: 'Sun', views: 3490, orders: 4300 },
];

export default function DashboardHome() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalSpent: 0,
    activeTasks: 0,
    projectViews: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      if (!auth.currentUser) return;
      try {
        const q = query(collection(db, 'orders'), where('userId', '==', auth.currentUser.uid));
        const querySnapshot = await getDocs(q);
        const orders = querySnapshot.docs.map(doc => doc.data());
        
        const totalSpent = orders.reduce((acc, curr) => acc + (curr.price || 0), 0);
        const activeTasks = orders.filter(o => o.status === 'Active' || o.status === 'Pending').length;

        setStats({
          totalProjects: orders.length,
          totalSpent,
          activeTasks,
          projectViews: 1240 // Mocking views for now
        });
      } catch (err) {
        console.error(err);
        handleFirestoreError(err, OperationType.GET, 'orders');
      } finally {
        setIsLoading(false);
      }
    }
    fetchStats();
  }, []);

  const statsList = [
    { label: 'Total Projects', value: stats.totalProjects.toString(), change: '+20%', icon: Globe, color: 'text-blue-400' },
    { label: 'Invoices Total', value: `₹${stats.totalSpent.toLocaleString()}`, change: '+12%', icon: ShoppingCart, color: 'text-neon-green' },
    { label: 'Pending Requests', value: stats.activeTasks.toString().padStart(2, '0'), change: 'Live', icon: Clock, color: 'text-amber-400' },
    { label: 'Intelligence Load', value: 'OPTIMAL', change: '100%', icon: Zap, color: 'text-purple-400' },
  ];
  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="font-display text-4xl font-bold uppercase italic tracking-tighter mb-2">Systems Online.</h1>
          <p className="text-white/40 text-sm italic font-bold uppercase tracking-widest">Workspace: Akrit Web Studio / Project ID: 0692</p>
        </div>
        <button className="flex items-center space-x-3 px-8 py-4 bg-neon-green text-black rounded-2xl font-bold text-sm uppercase tracking-widest shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:scale-105 active:scale-95 transition-all">
          <Plus size={20} />
          <span>New Project</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsList.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 rounded-3xl group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                <stat.icon size={22} />
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full bg-white/5 ${stat.change.startsWith('+') ? 'text-neon-green' : 'text-red-400'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-1">{stat.label}</h3>
            <p className="font-display text-3xl font-bold italic tracking-tighter uppercase">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-8 rounded-[3.2rem]">
          <div className="flex justify-between items-center mb-10">
            <h2 className="font-display text-2xl font-bold uppercase italic tracking-tighter">Performance Matrix</h2>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-neon-green" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Engagement</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Conversions</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39FF14" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#ffffff40', fontSize: 10}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#ffffff40', fontSize: 10}}
                />
                <Tooltip 
                  contentStyle={{backgroundColor: '#121212', borderRadius: '16px', border: '1px solid #ffffff10', fontSize: '10px'}}
                  itemStyle={{color: '#39FF14'}}
                />
                <Area type="monotone" dataKey="views" stroke="#39FF14" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-8 rounded-[3.2rem] flex flex-col">
          <h2 className="font-display text-2xl font-bold uppercase italic tracking-tighter mb-8">Recent Activity</h2>
          <div className="space-y-6 flex-1">
            {[
              { type: 'Project Update', time: '2m ago', desc: 'Minimalist Portfolio completed phase 1.', icon: Monitor },
              { type: 'Payment Received', time: '1h ago', desc: 'Invoice #882 has been cleared.', icon: ShoppingCart },
              { type: 'New Lead', time: '4h ago', desc: 'Cafe owner requested a quote.', icon: Eye },
              { type: 'System Audit', time: 'Yesterday', desc: 'Security protocols updated successfully.', icon: Clock },
            ].map((activity, i) => (
              <div key={i} className="flex space-x-4 items-start group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-neon-green/10 transition-colors">
                  <activity.icon size={18} className="text-white/40 group-hover:text-neon-green" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/80">{activity.type}</h4>
                    <span className="text-[9px] text-white/20 uppercase font-bold">{activity.time}</span>
                  </div>
                  <p className="text-xs text-white/40 leading-relaxed italic">{activity.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-[10px] font-bold uppercase tracking-widest transition-all">
            View System Logs
          </button>
        </div>
      </div>
    </div>
  );
}
