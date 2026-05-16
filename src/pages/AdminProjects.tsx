import React, { useState, useEffect } from 'react';
import { 
  FolderOpen, Search, Filter, MoreVertical, 
  CheckCircle, Clock, XCircle, AlertCircle,
  ArrowUpRight, FileText, ExternalLink
} from 'lucide-react';
import { db } from '../lib/firebase.ts';
import { collection, query, getDocs, orderBy } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-errors.ts';

export default function AdminProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        setProjects(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.error("Fetch projects error:", err);
        handleFirestoreError(err, OperationType.LIST, 'orders');
      } finally {
        setIsLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const totalVolume = projects.reduce((acc, curr) => acc + (curr.price || 0), 0);

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center">
        <h1 className="font-display text-5xl font-bold uppercase italic tracking-tighter">Project Pipeline</h1>
        <div className="flex items-center space-x-4">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
              <input 
                type="text" 
                placeholder="Search pipeline..." 
                className="bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-neon-green/50 w-64"
              />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
           { label: 'Total Volume', value: `₹${totalVolume.toLocaleString()}`, color: 'text-white' },
           { label: 'Active Projects', value: projects.length.toString(), color: 'text-neon-green' },
           { label: 'Success Rate', value: '100%', color: 'text-blue-400' },
           { label: 'Resource Load', value: 'OPTIMAL', color: 'text-amber-400' },
         ].map((s, i) => (
            <div key={i} className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5">
               <p className="text-[10px] uppercase font-bold text-white/20 tracking-widest mb-2">{s.label}</p>
               <h5 className={`text-4xl font-display font-bold uppercase italic ${s.color}`}>{s.value}</h5>
            </div>
         ))}
      </div>

      <div className="bg-[#0c0c0c] border border-white/5 rounded-[3rem] overflow-hidden">
        <table className="w-full text-left">
           <thead>
              <tr className="border-b border-white/5 bg-white/[0.01]">
                 <th className="p-8 text-[10px] uppercase font-bold tracking-[0.3em] text-white/20">Project Authority</th>
                 <th className="p-8 text-[10px] uppercase font-bold tracking-[0.3em] text-white/20">Client UID</th>
                 <th className="p-8 text-[10px] uppercase font-bold tracking-[0.3em] text-white/20">Status</th>
                 <th className="p-8 text-[10px] uppercase font-bold tracking-[0.3em] text-white/20">Capital</th>
                 <th className="p-8 text-[10px] uppercase font-bold tracking-[0.3em] text-white/20">Actions</th>
              </tr>
           </thead>
           <tbody>
              {isLoading ? (
                <tr><td colSpan={5} className="p-20 text-center text-white/20 font-bold uppercase tracking-widest italic animate-pulse">Syncing Pipeline...</td></tr>
              ) : projects.length === 0 ? (
                <tr><td colSpan={5} className="p-20 text-center text-white/20 font-bold uppercase tracking-widest italic">Pipeline empty.</td></tr>
              ) : projects.map((prj) => (
                <tr key={prj.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                   <td className="p-8">
                      <div className="flex items-center space-x-4">
                         <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                            <FileText size={20} className="text-white/20 group-hover:text-neon-green transition-colors" />
                         </div>
                         <div>
                            <p className="text-sm font-bold uppercase tracking-widest italic">{prj.templateName}</p>
                            <p className="text-[10px] text-white/30 uppercase font-bold">{prj.id}</p>
                         </div>
                      </div>
                   </td>
                   <td className="p-8 text-[10px] font-bold uppercase tracking-widest opacity-60 italic">{prj.userId}</td>
                   <td className="p-8">
                      <div className="flex items-center space-x-2">
                         <div className={`w-1.5 h-1.5 rounded-full ${prj.status === 'Completed' ? 'bg-neon-green' : prj.status === 'Active' ? 'bg-blue-400' : 'bg-amber-500'}`} />
                         <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">{prj.status}</span>
                      </div>
                   </td>
                   <td className="p-8 font-display font-bold italic">₹{prj.price.toLocaleString()}</td>
                   <td className="p-8">
                      <div className="flex items-center space-x-4">
                         <button className="p-2 hover:bg-white/10 rounded-lg text-white/20 hover:text-white"><ExternalLink size={16}/></button>
                         <button className="p-2 hover:bg-white/10 rounded-lg text-white/20 hover:text-white"><MoreVertical size={16}/></button>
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
