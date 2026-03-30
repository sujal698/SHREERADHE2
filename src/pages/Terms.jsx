import { motion } from 'framer-motion';

export default function Terms() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-purple-900/20 to-transparent pointer-events-none blur-3xl -z-10" />

      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block py-1 px-4 border border-purple-500/30 bg-purple-500/10 rounded-full text-purple-400 text-sm tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            Legal Information
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-6">
            Terms of Service
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl font-light">
            Shree Radhe Enterprise
          </p>
          <p className="text-zinc-500 mt-2 text-sm italic">
            Last Updated: 30-03-2026
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="prose prose-invert prose-zinc max-w-none prose-headings:text-white prose-a:text-purple-400 hover:prose-a:text-purple-300"
        >
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl backdrop-blur-sm">
            <p className="text-zinc-300 text-lg leading-relaxed mb-8">
              These Terms of Service (“Terms”) govern your use of the Shree Radhe Enterprise website and services. By accessing or using our website, you agree to comply with these Terms.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-purple-400">1. ACCEPTANCE OF TERMS</h2>
            <p className="text-zinc-400 leading-relaxed">
              By using this website, you agree to be bound by these Terms. If you do not agree, please do not use the website.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-purple-400">2. SERVICES</h2>
            <p className="text-zinc-400 mb-4">Shree Radhe Enterprise provides manpower and facility services including:</p>
            <ul className="list-disc pl-6 text-zinc-400 space-y-2 mb-6">
              <li>Manpower supply</li>
              <li>Security services</li>
              <li>Housekeeping services</li>
              <li>Engineering support</li>
              <li>Canteen services</li>
            </ul>
            <p className="text-zinc-400">All services are subject to agreements, contracts, and availability.</p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-purple-400">3. USE OF WEBSITE</h2>
            <p className="text-zinc-400 mb-4">You agree to use the website only for lawful purposes and not to:</p>
            <ul className="list-disc pl-6 text-zinc-400 space-y-2">
              <li>Engage in fraudulent activities</li>
              <li>Submit false or misleading information</li>
              <li>Attempt unauthorized access to systems</li>
              <li>Disrupt website functionality</li>
            </ul>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-purple-400">4. INQUIRIES & COMMUNICATION</h2>
            <p className="text-zinc-400 leading-relaxed">
              By submitting your details through forms, you agree that we may contact you via phone, email, or WhatsApp regarding your inquiry or services.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-purple-400">5. INTELLECTUAL PROPERTY</h2>
            <p className="text-zinc-400 leading-relaxed">
              All content on this website, including text, design, logos, and graphics, is the property of Shree Radhe Enterprise and may not be copied, reproduced, or distributed without permission.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-purple-400">6. SERVICE LIMITATION</h2>
            <p className="text-zinc-400 mb-4">We strive to provide accurate and up-to-date information. However:</p>
            <ul className="list-disc pl-6 text-zinc-400 space-y-2 mb-4">
              <li>We do not guarantee completeness or accuracy of all content</li>
              <li>Services are subject to change without prior notice</li>
              <li>We are not liable for any direct or indirect damages</li>
            </ul>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-purple-400">7. THIRD-PARTY SERVICES</h2>
            <p className="text-zinc-400 leading-relaxed">
              Our website may include integrations such as WhatsApp, email services, or external links. We are not responsible for third-party services or their policies.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-purple-400">8. TERMINATION</h2>
            <p className="text-zinc-400 leading-relaxed">
              We reserve the right to restrict or terminate access to our website if users violate these Terms.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-purple-400">9. GOVERNING LAW</h2>
            <p className="text-zinc-400 leading-relaxed">
              These Terms shall be governed by and interpreted in accordance with the laws of India. Any disputes will be subject to jurisdiction of Gujarat courts.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-purple-400">10. CONTACT DETAILS</h2>
            <p className="text-zinc-400 mb-4">For any questions regarding these Terms, please contact:</p>
            <div className="bg-black/30 p-6 rounded-xl border border-white/5 mb-8">
              <strong className="block text-white mb-2 text-lg">Shree Radhe Enterprise</strong>
              <p className="text-zinc-400 mb-2">Email: <a href="mailto:shreeradhent24@gmail.com" className="text-purple-400 hover:underline">shreeradhent24@gmail.com</a></p>
              <p className="text-zinc-400">Phone: <a href="tel:+917990760759" className="text-purple-400 hover:underline">+91 7990760759</a> / <a href="tel:+919978582761" className="text-purple-400 hover:underline">+91 9978582761</a></p>
            </div>

            <hr className="border-white/10 my-10" />
            
            <p className="text-zinc-400 italic text-center">
              By using our website, you acknowledge that you have read, understood, and agreed to these Terms of Service.
            </p>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
