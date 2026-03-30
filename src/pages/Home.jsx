import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Shield, Zap, Wrench, ChevronRight, Star, Quote } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  
  // Parallax for Hero
  const { scrollYProgress } = useScroll({ target: containerRef });
  const yHero = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    // GSAP Scroll Animations
    const sections = gsap.utils.toArray('.gsap-section');
    
    sections.forEach((section) => {
      gsap.fromTo(section, 
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <PageWrapper>
      <div ref={containerRef} className="bg-black min-h-screen text-white overflow-hidden pb-32">
        
        {/* =========================================
            1. HERO SECTION
           ========================================= */}
        <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Parallax Background */}
          <motion.div 
            style={{ y: yHero, opacity: opacityHero }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Dark texture / grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_10%,transparent_100%)]" />
          </motion.div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-xs font-semibold tracking-widest text-zinc-300 uppercase">ISO 9001:2015 Certified Agency</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
                Elevating <br /> Manpower & Facility <br /> 
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">Excellence.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-zinc-400 font-light max-w-2xl mx-auto mb-12">
                Delivering 100% compliant, premium workforce solutions for government municipalities, corporate offices, and healthcare sectors.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a href="/contact" data-cursor-hover className="group relative px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]">
                  <span className="relative z-10 flex items-center gap-2">
                    Partner With Us <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>
                <a href="/services" data-cursor-hover className="group px-8 py-4 font-medium text-zinc-300 hover:text-white transition-colors flex items-center gap-2 border border-white/10 rounded-full hover:bg-white/5">
                  Explore Services
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =========================================
            2. SERVICES / FEATURES
           ========================================= */}
        <section className="py-32 relative z-10 gsap-section">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                  Premium Manpower & <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Facility Solutions</span>
                </h2>
                <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                  Shree Radhe Enterprise is a rapidly growing and professionally managed company delivering reliable, compliant, and high-quality workforce solutions across government and private sectors.
                </p>
              </div>
              <a href="/services" className="text-white flex items-center justify-center gap-2 hover:gap-4 transition-all uppercase tracking-widest text-sm font-semibold px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 w-fit whitespace-nowrap shrink-0" data-cursor-hover>
                View All <ArrowRight size={16} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Shield, title: "Facility Security", desc: "Rigorous security personnel deployment ensuring absolute safety and protocol adherence." },
                { icon: Zap, title: "Engineering Support", desc: "Highly skilled technical staff for complex infrastructure and electrical maintenance." },
                { icon: Wrench, title: "Housekeeping", desc: "Premium facility management maintaining pristine environments for corporate and health sectors." },
              ].map((service, i) => (
                <div key={i} className="group relative p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-blue-500/50 hover:bg-zinc-800/80 transition-all duration-500 overflow-hidden" data-cursor-hover>
                  {/* Glow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500/0 via-blue-500/0 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <service.icon size={48} strokeWidth={1} className="text-blue-400 mb-8 relative z-10" />
                  <h3 className="text-2xl font-semibold mb-4 relative z-10">{service.title}</h3>
                  <p className="text-zinc-400 relative z-10">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================
            3. PROJECTS / PORTFOLIO
           ========================================= */}
        <section className="py-32 relative z-10 bg-zinc-950 border-y border-white/5 gsap-section">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-center">Featured <span className="text-purple-500">Deployments</span></h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { name: "Commissioner of Police, Vadodara", category: "Government", img: "https://images.unsplash.com/photo-1577960613861-55fe4eec2f87?auto=format&fit=crop&q=80&w=800" },
                { name: "Morbi Civil Hospital", category: "Healthcare", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" },
                { name: "Narmada Water Resources", category: "Infrastructure", img: "https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&q=80&w=800" },
                { name: "Dakor Nagarpalika", category: "Municipal", img: "https://images.unsplash.com/photo-1596720426673-e4e14290f0cc?auto=format&fit=crop&q=80&w=800" }
              ].map((project, i) => (
                <div key={i} className="group relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer" data-cursor-hover>
                  <img src={project.img} alt={project.name} className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100" />
                  {/* Overlay shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                  
                  {/* Text Reveal */}
                  <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-blue-400 font-semibold tracking-wider text-sm uppercase block mb-2">{project.category}</span>
                    <h3 className="text-3xl font-bold text-white mb-2">{project.name}</h3>
                    <div className="w-12 h-1 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 delay-100" />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <a href="/projects" className="inline-flex items-center justify-center gap-2 text-zinc-400 hover:text-white transition-colors uppercase tracking-widest text-sm font-semibold whitespace-nowrap" data-cursor-hover>
                View Full Portfolio <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* =========================================
            4. ABOUT SPLIT
           ========================================= */}
        <section className="py-32 relative z-10 gsap-section">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-square rounded-full overflow-hidden border border-white/10 p-2">
                <div className="w-full h-full rounded-full overflow-hidden relative group" data-cursor-hover>
                   <div className="absolute inset-0 bg-blue-500/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10" />
                   <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="Corporate" className="w-full h-full object-cover grayscale scale-105 group-hover:scale-100 group-hover:grayscale-0 transition-all duration-700" />
                </div>
              </div>
              
              <div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">The Benchmark of <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-300 to-zinc-600">Reliability.</span></h2>
                <p className="text-xl text-zinc-400 font-light mb-6">
                  Founded in 2021, Shree Radhe Enterprise is an ISO-certified leader in comprehensive facility management and manpower supply.
                </p>
                <p className="text-lg text-zinc-500 font-light mb-12">
                  Our rigorous recruitment, absolute compliance with labor laws (PF/ESIC/GST), and partnered engineering arms ensure that we don't just fill roles—we execute robust operational strategies.
                </p>
                
                <div className="flex gap-12 border-t border-white/10 pt-8">
                  <div>
                    <h4 className="text-4xl font-black text-white mb-2">3+</h4>
                    <p className="text-sm text-zinc-400 uppercase tracking-widest">ISO Certs</p>
                  </div>
                  <div>
                    <h4 className="text-4xl font-black text-white mb-2">50+</h4>
                    <p className="text-sm text-zinc-400 uppercase tracking-widest">Active Sites</p>
                  </div>
                  <div>
                    <h4 className="text-4xl font-black text-white mb-2">100%</h4>
                    <p className="text-sm text-zinc-400 uppercase tracking-widest">Compliance</p>
                  </div>
                </div>

                <div className="mt-12">
                  <a href="/about" className="inline-flex items-center gap-2 group px-8 py-4 bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 text-white font-medium rounded-full transition-all duration-300" data-cursor-hover>
                    Discover Our Story <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================
            5. TESTIMONIALS
           ========================================= */}
        <section className="py-32 relative z-10 bg-zinc-900/30 border-y border-white/5 gsap-section overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Client Endorsements</h2>
            </div>
            
            {/* Draggable Slider */}
            <motion.div 
              className="flex gap-8 cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: -800, right: 0 }}
              data-cursor-hover
            >
              {[
                { name: 'Police Department', role: 'Vadodara', text: 'Shree Radhe Enterprise has consistently provided reliable and disciplined manpower for our daily administrative needs.' },
                { name: 'Executive Engineer', role: 'Narmada Water Resources Dept.', text: 'They execute tasks with absolute precision. Whether technical support or unskilled labor, they deliver on time.' },
                { name: 'Chief Medical Officer', role: 'Morbi Hospital', text: 'In healthcare, cleanliness is non-negotiable. We are extremely pleased with the housekeeping provided by Shree Radhe.' },
              ].map((t, i) => (
                <div key={i} className="min-w-[350px] md:min-w-[450px] bg-zinc-950/50 backdrop-blur-md p-10 rounded-3xl border border-white/10 relative shrink-0">
                  <Quote className="absolute top-10 right-10 text-zinc-800" size={48} />
                  <div className="flex gap-1 mb-8 text-blue-500">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-xl text-zinc-300 font-light italic mb-8 relative z-10">"{t.text}"</p>
                  <div className="mt-auto">
                    <h4 className="font-bold text-white text-lg">{t.name}</h4>
                    <p className="text-sm text-zinc-500 uppercase tracking-widest mt-1">{t.role}</p>
                  </div>
                </div>
              ))}
            </motion.div>
            <p className="text-center text-sm text-zinc-500 mt-8 tracking-widest uppercase">Drag to explore</p>
          </div>
        </section>

        {/* =========================================
            6. MINIMAL CONTACT
           ========================================= */}
        <section className="py-32 relative z-10 gsap-section">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Scale?</span></h2>
            <p className="text-xl text-zinc-400 font-light mb-16 max-w-2xl mx-auto">
              Drop us a line to discuss your workforce or facility management requirements.
            </p>
            
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="relative border-b border-zinc-700 focus-within:border-blue-500 transition-colors">
                <input type="text" placeholder="Your Name" className="w-full bg-transparent p-4 outline-none text-white placeholder:text-zinc-600 font-light" />
              </div>
              <div className="relative border-b border-zinc-700 focus-within:border-blue-500 transition-colors">
                <input type="email" placeholder="Your Email" className="w-full bg-transparent p-4 outline-none text-white placeholder:text-zinc-600 font-light" />
              </div>
              <div className="relative border-b border-zinc-700 focus-within:border-blue-500 transition-colors md:col-span-2">
                <textarea rows="2" placeholder="Tell us about your project..." className="w-full bg-transparent p-4 outline-none text-white placeholder:text-zinc-600 font-light resize-none" />
              </div>
              
              <div className="md:col-span-2 mt-8 flex justify-center">
                <button type="submit" className="group relative px-12 py-5 bg-white text-black font-semibold rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]" data-cursor-hover>
                  <span className="relative z-10 flex items-center gap-2">
                    Send Inquiry <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </div>
            </form>
          </div>
        </section>

      </div>
    </PageWrapper>
  );
}
