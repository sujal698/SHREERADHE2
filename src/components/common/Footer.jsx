import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative bg-zinc-950 pt-32 pb-12 overflow-hidden border-t border-white/5">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8 mb-24">
          
          {/* Brand Col */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6" data-cursor-hover>
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg">SR</div>
              <span className="font-bold text-2xl tracking-tighter text-white">Shree Radhe</span>
            </Link>
            <p className="text-zinc-400 text-lg font-light leading-relaxed max-w-sm mb-8">
              Professional Manpower & Facility Services. Elevating standards for Government & Private sectors since 2021.
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/917990760759" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-zinc-300 hover:text-white" data-cursor-hover>
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-5 h-5 opacity-80" />
              </a>
              <a href="mailto:shreeradhent24@gmail.com" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-zinc-300 hover:text-white" data-cursor-hover>
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Links Col */}
          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wide">Company</h3>
            <ul className="space-y-4">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Industries Served', path: '/industries' },
                { name: 'Milestones', path: '/milestones-certifications' },
                { name: 'Careers', path: '/careers' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-zinc-400 font-light hover:text-white transition-colors group flex items-center gap-2"
                    data-cursor-hover
                  >
                    {link.name}
                    <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300 text-blue-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wide">Contact</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-zinc-400 font-light">
                <MapPin size={20} className="text-blue-500 mt-1 shrink-0" />
                <span>M2, Shop No. 120,<br/>Joyos Hubtown,<br/>Behind New GSRTC Bus Stand, Gujarat</span>
              </li>
              <li className="flex items-start gap-4 text-zinc-400 font-light">
                <Phone size={20} className="text-blue-500 shrink-0" />
                <div className="flex flex-col">
                  <span>+91 7990760759</span>
                  <span>+91 9978582761</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-sm">
            &copy; {new Date().getFullYear()} Shree Radhe Enterprise. All rights reserved.
          </p>
          <div className="text-zinc-600 text-sm flex gap-6">
            <Link to="/privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-zinc-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
