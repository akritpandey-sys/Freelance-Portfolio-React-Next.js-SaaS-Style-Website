import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Edit, Trash2, X, Upload, 
  Search, Star, Check, AlertCircle, Zap
} from 'lucide-react';
import { db } from '../lib/firebase.ts';
import { 
  collection, query, getDocs, addDoc, 
  updateDoc, deleteDoc, doc, serverTimestamp, 
  orderBy 
} from 'firebase/firestore';
import { uploadImageToCloudinary } from '../services/cloudinaryService.ts';
import { handleFirestoreError, OperationType } from '../lib/firestore-errors.ts';

interface Template {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  rating?: number;
  salesCount?: number;
}

export default function TemplateManager() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Portfolio');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState('');

  const categories = ["Portfolio", "E-commerce", "SaaS", "Agency", "Restaurant", "Real Estate", "Gym", "Cafe", "Clinic", "School", "Legal", "Beauty", "Hotel", "Crypto", "NGO"];

  const seedTemplates = async () => {
    if (!confirm("Populate database with 60+ premium blueprints?")) return;
    setIsSubmitting(true);
    try {
      const sampleNames = ["Nexus", "Horizon", "Aura", "Quantum", "Peak", "ZenITH", "Nova", "Stellar", "Titan", "Vibe"];
      const batchTemplates = [];
      
      // Generate 60 templates
      for (let i = 0; i < 60; i++) {
        const cat = categories[Math.floor(Math.random() * categories.length)];
        const name = `${sampleNames[Math.floor(Math.random() * sampleNames.length)]} ${cat}`;
        const price = Math.floor(Math.random() * (50000 - 5000 + 1) + 5000);
        
        batchTemplates.push({
          name,
          description: `A premium, high-performance ${cat.toLowerCase()} blueprint designed for elite businesses seeking architectural excellence.`,
          price,
          category: cat,
          imageUrl: `https://images.unsplash.com/photo-${1550000000000 + i}?auto=format&fit=crop&w=800&q=80`,
          rating: 4.5 + Math.random() * 0.5,
          salesCount: Math.floor(Math.random() * 100),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      for (const t of batchTemplates) {
        await addDoc(collection(db, 'templates'), t);
      }
      
      alert("Matrix synchronization complete. 60+ templates deployed.");
      fetchTemplates();
    } catch (err) {
      console.error(err);
      handleFirestoreError(err, OperationType.WRITE, 'templates (seed)');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  async function fetchTemplates() {
    setIsLoading(true);
    try {
      const q = query(collection(db, 'templates'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const fetched = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Template));
      setTemplates(fetched);
    } catch (err) {
      console.error("Fetch templates error:", err);
      handleFirestoreError(err, OperationType.GET, 'templates');
    } finally {
      setIsLoading(false);
    }
  }

  const handleOpenModal = (template?: Template) => {
    if (template) {
      setEditingTemplate(template);
      setName(template.name);
      setDescription(template.description);
      setPrice(template.price.toString());
      setCategory(template.category);
      setImageUrl(template.imageUrl);
    } else {
      setEditingTemplate(null);
      setName('');
      setDescription('');
      setPrice('');
      setCategory('Portfolio');
      setImageUrl('');
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let finalImageUrl = imageUrl;
      if (selectedFile) {
        const uploadedUrl = await uploadImageToCloudinary(selectedFile);
        if (uploadedUrl) finalImageUrl = uploadedUrl;
      }

      if (!finalImageUrl) {
        alert("Image required.");
        setIsSubmitting(false);
        return;
      }

      const templateData = {
        name,
        description,
        price: parseFloat(price),
        category,
        imageUrl: finalImageUrl,
        updatedAt: serverTimestamp(),
      };

      if (editingTemplate) {
        await updateDoc(doc(db, 'templates', editingTemplate.id), templateData);
      } else {
        await addDoc(collection(db, 'templates'), {
          ...templateData,
          createdAt: serverTimestamp(),
          rating: 5.0,
          salesCount: 0,
        });
      }

      setIsModalOpen(false);
      fetchTemplates();
    } catch (err) {
      console.error("Submit template error:", err);
      handleFirestoreError(err, OperationType.WRITE, editingTemplate ? `templates/${editingTemplate.id}` : 'templates');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Destroy this template from the vault?")) return;
    try {
      await deleteDoc(doc(db, 'templates', id));
      fetchTemplates();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-display text-5xl font-bold uppercase italic tracking-tighter">Theme Vault</h1>
          <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mt-2 italic">Central repository for all operating systems</p>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={seedTemplates}
            className="flex items-center space-x-3 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-bold text-sm uppercase tracking-widest italic hover:bg-white/10 transition-all"
          >
             <Zap size={20} className="text-neon-green" />
             <span>Sync Matrix (Seed)</span>
          </button>
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center space-x-3 px-8 py-4 bg-white text-black rounded-2xl font-bold text-sm uppercase tracking-widest italic group"
          >
             <Plus size={20} className="group-hover:rotate-90 transition-transform" />
             <span>Upload New Theme</span>
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <Zap className="animate-spin text-neon-green" size={40} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {templates.map((item) => (
            <div key={item.id} className="bg-[#0c0c0c] border border-white/5 rounded-[2.5rem] overflow-hidden group hover:border-neon-green/30 transition-all duration-500">
              <div className="aspect-video relative overflow-hidden bg-white/5">
                 <img 
                   src={item.imageUrl} 
                   alt={item.name} 
                   className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" 
                 />
                 <div className="absolute top-4 right-4 flex space-x-2">
                    <button 
                      onClick={() => handleOpenModal(item)}
                      className="p-2 bg-black/80 backdrop-blur-md rounded-lg text-white hover:text-neon-green border border-white/10"
                    >
                      <Edit size={14}/>
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="p-2 bg-black/80 backdrop-blur-md rounded-lg text-white hover:text-red-500 border border-white/10"
                    >
                      <Trash2 size={14}/>
                    </button>
                 </div>
              </div>
              <div className="p-8">
                 <h4 className="font-bold text-[10px] uppercase tracking-widest text-neon-green/40 mb-2">{item.category} / Enterprise</h4>
                 <h3 className="font-display text-xl font-bold uppercase italic tracking-tighter mb-4">{item.name}</h3>
                 <div className="flex justify-between items-center text-xs">
                    <span className="font-bold italic text-neon-green">₹{item.price.toLocaleString()}</span>
                    <div className="flex items-center space-x-1 text-white/20">
                      <Star size={10} className="fill-current" />
                      <span className="font-bold">{item.rating || 5.0}</span>
                    </div>
                 </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[#0c0c0c] border border-white/10 p-10 rounded-[3rem] shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-8 right-8 text-white/40 hover:text-white"
              >
                <X size={24} />
              </button>

              <h2 className="font-display text-3xl font-bold uppercase italic tracking-tighter mb-8">
                {editingTemplate ? 'Modify Architecture' : 'Initialize Theme'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-2">Theme Identity</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="e.g. Apex Portfolio"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-neon-green/50 transition-all font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-2">Capital Value (₹)</label>
                    <input 
                      type="number" 
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                      placeholder="24999"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-neon-green/50 transition-all font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-2">System Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-neon-green/50 transition-all font-bold uppercase text-xs tracking-widest"
                  >
                    {categories.map(c => <option key={c} value={c} className="bg-black">{c}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-2">Description</label>
                  <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    placeholder="Describe the aesthetic and functional logic..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-neon-green/50 transition-all font-bold"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-2">Visual Instance</label>
                  <div className="flex items-center space-x-6">
                    <div className="w-32 h-20 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                       {(imageUrl || selectedFile) ? (
                         <img 
                          src={selectedFile ? URL.createObjectURL(selectedFile) : imageUrl} 
                          alt="Preview" 
                          className="w-full h-full object-cover" 
                         />
                       ) : <Upload size={20} className="text-white/10" />}
                    </div>
                    <label className="flex-1">
                      <div className="flex items-center justify-center space-x-3 w-full py-4 bg-white/5 border-2 border-dashed border-white/10 rounded-2xl hover:border-neon-green/50 hover:bg-white/10 cursor-pointer transition-all">
                        <Upload size={18} className="text-neon-green" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Transmit Image</span>
                      </div>
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      />
                    </label>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-neon-green transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-neon-green/40 shadow hover:-translate-y-1 active:translate-y-0 disabled:opacity-50"
                >
                  {isSubmitting ? 'Transmitting Data...' : (editingTemplate ? 'Commit Modifications' : 'Initialize Deployment')}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
