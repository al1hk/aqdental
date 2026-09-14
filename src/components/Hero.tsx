import { ArrowRight, Calendar, Star, ShieldCheck, Clock, Award } from "lucide-react";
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

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#07111E]">
      {/* Editorial Luxury Background with Warm Cinematic Vignette */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.35 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1800&auto=format&fit=crop" 
          alt="Aura Dental & Aesthetic Clinic luxury care" 
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07111E] via-[#07111E]/75 to-[#07111E]/90"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#07111E_85%)]"></div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 w-full flex flex-col items-center text-center pt-36 pb-28">
        
        {/* Editorial Overline - Clean, Prestigious, NO Pill Shape */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-px bg-brand-accent/60"></span>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-accent">
            Premier Dental & Facial Aesthetic Clinic
          </span>
          <span className="w-8 h-px bg-brand-accent/60"></span>
        </motion.div>

        {/* Master Headline with Fraunces Italic */}
        <motion.h1 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-light text-white leading-[1.08] tracking-tight mb-8 max-w-5xl"
        >
          The refined art of a{" "}
          <span className="font-fraunces-italic font-normal text-brand-accent">
            healthy, timeless smile.
          </span>
        </motion.h1>

        {/* Supporting Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-lg md:text-xl text-slate-300 mb-12 max-w-2xl leading-relaxed font-light"
        >
          Where advanced clinical mastery meets personalized aesthetic perfection. Dedicated to pain-free dental care, precision orthodontics, and restorative excellence.
        </motion.p>

        {/* Call to Actions - Refined Luxury Framing, No generic buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button 
            onClick={scrollToBook}
            className="w-full sm:w-auto bg-brand-accent hover:bg-brand-accent-hover text-[#0B192C] px-9 py-4 font-semibold text-xs uppercase tracking-[0.18em] transition-all duration-300 shadow-xl shadow-black/20 flex items-center justify-center gap-3 group cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#0B192C]" />
            <span>Book Consultation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={scrollToServices}
            className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:border-brand-accent hover:text-brand-accent text-white font-medium text-xs uppercase tracking-[0.18em] transition-all duration-300 bg-white/5 cursor-pointer"
          >
            Explore Treatments
          </button>
        </motion.div>

        {/* Prestige Trust Grid (Bottom Bar) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-20 w-full max-w-4xl pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 text-left"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">Sterile Excellence</div>
              <div className="text-xs text-slate-400 font-light">Hospital-grade protocols</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">15+ Years Mastery</div>
              <div className="text-xs text-slate-400 font-light">Board-certified specialists</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Star className="w-5 h-5 text-[#EAB308] fill-[#EAB308] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">4.9 / 5 Rating</div>
              <div className="text-xs text-slate-400 font-light">1,130+ verified patients</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">Central Access</div>
              <div className="text-xs text-slate-400 font-light">Medical Arts Pavilion</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

