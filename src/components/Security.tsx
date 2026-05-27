// components/Security.tsx
import { motion } from "framer-motion";
import { Shield, Lock, Fingerprint, Eye, Database, CreditCard } from "lucide-react";

const securityFeatures = [
  { icon: Shield, title: "Bank-Grade Encryption", desc: "256-bit SSL encryption for all transactions" },
  { icon: Lock, title: "Secure Payments", desc: "PCI DSS compliant payment gateway" },
  { icon: Fingerprint, title: "Biometric Auth", desc: "Face ID & Fingerprint login support" },
  { icon: Eye, title: "Privacy Protection", desc: "Your data never shared with third parties" },
  { icon: Database, title: "Secure Storage", desc: "AES-256 encrypted data at rest" },
  { icon: CreditCard, title: "Tokenization", desc: "Card details securely tokenized" },
];

const Security = () => {
  return (
    <section id="security" className="py-32 px-6 md:px-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <Shield size={16} className="text-green-400" />
            <span className="text-sm font-medium">Security First</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            bank-grade security
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Your financial data is protected with multiple layers of enterprise-grade security.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.01 }}
          className="glass-card rounded-3xl p-8 md:p-12 border border-white/10"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {securityFeatures.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <item.icon size={24} className="text-green-400" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              {["PCI DSS", "ISO 27001", "SOC 2"].map((badge, i) => (
                <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono">
                  {badge}
                </span>
              ))}
            </div>
            <p className="text-gray-500 text-sm">Protected by industry-leading security standards</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Security;