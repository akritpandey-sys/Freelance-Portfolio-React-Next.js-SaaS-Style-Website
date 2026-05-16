import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Package, Search, Filter, ChevronRight, 
  Clock, CheckCircle, XCircle, MoreVertical,
  Paperclip, ExternalLink, MessageCircle, Eye,
  Zap
} from 'lucide-react';
import { db, auth } from '../lib/firebase.ts';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';

export default function Orders() {
  const [filter, setFilter] = useState('All');
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      if (!auth.currentUser) return;
      setIsLoading(true);
      try {
        const ordersRef = collection(db, 'orders');
        let q = query(
          ordersRef, 
          where('userId', '==', auth.currentUser.uid),
          orderBy('createdAt', 'desc')
        );
        
        const querySnapshot = await getDocs(q);
        setOrders(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.error("Fetch orders error:", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(o => {
    if (filter === 'All') return true;
    return o.status === filter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'text-neon-green bg-neon-green/10';
      case 'Active': return 'text-blue-400 bg-blue-500/10';
      case 'In Review': return 'text-amber-400 bg-amber-500/10';
      case 'Pending': return 'text-white/40 bg-white/5';
      case 'Canceled': return 'text-red-400 bg-red-500/10';
      default: return 'text-white/40 bg-white/5';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="font-display text-4xl font-bold uppercase italic tracking-tighter mb-2">Order Matrix</h1>
          <p className="text-white/40 text-sm italic font-bold">Track your premium digital architecture deployments</p>
        </div>
        <div className="flex space-x-4">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
              <input 
                type="text" 
                placeholder="Find deployment ID..." 
                className="bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-neon-green/50 w-64"
              />
           </div>
        </div>
      </div>

      <div className="glass-card rounded-[32px] overflow-hidden">
        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
           <div className="flex space-x-12">
              {['All', 'Active', 'Completed', 'In Review', 'Pending', 'Canceled'].map((f) => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${filter === f ? 'text-neon-green' : 'text-white/40 hover:text-white'}`}
                >
                  {f} {f === 'All' && <span className="ml-1 opacity-20">({orders.length})</span>}
                </button>
              ))}
           </div>
           <button className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white">
              <Filter size={14} />
              <span>Advanced Sort</span>
           </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.01]">
                <th className="p-6 text-[10px] uppercase font-bold tracking-widest text-white/20 italic">Project Identity</th>
                <th className="p-6 text-[10px] uppercase font-bold tracking-widest text-white/20 italic">Status</th>
                <th className="p-6 text-[10px] uppercase font-bold tracking-widest text-white/20 italic">Deployment Date</th>
                <th className="p-6 text-[10px] uppercase font-bold tracking-widest text-white/20 italic">Capital</th>
                <th className="p-6 text-[10px] uppercase font-bold tracking-widest text-white/20 italic">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="p-20 text-center text-white/20 font-bold uppercase tracking-widest italic animate-pulse">
                    Synchronizing Orders...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                   <td colSpan={5} className="p-20 text-center text-white/20 font-bold uppercase tracking-widest italic">
                     No deployments found in this sector.
                   </td>
                </tr>
              ) : filteredOrders.map((order) => (
                <tr key={order.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center space-x-4">
                       <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20 group-hover:text-neon-green transition-colors">
                          <Package size={20} />
                       </div>
                       <div>
                          <p className="text-sm font-bold uppercase tracking-widest italic">{order.templateName}</p>
                          <p className="text-[10px] text-white/30 uppercase font-bold">{order.id}</p>
                       </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-6 text-xs text-white/60 font-bold uppercase tracking-widest">
                    {order.createdAt?.toDate().toLocaleDateString() || 'Pending...'}
                  </td>
                  <td className="p-6 font-display text-lg font-bold italic">₹{order.price.toLocaleString()}</td>
                  <td className="p-6">
                    <div className="flex items-center space-x-4">
                       <button className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-all"><Eye size={18} /></button>
                       <button className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-neon-green transition-all"><MessageCircle size={18} /></button>
                       <button className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-all"><MoreVertical size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="glass-card p-10 rounded-[3rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 blur-3xl group-hover:bg-neon-green/20 transition-all" />
            <div className="relative z-10">
               <span className="text-neon-green text-[10px] font-bold uppercase tracking-widest mb-4 block italic">Need Custom Work?</span>
               <h3 className="font-display text-3xl font-bold uppercase italic tracking-tighter mb-6 leading-tight">Request specialized <br />architecture.</h3>
               <button className="px-8 py-3 bg-white text-black rounded-xl font-bold text-[10px] uppercase tracking-widest italic flex items-center group-hover:scale-105 transition-transform">
                  Direct Inbound <ChevronRight size={14} className="ml-2" />
               </button>
            </div>
         </div>
         <div className="glass-card p-10 rounded-[3rem] relative overflow-hidden group bg-premium-gray">
            <h3 className="font-display text-3xl font-bold uppercase italic tracking-tighter mb-6 leading-tight">Current deployment <br />latency.</h3>
            <div className="space-y-4">
               <div>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2 opacity-40">
                     <span>Deployment Load</span>
                     <span>Optimized</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                     <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '45%' }}
                        className="h-full bg-neon-green" 
                     />
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
