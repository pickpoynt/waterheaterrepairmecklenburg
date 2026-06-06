import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Wrench, Phone, Target, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeaterInfo = () => {
    const faqs = [
        {
            q: "How quickly can you respond to a water heater failure in Mecklenburg?",
            a: "Our dispatch units cover all of Mecklenburg County and can respond rapidly to water heater failures. Same-day service is our standard across Charlotte and surrounding areas."
        },
        {
            q: "Do you repair both tank and tankless water heaters?",
            a: "Yes. Our licensed technicians are certified to repair, service, and replace both traditional tank water heaters and modern tankless systems from all major brands."
        },
        {
            q: "What are signs my water heater needs repair?",
            a: "Common warning signs include no hot water, rusty or discolored water, unusual noises such as popping or banging, water pooling around the unit, or a sudden spike in energy bills."
        },
        {
            q: "Is your service available 24/7 for emergencies?",
            a: "Absolutely. Our Mecklenburg County dispatch line at (323) 880-1224 is active 24/7/365 for urgent water heater failures and emergency repairs."
        }
    ];

    return (
        <section id="repair-faq" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-start">
                    <div className="space-y-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 text-red-600 font-black tracking-widest text-[10px] italic">
                            <Search className="w-4 h-4" />
                            Mecklenburg Repair Intelligence
                        </div>
                        <h2 className="text-4xl md:text-7xl font-heading font-black text-slate-950 tracking-tighter leading-none italic">
                            Water Heater <br />
                            <span className="text-red-600">Repair FAQ</span>
                        </h2>

                        <div className="space-y-8">
                            <div className="p-8 bg-white rounded-3xl shadow-xl border border-slate-100 group hover:border-red-600/30 transition-all">
                                <div className="flex items-start gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-950 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <Wrench className="text-white w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-950 mb-3 italic leading-none">Tank & Tankless Repair</h3>
                                        <p className="text-slate-500 font-black italic text-xs leading-relaxed">Expert repair for all water heater types across Mecklenburg County. Traditional and on-demand systems serviced.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 bg-white rounded-3xl shadow-xl border border-slate-100 group hover:border-red-600/30 transition-all">
                                <div className="flex items-start gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-red-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform text-white">
                                        <Target className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-950 mb-3 italic leading-none">Mecklenburg Coverage</h3>
                                        <p className="text-slate-500 font-black italic text-xs leading-relaxed">Serving Charlotte, Huntersville, Concord, Pineville, Matthews, and all surrounding Mecklenburg County communities.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-10">
                            <img src="/1.png" alt="Water Heater Repair Mecklenburg" className="rounded-[3rem] shadow-2xl border-4 border-white grayscale hover:grayscale-0 transition-all duration-700 w-full" />
                        </div>
                    </div>

                    <div className="bg-white p-12 lg:p-20 rounded-[4rem] shadow-2xl border border-slate-100 relative">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-600/5 blur-[80px]" />
                        <Accordion type="single" collapsible className="w-full space-y-6">
                            {faqs.map((faq, index) => (
                                <AccordionItem key={index} value={`item-${index}`} className="border-none bg-slate-50 rounded-2xl overflow-hidden px-8 transition-all hover:bg-slate-100">
                                    <AccordionTrigger className="text-left font-black text-slate-950 hover:no-underline py-6 italic text-sm tracking-tight leading-tight">
                                        {faq.q}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-slate-500 font-black italic text-xs leading-relaxed pb-6 tracking-wide">
                                        {faq.a}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>

                        <div className="mt-16 pt-12 border-t border-slate-100 text-center">
                            <p className="text-[10px] font-black text-slate-400 tracking-[0.3em] mb-8 italic">Call Our Mecklenburg Dispatch Now</p>
                            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white h-24 px-12 rounded-2xl text-2xl font-black shadow-2xl transition-all hover:scale-105 group border border-white/10 w-full tracking-tighter italic" asChild>
                                <a href="tel:3238801224" className="flex items-center justify-center gap-4">
                                    <Phone className="w-8 h-8 group-hover:rotate-12 transition-transform" />
                                    Call Mecklenburg Dispatch
                                </a>
                            </Button>
                        </div>

                        <div className="mt-12 grid grid-cols-2 gap-8">
                            <img src="/2.png" alt="Water Heater Technician Mecklenburg" className="rounded-2xl shadow-lg grayscale hover:grayscale-0 transition-all duration-500 h-40 w-full object-cover" />
                            <img src="/3.png" alt="Water Heater Service Mecklenburg" className="rounded-2xl shadow-lg grayscale hover:grayscale-0 transition-all duration-500 h-40 w-full object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeaterInfo;
