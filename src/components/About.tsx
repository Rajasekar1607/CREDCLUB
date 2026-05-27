// components/About.tsx
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Crown, Gem, Sparkles } from "lucide-react";
import Card from "../assets/Card.png";

const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <section id="about" ref={ref} className="py-32 px-6 md:px-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-transparent to-blue-900/10" />

      <motion.div style={{ opacity }} className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <Crown size={16} className="text-yellow-500" />
              <span className="text-sm font-medium">Exclusive Membership</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              members-only.
              <br />
              <span className="gradient-text">exclusive.</span>
            </h2>

            <p className="text-gray-400 leading-relaxed text-lg mb-8">
              CRED is a curated community where financially responsible individuals unlock premium experiences, 
              unmatched cashback, and complete financial control. Every member is verified for creditworthiness.
            </p>

            <div className="space-y-4">
              {[
                { icon: Gem, text: "Premium Experiences & Events" },
                { icon: Sparkles, text: "Exclusive Cashback Offers" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="flex items-center gap-3"
                >
                  <item.icon size={20} className="text-white/60" />
                  <span className="text-gray-300">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-3xl blur-2xl" />
            <img
              src={Card}
              alt="Premium Credit Card"
              className="relative rounded-3xl shadow-2xl border border-white/10"
            /><br></br><br></br>
            <div className="absolute -bottom-6 -right-6 glass-card rounded-2xl p-4 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Crown size={20} className="text-green-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Trusted by</p>
                  <p className="text-xl font-bold">10M+ Members</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;