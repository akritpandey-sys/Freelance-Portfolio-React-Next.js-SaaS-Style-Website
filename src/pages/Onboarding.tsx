import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, ArrowLeft, Building2, Laptop, ShoppingBag, 
  BarChart, Camera, Palette, Zap, Globe, MessageCircle, ShieldCheck
} from 'lucide-react';

const STEPS = [
  {
    title: "Business Identity",
    subtitle: "What type of business do you own?",
  },
  {
    title: "Project Vision",
    subtitle: "What type of project do you want?",
  },
  {
    title: "Resource Scope",
    subtitle: "What is your budget for this project?",
  },
  {
    title: "Feature Logic",
    subtitle: "What features are absolutely required?",
  },
  {
    title: "Aesthetic Direction",
    subtitle: "What style/design do you prefer?",
  }
];

const BUSINESS_OPTIONS = [
  "Gym", "Cafe", "Restaurant", "Clothing Brand", "Real Estate", 
  "Salon", "School", "Coaching", "Hospital", "Startup", 
  "E-commerce", "AI Automation", "Portfolio", "Agency", "Other"
];

const PROJECT_TYPES = ["Landing Page", "Full Website", "E-commerce System", "Dashboard", "AI Tool", "Mobile App"];
const BUDGETS = ["₹5,000 - ₹15,000", "₹15,000 - ₹30,000", "₹30,000 - ₹50,000", "₹50,000+ Premium"];
const FEATURES = ["WhatsApp Integration", "Booking System", "Payment Gateway", "SEO Optimization", "Analytics", "Admin Dashboard", "Instagram Integration"];
const STYLES = ["Modern/Minimal", "Cyberpunk/Neon", "Luxury/Clean", "Bold/Brutalist", "Soft/Organic", "Corporate/Elite"];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    businessType: '',
    projectType: '',
    budget: '',
    features: [] as string[],
    style: '',
  });
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
    else handleComplete();
  };

  const handlePrev = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleComplete = () => {
    console.log('Onboarding Complete:', formData);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-premium-black flex flex-col justify-between overflow-hidden">
      {/* Cinematic Header */}
      <div className="p-8 flex justify-between items-center bg-gradient-to-b from-premium-black to-transparent z-10">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-neon-green rounded flex items-center justify-center">
            <Zap size={20} className="text-black" />
          </div>
          <span className="font-display font-bold uppercase italic tracking-tighter">Akrit Onboarding</span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex -space-x-2">
            {[...Array(STEPS.length)].map((_, i) => (
              <div 
                key={i} 
                className={`w-10 h-10 rounded-full border-2 border-premium-black flex items-center justify-center text-[10px] font-bold ${i <= step ? 'bg-neon-green text-black' : 'bg-white/10 text-white/40'}`}
              >
                0{i + 1}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-neon-green/5 blur-[120px] rounded-full pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-4xl"
          >
            <div className="text-center mb-16">
              <span className="text-neon-green text-xs font-bold uppercase tracking-[0.4em] italic mb-4 block">Step 0{step + 1}</span>
              <h2 className="font-display text-5xl md:text-7xl font-bold uppercase italic tracking-tighter mb-4">{STEPS[step].title}</h2>
              <p className="text-white/40 text-lg uppercase tracking-widest font-bold">{STEPS[step].subtitle}</p>
            </div>

            {/* Step Contents */}
            {step === 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {BUSINESS_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setFormData({...formData, businessType: opt})}
                    className={`p-6 rounded-2xl border transition-all flex flex-col items-center justify-center space-y-4 group ${formData.businessType === opt ? 'bg-neon-green border-neon-green text-black shadow-[0_0_20px_rgba(57,255,20,0.5)] scale-105' : 'bg-white/5 border-white/10 hover:border-white/30 text-white/60 hover:text-white'}`}
                  >
                    <Building2 size={24} className={formData.businessType === opt ? 'text-black' : 'text-white/20 group-hover:text-neon-green'} />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-center">{opt}</span>
                  </button>
                ))}
              </div>
            )}

            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFormData({...formData, projectType: type})}
                    className={`p-10 rounded-3xl border transition-all text-center ${formData.projectType === type ? 'bg-neon-green border-neon-green text-black scale-105 shadow-2xl' : 'bg-white/5 border-white/10 hover:border-white/30 text-white/50 hover:text-white group'}`}
                  >
                    <Laptop size={32} className={`mx-auto mb-6 ${formData.projectType === type ? 'text-black' : 'text-white/20 group-hover:text-neon-green'}`} />
                    <h4 className="font-display text-xl font-bold uppercase italic tracking-tighter">{type}</h4>
                    <p className="text-[10px] mt-2 opacity-50 uppercase tracking-widest">Digital Solution</p>
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="max-w-xl mx-auto space-y-4">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    onClick={() => setFormData({...formData, budget: b})}
                    className={`w-full p-8 rounded-3xl border text-left flex justify-between items-center transition-all ${formData.budget === b ? 'bg-neon-green border-neon-green text-black scale-[1.02]' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'}`}
                  >
                    <span className="font-display text-2xl font-bold uppercase italic">{b}</span>
                    <BarChart size={24} className={formData.budget === b ? 'text-black' : 'text-white/20'} />
                  </button>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {FEATURES.map((feat) => (
                  <button
                    key={feat}
                    onClick={() => {
                      const newFeats = formData.features.includes(feat)
                        ? formData.features.filter(f => f !== feat)
                        : [...formData.features, feat];
                      setFormData({...formData, features: newFeats});
                    }}
                    className={`p-6 rounded-2xl border text-left flex items-start space-x-4 transition-all ${formData.features.includes(feat) ? 'bg-neon-green border-neon-green text-black' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/60'}`}
                  >
                    <div className={`mt-1 h-5 w-5 rounded border ${formData.features.includes(feat) ? 'bg-black border-black text-neon-green' : 'border-white/20'} flex items-center justify-center shrink-0`}>
                      {formData.features.includes(feat) && <Zap size={10} fill="currentColor" />}
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest block mb-1">{feat}</span>
                      <p className={`text-[10px] ${formData.features.includes(feat) ? 'text-black/60' : 'text-white/20'}`}>Premium Add-on</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {STYLES.map((style) => (
                  <button
                    key={style}
                    onClick={() => setFormData({...formData, style: style})}
                    className={`group relative aspect-[3/2] rounded-[32px] overflow-hidden border-2 transition-all ${formData.style === style ? 'border-neon-green scale-105 shadow-2xl' : 'border-white/10 grayscale hover:grayscale-0 hover:border-white/30'}`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
                    <div className="absolute inset-0 bg-white/5 group-hover:bg-transparent transition-colors" />
                    <div className="absolute bottom-6 left-6 z-20 text-left">
                      <span className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-40 block mb-1">Visual Direction</span>
                      <h5 className="font-display font-bold text-lg uppercase italic">{style}</h5>
                    </div>
                    {formData.style === style && (
                      <div className="absolute top-6 right-6 z-20 w-8 h-8 bg-neon-green rounded-full flex items-center justify-center text-black">
                        <Zap size={16} fill="currentColor" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Controls */}
      <div className="p-8 flex justify-between items-center bg-gradient-to-t from-premium-black to-transparent z-10">
        <button
          onClick={handlePrev}
          disabled={step === 0}
          className={`flex items-center space-x-2 text-sm font-bold uppercase tracking-widest ${step === 0 ? 'text-white/10 cursor-not-allowed' : 'text-white hover:text-neon-green transition-colors'}`}
        >
          <ArrowLeft size={18} />
          <span>Back</span>
        </button>

        <button
          onClick={handleNext}
          className="group flex items-center space-x-4 bg-white/5 border border-white/10 hover:border-neon-green/50 py-2 pl-6 pr-2 rounded-full transition-all group"
        >
          <span className="text-sm font-bold uppercase tracking-widest group-hover:text-neon-green transition-colors">
            {step === STEPS.length - 1 ? 'Finish & Build' : 'Next Step'}
          </span>
          <div className="p-3 bg-neon-green rounded-full text-black shadow-[0_0_15px_rgba(57,255,20,0.4)] group-hover:scale-110 transition-transform">
            <ArrowRight size={20} />
          </div>
        </button>
      </div>
    </div>
  );
}
