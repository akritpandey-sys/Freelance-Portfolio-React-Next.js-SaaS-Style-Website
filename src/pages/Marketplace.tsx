import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Search, SlidersHorizontal, ArrowUpRight, 
  Star, Filter, LayoutGrid, List, Sparkles,
  ChevronDown, ArrowRight, Zap, Eye, Heart
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { db, auth } from '../lib/firebase.ts';
import { collection, query, getDocs, where, addDoc, serverTimestamp } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-errors.ts';

const CATEGORIES = ["All Systems", "Portfolio", "E-commerce", "SaaS", "Agency", "Restaurant", "Real Estate", "Gym", "Cafe", "Clinic"];

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("All Systems");
  const [searchQuery, setSearchQuery] = useState("");
  const [templates, setTemplates] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchTemplates() {
      setIsLoading(true);
      try {
        const templatesRef = collection(db, 'templates');
        let q = query(templatesRef);
        
        if (activeCategory !== "All Systems") {
          q = query(templatesRef, where('category', '==', activeCategory));
        }

        const querySnapshot = await getDocs(q);
        const fetchedTemplates = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setTemplates(fetchedTemplates);
      } catch (err) {
        console.error("Error fetching templates:", err);
        handleFirestoreError(err, OperationType.GET, activeCategory === "All Systems" ? 'templates' : `templates (query: ${activeCategory})`);
      } finally {
        setIsLoading(false);
      }
    }

    fetchTemplates();
  }, [activeCategory]);

  const handlePurchase = async (template: any) => {
    if (!auth.currentUser) {
      alert("Please login to purchase.");
      return;
    }

    try {
      await addDoc(collection(db, 'orders'), {
        userId: auth.currentUser.uid,
        templateId: template.id,
        templateName: template.name,
        price: template.price,
        status: 'Pending',
        createdAt: serverTimestamp(),
      });
      alert('Order placed successfully! Check your dashboard.');
    } catch (err) {
      console.error("Purchase error:", err);
      handleFirestoreError(err, OperationType.WRITE, 'orders');
      alert('Failed to place order.');
    }
  };

  const handleFavorite = async (template: any) => {
    if (!auth.currentUser) return;
    try {
      await addDoc(collection(db, 'favorites'), {
        userId: auth.currentUser.uid,
        templateId: template.id,
        templateName: template.name,
        imageUrl: template.imageUrl,
        createdAt: serverTimestamp()
      });
      alert('Added to your vault.');
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTemplates = templates.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2 text-neon-green mb-4"
            >
              <Sparkles size={16} />
              <span className="text-[10px] uppercase font-bold tracking-[0.4em] italic">The Vault</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-6xl md:text-8xl font-bold uppercase italic tracking-tighter leading-none"
            >
              CHOOSE YOUR <br />
              <span className="text-white/20">OPERATING SYSTEM</span>
            </motion.h1>
          </div>
          
          <div className="w-full md:w-96">
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-neon-green transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search matrix for solutions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full py-5 pl-16 pr-6 text-sm outline-none focus:border-neon-green/50 transition-all font-bold placeholder:text-white/10 placeholder:uppercase placeholder:tracking-widest"
              />
            </div>
          </div>
        </div>

        {/* Filters Rail */}
        <div className="flex items-center space-x-6 mb-12 overflow-x-auto pb-4 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-6 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-neon-green text-black shadow-[0_0_15px_rgba(57,255,20,0.4)]' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
            >
              {cat}
            </button>
          ))}
          <div className="h-8 w-[1px] bg-white/10 shrink-0" />
          <button className="flex items-center space-x-2 text-white/40 hover:text-white transition-colors group">
            <SlidersHorizontal size={16} className="group-hover:text-neon-green" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Advanced Logic</span>
          </button>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="text-center py-20 text-white/20 font-bold uppercase tracking-widest italic animate-pulse text-2xl">
            Synchronizing Matrix...
          </div>
        ) : filteredTemplates.length === 0 ? (
          <div className="text-center py-20 text-white/20 font-bold uppercase tracking-widest italic text-xl">
            No systems found in this sector.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredTemplates.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="group glass-card rounded-[40px] overflow-hidden p-3 hover:border-neon-green/30 transition-all duration-500"
              >
                <div className="aspect-[4/3] rounded-[30px] overflow-hidden relative">
                  <img 
                    src={`${item.imageUrl}?auto=format&fit=crop&w=800&q=80`} 
                    alt={item.name} 
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-40" />
                  <button 
                    onClick={() => handleFavorite(item)}
                    className="absolute top-4 left-4 p-3 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 text-white/40 hover:text-red-500 hover:bg-red-500/10 transition-all"
                  >
                    <Heart size={16} />
                  </button>
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center space-x-1">
                     <Star size={10} className="text-neon-green fill-neon-green" />
                     <span className="text-[10px] font-bold">{item.rating || 5.0}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase italic tracking-tighter mb-1">{item.name}</h3>
                      <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest">{item.category}</p>
                    </div>
                    <div className="p-2 bg-white/5 rounded-xl text-neon-green">
                      <Zap size={20} />
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-white/5 gap-3">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-white/20 uppercase font-bold tracking-widest leading-none mb-1">Architecture</span>
                      <span className="font-display font-bold text-lg text-white">₹{item.price.toLocaleString()}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Link 
                        to={`/preview/${item.id}`} 
                        className="px-3 py-2 bg-white/5 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center space-x-1"
                      >
                        <Eye size={14} />
                        <span className="hidden sm:inline">Preview</span>
                      </Link>
                      <button 
                        onClick={() => handlePurchase(item)}
                        className="px-3 py-2 bg-neon-green text-black rounded-lg text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all flex items-center space-x-1"
                      >
                        <Zap size={14} />
                        <span>Obtain</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Dynamic CTA */}
        <div className="mt-32 relative py-20 px-12 rounded-[50px] bg-[#0c0c0c] border border-white/5 overflow-hidden text-center">
           <div className="absolute inset-0 bg-neon-green/2 blur-[100px] rounded-full" />
           <p className="text-neon-green text-[10px] uppercase font-bold tracking-[0.4em] mb-6 italic">Custom Requirements?</p>
           <h2 className="font-display text-4xl md:text-6xl font-bold uppercase italic tracking-tighter mb-10 max-w-3xl mx-auto leading-none">
             Can't find the perfect <span className="text-white/30">Operating system</span> for your brand?
           </h2>
           <button className="px-12 py-5 rounded-full bg-neon-green text-black font-bold uppercase tracking-widest text-xs shadow-[0_0_30px_rgba(57,255,20,0.5)] hover:scale-105 active:scale-95 transition-all">
             Request Bespoke Architecture <ArrowRight className="inline-block ml-2" />
           </button>
        </div>
      </div>
    </div>
  );
}
