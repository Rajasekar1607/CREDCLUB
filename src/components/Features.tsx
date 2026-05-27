// components/Features.tsx
import { motion } from "framer-motion";
import {
  FaCreditCard,
  FaGift,
  FaWallet,
  FaCoins,
  FaChartLine,
  FaPercentage,
  FaShieldAlt,
  FaRocket,
} from "react-icons/fa";

const features = [
  {
    icon: <FaCreditCard />,
    title: "Bill Payments",
    desc: "Pay credit card bills instantly with zero hassle.",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: <FaGift />,
    title: "Premium Rewards",
    desc: "Earn cashback and rewards on every payment.",
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    icon: <FaWallet />,
    title: "UPI Payments",
    desc: "Fast, secure, and seamless UPI transactions.",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    icon: <FaCoins />,
    title: "CRED Coins",
    desc: "Unlock exclusive member benefits and experiences.",
    color: "from-yellow-500/20 to-orange-500/20",
  },
  {
    icon: <FaChartLine />,
    title: "Credit Score",
    desc: "Track and improve your credit score for free.",
    color: "from-indigo-500/20 to-blue-500/20",
  },
  {
    icon: <FaPercentage />,
    title: "Best Offers",
    desc: "Get curated deals from top brands.",
    color: "from-red-500/20 to-rose-500/20",
  },
  {
    icon: <FaShieldAlt />,
    title: "Bank-Grade Security",
    desc: "Your data is encrypted and protected.",
    color: "from-slate-500/20 to-gray-500/20",
  },
  {
    icon: <FaRocket />,
    title: "Instant Settlement",
    desc: "Payments settled instantly, 24/7.",
    color: "from-teal-500/20 to-cyan-500/20",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-32 px-6 md:px-20 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            powerful features
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Everything you need to manage your finances with style and security.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`glass-card rounded-2xl p-6 border border-white/10 transition-all duration-300 hover:border-white/20 hover:shadow-2xl bg-gradient-to-br ${item.color}`}
            >
              <div className="text-4xl mb-4 text-white/80">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;