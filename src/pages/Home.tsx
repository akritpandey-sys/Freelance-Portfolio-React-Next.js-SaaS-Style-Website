import React from 'react';
import Hero from '../components/home/Hero.tsx';
import TemplateShowcase from '../components/home/TemplateShowcase.tsx';
import { motion } from 'motion/react';
import { Shield, Zap, Target, MousePointer2, Sparkles, Cpu } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-premium-black overflow-hidden">
      <Hero />
      
      {/* Services Section */}
      <section id="services" className="py-32 px-6 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-green/5 blur-[120px] rounded-full" />
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-display text-5xl md:text-7xl font-bold uppercase italic tracking-tighter"
            >
              Elite <span className="text-neon-green">Intelligence</span>
            </motion.h2>
            <p className="text-white/40 mt-4 uppercase tracking-[0.3em] text-xs font-bold">Strategic Digital Transformation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "AI Integration",
                desc: "Smart automation and generative features integrated directly into your workflow.",
                icon: Cpu,
              },
              {
                title: "Premium Design",
                desc: "High-end cinematic aesthetics that capture attention and build authority.",
                icon: Sparkles,
              },
              {
                title: "Fast Scaling",
                desc: "Built on modern architectures like Vercel and AWS for lightning-fast performance.",
                icon: Zap,
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[32px] bg-white/5 border border-white/10 group hover:border-neon-green/40 transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-neon-green group-hover:text-black transition-colors">
                  <service.icon size={32} />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4 uppercase italic">{service.title}</h3>
                <p className="text-white/50 leading-relaxed font-sans">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TemplateShowcase />

      {/* Featured Project / CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[48px] bg-gradient-to-br from-white/10 to-transparent border border-white/10 p-12 md:p-24 overflow-hidden group">
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-premium-black to-transparent" />
            
            <div className="relative z-10 max-w-2xl">
              <h2 className="font-display text-4xl md:text-6xl font-bold uppercase italic tracking-tighter mb-8 leading-none">
                Bring Your <span className="text-neon-green">Vision</span> To Life.
              </h2>
              <p className="text-white/60 mb-10 text-lg leading-relaxed">
                Join 500+ businesses who upgraded their digital presence with Akrit Web Studio. Zero compromise, pure performance.
              </p>
              <button className="px-8 py-4 rounded-full bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-neon-green transition-colors">
                Contact Our Lead Designer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 overflow-hidden">
          <div className="flex space-x-20 animate-marquee whitespace-nowrap">
            {['RESTAURANTS', 'CLOTHING BRANDS', 'STARTUPS', 'REAL ESTATE', 'AI AUTOMATION', 'SALONS', 'GYMS', 'HOSPITALS'].map((brand, i) => (
              <span key={i} className="text-4xl md:text-6xl font-display font-bold text-white/10 uppercase italic">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
