import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Paintbrush, Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/why-nazign' },
    { name: 'Projects', path: '/projects' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 w-full border-b border-white/10 transition-all duration-300',
        isScrolled || isMobileMenuOpen
          ? 'bg-midnight-blue-950/80 backdrop-blur-md'
          : 'bg-midnight-blue-950/80 backdrop-blur-md' // Always use the backdrop style as per HTML request
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-gradient-to-br from-indigo-600 to-blue-600 w-10 h-10 rounded-xl shadow-lg flex items-center justify-center transform group-hover:rotate-3 transition-transform">
            <Paintbrush className="text-white h-5 w-5" />
          </div>
          <div className="flex flex-col leading-none items-center">
            <span className="text-white font-black text-xl tracking-tight">NAZYN</span>
            <span className="text-white/70 text-[8px] italic font-light tracking-[0.2em] uppercase">Advertising</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-white',
                location.pathname === link.path ? 'text-white' : 'text-white/90'
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
            <button className="bg-bright-indigo-500 hover:bg-bright-indigo-500/90 text-white px-6 py-2.5 rounded font-bold text-sm tracking-wide transition-all shadow-[0_0_20px_rgba(71,51,204,0.3)] hover:shadow-[0_0_25px_rgba(71,51,204,0.5)] active:scale-95">
                GET STARTED
            </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined text-3xl">
            {isMobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-midnight-blue-950/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-lg font-medium text-white/90 hover:text-bright-indigo-400 py-2 border-b border-white/5"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <button className="mt-4 w-full bg-bright-indigo-500 hover:bg-bright-indigo-500/90 text-white px-6 py-3 rounded font-bold text-sm tracking-wide transition-all shadow-[0_0_20px_rgba(71,51,204,0.3)]">
                GET STARTED
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
