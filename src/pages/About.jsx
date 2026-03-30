import PageWrapper from '../components/common/PageWrapper';
import { motion } from 'framer-motion';
import { Target, Eye, Zap, Shield, Users, CheckCircle } from 'lucide-react';

export default function About() {
  const strengths = [
    "Strong experience in government and institutional projects",
    "Highly compliant and certified operations",
    "Ability to deploy manpower quickly and efficiently",
    "Skilled workforce management",
    "Reliable service delivery across multiple sectors",
    "Growing network and operational presence"
  ];

  return (
    <PageWrapper>
      <div className="container section">
        
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-gradient"
          >
            Empowering Growth Through Reliable Workforce Solutions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-lg md:text-xl text-zinc-400 font-light leading-relaxed"
          >
            Shree Radhe Enterprise is a rapidly growing and professionally managed manpower and facility services company. Established in 2021 with a clear vision to deliver reliable, compliant, and high-quality workforce solutions across government and private sectors.
          </motion.p>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid grid-2 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-10 flex flex-col gap-6"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
              <Target className="text-blue-400" size={32} />
            </div>
            <h2 className="text-2xl font-semibold text-white">Our Mission</h2>
            <p className="text-zinc-400 leading-relaxed">
              To deliver dependable, compliant, and high-quality manpower and facility services that enable organizations to operate efficiently and achieve their goals. We strive to build long-term partnerships by consistently exceeding client expectations through professionalism and performance.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="glass-card p-10 flex flex-col gap-6"
          >
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
              <Eye className="text-purple-400" size={32} />
            </div>
            <h2 className="text-2xl font-semibold text-white">Our Vision</h2>
            <p className="text-zinc-400 leading-relaxed">
              To become a leading manpower and facility services company in India, recognized for trust, quality, and excellence in execution. We aim to expand our presence across industries while maintaining our commitment to ethical practices and client satisfaction.
            </p>
          </motion.div>
        </div>

        {/* Why Choose Us & Strengths */}
        <div className="grid md:grid-cols-12 gap-12 mb-20 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-5"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Why Choose Us</h2>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              Choosing Shree Radhe Enterprise means partnering with a company that understands your operational challenges and delivers solutions you can trust. We provide end-to-end manpower solutions that are efficient, scalable, and tailored to meet your unique needs.
            </p>
            <div className="glass-card p-8 border-l-4 border-l-blue-500">
              <h3 className="text-xl font-semibold text-white mb-3 flex items-center gap-3">
                <Shield className="text-blue-400" size={24} /> Partner Company
              </h3>
              <p className="text-zinc-400 text-sm">
                Supported by <strong className="text-white">Shree Radhe Electricals</strong>, we offer complete integrated facility management under one roof, ensuring faster execution and improved service quality.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="md:col-span-7 glass-card p-10"
          >
            <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
              <Users className="text-purple-400" /> Our Strengths
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {strengths.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-blue-400 shrink-0 mt-1" size={18} />
                  <span className="text-zinc-300 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Certifications & Compliance */}
        <div className="mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-10"
          >
            <div className="flex flex-col md:flex-row gap-12">
              <div className="flex-1 md:border-r border-white/5 md:pr-8">
                <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
                  <Shield className="text-blue-400" /> ISO Certifications
                </h3>
                <ul className="space-y-4 text-zinc-300">
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3 gap-1">
                    <span className="font-medium text-white text-sm tracking-wide uppercase">ISO 9001:2015</span>
                    <span className="text-blue-400 text-sm font-mono tracking-wider">QMS-SRE2204164</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3 gap-1">
                    <span className="font-medium text-white text-sm tracking-wide uppercase">ISO 45001:2018</span>
                    <span className="text-blue-400 text-sm font-mono tracking-wider">UCSPL614500115</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3 gap-1">
                    <span className="font-medium text-white text-sm tracking-wide uppercase">ISO 26000:2010</span>
                    <span className="text-blue-400 text-sm font-mono tracking-wider">SRMS-080824-11IND</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center pt-1 gap-1">
                    <span className="font-medium text-white text-sm tracking-wide uppercase">SA 8000:2014</span>
                    <span className="text-blue-400 text-sm font-mono tracking-wider">SRI080824-12IND</span>
                  </li>
                </ul>
              </div>
              
              <div className="flex-1 md:pl-4">
                <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
                  <CheckCircle className="text-purple-400" /> Legal Compliance
                </h3>
                 <ul className="space-y-4 text-zinc-300">
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3 gap-1">
                    <span className="font-medium text-white text-sm tracking-wide uppercase">GST Number</span>
                    <span className="text-purple-400 text-sm font-mono tracking-wider">24AELFS4931D1Z3</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3 gap-1">
                    <span className="font-medium text-white text-sm tracking-wide uppercase">PF Registration</span>
                    <span className="text-purple-400 text-sm font-mono tracking-wider">GJAHD2789011000</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3 gap-1">
                    <span className="font-medium text-white text-sm tracking-wide uppercase">ESIC Registration</span>
                    <span className="text-purple-400 text-sm font-mono tracking-wider">37001345310001099</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center pt-1 gap-1">
                    <span className="font-medium text-white text-sm tracking-wide uppercase">Labor License</span>
                    <span className="text-purple-400 text-sm font-mono tracking-wider sm:text-right w-full sm:w-auto break-all">CLRA/LINCENCE/CLRA/MHS/2023/CLL/35</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </PageWrapper>
  );
}
