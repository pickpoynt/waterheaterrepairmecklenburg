import { BookOpen, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const BlogQuestions = () => {
    const blogPosts = [
        {
            q: "What are the most common pests in Philadelphia 19115?",
            a: "The 19115 area frequently deals with German Cockroaches, Bed Bugs, and Norway Rats. These pests thrive in the mixed residential and commercial zones of Northeast Philadelphia, requiring specialized termination protocols."
        },
        {
            q: "How much does a professional pest control visit cost in 19115?",
            a: "Standard residential treatments typically range from $150 to $350. Emergency dispatch for active biological breaches may incur higher costs depending on the intensity of the infestation and the agents required for knockdown."
        },
        {
            q: "Is monthly pest control worth it for Philadelphia homes?",
            a: "Yes. Given the high architectural connectivity in 19115, a systemic defensive barrier is essential to prevent perimeter breaches. Preventative maintenance is far more cost-effective than emergency termination."
        },
        {
            q: "How do I get rid of roaches in my 19115 apartment permanently?",
            a: "Permanent termination requires surgical-grade pheromone disruption and systemic baiting. Store-bought sprays often only scatter the colony, whereas professional units target the primary breeding nodes."
        },
        {
            q: "What is the most effective way to kill bed bugs in 19115?",
            a: "Thermal remediation or high-intensity chemical knockdown are the only proven methods for total bed bug eradication. We utilize master-aligned protocols to ensure 100% biological clearance."
        },
        {
            q: "Are modern pest control chemicals safe for my family?",
            a: "We utilize eco-secure agents designed to target insect neurological systems without impacting human or pet safety. Protocol-compliant applications ensure a secure environment post-treatment."
        },
        {
            q: "How often should you spray for bugs in Philadelphia PA?",
            a: "For maximum structural security, we recommend re-fortifying your defensive barrier every 60-90 days. High-moisture seasons in PA may require more frequent node checks to maintain stability."
        },
        {
            q: "Can I handle a rat infestation in 19115 by myself?",
            a: "Self-exclusion is rarely successful against Philadelphia's high-intelligence rodent populations. Our units use tactical exclusion and advanced neutralization to secure structural integrity."
        },
        {
            q: "What attracts rats and mice to homes in Northeast Philadelphia?",
            a: "Microscopic structural breaches and unsecured biological food sources are primary attractants. In 19115, shared utility corridors provide easy transit for mammalian pests."
        },
        {
            q: "How long does it take for pest control to show results?",
            a: "Initial knockdown occurs within 24-48 hours. However, total colony disruption may take 7-14 days as systemic agents move through the infestation population nodes."
        },
        {
            q: "Why am I seeing more bugs after the treatment sprayed?",
            a: "This is a sign of successful disruption. Our agents flush pests out of deep structural voids, making them visible as they succumb to the termination protocols."
        },
        {
            q: "Does home insurance cover pest infestation damage in 19115?",
            a: "Most standard policies do not cover biological breaches, as they are considered preventable maintenance. This makes regular defensive barrier fortification a critical financial safeguard."
        }
    ];

    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col mb-16 border-l-4 border-[#FFD700] pl-8">
                    <span className="text-red-600 font-black uppercase tracking-[0.4em] text-xs mb-4 italic leading-none">Biological Analysis Report</span>
                    <h2 className="text-4xl md:text-6xl font-heading font-black text-white tracking-tighter leading-none italic uppercase">
                        The 19115 <span className="text-[#FFD700]">Pest Defense</span> Journal
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-0 border border-white/10 shadow-2xl">
                    {blogPosts.map((post, index) => (
                        <div key={index} className="bg-slate-900/50 p-12 border border-white/5 hover:bg-slate-900 transition-colors group">
                            <div className="flex items-start gap-6">
                                <div className="text-[#FFD700] font-black text-2xl opacity-30 group-hover:opacity-100 transition-opacity italic">
                                    #{String(index + 1).padStart(2, '0')}
                                </div>
                                <div className="space-y-6">
                                    <h3 className="text-xl md:text-2xl font-black text-white leading-tight tracking-tight italic group-hover:text-red-500 transition-colors uppercase">
                                        {post.q}
                                    </h3>
                                    <p className="text-slate-400 font-medium leading-relaxed italic text-sm md:text-base border-l border-white/10 pl-6">
                                        {post.a}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action square box */}
                <div className="mt-20 bg-[#FFD700] p-12 flex flex-col md:flex-row items-center justify-between gap-8 border-4 border-white shadow-[0_0_50px_rgba(255,215,0,0.2)]">
                    <div className="space-y-2">
                        <h4 className="text-3xl font-black text-slate-950 tracking-tighter leading-none uppercase">Need Immediate Termination?</h4>
                        <p className="text-slate-900 font-bold italic leading-none uppercase">Dispatch Units To 19115 Within 60 Minutes</p>
                    </div>
                    <Button className="bg-slate-950 hover:bg-red-600 text-white h-20 px-12 rounded-none text-2xl font-black transition-all hover:scale-105 tracking-tighter shadow-2xl border-2 border-white uppercase" asChild>
                        <a href="tel:3238801224" className="flex items-center gap-3">
                            <Phone className="w-6 h-6" />
                            (323) 880-1224
                        </a>
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default BlogQuestions;
