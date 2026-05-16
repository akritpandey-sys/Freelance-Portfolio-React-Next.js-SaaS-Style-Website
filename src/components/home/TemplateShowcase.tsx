import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Search, SlidersHorizontal, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_TEMPLATES = [
  {
    id: '1',
    title: 'Cyberpunk Portfolio',
    category: 'Portfolio',
    price: 9999,
    thumbnail: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    businessType: 'Agency',
  },
  {
    id: '2',
    title: 'Minimalist E-comm',
    category: 'E-commerce',
    price: 14999,
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    businessType: 'Clothing Brand',
  },
  {
    id: '3',
    title: 'Tech Startup Web',
    category: 'Software',
    price: 19999,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    rating: 5.0,
    businessType: 'Startup',
  },
  {
    id: '4',
    title: 'Luxury Real Estate',
    category: 'Real Estate',
    price: 24999,
    thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    businessType: 'Real Estate',
  },
];

export default function TemplateShowcase() {
  return (
    <section id="portfolio" className="py-32 px-6 bg-premium-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-neon-green text-sm font-bold uppercase tracking-widest mb-4"
            >
              Marketplace
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-display text-5xl md:text-6xl font-bold uppercase tracking-tighter leading-none italic"
            >
              Premium <span className="text-white/20">Website</span> Templates
            </motion.h2>
          </div>
          <Link
            to="/marketplace"
            className="group flex items-center space-x-2 text-white/50 hover:text-white transition-colors"
          >
            <span className="text-sm font-bold uppercase tracking-widest">Browse All</span>
            <div className="p-2 rounded-full border border-white/10 group-hover:border-neon-green group-hover:text-neon-green transition-all">
              <ArrowUpRight size={20} />
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_TEMPLATES.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-white/5 rounded-3xl border border-white/10 p-2 hover:border-neon-green/30 transition-all duration-500 hover:shadow-[0_0_30px_rgba(57,255,20,0.1)]"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-premium-black to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                  <span className="px-3 py-1 rounded-full bg-neon-green text-black text-[10px] font-bold uppercase">
                    {item.category}
                  </span>
                  <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg">
                    <Star size={10} className="text-neon-green fill-neon-green" />
                    <span className="text-[10px] font-bold">{item.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-display font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-white/40 text-xs mb-4 uppercase tracking-widest">{item.businessType}</p>
                <div className="flex justify-between items-center">
                  <span className="text-neon-green font-display font-bold text-lg">₹{item.price.toLocaleString()}</span>
                  <button className="p-2 rounded-full bg-white/10 group-hover:bg-neon-green group-hover:text-black transition-colors">
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
