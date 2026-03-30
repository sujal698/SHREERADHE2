import { Building2, ShieldAlert, HeartPulse, Factory, FileText } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';
import { motion } from 'framer-motion';

export default function Projects() {
  const categories = [
    {
      title: "Municipal Projects",
      icon: <Building2 style={{ color: 'var(--color-primary)' }} size={24} />,
      items: ["Dakor Nagarpalika", "Nadiad Mahanagarpalika", "Hubtown Mehsana Bus Terminal"]
    },
    {
      title: "Government Departments",
      icon: <FileText style={{ color: 'var(--color-accent)' }} size={24} />,
      items: [
        "Social Justice & Empowerment Department",
        "Narmada Water Resources Department",
        "Energy & Petrochemicals Department",
        "Home Department (Jail Bhavan, Ahmedabad)",
        "Health & Family Welfare",
        "Collector Office Nadiad"
      ]
    },
    {
      title: "Police & Law Enforcement",
      icon: <ShieldAlert style={{ color: '#ef4444' }} size={24} />,
      items: ["Commissioner of Police, Vadodara", "Superintendent of Police, Morbi", "IG Office, Gandhinagar"]
    },
    {
      title: "Healthcare & Institutions",
      icon: <HeartPulse style={{ color: '#ec4899' }} size={24} />,
      items: ["Morbi Hospital", "Food & Drugs Administration", "Regional Forensic Lab, Vadodara"]
    }
  ];

  return (
    <PageWrapper>
      <div className="container section">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-gradient" style={{ textAlign: 'center' }}>Running Projects</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }} style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}>
          A glimpse at some of the key departments and organizations we currently serve across the region.
        </motion.p>

        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="grid grid-2">
          {categories.map((cat, idx) => (
            <motion.div key={idx} variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }} whileHover={{ y: -5 }} className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ padding: '12px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px' }}>
                  {cat.icon}
                </div>
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{cat.title}</h3>
              </div>
              
              <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--color-text-muted)' }}>
                {cat.items.map((item, idy) => (
                  <li key={idy} style={{ marginBottom: '8px' }}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </PageWrapper>
  );
}

