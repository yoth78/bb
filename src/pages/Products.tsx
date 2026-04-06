import { motion } from "framer-motion";
import { Zap, Activity, Microscope, Cpu, ShieldCheck, ChevronRight } from "lucide-react";
import { SectionHeader, PageHero } from "@/components/SiteComponents";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PRODUCTS = {
  iot: [
    { id: "light", name: "AddisLight", description: "Smart lighting controller with energy monitoring and cloud integration.", icon: Zap },
    { id: "cam", name: "AddisCam", description: "AI-powered security camera with local edge processing capabilities.", icon: Activity },
    { id: "lock", name: "AddisLock", description: "Fingerprint and RFID access control system for secure environments.", icon: ShieldCheck },
    { id: "water", name: "SmartWater", description: "Ultrasonic water meter with leak detection and mobile alerts.", icon: Activity },
    { id: "power", name: "GridSense", description: "Industrial-grade energy meter for factory floor monitoring.", icon: Zap },
    { id: "hub", name: "AddisHub", description: "Central gateway for all AddisThings IoT ecosystem devices.", icon: Cpu },
  ],
  medical: [
    { id: "hearing", name: "AddisHearing", description: "Low-cost, high-performance digital hearing aid for clear speech.", icon: Microscope },
    { id: "audiometer", name: "AddisAudio", description: "Portable audiometer for rural medical screening and diagnosis.", icon: Activity },
    { id: "vitals", name: "VitalConnect", description: "Continuous patient monitoring system for ward management.", icon: Microscope },
  ]
};

export const Products = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background"
    >
      <PageHero
        title="Innovating Hardware"
        subtitle="Our diverse ecosystem of smart devices designed for impact and efficiency."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/1aa4a9eb-601b-44fe-80a2-748a5521a20d/products-iot-ecosystem-0eaad221-1775507262636.webp"
      />

      <section className="py-24 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Product Ecosystem"
            subtitle="From industrial IoT to professional medical devices, we build for every sector."
          />

          <Tabs defaultValue="iot" className="w-full">
            <div className="flex justify-center mb-16">
              <TabsList className="grid grid-cols-2 w-full max-w-md h-16 p-1 bg-white/5 rounded-2xl border border-white/10">
                <TabsTrigger value="iot" className="rounded-xl font-bold text-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white">AddisThings (IoT)</TabsTrigger>
                <TabsTrigger value="medical" className="rounded-xl font-bold text-lg data-[state=active]:bg-green-600 data-[state=active]:text-white">Medical Devices</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="iot" className="space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-zinc-900 border border-white/5 rounded-3xl p-10 text-white flex flex-col justify-between overflow-hidden relative h-full min-h-[400px]">
                  <div className="relative z-10">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-6">Flagship Platform</Badge>
                    <h3 className="text-3xl font-black mb-6 text-blue-500">AddisThings™</h3>
                    <p className="text-xl text-gray-400 leading-relaxed mb-8">
                      A centralized ecosystem for monitoring and automation, designed to work reliably in Ethiopian infrastructure.
                    </p>
                  </div>
                  <Button variant="outline" className="relative z-10 border-green-500 text-green-500 hover:bg-green-500 hover:text-white w-full h-14 rounded-xl text-lg font-bold transition-all" asChild>
                    <Link to="/contact">Request Demo</Link>
                  </Button>
                  <div className="absolute -bottom-20 -right-20 opacity-10">
                    <Cpu className="w-80 h-80" />
                  </div>
                </div>

                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {PRODUCTS.iot.map((p, i) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Card className="h-full hover:shadow-2xl transition-all border-white/5 shadow-lg group cursor-pointer overflow-hidden bg-zinc-900/50 backdrop-blur-sm">
                        <CardHeader className="flex flex-row items-center gap-5 space-y-0 p-8">
                          <div className="p-4 bg-zinc-800 rounded-2xl group-hover:bg-blue-600 transition-colors border border-white/5">
                            <p.icon className="w-8 h-8 text-blue-500 group-hover:text-white transition-colors" />
                          </div>
                          <div>
                            <CardTitle className="text-2xl group-hover:text-blue-400 transition-colors text-foreground">{p.name}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent className="px-8 pb-8">
                          <p className="text-muted-foreground leading-relaxed">{p.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="medical">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {PRODUCTS.medical.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Card className="flex flex-col h-full border-white/5 shadow-2xl overflow-hidden group bg-zinc-900/50 backdrop-blur-sm">
                      <div className="h-64 bg-zinc-800 flex items-center justify-center relative overflow-hidden">
                         <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/1aa4a9eb-601b-44fe-80a2-748a5521a20d/products-medical-devices-ea29f2f9-1775507263115.webp" className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="" />
                         <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                      </div>
                      <CardHeader className="p-8">
                        <CardTitle className="text-2xl mb-4 text-green-500 group-hover:text-blue-400 transition-colors">{p.name}</CardTitle>
                        <CardDescription className="text-muted-foreground text-lg leading-relaxed">{p.description}</CardDescription>
                      </CardHeader>
                      <div className="mt-auto p-8 pt-0">
                         <Button variant="link" className="px-0 text-blue-500 text-lg font-bold p-0 h-auto hover:text-green-500" asChild>
                            <Link to="/contact">Specs <ChevronRight className="w-5 h-5" /></Link>
                         </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
               </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </motion.div>
  );
};