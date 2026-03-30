import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import CustomCursor from './components/common/CustomCursor';
import MagneticButton from './components/common/MagneticButton';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import GovContracts from './pages/GovContracts';
import Projects from './pages/Projects';
import Milestones from './pages/Milestones';
import Industries from './pages/Industries';
import Careers from './pages/Careers';
import Testimonials from './pages/Testimonials';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/government-contracts" element={<GovContracts />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/milestones-certifications" element={<Milestones />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-blue-500/30">
        
        {/* Custom luxury cursor */}
        <CustomCursor />
        
        {/* Background dark gradients & noise */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC45IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI24pIi8+PC9zdmc+')] mix-blend-overlay" />
          <div className="absolute top-0 left-[20%] w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[150px]" />
          <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[180px]" />
        </div>

        <Navbar />
        
        {/* Render pages above the background */}
        <main className="relative z-10 w-full overflow-hidden">
          <AnimatedRoutes />
        </main>
        
        <Footer />
        
        {/* Floating Action Buttons */}
        <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            <MagneticButton>
              <a 
                href="https://wa.me/917990760759" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="relative w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(37,211,102,0.6)] transition-all duration-300 group"
                data-cursor-hover
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-7 h-7 relative z-10 group-hover:scale-110 transition-transform duration-300" />
              </a>
            </MagneticButton>
          </motion.div>
          
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1.5 }}
          >
            <MagneticButton>
              <a 
                href="tel:+917990760759" 
                className="relative w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(37,99,235,0.6)] hover:bg-blue-500 transition-all duration-300 group"
                data-cursor-hover
              >
                <Phone size={24} className="relative z-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
              </a>
            </MagneticButton>
          </motion.div>
        </div>

      </div>
    </Router>
  );
}

export default App;
