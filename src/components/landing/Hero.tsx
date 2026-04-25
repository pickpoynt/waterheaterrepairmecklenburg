import { ShieldCheck, Phone, ArrowRight, Zap, Bug, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  title?: string;
  subtitle?: string;
  phone?: string;
  image?: string;
}

const Hero = ({ 
  title = "Pest Control 19115", 
  subtitle = "High-Intensity Biological Security. Restoring Infestation Defense Stability 24/7.", 
  phone = "(323) 880-1224", 
  image = "/4.png" 
}: HeroProps) => {
  const features = [
    { icon: <Bug className="w-5 h-5 text-red-500" />, text: "Pest Termination Nodes" },
    { icon: <Target className="w-5 h-5 text-red-500" />, text: "Systemic Defense Barrier" },
    { icon: <Zap className="w-5 h-5 text-red-500" />, text: "Immediate Eradication" }
  ];

  return (
    <section id="hero" className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden bg-slate-950">
      {/* Hero background with Image 4 */}
      <div className="absolute inset-0">
        <img src={image} alt={title} className="w-full h-full object-cover animate-slow-zoom hover:scale-105 transition-transform duration-[10s]" />
        {/* Adjusted Background Overlay for visibility */}
        <div className="absolute inset-0 bg-slate-950/60 opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-transparent lg:w-3/4 opacity-90" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl space-y-12">
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md animate-fade-in text-white/90 shadow-2xl leading-none italic">
            <ShieldCheck className="w-5 h-5 text-red-600 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-[0.3em]">Philadelphia PA 19115 Dispatch Node Activated</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-heading font-black text-white mb-8 leading-[1.0] tracking-tighter animate-title-slide uppercase">
             Expert Pest <br />
            <span className="text-[#FFD700] drop-shadow-[0_0_20px_rgba(255,215,0,0.5)] tracking-tighter italic">Control 19115</span>
          </h1>
          
          <p className="text-xl md:text-3xl text-slate-200 mb-12 leading-relaxed max-w-2xl font-black italic animate-fade-in-up drop-shadow-md border-l-4 border-red-600 pl-6 tracking-tighter">
            Our Philadelphia technicians provide master-aligned biological clearing for immediate residential stability. Rapid infestation termination deployed across all 19115 zones.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-8 py-10 animate-fade-in-up delay-200">
            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white h-24 px-16 rounded-[2rem] text-3xl font-black shadow-[0_0_50px_rgba(220,38,38,0.3)] transition-all hover:scale-105 tracking-tighter group border border-white/10 w-full sm:w-auto" asChild>
                <a href={`tel:${phone}`} className="flex items-center gap-4">
                  <Phone className="w-8 h-8 group-hover:rotate-12 transition-transform animate-pulse" />
                  {phone}
                </a>
            </Button>
            <div className="flex flex-col items-center sm:items-start select-none">
              <p className="text-slate-500 font-black tracking-[0.2em] text-xs mb-3 flex items-center gap-2 leading-none italic">
                <ShieldCheck className="w-4 h-4" />
                Security Protocol Ready
              </p>
              <p className="text-white text-xl font-black italic tracking-tighter leading-none underline decoration-red-600/50 underline-offset-8">24/7 Biological Command</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-12 border-t border-white/5 animate-fade-in-up delay-300">
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-default">
                <div className="w-12 h-12 rounded-[1rem] bg-white/5 flex items-center justify-center p-2 group-hover:bg-red-600/20 transition-all border border-white/10 group-hover:scale-110">
                  {feature.icon}
                </div>
                <span className="text-sm font-black text-slate-200 tracking-widest leading-none italic">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
