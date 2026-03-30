import { Mail, Phone, MapPin } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <PageWrapper>
      <div className="container section">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="text-gradient" style={{ textAlign: 'center' }}
        >
          Contact Us
        </motion.h1>
        
        <div className="grid grid-2" style={{ marginTop: '40px' }}>
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="glass-card"
          >
            <h2 style={{ marginBottom: '24px' }}>Get In Touch</h2>
            
            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                <Phone size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '4px' }}>Phone</h3>
                <p style={{ margin: 0 }}>+91 7990760759<br/>+91 9978582761</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                <Mail size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '4px' }}>Email</h3>
                <p style={{ margin: 0 }}>shreeradhent24@gmail.com</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                <MapPin size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '4px' }}>Office</h3>
                <p style={{ margin: 0 }}>M2, Shop No. 120<br/>Joyos Hubtown<br/>Behind New GSRTC Bus Stand<br/>Gujarat, India</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            className="glass-card"
          >
            <h2 style={{ marginBottom: '24px' }}>Send an Inquiry</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Name</label>
                <input type="text" style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', color: 'white' }} placeholder="Your Name" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Email</label>
                <input type="email" style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', color: 'white' }} placeholder="Your Email" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Message</label>
                <textarea rows="4" style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', color: 'white' }} placeholder="How can we help you?"></textarea>
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="button" className="glass-btn primary" style={{ justifyContent: 'center', marginTop: '8px' }}>Send Message</motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}
