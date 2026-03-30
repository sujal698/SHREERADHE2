import { Send, FileText, Briefcase } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';
import { motion } from 'framer-motion';

export default function Careers() {
  return (
    <PageWrapper>
      <div style={{ paddingTop: '40px' }}>
        <section className="container section" style={{ textAlign: 'center', minHeight: '30vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ marginBottom: '24px' }}>Build Your Career With <span className="text-gradient">Shree Radhe</span></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }} style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.25rem' }}>
            Join our growing team and work with prestigious government clients, industrial leaders, and reputed institutions.
          </motion.p>
        </section>

        <section className="container section" style={{ paddingTop: 0 }}>
          <div className="grid grid-2" style={{ gap: '40px' }}>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
              <h2 style={{ marginBottom: '24px' }}>Why Join Us?</h2>
              <div className="glass-card" style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <Briefcase size={24} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Stable Employment</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>We partner with government and top private entities, ensuring stable contracts and consistent work opportunities.</p>
                  </div>
                </div>
              </div>
              <div className="glass-card" style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <FileText size={24} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Compliance & Benefits</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>100% compliant with PF, ESIC, and labor laws, guaranteeing your benefits and social security.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.5 }}>
              <div className="glass-card" style={{ padding: '40px' }}>
                <h2 style={{ marginBottom: '24px' }}>How to Apply</h2>
                <p style={{ marginBottom: '24px' }}>
                  Currently, we are accepting applications via email and WhatsApp. Send us your updated resume and mention the position you are seeking.
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="mailto:shreeradhent24@gmail.com" className="glass-btn primary" style={{ justifyContent: 'center' }}>
                    <Send size={18} /> Email Resume
                  </motion.a>
                  <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="https://wa.me/917990760759" target="_blank" rel="noopener noreferrer" className="glass-btn" style={{ justifyContent: 'center', background: 'rgba(37, 211, 102, 0.2)', borderColor: 'rgba(37, 211, 102, 0.4)' }}>
                    Apply via WhatsApp
                  </motion.a>
                </div>
                <p style={{ marginTop: '24px', fontSize: '0.875rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
                  HR Team Contact: +91 79907 60759
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
