// App.tsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Security from "./components/Security";
import Footer from "./components/Footer";
import { Analytics } from "./components/Analytics";

const App = () => {
  return (
    <div className="bg-black text-white overflow-x-hidden relative">
      <Analytics />
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Testimonials />
      <Security />
      <Footer />
    </div>
  );
};

export default App;