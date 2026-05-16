import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, ArrowLeft, Monitor, Smartphone, 
  ChevronRight, Star, CheckCircle, Package,
  ArrowRight, Mail, Phone, MapPin, Menu, X,
  ShoppingBag, Users, Clock, ShieldCheck,
  Globe, Info, MessageCircle, ExternalLink,
  ChevronDown, Facebook, Twitter, Instagram,
  Play, Download, Grid, Cpu
} from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase.ts';

// Theme Definitions
const THEMES: Record<string, any> = {
  SaaS: {
    primary: 'bg-blue-600',
    textPrimary: 'text-blue-500',
    accent: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    gradient: 'from-blue-600/20 to-transparent',
    font: 'font-sans',
    radius: 'rounded-2xl',
    dark: true,
  },
  Gym: {
    primary: 'bg-neon-green',
    textPrimary: 'text-neon-green',
    accent: 'bg-neon-green/10',
    border: 'border-neon-green/20',
    gradient: 'from-neon-green/20 to-transparent',
    font: 'font-display',
    radius: 'rounded-none',
    dark: true,
  },
  Cafe: {
    primary: 'bg-amber-600',
    textPrimary: 'text-amber-500',
    accent: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    gradient: 'from-amber-600/20 to-transparent',
    font: 'font-sans',
    radius: 'rounded-[2rem]',
    dark: false,
  },
  'Real Estate': {
    primary: 'bg-slate-900',
    textPrimary: 'text-slate-900',
    accent: 'bg-slate-100',
    border: 'border-slate-200',
    gradient: 'from-slate-200 to-transparent',
    font: 'font-serif',
    radius: 'rounded-sm',
    dark: false,
  },
  Default: {
    primary: 'bg-neon-green',
    textPrimary: 'text-neon-green',
    accent: 'bg-neon-green/10',
    border: 'border-neon-green/20',
    gradient: 'from-neon-green/20 to-transparent',
    font: 'font-sans',
    radius: 'rounded-3xl',
    dark: true,
  }
};

export default function Preview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [template, setTemplate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    async function fetchTemplate() {
      if (!id) return;
      try {
        const docSnap = await getDoc(doc(db, 'templates', id));
        if (docSnap.exists()) {
          setTemplate({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchTemplate();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-premium-black flex items-center justify-center">
      <Zap className="animate-spin text-neon-green" size={48} />
    </div>
  );

  if (!template) return (
    <div className="min-h-screen bg-premium-black flex flex-col items-center justify-center text-white">
      <h2 className="text-2xl font-bold mb-4 uppercase tracking-widest italic">Blueprint Not Found</h2>
      <Link to="/marketplace" className="text-neon-green font-bold uppercase tracking-widest hover:underline">Return to Marketplace</Link>
    </div>
  );

  const theme = THEMES[template.category] || THEMES.Default;

  return (
    <div className="min-h-screen bg-premium-black overflow-hidden flex flex-col">
      {/* Top Bar Control Panel */}
      <div className="h-16 bg-premium-black border-b border-white/10 px-6 flex items-center justify-between z-50">
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-white/40 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Matrix Exit</span>
          </button>
          <div className="h-4 w-[1px] bg-white/10" />
          <div className="flex items-center space-x-4">
             <div className="w-8 h-8 rounded-lg bg-neon-green flex items-center justify-center">
                <Zap size={18} className="text-black" />
             </div>
             <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest leading-none mb-1">{template.name}</h4>
                <p className="text-[8px] text-white/40 uppercase font-bold tracking-widest">Blueprint V.1.0 // {template.category}</p>
             </div>
          </div>
        </div>

        <div className="flex items-center bg-white/5 p-1 rounded-xl">
          <button 
            onClick={() => setViewMode('desktop')}
            className={`p-2 rounded-lg transition-all ${viewMode === 'desktop' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
          >
            <Monitor size={18} />
          </button>
          <button 
            onClick={() => setViewMode('mobile')}
            className={`p-2 rounded-lg transition-all ${viewMode === 'mobile' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
          >
            <Smartphone size={18} />
          </button>
        </div>

        <div className="flex items-center space-x-4">
           <div className="hidden md:flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-white/40 italic">
              <Star size={12} className="text-neon-green" />
              <span>Full Dynamic Responsive Logic Applied</span>
           </div>
           <button className="px-6 py-2 bg-neon-green text-black font-bold text-[10px] uppercase tracking-widest rounded-lg shadow-[0_0_20px_#39FF14/30]">
              Obtain System
           </button>
        </div>
      </div>

      {/* Preview Viewport */}
      <div className="flex-1 bg-[#0a0a0a] relative flex items-center justify-center p-4">
        {/* Navigation Sidebar (Floating) */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col space-y-4 z-40">
          {['Home', 'About', 'Services', 'Pricing', 'Gallery', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => setActiveSection(item)}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all group relative ${activeSection === item ? 'border-neon-green bg-neon-green/10 text-neon-green' : 'border-white/10 bg-white/5 text-white/20 hover:border-white/40 hover:text-white'}`}
            >
              <div className="absolute right-full mr-4 px-3 py-1 bg-white text-black text-[8px] font-bold uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
                {item}
              </div>
              {item === 'Home' && <Zap size={18} />}
              {item === 'About' && <Info size={18} />}
              {item === 'Services' && <Grid size={18} />}
              {item === 'Pricing' && <ShoppingBag size={18} />}
              {item === 'Gallery' && <ImageIcon size={18} />}
              {item === 'Contact' && <Mail size={18} />}
            </button>
          ))}
        </div>

        <motion.div 
          animate={{ 
            width: viewMode === 'desktop' ? '100%' : '375px',
            height: viewMode === 'desktop' ? '100%' : '812px'
          }}
          className={`bg-white shadow-[0_30px_60px_-12px_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-500 ease-in-out relative ${viewMode === 'mobile' ? 'rounded-[40px] border-[8px] border-black' : 'rounded-none'}`}
        >
           {/* Inner Blueprint Site */}
           <div className={`h-full w-full overflow-y-auto overflow-x-hidden ${theme.font}`}>
              {/* Internal Site Header */}
              <header className={`p-6 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-40 ${theme.border} border-b`}>
                 <div className="flex items-center space-x-2">
                    <div className={`w-8 h-8 ${theme.primary} flex items-center justify-center ${theme.radius}`}>
                       {template.category === 'Gym' ? <Cpu size={16} className="text-black" /> : <Zap size={16} className="text-white" />}
                    </div>
                    <span className="font-bold uppercase tracking-tighter italic text-xl">
                       {template.name.split(' ')[0]} <span className="opacity-40">{template.name.split(' ')[1] || 'Hub'}</span>
                    </span>
                 </div>
                 <nav className="hidden md:flex items-center space-x-8 text-[10px] font-bold uppercase tracking-[0.2em]">
                    {['Services', 'About', 'Pricing'].map(l => <a key={l} href="#" className="hover:opacity-100 opacity-60 transition-opacity">{l}</a>)}
                    <button className={`${theme.primary} ${theme.dark ? 'text-white' : 'text-black'} px-6 py-2 ${theme.radius}`}>Access Now</button>
                 </nav>
                 <Menu className="md:hidden" />
              </header>

              {/* Dynamic Content Sections */}
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeSection}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="min-h-[80vh]"
                >
                  {activeSection === 'Home' && <HeroSection theme={theme} template={template} />}
                  {activeSection === 'Services' && <ServicesSection theme={theme} template={template} />}
                  {activeSection === 'Pricing' && <PricingSection theme={theme} template={template} />}
                  {activeSection === 'Contact' && <ContactSection theme={theme} />}
                </motion.div>
              </AnimatePresence>

              {/* Footer */}
              <footer className="bg-slate-900 text-white p-20 mt-20">
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-6xl mx-auto">
                    <div className="col-span-2">
                       <h4 className="text-2xl font-bold mb-6 italic uppercase tracking-tighter">{template.name}</h4>
                       <p className="text-white/40 max-w-sm mb-8 leading-relaxed">The ultimate digital architecture for {template.category.toLowerCase()} enterprises. Revolutionizing sectors through high-performance design.</p>
                       <div className="flex space-x-4">
                          {[Facebook, Twitter, Instagram].map((Icon, i) => <div key={i} className="p-3 bg-white/5 rounded-full hover:bg-white/10 cursor-pointer transition-all"><Icon size={18} /></div>)}
                       </div>
                    </div>
                    <div>
                       <h5 className="font-bold text-[10px] uppercase tracking-widest mb-6 opacity-40">Matrix Links</h5>
                       <ul className="space-y-4 text-sm font-bold uppercase tracking-widest">
                          {['Resources', 'Blueprint', 'Support', 'Legal'].map(l => <li key={l} className="hover:text-neon-green transition-colors cursor-pointer">{l}</li>)}
                       </ul>
                    </div>
                    <div>
                       <h5 className="font-bold text-[10px] uppercase tracking-widest mb-6 opacity-40">Direct Signal</h5>
                       <p className="text-sm font-bold uppercase tracking-widest mb-4">sector-7@akrit.io</p>
                       <p className="text-sm font-bold uppercase tracking-widest text-white/40 font-sans">+1 (555) 000-8888</p>
                    </div>
                 </div>
              </footer>
           </div>
        </motion.div>
      </div>
    </div>
  );
}

// Internal Section Components for Blueprint Site
function HeroSection({ theme, template }: any) {
  return (
    <section className="p-12 md:p-32 flex flex-col items-center text-center">
       <motion.div 
         initial={{ scale: 0.9, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         className={`${theme.accent} px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] ${theme.textPrimary} mb-8`}
       >
          The Future of {template.category}
       </motion.div>
       <h1 className="text-6xl md:text-9xl font-bold uppercase italic tracking-tighter leading-none mb-10 max-w-4xl">
          {template.category === 'Gym' ? 'Unleash Your' : 'Digital'} <span className={theme.textPrimary}>{template.category === 'Gym' ? 'Power' : 'Excellence'}</span>
       </h1>
       <p className="text-slate-500 max-w-xl text-lg mb-12 font-medium leading-relaxed italic">
          Experience a new dimension of {template.category.toLowerCase()} management. Built with cutting-edge AI and elite infrastructure for those who demand the best.
       </p>
       <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
          <button className={`${theme.primary} ${theme.dark ? 'text-white' : 'text-black'} px-12 py-5 ${theme.radius} font-bold uppercase tracking-widest shadow-xl hover:scale-105 transition-transform`}>
             Join the Matrix
          </button>
          <button className="px-12 py-5 border-2 border-slate-200 text-slate-800 ${theme.radius} font-bold uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center space-x-3">
             <Play size={18} />
             <span>View Mission</span>
          </button>
       </div>
    </section>
  );
}

function ServicesSection({ theme, template }: any) {
  return (
    <section className="p-12 md:p-32 bg-slate-50">
       <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-20">
             <div className="max-w-md">
                <h2 className="text-5xl font-bold uppercase italic tracking-tighter mb-4">Core <span className={theme.textPrimary}>Capabilities</span></h2>
                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Optimized solutions for your business vector.</p>
             </div>
             <button className="p-4 bg-white border border-slate-200 rounded-full hover:bg-slate-100 transition-colors">
                <ArrowRight size={24} />
             </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { t: 'Smart Scheduling', d: 'Automated booking systems with real-time sync across all devices.', i: Clock },
               { t: 'Secure Payments', d: 'Next-gen encryption for seamless transactions and financial integrity.', i: ShieldCheck },
               { t: 'Global Scale', d: 'CDN-backed infrastructure ensuring zero latency in any geographic sector.', i: Globe },
             ].map((s, i) => (
               <div key={i} className={`p-10 bg-white border border-slate-100 ${theme.radius} hover:shadow-2xl transition-all group`}>
                  <div className={`w-16 h-16 ${theme.accent} ${theme.textPrimary} flex items-center justify-center rounded-2xl mb-8 group-hover:${theme.primary} group-hover:${theme.dark ? 'text-white' : 'text-black'} transition-colors`}>
                     <s.i size={32} />
                  </div>
                  <h3 className="text-2xl font-bold uppercase mb-4 italic">{s.t}</h3>
                  <p className="text-slate-500 leading-relaxed font-sans">{s.d}</p>
               </div>
             ))}
          </div>
       </div>
    </section>
  );
}

function PricingSection({ theme }: any) {
  return (
    <section className="p-12 md:p-32">
       <div className="text-center mb-20">
          <h2 className="text-5xl font-bold uppercase italic tracking-tighter mb-6">Investment <span className={theme.textPrimary}>Tiers</span></h2>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] italic">Choose your level of engagement</p>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { n: 'Basic', p: '2.5k', f: ['Essential Logic', 'Standard Theme', 'Core Support'] },
            { n: 'Advanced', p: '9.9k', f: ['AI Integration', 'Elite Support', 'Custom Analytics', 'High Priority'], featured: true },
            { n: 'Enterprise', p: '99k+', f: ['Full Custom Architecture', 'dedicated Node', 'Unlimited Scale'] },
          ].map((tier, i) => (
            <div key={i} className={`p-12 border ${tier.featured ? `border-2 ${theme.border} scale-105 shadow-2xl z-10` : 'border-slate-200'} ${theme.radius} relative bg-white`}>
               {tier.featured && <div className={`absolute top-0 right-12 -translate-y-1/2 ${theme.primary} ${theme.dark ? 'text-white' : 'text-black'} px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full`}>Popular</div>}
               <h4 className="text-xl font-bold mb-2 italic uppercase">{tier.n}</h4>
               <div className="flex items-baseline mb-8">
                  <span className="text-4xl font-bold uppercase tracking-lighter italic">₹{tier.p}</span>
                  <span className="text-slate-300 ml-2 text-xs font-bold uppercase">/Mo</span>
               </div>
               <ul className="space-y-4 mb-10">
                  {tier.f.map(f => <li key={f} className="flex items-center space-x-3 text-xs font-bold uppercase tracking-widest text-slate-500"><CheckCircle size={14} className={theme.textPrimary} /> <span>{f}</span></li>)}
               </ul>
               <button className={`w-full py-5 font-bold uppercase tracking-widest text-[10px] transition-all ${tier.featured ? `${theme.primary} ${theme.dark ? 'text-white' : 'text-black'} shadow-xl` : 'bg-slate-100 text-slate-600 hover:bg-slate-200'} ${theme.radius}`}>Deploy {tier.n}</button>
            </div>
          ))}
       </div>
    </section>
  );
}

function ContactSection({ theme }: any) {
  return (
    <section className="p-12 md:p-32 bg-slate-900 text-white rounded-t-[50px]">
       <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="flex-1">
             <h2 className="text-6xl font-bold uppercase italic tracking-tighter mb-8 leading-none">Connect with <span className={theme.textPrimary}>Sector Command</span></h2>
             <p className="text-white/40 font-medium italic text-lg leading-relaxed mb-10">Ready to initiate your digital lifecycle? Send us a signal and our operators will reach out.</p>
             <div className="space-y-6">
                <div className="flex items-center space-x-4">
                   <div className="p-4 bg-white/5 rounded-2xl"><Phone size={24} /></div>
                   <div><p className="text-[10px] uppercase font-bold text-white/20 tracking-widest mb-1">Direct Comms</p><p className="font-bold uppercase tracking-widest italic">+1 (555) 888-9999</p></div>
                </div>
                <div className="flex items-center space-x-4">
                   <div className="p-4 bg-white/5 rounded-2xl"><MapPin size={24} /></div>
                   <div><p className="text-[10px] uppercase font-bold text-white/20 tracking-widest mb-1">Physical Sector</p><p className="font-bold uppercase tracking-widest italic">Neo-Tokyo, Sector 7</p></div>
                </div>
             </div>
          </div>
          <div className="w-full md:w-[400px] bg-white p-12 rounded-[3rem] text-black">
             <div className="space-y-6">
                {['Identity', 'Signal Address'].map(l => (
                   <div key={l}>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">{l}</label>
                      <input type="text" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-xl outline-none focus:border-neon-green transition-all" />
                   </div>
                ))}
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">Message Payload</label>
                   <textarea className="w-full bg-slate-50 border border-slate-100 p-4 rounded-xl outline-none focus:border-neon-green transition-all h-32"></textarea>
                </div>
                <button className={`w-full py-5 ${theme.primary} ${theme.dark ? 'text-white' : 'text-black'} font-bold uppercase tracking-widest text-[10px] shadow-xl rounded-2xl`}>Transmit Signal</button>
             </div>
          </div>
       </div>
    </section>
  );
}

function ImageIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
  );
}
