import { Download, CalendarCheck, ShieldCheck } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';
import { motion } from 'framer-motion';

export default function Milestones() {
  const timeline = [
    { year: "2021", event: "Company Established" },
    { year: "2022", event: "First Major Government Contract" },
    { year: "2023", event: "Core Team Expansion & New Facilities" },
    { year: "2024", event: "Achieved Major ISO Certifications" },
    { year: "2025", event: "Undertaking Statewide Mega Projects" }
  ];

  return (
    <PageWrapper>
      <div className="container section">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-gradient" style={{ textAlign: 'center' }}>Milestones & Certifications</motion.h1>
        
        <div className="grid grid-2" style={{ marginTop: '40px' }}>
          {/* Timeline */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.5 }} className="glass-card">
            <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <CalendarCheck style={{ color: 'var(--color-primary)' }} /> Our Journey
            </h2>
            <div style={{ position: 'relative', paddingLeft: '24px', borderLeft: '2px solid rgba(255, 255, 255, 0.1)' }}>
              {timeline.map((item, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.15 }} style={{ position: 'relative', marginBottom: '32px' }}>
                  {/* Timeline dot */}
                  <div style={{ position: 'absolute', left: '-31px', top: '4px', width: '14px', height: '14px', borderRadius: '50%', background: 'var(--color-primary)', border: '2px solid var(--color-bg-start)' }}></div>
                  <h3 style={{ color: 'var(--color-primary)', fontSize: '1.25rem', marginBottom: '4px', lineHeight: 1 }}>{item.year}</h3>
                  <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>{item.event}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.5 }} className="glass-card">
              <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <ShieldCheck style={{ color: 'var(--color-accent)' }} /> Official ISO Certificates
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', padding: '8px' }} data-cursor-hover>
                  <img src="/assets/certificates/ISO 9001.png" alt="ISO 9001:2015" style={{ width: '100%', height: 'auto', borderRadius: '8px', transition: 'transform 0.4s ease' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
                </div>
                <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', padding: '8px' }} data-cursor-hover>
                  <img src="/assets/certificates/ISO 45001.png" alt="ISO 45001:2018" style={{ width: '100%', height: 'auto', borderRadius: '8px', transition: 'transform 0.4s ease' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
                </div>
                <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', padding: '8px' }} data-cursor-hover>
                  <img src="/assets/certificates/SA 8000.png" alt="SA 8000:2014" style={{ width: '100%', height: 'auto', borderRadius: '8px', transition: 'transform 0.4s ease' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
                </div>
                <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', padding: '8px' }} data-cursor-hover>
                  <img src="/assets/certificates/ISO 26000.png" alt="ISO 26000:2010" style={{ width: '100%', height: 'auto', borderRadius: '8px', transition: 'transform 0.4s ease' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }} className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ marginBottom: '4px' }}>Company Profile PDF</h3>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Download our complete profile</p>
              </div>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="glass-btn primary" style={{ padding: '12px' }}>
                <Download size={20} />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
