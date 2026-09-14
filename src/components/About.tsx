import { motion } from "motion/react";
import { Check, ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <section id="about" className="px-6 py-28 md:px-12 lg:px-16 bg-[#FAF9F6] border-b border-[#E8E2D9]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center"
        >
          {/* Left Column: Editorial Story */}
          <div className="lg:col-span-6">
            {/* Clean Editorial Overline - NO Pill */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <span className="w-6 h-px bg-brand-accent"></span>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-accent">
                Clinical Heritage & Philosophy
              </span>
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl md:text-5xl font-light text-[#0B192C] mb-8 leading-[1.15] tracking-tight">
              A private clinic devoted to{" "}
              <span className="font-fraunces-italic font-normal text-brand-accent">
                impeccable dental aesthetics.
              </span>
            </motion.h2>

            <motion.p variants={itemVariants} className="text-slate-600 text-base md:text-lg leading-relaxed mb-8 font-light">
              Conceived with a single, uncompromising vision, Aura Dental & Aesthetic Clinic elevates dental medicine and facial aesthetics into a bespoke, tranquil, and anxiety-free healthcare experience.
            </motion.p>

            <motion.div variants={itemVariants} className="space-y-4 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-none bg-[#EFEAE2] flex items-center justify-center text-[#0B192C] shrink-0 mt-1">
                  <Check className="w-3.5 h-3.5 text-brand-accent" />
                </div>
                <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                  <strong className="font-medium text-[#0B192C]">Bespoke Smile Design:</strong> Every restoration and cosmetic alignment is calibrated to your natural facial contours.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-none bg-[#EFEAE2] flex items-center justify-center text-[#0B192C] shrink-0 mt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-accent" />
                </div>
                <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                  <strong className="font-medium text-[#0B192C]">Zero Discomfort Protocol:</strong> Gentle micro-techniques and advanced local pain management ensure total comfort.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-none bg-[#EFEAE2] flex items-center justify-center text-[#0B192C] shrink-0 mt-1">
                  <HeartHandshake className="w-3.5 h-3.5 text-brand-accent" />
                </div>
                <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                  <strong className="font-medium text-[#0B192C]">Multi-Specialist Coordination:</strong> Orthodontists, surgeons, and cosmetic practitioners under one unified practice.
                </p>
              </div>
            </motion.div>

            {/* Metric Counters with Refined Typography */}
            <motion.div variants={containerVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#E8E2D9]">
              <div>
                <div className="text-3xl md:text-4xl font-serif text-[#0B192C] mb-1 font-light">15<span className="text-brand-accent">+</span></div>
                <div className="text-[11px] text-slate-500 uppercase tracking-widest font-semibold">Years Practice</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif text-[#0B192C] mb-1 font-light">12k<span className="text-brand-accent">+</span></div>
                <div className="text-[11px] text-slate-500 uppercase tracking-widest font-semibold">Smiles Perfected</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif text-[#0B192C] mb-1 font-light">99<span className="text-brand-accent">%</span></div>
                <div className="text-[11px] text-slate-500 uppercase tracking-widest font-semibold">Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif text-[#0B192C] mb-1 font-light">100<span className="text-brand-accent">%</span></div>
                <div className="text-[11px] text-slate-500 uppercase tracking-widest font-semibold">Sterile Safety</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Architectural Photography & Quality Seal (No weird blobs) */}
          <div className="lg:col-span-6 relative">
            <motion.div variants={itemVariants} className="relative mx-auto max-w-[500px] pb-10 sm:pb-0">
              {/* Refined Luxury Frame with Crisp Borders */}
              <div className="relative border border-[#E8E2D9] p-3 bg-white shadow-xl shadow-stone-200/40">
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1000&auto=format&fit=crop" 
                    alt="Dentist performing precision aesthetic examination" 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/40 via-transparent to-transparent pointer-events-none"></div>
                </div>

                {/* Floating Architectural Badge with Fraunces Quote */}
                <div className="absolute -bottom-6 left-2 sm:-bottom-8 sm:-left-8 bg-[#0B192C] text-white p-4 sm:p-6 border border-brand-accent/30 shadow-2xl max-w-[240px] sm:max-w-[260px]">
                  <div className="flex items-center gap-2 mb-2 text-brand-accent">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">Our Guarantee</span>
                  </div>
                  <p className="font-fraunces-italic text-xs sm:text-sm text-slate-200 leading-snug">
                    "Crafting radiant confidence with uncompromising clinical gentleness."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

