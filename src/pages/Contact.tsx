import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Facebook, Linkedin, Twitter } from "lucide-react";
import { PageHero } from "@/components/SiteComponents";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! Your message has been sent to our engineering team.");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background"
    >
      <PageHero
        title="Get In Touch"
        subtitle="Let's discuss how we can build Ethiopia's hardware future together."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/1aa4a9eb-601b-44fe-80a2-748a5521a20d/contact-office-view-95ba239b-1775507263054.webp"
      />

      <section className="py-24 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info Side */}
            <div className="space-y-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">Our Office</h2>
                <p className="text-xl text-muted-foreground leading-relaxed mb-10">
                  Located in the heart of Addis Ababa, our lab is where the innovation happens.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: Mail, label: "Email Us", val: "hello@addistech.et", sub: "For project inquiries", color: "blue" },
                  { icon: Phone, label: "Call Us", val: "+251 911 22 33 44", sub: "Mon-Fri, 9am - 6pm", color: "green" },
                  { icon: MapPin, label: "Visit Us", val: "Bole, Addis Ababa", sub: "Next to Millennium Hall", color: "zinc" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                        item.color === 'blue' ? 'bg-blue-600 shadow-blue-500/20' : 
                        item.color === 'green' ? 'bg-green-600 shadow-green-500/20' : 
                        'bg-zinc-800 shadow-black/20'
                    }`}>
                      <item.icon className="text-white w-7 h-7" />
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold uppercase tracking-widest mb-1 ${
                          item.color === 'blue' ? 'text-blue-500' : 
                          item.color === 'green' ? 'text-green-500' : 
                          'text-gray-400'
                      }`}>{item.label}</h4>
                      <p className="text-2xl font-black text-foreground mb-1">{item.val}</p>
                      <p className="text-gray-500 font-medium">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-12 border-t border-white/10">
                 <h4 className="text-lg font-bold text-foreground mb-6">Follow Our Progress</h4>
                 <div className="flex gap-4">
                    {[Linkedin, Twitter, Facebook].map((Icon, idx) => (
                        <Button key={idx} variant="outline" size="icon" className="w-14 h-14 rounded-2xl border-white/10 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all bg-zinc-900/50">
                            <Icon className="w-6 h-6" />
                        </Button>
                    ))}
                 </div>
              </div>
            </div>

            {/* Form Side */}
            <div>
              <Card className="p-8 md:p-12 border-white/5 shadow-2xl rounded-[3rem] bg-zinc-900 relative overflow-hidden">
                <CardContent className="p-0 space-y-8 relative z-10">
                  <div className="space-y-2">
                    <h3 className="text-3xl font-black text-white">Send a Message</h3>
                    <p className="text-gray-400 font-medium">We'll get back to you within 24 hours.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-1">Full Name</label>
                        <Input placeholder="John Doe" className="h-14 rounded-xl border-white/10 bg-zinc-800 text-white focus:border-blue-500 transition-colors" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-1">Email Address</label>
                        <Input type="email" placeholder="john@example.com" className="h-14 rounded-xl border-white/10 bg-zinc-800 text-white focus:border-green-500 transition-colors" required />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-1">Subject</label>
                      <Input placeholder="PCB Design Project" className="h-14 rounded-xl border-white/10 bg-zinc-800 text-white focus:border-blue-500 transition-colors" required />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-1">Your Message</label>
                      <Textarea
                        placeholder="Tell us about your hardware project or requirements..."
                        className="min-h-[180px] rounded-2xl border-white/10 bg-zinc-800 text-white p-6 focus:border-blue-500 transition-colors"
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-blue-600 hover:bg-green-600 h-16 text-xl font-bold rounded-2xl shadow-xl shadow-blue-500/20 transition-all active:scale-[0.98] border-none">
                      Send Inquiry <Send className="ml-2 w-5 h-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};