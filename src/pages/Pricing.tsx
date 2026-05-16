import React from 'react';
import MainLayout from '../components/layout/MainLayout.tsx';
import { CheckCircle, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function Pricing() {
  const tiers = [
    {
      name: 'Starter Edition',
      price: '₹4,999',
      desc: 'Perfect for small boutiques and portfolios.',
      features: ['1 Premium Template', 'Basic AI Search', 'Community Support', 'Mobile Optimized'],
    },
    {
      name: 'Professional',
      price: '₹14,999',
      desc: 'Standard for growing businesses and startups.',
      features: ['3 Template Slots', 'Advanced Dashboard', 'WhatsApp Logic', 'Priority Support', 'Custom Domain'],
      featured: true,
    },
    {
      name: 'Enterprise',
      price: '₹49,999+',
      desc: 'Bespoke architecture for global brands.',
      features: ['Unlimited Logic', 'Custom AI Integration', 'Dedicated Node', 'Full White-label', '24/7 Concierge'],
    }
  ];

  return (
    <MainLayout>
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center space-x-2 text-neon-green mb-6"
            >
              <Zap size={16} />
              <span className="text-[10px] uppercase font-bold tracking-[0.4em] italic">Investment Models</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-6xl md:text-8xl font-bold uppercase italic tracking-tighter leading-none mb-8"
            >
              TRANSPARENT <br />
              <span className="text-white/20">LOGIC PRICING</span>
            </motion.h1>
            <p className="text-white/40 max-w-2xl mx-auto uppercase tracking-widest text-xs font-bold font-sans">
              No hidden decimals. Pure strategic value for your digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`relative p-12 rounded-[48px] border transition-all duration-500 ${tier.featured ? 'bg-white/10 border-neon-green/50 scale-105 shadow-[0_30px_60px_-12px_rgba(57,255,20,0.1)]' : 'bg-white/5 border-white/10 hover:border-white/20'}`}
              >
                {tier.featured && (
                  <div className="absolute top-0 right-12 -translate-y-1/2 bg-neon-green text-black px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    Best Value
                  </div>
                )}
                <h3 className="font-display text-2xl font-bold uppercase italic mb-2 tracking-tight">{tier.name}</h3>
                <p className="text-white/40 text-xs mb-8 font-medium uppercase tracking-widest">{tier.desc}</p>
                
                <div className="flex items-baseline mb-10">
                  <span className="text-5xl font-display font-bold italic tracking-tighter">{tier.price}</span>
                  <span className="text-white/20 ml-2 text-xs font-bold uppercase">/Project</span>
                </div>

                <ul className="space-y-4 mb-12">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center space-x-3 text-xs uppercase font-bold tracking-widest text-white/60">
                      <CheckCircle size={14} className="text-neon-green" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-5 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all ${tier.featured ? 'bg-neon-green text-black shadow-lg shadow-neon-green/20' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                  Deploy {tier.name.split(' ')[0]}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
