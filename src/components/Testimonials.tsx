// components/Testimonials.tsx
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, Users, Download, Award } from "lucide-react";

const Counter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 px-6 md:px-20 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            loved by members
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Join millions of financially responsible individuals who trust CRED.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Star, value: 4.8, suffix: "★", label: "App Store Rating", color: "from-yellow-500/20 to-orange-500/20" },
            { icon: Download, value: 50, suffix: "M+", label: "Downloads", color: "from-blue-500/20 to-cyan-500/20" },
            { icon: Users, value: 10, suffix: "M+", label: "Trusted Members", color: "from-green-500/20 to-emerald-500/20" },
            { icon: Award, value: 100, suffix: "%", label: "Secure Payments", color: "from-purple-500/20 to-pink-500/20" },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className={`glass-card rounded-3xl p-8 text-center bg-gradient-to-br ${item.color}`}
            >
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                <item.icon size={28} className="text-white/80" />
              </div>
              <h3 className="text-5xl font-black mb-2">
                {typeof item.value === "number" && item.suffix === "★" ? (
                  <Counter target={item.value * 10} suffix="★" />
                ) : (
                  <Counter target={item.value} suffix={item.suffix} />
                )}
              </h3>
              <p className="text-gray-400">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {[
            { name: "Rahul Sharma", text: "CRED has completely changed how I manage my credit cards. The rewards are incredible!", rating: 5 },
            { name: "Priya Patel", text: "Best platform for bill payments. Fast, secure, and the cashback is amazing.", rating: 5 },
            { name: "Amit Kumar", text: "The member experiences are world-class. Truly a premium fintech product.", rating: 5 },
          ].map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 border border-white/10"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-gray-300 mb-4">"{testimonial.text}"</p>
              <p className="font-semibold">{testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;