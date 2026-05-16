import React from 'react';
import { User, Shield, CreditCard, Bell, Smartphone, Globe, Lock, Trash2, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function Settings() {
  return (
    <div className="max-w-4xl space-y-12">
      <div>
        <h1 className="font-display text-4xl font-bold uppercase italic tracking-tighter mb-2">Systems Configuration</h1>
        <p className="text-white/40 text-sm italic font-bold">Manage your profile and security protocols</p>
      </div>

      <div className="space-y-8">
        {/* Profile Section */}
        <section className="glass-card p-10 rounded-[3rem] border border-white/5">
           <div className="flex items-center justify-between mb-10">
              <div className="flex items-center space-x-6">
                 <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center font-display text-4xl font-bold text-neon-green">
                    SS
                 </div>
                 <div>
                    <h3 className="text-xl font-bold uppercase tracking-widest italic">Shiva Shp</h3>
                    <p className="text-white/40 text-sm uppercase font-bold tracking-tight">Lead Strategist / Standard Instance</p>
                 </div>
              </div>
              <button className="px-6 py-2 rounded-xl bg-white text-black font-bold text-[10px] uppercase tracking-widest">Edit Profile</button>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { label: 'Display Identity', value: 'Shiva Shp', icon: User },
                { label: 'Encrypted Email', value: 'shiva@akrit.studio', icon: Globe },
                { label: 'Security Level', value: 'Tier 1 Standard', icon: Shield },
                { label: 'Active Session', value: 'Tokyo, JP (Chrome)', icon: Smartphone },
              ].map((field, i) => (
                <div key={i} className="space-y-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">{field.label}</label>
                   <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <field.icon size={18} className="text-white/20" />
                      <span className="text-sm font-bold opacity-80">{field.value}</span>
                   </div>
                </div>
              ))}
           </div>
        </section>

        {/* Plan Section */}
        <section className="glass-card p-10 rounded-[3rem] border border-white/5 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/10 blur-[100px] pointer-events-none" />
           <div className="flex justify-between items-start mb-8">
              <div>
                 <h3 className="text-xl font-bold uppercase tracking-widest italic mb-2">Agency Plan</h3>
                 <p className="text-white/40 text-xs italic">Current billing cycle ends on Dec 24, 2024</p>
              </div>
              <div className="px-4 py-2 bg-neon-green/20 border border-neon-green/50 rounded-full text-neon-green text-[10px] font-bold uppercase tracking-widest">Active</div>
           </div>

           <div className="bg-white/5 rounded-3xl p-8 border border-white/5 mb-8">
              <div className="flex justify-between items-end mb-6">
                 <div>
                    <p className="text-[10px] text-white/30 uppercase font-bold mb-1 tracking-widest">Monthly Rate</p>
                    <h4 className="font-display text-4xl font-bold italic">₹4,999<span className="text-lg opacity-40">/MO</span></h4>
                 </div>
                 <button className="flex items-center space-x-2 text-neon-green text-[10px] font-bold uppercase tracking-widest hover:underline">
                    <span>Manage Billing</span>
                    <Zap size={14} />
                 </button>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                 <div className="h-full bg-neon-green w-[65%]" />
              </div>
           </div>

           <div className="flex space-x-4">
              <button className="flex-1 py-4 bg-white text-black rounded-2xl font-bold text-[10px] uppercase tracking-widest">Upgrade to Elite</button>
              <button className="flex-1 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all">Cancel Subscription</button>
           </div>
        </section>

        {/* Security & Danger */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="glass-card p-10 rounded-[3rem] border border-white/5">
              <div className="flex items-center space-x-4 mb-8">
                 <Lock size={20} className="text-neon-green" />
                 <h3 className="font-bold text-sm uppercase tracking-widest">Security Protocols</h3>
              </div>
              <div className="space-y-4">
                 {[
                   { l: 'Two-Factor Auth', active: true },
                   { l: 'Login Notifications', active: true },
                   { l: 'Public Profile Visibility', active: false },
                 ].map((s, i) => (
                   <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-white/5">
                      <span className="text-xs font-bold text-white/60">{s.l}</span>
                      <div className={`w-10 h-5 rounded-full transition-colors relative ${s.active ? 'bg-neon-green' : 'bg-white/10'}`}>
                         <div className={`absolute top-1 w-3 h-3 rounded-full bg-black transition-all ${s.active ? 'right-1' : 'left-1'}`} />
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="glass-card p-10 rounded-[3rem] border border-red-500/10 bg-red-500/[0.01]">
              <div className="flex items-center space-x-4 mb-8">
                 <Trash2 size={20} className="text-red-500" />
                 <h3 className="font-bold text-sm uppercase tracking-widest text-red-500">Danger Zone</h3>
              </div>
              <p className="text-xs text-white/20 uppercase tracking-widest font-bold mb-6 italic">Permanent erasure of all digital assets and infrastructure deployments.</p>
              <button className="w-full py-4 border border-red-500/20 text-red-500 rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all">Decommission Account</button>
           </div>
        </div>
      </div>
    </div>
  );
}
