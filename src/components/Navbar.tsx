// components/Navbar.tsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Features", "Security", "Testimonials", "Careers"];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed w-full z-50 px-6 md:px-12 py-4 flex justify-between items-center transition-all duration-300 ${
          isScrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/10" : "bg-black/30 backdrop-blur-md"
        }`}
      >
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="text-2xl md:text-3xl font-black tracking-wider bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
        >
          CREDCLUB
        </motion.h1>

        <div className="hidden md:flex gap-10 text-sm font-medium">
          {navLinks.map((link, index) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-gray-300 hover:text-white transition-colors duration-200"
            >
              {link}
            </motion.a>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="neo-btn hidden md:block px-6 py-2 rounded-xl text-sm font-semibold"
        >
          Download App
        </motion.button>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white z-50"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ x: isMobileMenuOpen ? 0 : "100%" }}
        transition={{ type: "spring", damping: 20 }}
        className="fixed top-0 right-0 h-full w-64 bg-black/95 backdrop-blur-xl z-40 p-6 pt-24 border-l border-white/10 md:hidden"
      >
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-300 hover:text-white transition-colors text-lg"
            >
              {link}
            </a>
          ))}
          <button className="neo-btn px-6 py-2 rounded-xl font-semibold mt-4">Download App</button>
        </div>
      </motion.div>
    </>
  );
};

export default Navbar;