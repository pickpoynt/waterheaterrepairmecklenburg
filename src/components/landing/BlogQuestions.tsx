import { ShieldCheck, Wrench, Zap, Search, Activity } from "lucide-react";

const blogQuestions = [
    {
        q: "Why is my water heater making a rumbling noise in Mecklenburg?",
        a: "Rumbling or popping sounds are typically caused by sediment buildup on the heating element. In Mecklenburg's hard water zones, this accelerates wear and reduces efficiency."
    },
    {
        q: "How long does a water heater last in Charlotte, NC?",
        a: "Traditional tank water heaters typically last 8–12 years. Tankless systems can last 15–20 years with proper maintenance. Mecklenburg's mineral-rich water can shorten that lifespan."
    },
    {
        q: "Should I repair or replace my water heater?",
        a: "If your unit is under 8 years old and the repair cost is under half the replacement cost, repair is usually the right choice. Our Mecklenburg technicians can give you an honest assessment."
    },
    {
        q: "What causes water heater leaks?",
        a: "Common causes include a faulty pressure relief valve, corroded tank walls, or loose drain valves. Leaks near the bottom often signal imminent tank failure and require prompt attention."
    },
    {
        q: "Can sediment buildup be flushed from my tank in Mecklenburg?",
        a: "Yes. Flushing your tank annually removes mineral deposits, extends tank life, and restores heating efficiency — especially important in the Charlotte and Mecklenburg area water supply zones."
    },
    {
        q: "What size water heater do I need for my Mecklenburg home?",
        a: "For a household of 1–2 people, a 30–40 gallon tank is standard. Families of 3–4 typically need 50 gallons. Larger homes may benefit from a tankless system for unlimited hot water."
    },
    {
        q: "Is a tankless water heater worth it for Mecklenburg homes?",
        a: "Tankless water heaters provide on-demand hot water and can reduce energy consumption by 20–30%. They're especially effective in Charlotte's climate and are ideal for growing families."
    },
    {
        q: "What should I do if I have no hot water?",
        a: "Check your thermostat setting and circuit breaker first. If those appear normal, the heating element or gas burner may have failed. Call (323) 880-1224 for immediate Mecklenburg dispatch."
    },
    {
        q: "How do I know if my anode rod needs replacing?",
        a: "If your hot water has a sulfur or rotten egg odor, it often signals a depleted anode rod. This sacrificial component protects your tank from corrosion and should be inspected annually."
    },
    {
        q: "Does hard water affect water heaters in Mecklenburg County?",
        a: "Yes. Charlotte's water supply contains minerals that form scale on heating elements and tank walls, reducing efficiency and lifespan. Regular maintenance and water softeners help significantly."
    },
    {
        q: "What are the benefits of a water heater expansion tank?",
        a: "Expansion tanks absorb pressure fluctuations caused by thermal expansion, protecting your pipes, fixtures, and water heater from damage. Many Mecklenburg plumbing codes now require them."
    },
    {
        q: "How can I extend the life of my water heater in Charlotte?",
        a: "Annual flushing, anode rod inspection, temperature setting at 120°F, and prompt repairs of minor issues are the best ways to maximize the lifespan of your Mecklenburg water heater."
    }
];

const BlogQuestions = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-20 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-500 font-black tracking-widest text-[10px] italic">
                        <Activity className="w-4 h-4" />
                        Mecklenburg Water Heater Knowledge Base
                    </div>
                    <h2 className="text-4xl md:text-7xl font-heading font-black text-slate-950 tracking-tighter leading-none italic">
                        Expert <br />
                        <span className="text-red-600">Repair Insights</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogQuestions.map((item, index) => (
                        <div key={index} className="group bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:border-red-600/30 transition-all duration-500 hover:shadow-2xl hover:shadow-red-900/10 hover:-translate-y-2 flex flex-col h-full shadow-xl">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-lg group-hover:bg-red-600 transition-colors duration-500">
                                    <Search className="w-6 h-6 text-red-600 group-hover:text-white transition-colors duration-500" />
                                </div>
                                <span className="font-black text-slate-300 group-hover:text-red-600/50 transition-colors italic tracking-widest text-xs leading-none">Repair Insight {index + 1}</span>
                            </div>
                            <h3 className="text-xl font-black text-slate-950 mb-6 leading-snug italic tracking-tighter group-hover:text-red-600 transition-colors">{item.q}</h3>
                            <p className="text-slate-500 font-black italic text-[10px] leading-relaxed tracking-wide flex-grow">{item.a}</p>
                            <div className="mt-8 pt-8 border-t border-slate-200 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity">
                                <Wrench className="w-6 h-6 text-slate-400 group-hover:text-red-600" />
                                <Zap className="w-6 h-6 text-slate-400 group-hover:text-red-600" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogQuestions;
