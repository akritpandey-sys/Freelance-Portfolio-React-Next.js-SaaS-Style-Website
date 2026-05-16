import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, Cpu, Globe, Rocket, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-20 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-neon-green/5 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-neon-green animate-ping" />
          <span className="text-xs font-bold uppercase tracking-widest text-white/60">AI Integrated Web Solutions 2.0</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase mb-6 leading-[0.9]"
        >
          THE FUTURE OF <br />
          <span className="text-neon-green italic">DIGITAL AGENCY</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Akrit Web Studio delivers ultra-premium, cinematic digital experiences powered by advanced AI. We build billion-dollar startups' identities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <Link
            to="/onboarding"
            className="group px-10 py-5 rounded-full bg-neon-green text-black font-bold text-lg flex items-center shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:scale-105 active:scale-95 transition-all"
          >
            Launch Project <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg flex items-center hover:bg-white/10 transition-all">
            Watch Reel <Play className="ml-2" size={18} />
          </button>
        </motion.div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          {[
            { icon: Cpu, label: "AI Powered" },
            { icon: Globe, label: "Global Scale" },
            { icon: Rocket, label: "Fast Launch" },
            { icon: Crown, label: "Premium UI" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 + i * 0.1 }}
              className="flex items-center justify-center space-x-2"
            >
              <item.icon size={20} />
              <span className="text-xs uppercase font-bold tracking-widest">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
