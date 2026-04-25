import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ShieldCheck, Bug, Zap, Phone, Target, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const PestInfo = () => {
    const faqs = [
        {
            q: "How fast can you respond to a breach in 19215?",
            a: "Our rapid-deploy units are stationed within the 19215 node, allowing for immediate arrival upon signal activation. We prioritize high-intensity infestations in Philadelphia residences."
        },
        {
            q: "What biological agents do you utilize for termination?",
            a: "We deploy industrial-grade, master-aligned termination agents specifically calibrated for German Cockroaches, Bed Bugs, and local Philadelphia rodent strains. Total eradication is our only protocol."
        },
        {
            q: "Are the termination protocols safe for the architectural envelope?",
            a: "Yes. Our biological containment procedures are surgically precise, ensuring 100% knockdown of pests while maintaining the structural stability of your 19215 residence."
        },
        {
            q: "Do you provide 24/7 infestation monitoring?",
            a: "Absolute. Our emergency dispatch hotline (323) 880-1224 is active 24/7/365 for any biological breach reported in the 19215 area."
        }
    ];

    return (
        <section id="infestation-faq" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-start">
                    <div className="space-y-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 text-red-600 font-black uppercase tracking-widest text-[10px] italic">
                            <Search className="w-4 h-4" />
                            19215 Intelligence Report
                        </div>
                        <h2 className="text-4xl md:text-7xl font-heading font-black text-slate-950 tracking-tighter leading-none italic uppercase">
                            Biological <br />
                            <span className="text-red-600">Breach FAQ</span>
                        </h2>
                        
                        <div className="space-y-8">
                            <div className="p-8 bg-white rounded-3xl shadow-xl border border-slate-100 group hover:border-red-600/30 transition-all">
                                <div className="flex items-start gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-950 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <Bug className="text-white w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-950 mb-3 uppercase italic leading-none">Species Termination</h3>
                                        <p className="text-slate-500 font-black italic uppercase text-xs leading-relaxed">Active clearing for Bed Bugs, German Roaches, Termites, and Rodentia across all Philadelphia 19215 zones.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 bg-white rounded-3xl shadow-xl border border-slate-100 group hover:border-red-600/30 transition-all">
                                <div className="flex items-start gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-red-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform text-white">
                                        <Target className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-950 mb-3 uppercase italic leading-none">Node Coverage</h3>
                                        <p className="text-slate-500 font-black italic uppercase text-xs leading-relaxed">Precise biological mapping for residential and commercial nodes within the 19215 architectural grid.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-10">
                            <img src="/1.png" alt="19215 Termination Ops" className="rounded-[3rem] shadow-2xl border-4 border-white grayscale hover:grayscale-0 transition-all duration-700 w-full" />
                        </div>
                    </div>

                    <div className="bg-white p-12 lg:p-20 rounded-[4rem] shadow-2xl border border-slate-100 relative">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-600/5 blur-[80px]" />
                        <Accordion type="single" collapsible className="w-full space-y-6">
                            {faqs.map((faq, index) => (
                                <AccordionItem key={index} value={`item-${index}`} className="border-none bg-slate-50 rounded-2xl overflow-hidden px-8 transition-all hover:bg-slate-100">
                                    <AccordionTrigger className="text-left font-black text-slate-950 hover:no-underline py-6 uppercase italic text-sm tracking-tight leading-none">
                                        {faq.q}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-slate-500 font-black italic uppercase text-xs leading-relaxed pb-6 tracking-wide">
                                        {faq.a}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                        
                        <div className="mt-16 pt-12 border-t border-slate-100 text-center">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 italic">Signal Critical Breach Now</p>
                            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white h-24 px-12 rounded-2xl text-2xl font-black shadow-2xl transition-all hover:scale-105 group border border-white/10 w-full uppercase tracking-tighter italic" asChild>
                                <a href="tel:3238801224" className="flex items-center justify-center gap-4">
                                    <Phone className="w-8 h-8 group-hover:rotate-12 transition-transform" />
                                    CALL 19215 DISPATCH
                                </a>
                            </Button>
                        </div>
                        
                        <div className="mt-12 grid grid-cols-2 gap-8">
                            <img src="/2.png" alt="19215 Biological Unit" className="rounded-2xl shadow-lg grayscale hover:grayscale-0 transition-all duration-500 h-40 w-full object-cover" />
                            <img src="/3.png" alt="19215 Security Protocol" className="rounded-2xl shadow-lg grayscale hover:grayscale-0 transition-all duration-500 h-40 w-full object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PestInfo;
