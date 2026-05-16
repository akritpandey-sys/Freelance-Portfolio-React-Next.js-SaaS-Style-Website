import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';

import { auth, db } from '../lib/firebase.ts';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const adminEmails = ['shivashp77059@gmail.com', 'empirex0690@gmail.com'];
      const userEmail = (user.email || '').toLowerCase();

      if (adminEmails.includes(userEmail)) {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-premium-black flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 uppercase font-display text-[40vw] font-bold text-white/[0.02] flex items-center justify-center select-none pointer-events-none">
        AKRIT
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-2xl p-8 rounded-[40px] border border-white/10 shadow-2xl relative"
      >
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-neon-green rounded-3xl flex items-center justify-center rotate-12 shadow-[0_0_30px_rgba(57,255,20,0.5)]">
          <Zap className="text-black" size={40} />
        </div>

        <div className="text-center mt-12 mb-10">
          <h1 className="font-display text-4xl font-bold italic tracking-tighter uppercase mb-2">Welcome Back</h1>
          <p className="text-white/40 text-sm italic font-bold">Log in to your premium dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-4">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-neon-green transition-colors" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-neon-green transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-4">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40">Password</label>
              <Link to="#" className="text-[10px] uppercase font-bold text-neon-green/60 hover:text-neon-green transition-colors italic">Forgot?</Link>
            </div>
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

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 rounded-2xl bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-neon-green transition-all transform active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-neon-green/40 disabled:opacity-50"
          >
            {isLoading ? 'Authenticating...' : 'Authenticate'} <ArrowRight className="inline-block ml-2" size={16} />
          </button>
          {error && <p className="text-red-500 text-[10px] uppercase font-bold text-center mt-4">{error}</p>}
        </form>

        <div className="my-8 flex items-center space-x-4">
          <div className="h-[1px] flex-1 bg-white/10" />
          <span className="text-[10px] uppercase font-bold text-white/20">OR CONTINUE WITH</span>
          <div className="h-[1px] flex-1 bg-white/10" />
        </div>

        <div className="grid grid-cols-1 gap-4">
          <button 
            onClick={handleGoogleLogin}
            className="flex items-center justify-center space-x-2 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-bold text-xs uppercase tracking-widest"
          >
            <Chrome size={16} className="text-neon-green" />
            <span>Google Login</span>
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-white/30 uppercase tracking-widest font-bold">
          New to the studio? <Link to="/signup" className="text-neon-green hover:underline italic">Create Profile</Link>
        </p>
      </motion.div>
    </div>
  );
}
