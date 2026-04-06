import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Cpu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

// --- Navbar Component ---
export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || !isHomePage ? "bg-black/90 backdrop-blur-md shadow-lg border-b border-white/10 py-3" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 border border-white/10">
              <Cpu className="text-blue-500 w-6 h-6" />
            </div>
            <span className={`text-xl font-bold transition-colors text-white`}>AddisTech</span>
          </Link>

          <div className="hidden md:flex space-x-8 items-center">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-semibold transition-all hover:scale-105 ${
                  isActive(item.href)
                    ? "text-blue-500"
                    : "text-gray-300 hover:text-green-400"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Button size="sm" className="bg-blue-600 hover:bg-green-600 text-white font-semibold rounded-full px-6 transition-colors border-none" asChild>
              <Link to="/contact">Get Started</Link>
            </Button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 bg-black z-[60] flex flex-col p-8 md:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-zinc-900 border border-white/10 rounded-lg flex items-center justify-center">
                  <Cpu className="text-blue-500 w-6 h-6" />
                </div>
                <span className="text-xl font-bold text-white">AddisTech</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white">
                <X size={28} />
              </button>
            </div>
            <div className="flex flex-col space-y-8">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-2xl font-bold transition-colors ${isActive(item.href) ? "text-blue-500" : "text-gray-300 hover:text-green-500"}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="mt-auto">
               <Button size="lg" className="w-full bg-blue-600 hover:bg-green-600 text-white font-bold h-16 rounded-2xl border-none" asChild onClick={() => setIsOpen(false)}>
                <Link to="/contact">Start a Project</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Footer Component ---
export const Footer = () => {
  return (
    <footer className="bg-black text-white py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Cpu className="text-green-500 w-10 h-10" />
              <span className="text-2xl font-bold">AddisTech</span>
            </div>
            <p className="text-gray-400 text-lg max-w-sm mb-8">
              Engineering Ethiopia's smart future through local innovation in PCB design, embedded systems, and IoT solutions.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-blue-400">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/" className="hover:text-green-500 transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-green-500 transition-colors">Services</Link></li>
              <li><Link to="/products" className="hover:text-green-500 transition-colors">Products</Link></li>
              <li><Link to="/about" className="hover:text-green-500 transition-colors">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-blue-400">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li>Bole, Addis Ababa, Ethiopia</li>
              <li>hello@addistech.et</li>
              <li>+251 911 22 33 44</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 Addis Tech Group. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-green-500 transition-colors">LinkedIn</a>
            <a href="#" className="text-gray-500 hover:text-green-500 transition-colors">Twitter</a>
            <a href="#" className="text-gray-500 hover:text-green-500 transition-colors">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Layout Wrapper ---
export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-green-500/30 selection:text-green-200 bg-background text-foreground">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

// --- Section Header ---
export const SectionHeader = ({ title, subtitle, light = false }: { title: string, subtitle: string, light?: boolean }) => (
  <div className="text-center mb-20">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-4xl md:text-5xl font-black mb-6 ${light ? "text-white" : "text-foreground"}`}
    >
      {title}
    </motion.h2>
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={`max-w-2xl mx-auto text-lg ${light ? "text-blue-100" : "text-muted-foreground"}`}
    >
      {subtitle}
    </motion.p>
  </div>
);

// --- Page Hero ---
export const PageHero = ({ title, subtitle, image }: { title: string, subtitle: string, image: string }) => (
  <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={image} className="w-full h-full object-cover" alt={title} />
      <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]" />
    </div>
    <div className="relative z-10 text-center text-white px-4 max-w-4xl">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-black mb-6"
      >
        {title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-xl md:text-2xl text-green-400"
      >
        {subtitle}
      </motion.p>
    </div>
  </section>
);