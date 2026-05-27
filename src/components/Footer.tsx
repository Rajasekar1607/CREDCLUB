// components/Footer.tsx
import { motion } from "framer-motion";
import {
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 px-6 md:px-20 border-t border-gray-800 bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-black mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              CREDCLUB
            </h2>
            <p className="text-gray-500 text-sm">
              Premium fintech experience for the financially responsible.
            </p>
          </motion.div>

          {[
            {
              title: "Company",
              links: ["About Us", "Careers", "Blog", "Press"],
            },
            {
              title: "Legal",
              links: ["Privacy Policy", "Terms of Service", "Security", "Complaints"],
            },
            {
              title: "Resources",
              links: ["Help Center", "Contact Us", "Community", "Developers"],
            },
          ].map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <h3 className="font-bold mb-4 text-white/80">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="flex gap-6 text-xl">
            {[FaInstagram, FaTwitter, FaYoutube, FaLinkedinIn, FaGithub].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.1, y: -3 }}
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
          <p className="text-gray-600 text-sm">
            &copy; {currentYear} CRED. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;