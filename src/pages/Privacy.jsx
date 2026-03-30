import { motion } from 'framer-motion';

export default function Privacy() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none -z-10" />

      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block py-1 px-4 border border-blue-500/30 bg-blue-500/10 rounded-full text-blue-400 text-sm tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            Legal Information
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-6">
            Privacy Policy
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
          className="prose prose-invert prose-zinc max-w-none prose-headings:text-white prose-a:text-blue-400 hover:prose-a:text-blue-300 prose-li:my-1"
        >
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl backdrop-blur-sm">
            <p className="text-zinc-300 text-lg leading-relaxed mb-8">
              Shree Radhe Enterprise (“we”, “our”, “us”) is committed to protecting the privacy and confidentiality of all users who visit our website or interact with our services. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-blue-400">1. INFORMATION WE COLLECT</h2>
            <p className="text-zinc-400 mb-4">We may collect the following types of information:</p>

            <h3 className="text-xl font-semibold mb-4 text-zinc-200">a) Personal Information</h3>
            <ul className="list-disc pl-6 text-zinc-400 space-y-2 mb-6">
              <li>Name</li>
              <li>Phone number</li>
              <li>Email address</li>
              <li>Company name</li>
              <li>Job details (for applicants)</li>
            </ul>

            <h3 className="text-xl font-semibold mb-4 text-zinc-200">b) Non-Personal Information</h3>
            <ul className="list-disc pl-6 text-zinc-400 space-y-2 mb-6">
              <li>Browser type</li>
              <li>IP address</li>
              <li>Device information</li>
              <li>Website usage data</li>
            </ul>

            <h3 className="text-xl font-semibold mb-4 text-zinc-200">c) Information from Forms</h3>
            <ul className="list-disc pl-6 text-zinc-400 space-y-2 mb-8">
              <li>Inquiry form submissions</li>
              <li>Job application details (via WhatsApp or Email)</li>
            </ul>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-blue-400">2. HOW WE USE YOUR INFORMATION</h2>
            <p className="text-zinc-400 mb-4">We use the collected information for the following purposes:</p>
            <ul className="list-disc pl-6 text-zinc-400 space-y-2 mb-8">
              <li>To respond to inquiries and provide quotations</li>
              <li>To process job applications</li>
              <li>To improve website functionality and user experience</li>
              <li>To communicate important updates or service-related information</li>
              <li>To comply with legal and regulatory requirements</li>
            </ul>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-blue-400">3. DATA SHARING & DISCLOSURE</h2>
            <p className="text-zinc-400 mb-4">We do not sell, rent, or trade your personal information. However, we may share information:</p>
            <ul className="list-disc pl-6 text-zinc-400 space-y-2 mb-8">
              <li>With internal team members for operational purposes</li>
              <li>With trusted service providers (hosting, email services)</li>
              <li>When required by law or government authorities</li>
            </ul>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-blue-400">4. DATA SECURITY</h2>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              We implement appropriate technical and organizational measures to protect your data against unauthorized access, misuse, or disclosure. However, no online platform can guarantee 100% security.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-blue-400">5. COOKIES & TRACKING</h2>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              Our website may use cookies to enhance user experience. Cookies help us understand user behavior and improve website performance. You can disable cookies in your browser settings.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-blue-400">6. THIRD-PARTY LINKS</h2>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites.
            </p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-blue-400">7. USER RIGHTS</h2>
            <p className="text-zinc-400 mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 text-zinc-400 space-y-2 mb-4">
              <li>Request access to your personal data</li>
              <li>Request correction or deletion of your data</li>
              <li>Withdraw consent (where applicable)</li>
            </ul>
            <p className="text-zinc-400 mb-8">To exercise these rights, please contact us.</p>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-blue-400">8. CONTACT INFORMATION</h2>
            <p className="text-zinc-400 mb-4">For any privacy-related concerns, please contact:</p>
            <div className="bg-black/30 p-6 rounded-xl border border-white/5 mb-8">
              <strong className="block text-white mb-2 text-lg">Shree Radhe Enterprise</strong>
              <p className="text-zinc-400 mb-2">Email: <a href="mailto:shreeradhent24@gmail.com" className="text-blue-400 hover:underline">shreeradhent24@gmail.com</a></p>
              <p className="text-zinc-400">Phone: <a href="tel:+917990760759" className="text-blue-400 hover:underline">+91 7990760759</a> / <a href="tel:+919978582761" className="text-blue-400 hover:underline">+91 9978582761</a></p>
            </div>

            <hr className="border-white/10 my-10" />

            <h2 className="text-2xl font-bold mb-6 text-blue-400">9. POLICY UPDATES</h2>
            <p className="text-zinc-400 leading-relaxed">
              We reserve the right to update this Privacy Policy at any time. Changes will be posted on this page with an updated revision date.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
