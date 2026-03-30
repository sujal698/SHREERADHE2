import { Building, Factory, Heart, Shield, Package, Truck } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';
import { motion } from 'framer-motion';

export default function Industries() {
  const industries = [
    {
      title: 'Manufacturing & Warehousing',
      desc: 'Supplying skilled and unskilled manpower for production lines, packaging, loading, and logistics.',
      icon: <Factory size={40} style={{ color: 'var(--color-primary)' }} />
    },
    {
      title: 'Government Sector',
      desc: 'Dedicated facility management and personnel for municipal corporations, police departments, and administrative blocks.',
      icon: <Building size={40} style={{ color: 'var(--color-accent)' }} />
    },
    {
      title: 'Healthcare & Hospitals',
      desc: 'Housekeeping, ward boys, and security solutions crafted specifically for medical environments ensuring zero compromise on hygiene.',
      icon: <Heart size={40} style={{ color: 'var(--color-primary)' }} />
    },
    {
      title: 'Corporate Offices',
      desc: 'Front desk receptionists, administrative staff, IT support, and pantry management for seamless office operations.',
      icon: <Building size={40} style={{ color: 'var(--color-accent)' }} />
    },
    {
      title: 'Logistics & Supply Chain',
      desc: 'Providing forklift operators, supervisors, and helpers to keep supply chains moving efficiently.',
      icon: <Truck size={40} style={{ color: 'var(--color-primary)' }} />
    },
    {
      title: 'Security Services',
      desc: 'Deploying trained security guards and officers across residential and commercial premises.',
      icon: <Shield size={40} style={{ color: 'var(--color-accent)' }} />
    }
  ];

  return (
    <PageWrapper>
      <div style={{ paddingTop: '40px' }}>
        <section className="container section" style={{ textAlign: 'center', minHeight: '30vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ marginBottom: '24px' }}>Industries <span className="text-gradient">We Serve</span></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }} style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.25rem' }}>
            Providing specialized manpower and facility services tailored to the unique requirements of various sectors.
          </motion.p>
        </section>

        <section className="container section" style={{ paddingTop: 0 }}>
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="grid grid-3">
            {industries.map((ind, i) => (
              <motion.div key={i} variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }} whileHover={{ y: -5 }} className="glass-card" style={{ textAlign: 'center' }}>
                <div style={{ marginBottom: '24px' }}>
                  {ind.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>{ind.title}</h3>
                <p style={{ margin: 0 }}>{ind.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </PageWrapper>
  );
}
