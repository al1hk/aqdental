import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";

export default function Services() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="services" className="px-6 py-24 md:px-12 lg:px-24 bg-brand-bg overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12"
        >
          <div>
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-blue shadow-sm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <span className="text-sm font-semibold text-brand-blue uppercase tracking-widest">Our Services</span>
            </motion.div>
            <motion.h2 variants={itemVariants} className="text-[2.5rem] md:text-[4rem] font-light text-slate-900 max-w-3xl leading-[1.05] tracking-tight">
              Comprehensive diagnostics, treatment & aesthetic solutions
            </motion.h2>
          </div>
          
          {/* Desktop Navigation Controls */}
          <motion.div variants={itemVariants} className="hidden md:flex items-center gap-4 pb-4">
            <button 
              onClick={() => scroll('left')} 
              className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-white hover:text-brand-blue hover:border-brand-blue hover:shadow-lg hover:shadow-brand-blue/10 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={() => scroll('right')} 
              className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-white hover:text-brand-blue hover:border-brand-blue hover:shadow-lg hover:shadow-brand-blue/10 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-12 pt-4 items-stretch [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {/* Stats Card */}
          <motion.div variants={itemVariants} className="w-[85vw] md:w-[350px] shrink-0 snap-start bg-white rounded-[2rem] p-8 flex flex-col items-center text-center shadow-xl shadow-slate-200/40 border border-slate-100 hover:-translate-y-2 transition-transform duration-500 min-h-[420px]">
            <div className="text-5xl md:text-6xl font-light text-brand-dark mb-3 mt-8">5,000+</div>
            <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold mb-12">successful treatments<br/>performed</p>
            
            <div className="flex flex-col gap-4 w-full cursor-default mt-auto">
              <span className="px-5 py-3.5 rounded-2xl bg-brand-blue text-white text-xs font-semibold w-3/4 mx-auto shadow-md shadow-brand-blue/20 hover:scale-105 transition-transform">Preventive Care</span>
              <span className="px-5 py-3.5 rounded-2xl bg-brand-light text-brand-dark text-xs font-semibold w-full hover:scale-105 transition-transform">Teeth Whitening</span>
              <span className="px-5 py-3.5 rounded-2xl bg-[#FDF8E1] text-[#B89B1A] text-xs font-semibold w-5/6 mx-auto hover:scale-105 transition-transform">Pediatric Dentistry</span>
              <span className="px-5 py-3.5 rounded-2xl bg-white border border-slate-200 text-slate-600 text-xs font-semibold w-2/3 mx-auto hover:scale-105 transition-transform">Oral Surgery</span>
            </div>
          </motion.div>

          {/* Orthodontics Card */}
          <motion.div variants={itemVariants} className="w-[85vw] md:w-[450px] shrink-0 snap-start bg-gradient-to-br from-brand-light to-[#DCE8F5] rounded-[2rem] p-8 md:p-10 relative overflow-hidden flex flex-col justify-between group shadow-xl shadow-brand-blue/5 border border-white/50 cursor-pointer min-h-[420px]">
            <div className="relative z-10">
              <span className="inline-block px-4 py-1.5 bg-white/90 rounded-full text-[10px] font-bold text-brand-blue mb-6 uppercase tracking-widest shadow-sm">Top popular</span>
              <h3 className="text-3xl md:text-4xl font-medium text-slate-900 tracking-tight">Orthodontics</h3>
            </div>
            
            <img 
              src="https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?q=80&w=800&auto=format&fit=crop" 
              alt="Clear aligners" 
              className="absolute right-[-20%] top-[20%] w-[120%] object-contain opacity-40 transition-transform duration-700 group-hover:scale-110 group-hover:-translate-x-4"
              loading="lazy"
            />
            
            <div className="relative z-10 mt-auto flex items-end justify-between">
              <p className="text-slate-700 text-sm md:text-base max-w-[220px] leading-relaxed font-sans">
                Modern braces and clear aligners for balanced, healthy smiles.
              </p>
              <button className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-300 shrink-0 shadow-lg group-hover:scale-110">
                <ArrowUpRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>

          {/* Implantology */}
          <motion.div variants={itemVariants} className="w-[85vw] md:w-[400px] shrink-0 snap-start bg-white rounded-[2rem] p-8 md:p-10 flex flex-col justify-between group relative overflow-hidden shadow-xl shadow-slate-200/40 border border-slate-100 cursor-pointer min-h-[420px]">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-brand-light/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex justify-between items-start mb-12 relative z-10">
              <h3 className="text-3xl md:text-4xl font-medium text-slate-900 tracking-tight group-hover:text-brand-blue transition-colors duration-300">Implantology</h3>
              <button className="w-14 h-14 rounded-full bg-brand-light flex items-center justify-center text-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-300 shrink-0 group-hover:scale-110">
                <ArrowUpRight className="w-6 h-6" />
              </button>
            </div>
            <p className="text-slate-500 text-sm md:text-base max-w-[300px] relative z-10 leading-relaxed font-sans mt-auto">
              Advanced dental implants and full-mouth restorations with precise digital planning.
            </p>
          </motion.div>

          {/* Digital Dentistry */}
          <motion.div variants={itemVariants} className="w-[85vw] md:w-[400px] shrink-0 snap-start bg-brand-dark rounded-[2rem] p-8 md:p-10 flex flex-col justify-between group relative overflow-hidden shadow-xl shadow-brand-dark/20 cursor-pointer min-h-[420px]">
            <div className="absolute right-0 bottom-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-brand-blue/40 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="flex justify-between items-start mb-12 relative z-10">
              <h3 className="text-3xl md:text-4xl font-medium text-white tracking-tight">Digital Dentistry</h3>
              <button className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-brand-dark transition-all duration-300 shrink-0 group-hover:scale-110 border border-white/20">
                <ArrowUpRight className="w-6 h-6" />
              </button>
            </div>
            <p className="text-white/70 text-sm md:text-base max-w-[300px] relative z-10 leading-relaxed font-sans mt-auto">
              3D diagnostics, digital scanning, and precision-guided treatment planning.
            </p>
          </motion.div>

          {/* Cosmetic Dentistry */}
          <motion.div variants={itemVariants} className="w-[85vw] md:w-[400px] shrink-0 snap-start bg-white rounded-[2rem] p-8 md:p-10 flex flex-col justify-between group relative overflow-hidden shadow-xl shadow-slate-200/40 border border-slate-100 cursor-pointer min-h-[420px]">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-brand-light/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex justify-between items-start mb-12 relative z-10">
              <h3 className="text-3xl md:text-4xl font-medium text-slate-900 tracking-tight group-hover:text-brand-blue transition-colors duration-300">Cosmetic Dentistry</h3>
              <button className="w-14 h-14 rounded-full bg-brand-light flex items-center justify-center text-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-300 shrink-0 group-hover:scale-110">
                <ArrowUpRight className="w-6 h-6" />
              </button>
            </div>
            <p className="text-slate-500 text-sm md:text-base max-w-[300px] relative z-10 leading-relaxed font-sans mt-auto">
              Veneers, bonding, and complete smile makeovers tailored to your facial aesthetics.
            </p>
          </motion.div>
        </motion.div>

        {/* Mobile Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mt-2 md:hidden">
          <button 
            onClick={() => scroll('left')} 
            className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-white hover:text-brand-blue hover:border-brand-blue hover:shadow-lg hover:shadow-brand-blue/10 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={() => scroll('right')} 
            className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-white hover:text-brand-blue hover:border-brand-blue hover:shadow-lg hover:shadow-brand-blue/10 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
