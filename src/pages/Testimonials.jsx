import { Star, Quote } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Commissioner of Police',
      role: 'Vadodara Police Department',
      feedback: 'Shree Radhe Enterprise has consistently provided reliable and disciplined manpower for our daily administrative and facility needs. Their level of professionalism and compliance is highly commendable.',
      rating: 5
    },
    {
      name: 'Executive Engineer',
      role: 'Narmada Water Resources Dept.',
      feedback: 'The team at Shree Radhe executes tasks with absolute precision. Whether it is technical support or unskilled labor, they have never failed to deliver on time.',
      rating: 5
    },
    {
      name: 'Chief Medical Officer',
      role: 'Morbi Hospital',
      feedback: 'In the healthcare sector, cleanliness and reliable support staff are non-negotiable. We are extremely pleased with the housekeeping and security services provided by Shree Radhe.',
      rating: 5
    },
    {
      name: 'Administrative Head',
      role: 'Dakor Nagarpalika',
      feedback: 'A trusted partner for managing municipal workforces. Their management team is always accessible, ensuring seamless operations across all our sites.',
      rating: 4
    }
  ];

  return (
    <PageWrapper>
      <div style={{ paddingTop: '40px' }}>
        <section className="container section" style={{ textAlign: 'center', minHeight: '30vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ marginBottom: '24px' }}>Client <span className="text-gradient">Testimonials</span></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }} style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.25rem' }}>
            Hear what our esteemed clients in government and private sectors have to say about our services.
          </motion.p>
        </section>

        <section className="container section" style={{ paddingTop: 0 }}>
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="grid grid-2">
            {testimonials.map((testimonial, i) => (
              <motion.div key={i} variants={{ hidden: { opacity: 0, x: i % 2 === 0 ? -30 : 30 }, visible: { opacity: 1, x: 0 } }} whileHover={{ scale: 1.02 }} className="glass-card" style={{ position: 'relative' }}>
                <Quote size={40} style={{ position: 'absolute', top: '24px', right: '24px', color: 'rgba(255,255,255,0.05)' }} />
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px', color: '#fbbf24' }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p style={{ fontStyle: 'italic', marginBottom: '24px', fontSize: '1.1rem' }}>
                  "{testimonial.feedback}"
                </p>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{testimonial.name}</h4>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </PageWrapper>
  );
}
