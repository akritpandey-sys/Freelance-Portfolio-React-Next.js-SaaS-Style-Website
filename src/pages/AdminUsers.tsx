import React, { useState, useEffect } from 'react';
import { 
  Plus, Search, Filter, MoreVertical, 
  CheckCircle, Clock, XCircle, AlertCircle,
  ArrowUpRight, Mail, Phone, Edit, Trash2
} from 'lucide-react';
import { db } from '../lib/firebase.ts';
import { collection, query, getDocs, orderBy } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-errors.ts';

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        setUsers(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.error("Fetch users error:", err);
        handleFirestoreError(err, OperationType.LIST, 'users');
      } finally {
        setIsLoading(false);
      }
    }
    fetchUsers();
  }, []);

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center">
        <h1 className="font-display text-5xl font-bold uppercase italic tracking-tighter">Identity Database</h1>
        <div className="flex items-center space-x-4">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
              <input 
                type="text" 
                placeholder="Query UID..." 
                className="bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-neon-green/50 w-64"
              />
           </div>
        </div>
      </div>

      <div className="bg-[#0c0c0c] border border-white/5 rounded-[3rem] overflow-hidden">
        <table className="w-full text-left">
           <thead>
              <tr className="border-b border-white/5 bg-white/[0.01]">
                 <th className="p-8 text-[10px] uppercase font-bold tracking-[0.3em] text-white/20">Operator Identity</th>
                 <th className="p-8 text-[10px] uppercase font-bold tracking-[0.3em] text-white/20">Access Privilege</th>
                 <th className="p-8 text-[10px] uppercase font-bold tracking-[0.3em] text-white/20">Initialization Date</th>
                 <th className="p-8 text-[10px] uppercase font-bold tracking-[0.3em] text-white/20">Actions</th>
              </tr>
           </thead>
           <tbody>
              {isLoading ? (
                <tr><td colSpan={4} className="p-20 text-center text-white/20 font-bold uppercase tracking-widest italic animate-pulse">Syncing Identities...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={4} className="p-20 text-center text-white/20 font-bold uppercase tracking-widest italic">No operators identified.</td></tr>
              ) : users.map((user) => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                   <td className="p-8">
                      <div className="flex items-center space-x-4">
                         <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center font-display font-bold text-white/20 group-hover:text-neon-green transition-colors">
                            {(user.name || 'U').charAt(0)}
                         </div>
                         <div>
                            <p className="text-sm font-bold uppercase tracking-widest italic">{user.name}</p>
                            <p className="text-[10px] text-white/30 uppercase font-bold">{user.email}</p>
                         </div>
                      </div>
                   </td>
                   <td className="p-8">
                      <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${user.role === 'Admin' ? 'bg-neon-green text-black' : 'bg-white/5 text-white/60 border border-white/10'}`}>
                         {user.role}
                      </span>
                   </td>
                   <td className="p-8 text-xs text-white/40 font-bold uppercase tracking-widest italic">
                     {user.createdAt?.toDate().toLocaleDateString() || 'Old Data'}
                   </td>
                   <td className="p-8">
                      <div className="flex items-center space-x-4">
                         <button className="p-2 hover:bg-white/10 rounded-lg text-white/20 hover:text-white"><Mail size={16}/></button>
                         <button className="p-2 hover:bg-white/10 rounded-lg text-white/20 hover:text-white"><Edit size={16}/></button>
                         <button className="p-2 hover:bg-red-500/10 rounded-lg text-white/20 hover:text-red-500"><Trash2 size={16}/></button>
                      </div>
                   </td>
                </tr>
              ))}
           </tbody>
        </table>
      </div>
    </div>
  );
}
