import { motion } from "framer-motion";
import { ChevronRight, Cpu, Layers, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background"
    >
      {/* Hero */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="images/home.jpg"
            className="w-full h-full object-cover scale-105"
            alt="Engineering Ethiopia"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-6 bg-green-500/20 text-green-400 border-green-500/30 px-4 py-2 text-sm backdrop-blur-md">
                Pioneering Deep Tech in Ethiopia
              </Badge>
              <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1]">
                Engineering <br /> <span className="text-blue-500">The Future</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
                We design, prototype, and assemble intelligent hardware systems locally — built by Ethiopian engineers for global standards.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Button size="lg" className="bg-blue-600 hover:bg-green-600 h-16 px-10 text-xl font-bold rounded-2xl shadow-2xl shadow-blue-500/20 transition-colors border-none" asChild>
                  <Link to="/services">Our Expertise <ChevronRight className="ml-2 w-6 h-6" /></Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 h-16 px-10 text-xl font-bold rounded-2xl backdrop-blur-sm" asChild>
                  <Link to="/products">Explore Products</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="py-32 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl text-left">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">Expertise at the Core</h2>
              <p className="text-xl text-muted-foreground">From schematic capture to full-scale assembly, we provide end-to-end hardware solutions.</p>
            </div>
            <Button variant="ghost" className="text-blue-500 font-bold text-lg hover:text-green-500 transition-colors" asChild>
              <Link to="/services">View All Services <ChevronRight className="ml-1" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "PCB Design", icon: Cpu, desc: "Production-ready multilayer layouts and schematic capture." },
              { title: "Fabrication", icon: Layers, desc: "Global-standard Gerber preparation and DFM reviews." },
              { title: "Assembly", icon: Zap, desc: "Integrated system assembly and functional testing." },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-8 border-white/5 shadow-2xl hover:border-blue-500/50 transition-all h-full bg-zinc-900/50 group cursor-pointer backdrop-blur-sm">
                  <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 transition-colors border border-white/5">
                    <s.icon className="w-8 h-8 text-green-500 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors text-foreground">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    
       {/* CTA */}
       <section className="py-32 bg-background text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black mb-8 text-foreground">Ready to Build Local?</h2>
          <p className="text-xl text-muted-foreground mb-12">Join the revolution of Ethiopian-made deep tech. Let's discuss your next project.</p>
          <Button size="lg" className="bg-green-600 hover:bg-blue-600 h-16 px-12 text-xl font-bold rounded-2xl shadow-xl shadow-green-500/20 transition-all border-none" asChild>
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </motion.div>
  );
};