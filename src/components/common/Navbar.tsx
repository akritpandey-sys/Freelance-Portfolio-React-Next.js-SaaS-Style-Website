import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Rocket, Zap, Crown, User, LogOut } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '../AuthContext.tsx';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAdmin } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '/#services' },
    { name: 'Templates', href: '/marketplace' },
    { name: 'Pricing', href: '/#pricing' },
    { name: 'Agency', href: '/#agency' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-premium-black/80 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-neon-green rounded-lg flex items-center justify-center rotate-45 group-hover:rotate-0 transition-transform duration-500 shadow-[0_0_20px_rgba(57,255,20,0.5)]">
            <Zap className="text-black -rotate-45 group-hover:rotate-0 transition-transform duration-500" size={24} />
          </div>
          <span className="font-display text-xl font-bold tracking-tighter uppercase italic text-white">
            Akrit <span className="text-neon-green font-normal">Studio</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            link.href.startsWith('/#') ? (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-neon-green transition-colors"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm font-medium text-white/70 hover:text-neon-green transition-colors"
              >
                {link.name}
              </Link>
            )
          ))}
          
          {user ? (
            <Link
              to={isAdmin ? "/admin" : "/dashboard"}
              className="px-6 py-2 rounded-full border border-white/20 hover:border-neon-green hover:text-neon-green transition-all duration-300 text-sm font-medium text-white"
            >
              {isAdmin ? "Admin Console" : "Dashboard"}
            </Link>
          ) : (
            <Link
              to="/login"
              className="px-6 py-2 rounded-full border border-white/20 hover:border-neon-green hover:text-neon-green transition-all duration-300 text-sm font-medium text-white"
            >
              Sign In
            </Link>
          )}

          <Link
            to="/get-started"
            className="px-6 py-2 rounded-full bg-neon-green text-black font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(57,255,20,0.5)]"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-premium-black border-t border-white/10 p-6 flex flex-col space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
               link.href.startsWith('/#') ? (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-white/70 hover:text-neon-green transition-colors"
                >
                  {link.name}
                </a>
               ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-white/70 hover:text-neon-green transition-colors"
                >
                  {link.name}
                </Link>
               )
            ))}
            <div className="flex flex-col space-y-4 pt-4 border-t border-white/10">
              {user ? (
                <Link
                  to={isAdmin ? "/admin" : "/dashboard"}
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-3 rounded-xl border border-white/20 text-center font-medium text-white"
                >
                  {isAdmin ? "Admin Console" : "Dashboard"}
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-3 rounded-xl border border-white/20 text-center font-medium text-white"
                >
                  Sign In
                </Link>
              )}
              <Link
                to="/get-started"
                onClick={() => setIsOpen(false)}
                className="px-6 py-3 rounded-xl bg-neon-green text-black text-center font-bold"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
