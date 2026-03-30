import { FileText, Award, Landmark, CheckCircle } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';
import { motion } from 'framer-motion';

export default function GovContracts() {
  return (
    <PageWrapper>
      <div className="container section">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-gradient" style={{ textAlign: 'center' }}>Government Contracts</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }} style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}>
          We have a proven track record of successful tender participation and fulfillment for various municipal and state government departments.
        </motion.p>

        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.2 } } }} className="grid grid-2" style={{ marginBottom: '40px' }}>
          <motion.div variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } }} className="glass-card">
            <Landmark size={32} style={{ color: 'var(--color-primary)', marginBottom: '16px' }} />
            <h3>Government Services</h3>
            <p>
              Shree Radhe Enterprise specializes in providing highly trained manpower and facility management services that meet the rigorous standards of government organizations and municipalities.
            </p>
          </motion.div>
          
          <motion.div variants={{ hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0 } }} className="glass-card">
            <FileText size={32} style={{ color: 'var(--color-primary)', marginBottom: '16px' }} />
            <h3>Tender Participation</h3>
            <p>
              We actively participate in government tenders across Gujarat, bringing competitive pricing coupled with uncompromising quality and robust compliance.
            </p>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }} className="glass-card" style={{ marginBottom: '40px' }}>
          <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Award style={{ color: 'var(--color-accent)' }} /> Compliance & Certifications
          </h2>
          <div className="grid grid-2">
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center' }}>
                <CheckCircle size={18} style={{ color: 'var(--color-accent)' }} />
                <span>GST Registration: 24AELFS4931D1Z3</span>
              </li>
              <li style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center' }}>
                <CheckCircle size={18} style={{ color: 'var(--color-accent)' }} />
                <span>PF Registration: GJAHD2789011000</span>
              </li>
              <li style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center' }}>
                <CheckCircle size={18} style={{ color: 'var(--color-accent)' }} />
                <span>ESIC Registration: 37001345310001099</span>
              </li>
            </ul>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center' }}>
                <CheckCircle size={18} style={{ color: 'var(--color-primary)' }} />
                <span>ISO 9001:2015 (QMS)</span>
              </li>
              <li style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center' }}>
                <CheckCircle size={18} style={{ color: 'var(--color-primary)' }} />
                <span>ISO 45001:2018 (Health & Safety)</span>
              </li>
              <li style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center' }}>
                <CheckCircle size={18} style={{ color: 'var(--color-primary)' }} />
                <span>Labor License: CLRA/MHS/2023/CLL/35</span>
              </li>
            </ul>
          </div>
        </motion.div>
        
        <div style={{ textAlign: 'center' }}>
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="/contact" className="glass-btn primary" style={{ fontSize: '1.125rem' }}>Request a Proposal</motion.a>
        </div>
      </div>
    </PageWrapper>
  );
}
