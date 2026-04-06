import { motion } from "framer-motion";
import { Cpu, Zap, Layers, ChevronRight, CheckCircle2 } from "lucide-react";
import { SectionHeader, PageHero } from "@/components/SiteComponents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const SERVICES = [
  {
    id: "design",
    title: "PCB Design & Prototyping",
    description: "Multi-layer PCB design, schematic capture, and rapid hardware prototyping using industry-leading tools.",
    details: ["Altium & KiCad Experts", "Signal Integrity Analysis", "BOM Optimization", "High-Density Interconnects"],
    icon: Cpu,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1aa4a9eb-601b-44fe-80a2-748a5521a20d/services-pcb-design-24f803c2-1775507263985.webp",
    cta: "Start a Design",
    color: "blue"
  },
  {
    id: "fabrication",
    title: "Fabrication Support",
    description: "We handle the entire Gerber generation and DFM review process to ensure smooth manufacturing.",
    details: ["Gerber File Generation", "Design for Manufacturing", "Stackup Planning", "Component Sourcing"],
    icon: Zap,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1aa4a9eb-601b-44fe-80a2-748a5521a20d/services-assembly-line-f521644f-1775507263235.webp",
    cta: "Get Fab Support",
    color: "green"
  },
  {
    id: "assembly",
    title: "Integrated Assembly",
    description: "End-to-end electronic assembly, from SMT components to complete system-level integration and box builds.",
    details: ["SMT & THT Assembly", "Functional Unit Testing", "Firmware Flashing", "Enclosure Integration"],
    icon: Layers,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1aa4a9eb-601b-44fe-80a2-748a5521a20d/home-hero-bg-6128a407-1775507264220.webp",
    cta: "Request Assembly",
    color: "blue"
  }
];

export const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background"
    >
      <PageHero
        title="Our Expertise"
        subtitle="End-to-end hardware engineering services from initial concept to mass production."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/1aa4a9eb-601b-44fe-80a2-748a5521a20d/services-pcb-design-24f803c2-1775507263985.webp"
      />

      <section className="py-24 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Core Services"
            subtitle="We provide a comprehensive range of hardware engineering services designed for reliability and scalability."
          />

          <div className="grid grid-cols-1 gap-20">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 w-full">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl group border border-white/10">
                    <img src={service.image} alt={service.title} className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  </div>
                </div>

                <div className="flex-1 space-y-8">
                  <Badge className={`border-none px-4 py-1 text-sm font-bold ${
                    service.color === 'blue' ? 'bg-blue-500/20 text-blue-400' : 
                    'bg-green-500/20 text-green-400'
                  }`}>
                    Service 0{index + 1}
                  </Badge>
                  <h3 className="text-4xl md:text-5xl font-black text-foreground">{service.title}</h3>
                  <p className="text-xl text-muted-foreground leading-relaxed">{service.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.details.map((detail) => (
                      <div key={detail} className="flex items-center gap-3">
                        <CheckCircle2 className={`w-6 h-6 shrink-0 ${
                            service.color === 'blue' ? 'text-blue-500' : 'text-green-500'
                        }`} />
                        <span className="text-gray-300 font-medium">{detail}</span>
                      </div>
                    ))}
                  </div>

                  <Button size="lg" className={`h-16 px-10 text-xl font-bold rounded-2xl border-none ${
                    service.color === 'blue' ? 'bg-blue-600 hover:bg-green-600' : 
                    'bg-green-600 hover:bg-blue-600'
                  }`} asChild>
                    <Link to="/contact">{service.cta} <ChevronRight className="ml-2 w-5 h-5" /></Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};