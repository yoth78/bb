import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Layout } from "@/components/SiteComponents";
import { Home } from "@/pages/Home";
import { Services } from "@/pages/Services";
import { Products } from "@/pages/Products";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Toaster } from "@/components/ui/sonner";
import { useEffect } from "react";
import "./theme.css"; // Import the custom theme to override defaults

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  // Ensure dark mode is applied globally
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </Layout>
      <Toaster position="top-right" expand={false} richColors />
    </Router>
  );
}

export default App;