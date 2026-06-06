import { Button } from "@/components/ui/button";
import { Phone, Wrench, Zap, Target } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-950">
            <div className="absolute inset-0">
                <img
                    src="/4.png"
                    alt="Water Heater Repair Mecklenburg Background"
                    className="w-full h-full object-cover opacity-40 mix-blend-overlay scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/80 to-slate-950" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-5xl mx-auto text-center space-y-12">
                    <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-red-600/10 text-red-500 border border-red-500/20 backdrop-blur-md font-black tracking-[0.4em] text-[10px] leading-none italic">
                        <Zap className="w-4 h-4 fill-red-500" />
                        Active Dispatch: Mecklenburg County, NC
                    </div>

                    <div className="space-y-6">
                        <h1 className="text-5xl md:text-8xl lg:text-9xl font-heading font-black text-white leading-[0.85] tracking-tighter italic">
                            Water Heater <br />
                            <span className="text-red-600">Repair Mecklenburg</span>
                        </h1>
                        <p className="text-2xl md:text-4xl lg:text-5xl font-black italic tracking-tighter leading-none" style={{ color: '#FFD700' }}>
                            Expert Repair, Replacement & Installation
                        </p>
                    </div>

                    <p className="text-slate-400 text-lg md:text-2xl max-w-3xl mx-auto font-black italic leading-relaxed tracking-tight">
                        Deploying expert water heater technicians across Mecklenburg County. Restoring hot water to your home with precision repairs and same-day service 24/7.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-10">
                        <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white h-24 px-12 rounded-2xl text-2xl font-black shadow-[0_0_50px_rgba(220,38,38,0.4)] transition-all hover:scale-105 group border border-white/10 tracking-tighter italic" asChild>
                            <a href="tel:3238801224" className="flex items-center gap-4">
                                <Phone className="w-8 h-8 group-hover:rotate-12 transition-transform" />
                                Dispatch: (323) 880-1224
                            </a>
                        </Button>
                        <div className="flex flex-col items-center sm:items-start gap-2">
                            <div className="flex items-center gap-2 text-slate-500 font-black tracking-widest text-[10px] italic">
                                <Target className="w-4 h-4" />
                                Mecklenburg County Coverage
                            </div>
                            <p className="text-white font-black text-xl italic tracking-tighter leading-none">Same-Day Service Available</p>
                        </div>
                    </div>

                    <div className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50">
                        {[
                            { label: "Service Rate", value: "100%" },
                            { label: "Coverage", value: "Mecklenburg" },
                            { label: "Response", value: "Rapid" },
                            { label: "Availability", value: "24/7" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center group cursor-default">
                                <div className="text-3xl font-black text-white group-hover:text-red-600 transition-colors italic">{stat.value}</div>
                                <div className="text-[10px] font-black text-slate-500 tracking-widest mt-1 italic">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
