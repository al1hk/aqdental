import { ArrowUpRight, Play, Star } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const scrollToBook = () => {
    const el = document.getElementById('book');
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-brand-dark">
        <motion.img 
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1600&auto=format&fit=crop" 
          alt="Beautiful smile" 
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-brand-dark/50 to-brand-dark/95"></div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 w-full flex flex-col items-center text-center pt-32 pb-32">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-light opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-light"></span>
          </span>
          <span className="text-xs font-medium text-white tracking-[0.2em] uppercase">AQ's Dental & Aesthetic Clinic</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[3.5rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[8rem] font-light text-white leading-[0.9] tracking-tighter mb-8 max-w-5xl"
        >
          The Art of <br />
          <span className="font-serif italic text-brand-light">Aesthetics.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl leading-relaxed font-light"
        >
          Expert Dental Care | Cosmetic Dentistry | Aesthetic Treatments. Experience world-class dentistry where advanced technology meets unparalleled human compassion.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
        >
          <button 
            onClick={scrollToBook}
            className="w-full sm:w-auto bg-white text-brand-dark px-10 py-5 rounded-full flex items-center justify-center gap-3 hover:bg-brand-light transition-colors duration-300 shadow-xl shadow-white/5 text-base font-semibold tracking-wide group"
          >
            Book Consultation
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
          
          <button className="w-full sm:w-auto flex items-center justify-center gap-4 group px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors duration-300">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
              <Play className="w-5 h-5 fill-current ml-1" />
            </div>
            <span className="font-medium text-white tracking-wide">Watch Video</span>
          </button>
        </motion.div>

        {/* Bottom Stats / Trust */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-0 left-0 w-full px-6 md:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/10 py-8 bg-brand-dark/40"
        >
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              <img src="https://i.pravatar.cc/100?img=5" alt="Patient" className="w-10 h-10 rounded-full border-2 border-brand-dark object-cover" loading="lazy" />
              <img src="https://i.pravatar.cc/100?img=9" alt="Patient" className="w-10 h-10 rounded-full border-2 border-brand-dark object-cover" loading="lazy" />
              <img src="https://i.pravatar.cc/100?img=4" alt="Patient" className="w-10 h-10 rounded-full border-2 border-brand-dark object-cover" loading="lazy" />
            </div>
            <div className="flex flex-col text-left">
              <div className="flex gap-1 text-[#F59E0B] mb-0.5">
                <Star className="w-3.5 h-3.5 fill-current" /><Star className="w-3.5 h-3.5 fill-current" /><Star className="w-3.5 h-3.5 fill-current" /><Star className="w-3.5 h-3.5 fill-current" /><Star className="w-3.5 h-3.5 fill-current" />
              </div>
              <div className="text-xs text-white/70 font-medium tracking-wide">1,131+ Happy Patients</div>
            </div>
          </div>

          <div className="flex gap-12 text-center md:text-right">
            <div>
              <div className="text-2xl font-light text-white mb-1">15<span className="text-brand-light">+</span></div>
              <div className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-semibold">Years Exp.</div>
            </div>
            <div>
              <div className="text-2xl font-light text-white mb-1">24<span className="text-brand-light">/7</span></div>
              <div className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-semibold">Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
