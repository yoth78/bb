import { motion } from "framer-motion";
import { GraduationCap, Target, Award } from "lucide-react";
import { SectionHeader, PageHero } from "@/components/SiteComponents";
import { Badge } from "@/components/ui/badge";

const TIMELINE = [
  { year: "2020", event: "Addis Tech Group founded with a vision for local deep-tech innovation." },
  { year: "2021", event: "Completed first industrial PCB design for Sabean Water Meters." },
  { year: "2022", event: "Launched AddisThings IoT platform and expanded medical tech division." },
  { year: "2023", event: "Established Addis Training academy for embedded systems." },
  { year: "2024", event: "Scaling production facilities to meet regional demand in East Africa." },
];

export const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background"
    >
      <PageHero
        title="Who We Are"
        subtitle="Moving Ethiopia from technology hardware consumers to technology innovators."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/1aa4a9eb-601b-44fe-80a2-748a5521a20d/about-team-collaboration-9b14c87a-1775507261921.webp"
      />

      {/* Mission/Vision */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <Badge className="bg-blue-500/20 text-blue-400 border-none px-4 py-1 text-sm font-bold">Our Foundation</Badge>
              <h2 className="text-4xl md:text-5xl font-black text-foreground leading-tight">
                Driving the <span className="text-green-500">Hardware Revolution</span> in East Africa.
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Addis Tech Group is a deep-tech company based in Addis Ababa, focused on PCB design, embedded firmware, and IoT systems.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-8">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-zinc-900 border border-white/5 rounded-xl flex items-center justify-center">
                    <Target className="text-blue-500 w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold uppercase tracking-wider text-foreground">Our Mission</h4>
                  <p className="text-muted-foreground">To strengthen Ethiopia's hardware innovation ecosystem through local engineering excellence.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-zinc-900 border border-white/5 rounded-xl flex items-center justify-center">
                    <Award className="text-green-500 w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold uppercase tracking-wider text-foreground">Our Vision</h4>
                  <p className="text-muted-foreground">To become the leading African hardware and IoT engineering firm by 2030.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl border border-white/10">
                 <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/1aa4a9eb-601b-44fe-80a2-748a5521a20d/about-team-collaboration-9b14c87a-1775507261921.webp" className="w-full h-full object-cover" alt="Team collaborating" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-green-500 rounded-full mix-blend-screen opacity-10 blur-3xl" />
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-500 rounded-full mix-blend-screen opacity-10 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-32 bg-zinc-900/30 overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Journey"
            subtitle="The milestones that shaped Addis Tech Group."
          />

          <div className="relative mt-20">
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-white/10 hidden md:block" />
            <div className="space-y-24">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row items-center ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  <div className="flex-1 w-full md:w-1/2 px-8">
                    <div className={`p-10 bg-zinc-900/50 border border-white/5 rounded-[2rem] shadow-2xl relative ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                      <span className={`text-5xl font-black mb-6 block ${i % 2 === 0 ? "text-blue-500" : "text-green-500"}`}>{item.year}</span>
                      <p className="text-xl text-gray-300 font-medium leading-relaxed">{item.event}</p>
                    </div>
                  </div>
                  <div className={`relative z-10 w-16 h-16 border-[8px] border-zinc-900 rounded-full shadow-xl flex items-center justify-center shrink-0 my-8 md:my-0 ${i % 2 === 0 ? "bg-blue-600" : "bg-green-600"}`}>
                    <div className="w-3 h-3 bg-white rounded-full" />
                  </div>
                  <div className="flex-1 hidden md:block px-8" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Training Academy */}
      <section className="py-32 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <GraduationCap className="w-24 h-24 text-green-500 mx-auto mb-8" />
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Addis Training Academy</h2>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-3xl mx-auto">
              We bridge the gap between academic theory and industry reality. Our intensive ESP32 and PCB design cohorts have trained hundreds of local engineers.
            </p>
            <button className="bg-blue-600 text-white hover:bg-green-600 h-16 px-12 text-xl font-bold rounded-2xl shadow-2xl transition-all hover:scale-105 active:scale-95 border-none cursor-pointer">
                Apply for Training
            </button>
        </div>
      </section>
    </motion.div>
  );
};