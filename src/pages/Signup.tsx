import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock, ArrowRight, User, Chrome } from 'lucide-react';

import { auth, db } from '../lib/firebase.ts';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Create user profile in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        name,
        email,
        role: 'Standard',
        createdAt: serverTimestamp(),
      });

      navigate('/onboarding');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if user document already exists (skipped for brevity, setDoc merges)
      await setDoc(doc(db, 'users', user.uid), {
        name: user.displayName || 'Google User',
        email: user.email,
        role: 'Standard',
        createdAt: serverTimestamp(),
      }, { merge: true });

      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-premium-black flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full -z-10 uppercase font-display text-[40vw] font-bold text-white/[0.02] flex items-center justify-center select-none pointer-events-none text-right pr-[10%]">
        STUDIO
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-2xl p-8 rounded-[40px] border border-white/10 shadow-2xl relative"
      >
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-neon-green rounded-3xl flex items-center justify-center -rotate-12 shadow-[0_0_30px_rgba(57,255,20,0.5)]">
          <Zap className="text-black" size={40} />
        </div>

        <div className="text-center mt-12 mb-10">
          <h1 className="font-display text-4xl font-bold italic tracking-tighter uppercase mb-2">Initialize Profile</h1>
          <p className="text-white/40 text-sm italic font-bold">Start your futuristic journey today</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-4">Full Name</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-neon-green transition-colors" size={18} />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Steve Jobs"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-neon-green transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-4">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-neon-green transition-colors" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="steve@apple.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-neon-green transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-4">Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-neon-green transition-colors" size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-neon-green transition-all"
                required
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-2xl bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-neon-green transition-all transform active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-neon-green/40 disabled:opacity-50"
            >
              {isLoading ? 'Constructing...' : 'Construct Account'} <ArrowRight className="inline-block ml-2" size={16} />
            </button>
            {error && <p className="text-red-500 text-[10px] uppercase font-bold text-center mt-4">{error}</p>}
          </div>
        </form>

        <div className="my-8 flex items-center space-x-4">
          <div className="h-[1px] flex-1 bg-white/10" />
          <span className="text-[10px] uppercase font-bold text-white/20">OR INITIALIZE WITH</span>
          <div className="h-[1px] flex-1 bg-white/10" />
        </div>

        <button 
          onClick={handleGoogleSignup}
          className="w-full flex items-center justify-center space-x-3 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-bold text-xs uppercase tracking-widest"
        >
          <Chrome size={18} className="text-neon-green" />
          <span>Launch with Google</span>
        </button>

        <p className="mt-8 text-center text-xs text-white/30 uppercase tracking-widest font-bold">
          Already have an instance? <Link to="/login" className="text-neon-green hover:underline italic">Access Login</Link>
        </p>
      </motion.div>
    </div>
  );
}
