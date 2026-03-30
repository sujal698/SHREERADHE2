import { Shield, Wrench, Coffee, Users, Zap, Briefcase } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';
import { motion } from 'framer-motion';

export default function Services() {
  const services = [
    { icon: <Users size={32} />, title: "Manpower Supply", desc: "Skilled and unskilled workforce deployment." },
    { icon: <Shield size={32} />, title: "Security Services", desc: "Professional security personnel and planning." },
    { icon: <Briefcase size={32} />, title: "Housekeeping", desc: "Comprehensive cleaning and facility maintenance." },
    { icon: <Wrench size={32} />, title: "Engineering Services", desc: "Technical support and engineering staff." },
    { icon: <Coffee size={32} />, title: "Canteen Services", desc: "Corporate catering and cafeteria management." },
    { icon: <Zap size={32} />, title: "Electrical Support", desc: "Via our partner Shree Radhe Electricals." },
  ];

  return (
    <PageWrapper>
      <div className="container section">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="text-gradient" style={{ textAlign: 'center' }}
        >
          Our Services
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }}
          style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}
        >
          We offer a wide range of professional services tailored to meet the needs of government and corporate sectors.
        </motion.p>
        
        <motion.div 
          initial="hidden" animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-3"
        >
          {services.map((srv, idx) => (
            <motion.div 
              key={idx} 
              variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
              whileHover={{ y: -5 }}
              className="glass-card"
            >
              <div style={{ color: 'var(--color-primary)', marginBottom: '16px' }}>{srv.icon}</div>
              <h3 style={{ fontSize: '1.25rem' }}>{srv.title}</h3>
              <p style={{ margin: 0 }}>{srv.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </PageWrapper>
  );
}
