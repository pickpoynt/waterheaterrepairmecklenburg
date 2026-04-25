import { ShieldCheck, Bug, Zap, Target, Search, Activity } from "lucide-react";

const blogQuestions = [
    {
        q: "What are the most common pests in 19215 Philadelphia?",
        a: "The 19215 node frequently reports German Cockroaches, Bed Bugs, and Norway Rats. Our termination protocols are specifically calibrated for these local biological strains."
    },
    {
        q: "How do I identify a termite breach in my 19215 home?",
        a: "Look for mud tubes on the foundation, discarded wings near entry points, and hollow-sounding wood. Immediate node inspection is required if these signals are detected."
    },
    {
        q: "Why are bed bugs so difficult to eradicate in 19215?",
        a: "Bed bugs have developed systemic resistance to standard treatments. We utilize master-aligned, high-intensity biological clearing to ensure 100% knockdown."
    },
    {
        q: "Can ants cause structural damage to Philadelphia residences?",
        a: "Carpenter ants can compromise structural integrity by nesting in damp wood. Our perimeter defense nodes prevent these breaches from intersecting with your architectural envelope."
    },
    {
        q: "How often should I deploy a perimeter defense protocol?",
        a: "For the 19215 area, we recommend a quarterly biological stabilization schedule to maintain a secure perimeter against seasonal insectoid migrations."
    },
    {
        q: "What is the danger of a rodent breach in 19215?",
        a: "Rodents carry pathogens and can compromise electrical nodes by gnawing. Rapid exclusion and termination are essential for residential stability."
    },
    {
        q: "Are your termination agents safe for children and pets?",
        a: "We utilize surgically precise deployment of eco-calibrated agents that target pest biology while remaining neutral to human and pet biological nodes."
    },
    {
        q: "What should I do during a cockroach siege?",
        a: "Clear all biological food sources, secure moisture nodes, and activate the 19215 emergency dispatch hotline at (323) 880-1224 immediately."
    },
    {
        q: "How do you handle spider infestations in Philadelphia?",
        a: "We target both the spiders and their prey nodes. By eliminating the biological support chain, we ensure long-term stability for your 19215 residence."
    },
    {
        q: "What signals a flea infestation in my node?",
        a: "Signals include persistent biological irritation (bites), visible flea activity on pets, and movement on carpets. Immediate high-intensity clearing is required."
    },
    {
        q: "How can I prevent pest breaches in the 19215 area?",
        a: "Seal architectural gaps, manage waste nodes effectively, and establish a professional biological defensive barrier around your property."
    },
    {
        q: "Why choose our 19215 dispatch units?",
        a: "Our units are master-aligned with Philadelphia's specific pest biology and utilize state-of-the-art termination protocols for absolute clearance."
    }
];

const BlogQuestions = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-20 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-500 font-black uppercase tracking-widest text-[10px] italic">
                        <Activity className="w-4 h-4" />
                        19215 Biological Intelligence Hub
                    </div>
                    <h2 className="text-4xl md:text-7xl font-heading font-black text-slate-950 tracking-tighter leading-none italic uppercase">
                        Expert <br />
                        <span className="text-red-600">Knowledge Base</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogQuestions.map((item, index) => (
                        <div key={index} className="group bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:border-red-600/30 transition-all duration-500 hover:shadow-2xl hover:shadow-red-900/10 hover:-translate-y-2 flex flex-col h-full shadow-xl">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-lg group-hover:bg-red-600 transition-colors duration-500">
                                    <Search className="w-6 h-6 text-red-600 group-hover:text-white transition-colors duration-500" />
                                </div>
                                <span className="font-black text-slate-300 group-hover:text-red-600/50 transition-colors italic uppercase tracking-widest text-xs leading-none">Intelligence Node {index + 1}</span>
                            </div>
                            <h3 className="text-xl font-black text-slate-950 mb-6 leading-none uppercase italic tracking-tighter group-hover:text-red-600 transition-colors">{item.q}</h3>
                            <p className="text-slate-500 font-black italic uppercase text-[10px] leading-relaxed tracking-wide flex-grow">{item.a}</p>
                            <div className="mt-8 pt-8 border-t border-slate-200 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity">
                                <ShieldCheck className="w-6 h-6 text-slate-400 group-hover:text-red-600" />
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
