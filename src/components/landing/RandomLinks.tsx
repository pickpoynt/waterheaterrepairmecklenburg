import { ExternalLink } from "lucide-react";

const RandomLinks = () => {
  const links = [
    { text: "Pest Control 33023", url: "https://pestcontrol33023.vercel.app/" },
    { text: "Pest Control 33027", url: "https://pestcontrol33027.vercel.app/" },
    { text: "Pest Control 19136", url: "https://pestcontrol19136.vercel.app/" }
  ];

  return (
    <section className="py-16 bg-slate-950 border-t border-white/10 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          {links.map((link, index) => (
            <a 
              key={index} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-red-600 font-black text-xs transition-all flex items-center gap-3 border-b-2 border-transparent hover:border-red-600/50 pb-2 italic group leading-none whitespace-nowrap uppercase tracking-[0.2em]"
            >
              <div className="w-2 h-2 rounded-full bg-slate-800 group-hover:bg-red-600 animate-pulse" />
              {link.text}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RandomLinks;
