import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Star, Search, Trash2, Zap, 
  ArrowUpRight, Eye 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { db, auth } from '../lib/firebase.ts';
import { 
  collection, query, where, getDocs, 
  deleteDoc, doc 
} from 'firebase/firestore';

export default function Favorites() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchFavorites() {
      if (!auth.currentUser) return;
      try {
        const q = query(collection(db, 'favorites'), where('userId', '==', auth.currentUser.uid));
        const querySnapshot = await getDocs(q);
        setFavorites(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchFavorites();
  }, []);

  const removeFavorite = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'favorites', id));
      setFavorites(favorites.filter(f => f.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="font-display text-5xl font-bold uppercase italic tracking-tighter">Your Vault</h1>
          <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mt-2 italic">Bookmarked digital architectures</p>
        </div>
      </div>

      {isLoading ? (
        <div className="py-20 text-center animate-pulse text-white/20 font-bold uppercase tracking-widest">Scanning Bookmarks...</div>
      ) : favorites.length === 0 ? (
        <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-[3rem] text-white/20 font-bold uppercase tracking-widest">
           Vault currently empty. Add templates from the marketplace.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {favorites.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="group bg-[#0c0c0c] border border-white/5 rounded-[3rem] p-4 hover:border-white/10 transition-all duration-500"
            >
              <div className="aspect-video relative rounded-[2.5rem] overflow-hidden mb-6">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                <button 
                  onClick={() => removeFavorite(item.id)}
                  className="absolute top-4 right-4 p-3 bg-red-500/20 text-red-400 rounded-2xl border border-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="px-4 pb-4">
                <h3 className="font-display text-xl font-bold uppercase italic tracking-tighter mb-2">{item.templateName}</h3>
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
                   <Link to={`/preview/${item.templateId}`} className="text-white/40 hover:text-white transition-colors">
                      <Eye size={20} />
                   </Link>
                   <Link to="/dashboard/marketplace" className="px-6 py-2 bg-neon-green text-black rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center space-x-2">
                      <Zap size={14} />
                      <span>Request Deployment</span>
                   </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
