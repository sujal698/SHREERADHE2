import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import MagneticButton from './MagneticButton';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}
      >
        <div className="container mx-auto px-6">
          <div className={`flex items-center justify-between rounded-2xl transition-all duration-300 ${scrolled ? 'bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl py-3 px-6' : 'bg-transparent py-2 px-0'}`}>
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 relative group" data-cursor-hover>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg overflow-hidden">
                <motion.span whileHover={{ scale: 1.2, rotate: 5 }} className="block">SR</motion.span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
                Shree Radhe
              </span>
            </Link>
            
            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {['Home', 'About', 'Services', 'Projects'].map((item) => {
                const path = item === 'Home' ? '/' : `/${item.toLowerCase()}`;
                const isActive = location.pathname === path;
                return (
                  <Link 
                    key={item} 
                    to={path}
                    className={`text-sm font-medium tracking-wide transition-colors relative group ${isActive ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
                    data-cursor-hover
                  >
                    {item}
                    {isActive && (
                      <motion.div layoutId="nav-indicator" className="absolute -bottom-2 left-0 w-full h-px bg-blue-500" />
                    )}
                    <span className="absolute -bottom-2 left-0 w-0 h-px bg-white/50 transition-all group-hover:w-full" />
                  </Link>
                );
              })}
              
              <MagneticButton onClick={() => window.location.href='/contact'}>
                <div className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:scale-105 transition-transform duration-300 data-cursor-hover shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                  Contact Us
                </div>
              </MagneticButton>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 pt-20"
          >
            {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
              <Link 
                key={item} 
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="text-3xl font-bold tracking-tighter text-zinc-400 hover:text-white transition-colors"
              >
                {item}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
