import { Button } from "@/components/ui/button";
import { Phone, Wrench, Zap, Target } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-slate-950">
            {/* Ambient Background Glows */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600/10 blur-[150px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-slate-900/50 blur-[100px] rounded-full" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    {/* Left Column: Content */}
                    <div className="lg:col-span-7 space-y-8 text-left">
                        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-red-600/10 text-red-500 border border-red-500/20 backdrop-blur-md font-black tracking-[0.4em] text-[10px] leading-none italic">
                            <Zap className="w-4 h-4 fill-red-500" />
                            Active Dispatch: Mecklenburg County, NC
                        </div>

                        <div className="space-y-6">
                            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black text-white leading-[1.0] tracking-tighter italic">
                                Water Heater <br />
                                <span className="text-red-600">Repair Mecklenburg</span>
                            </h1>
                            <p className="text-xl sm:text-3xl font-black italic tracking-tighter leading-none" style={{ color: '#FFD700' }}>
                                Expert Repair, Replacement & Installation
                            </p>
                        </div>

                        <p className="text-slate-400 text-base sm:text-lg max-w-xl font-black italic leading-relaxed tracking-tight">
                            Deploying expert water heater technicians across Mecklenburg County. Restoring hot water to your home with precision repairs and same-day service 24/7.
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 pt-6">
                            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white h-20 px-10 rounded-2xl text-xl font-black shadow-[0_0_50px_rgba(220,38,38,0.4)] transition-all hover:scale-105 group border border-white/10 tracking-tighter italic" asChild>
                                <a href="tel:3238801224" className="flex items-center justify-center gap-4">
                                    <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                                    Dispatch: (323) 880-1224
                                </a>
                            </Button>
                            <div className="flex flex-col items-start gap-1">
                                <div className="flex items-center gap-2 text-slate-500 font-black tracking-widest text-[10px] italic">
                                    <Target className="w-4 h-4" />
                                    Mecklenburg County Coverage
                                </div>
                                <p className="text-white font-black text-base italic tracking-tighter leading-none">Same-Day Service Available</p>
                            </div>
                        </div>

                        <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 opacity-60">
                            {[
                                { label: "Service Rate", value: "100%" },
                                { label: "Coverage", value: "Mecklenburg" },
                                { label: "Response", value: "Rapid" },
                                { label: "Availability", value: "24/7" }
                            ].map((stat, i) => (
                                <div key={i} className="text-left group cursor-default">
                                    <div className="text-2xl font-black text-white group-hover:text-red-600 transition-colors italic">{stat.value}</div>
                                    <div className="text-[10px] font-black text-slate-500 tracking-widest mt-1 italic">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Premium Hero Image */}
                    <div className="lg:col-span-5 relative">
                        <div className="relative mx-auto max-w-md lg:max-w-none group">
                            {/* Decorative frames & effects */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-red-600 to-amber-500 rounded-[3rem] blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-700" />
                            <div className="relative rounded-[3rem] overflow-hidden border-4 border-white/10 shadow-2xl bg-slate-900 aspect-square lg:aspect-auto lg:h-[500px]">
                                <img
                                    src="/water-heater-repair-hero.png"
                                    alt="Water Heater Repair Mecklenburg Specialist"
                                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                                
                                {/* Overlay badge */}
                                <div className="absolute bottom-8 left-8 right-8 bg-slate-950/90 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex items-center justify-between">
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase italic">Charlotte Dispatch</p>
                                        <p className="text-white font-black text-lg italic tracking-tight leading-none mt-1">24/7 Support Line</p>
                                    </div>
                                    <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center text-white">
                                        <Wrench className="w-6 h-6 animate-pulse" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
