import React from 'react';
import { Zap, Instagram, Mail, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative bg-premium-black pt-24 pb-12 px-6 overflow-hidden border-t border-white/5">
      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-neon-green/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6 group">
              <div className="w-10 h-10 bg-neon-green rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(57,255,20,0.3)]">
                <Zap className="text-black" size={24} />
              </div>
              <span className="font-display text-xl font-bold tracking-tighter uppercase italic">
                Akrit <span className="text-neon-green font-normal">Studio</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-xs">
              Futuristic web solutions for bold businesses. We blend ultra-premium design with cutting-edge AI automation.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Instagram, href: 'https://instagram.com/ak_rit_0690' },
                { icon: MessageSquare, href: 'https://wa.me/7705960403' },
                { icon: Mail, href: 'mailto:akrit.ai.solutions@gmail.com' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-neon-green hover:text-neon-green transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white/40 mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Marketplace', 'Themes', 'Showcase', 'AI Solutions', 'Pricing'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-white/70 hover:text-white transition-colors flex items-center group">
                    {item} <ArrowUpRight size={14} className="ml-1 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white/40 mb-6">Studio</h4>
            <ul className="space-y-4">
              {['About', 'Contact', 'FAQ', 'Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-white/70 hover:text-white transition-colors italic">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white/40 mb-6">Vibe</h4>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-neon-green/10 blur-2xl group-hover:bg-neon-green/20 transition-colors" />
              <p className="text-xs text-white/60 mb-4 uppercase tracking-tighter font-bold">Wanna Level Up?</p>
              <h5 className="font-display text-lg font-bold mb-4 italic">Start your futuristic project with us today.</h5>
              <Link to="/onboarding" className="text-neon-green text-sm flex items-center font-bold">
                Let's Build <ArrowUpRight size={16} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 uppercase tracking-widest gap-6">
          <p>© 2024 Akrit Web Studio. All rights reserved.</p>
          <div className="flex space-x-8">
            <span>Built by shiva shp 77059</span>
            <span>Inspired by the future</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
