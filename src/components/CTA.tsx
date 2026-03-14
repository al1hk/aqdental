import React, { useState } from "react";
import { ChevronsRight } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";

export default function CTA() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Appointment requested successfully!", {
        description: "Our team will contact you shortly to confirm your time.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const floatingVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <section className="px-6 py-24 md:px-12 lg:px-24 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="bg-gradient-to-br from-brand-light to-[#DCE8F5] rounded-[2.5rem] p-12 md:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-16 shadow-2xl shadow-brand-blue/5"
        >
          
          <div className="flex-1 max-w-xl relative z-10">
            <motion.h2 variants={itemVariants} className="text-[3rem] md:text-[4rem] font-light text-slate-900 mb-6 leading-[1.05] tracking-tight">
              Your confident<br />smile starts here
            </motion.h2>
            <motion.p variants={itemVariants} className="text-slate-600 mb-12 max-w-md text-base md:text-lg leading-relaxed font-sans">
              Schedule your consultation and let our experienced team create a treatment plan designed just for you.
            </motion.p>
            
            <motion.form variants={itemVariants} onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input 
                type="text" 
                required
                placeholder="Your name" 
                className="w-full sm:w-48 px-6 py-4 rounded-xl border border-white/50 bg-white/80 focus:outline-none focus:ring-2 focus:ring-brand-blue/50 focus:bg-white placeholder:text-slate-400 text-slate-800 text-sm font-sans transition-all shadow-sm"
              />
              <input 
                type="tel" 
                required
                placeholder="Your phone" 
                className="w-full sm:w-48 px-6 py-4 rounded-xl border border-white/50 bg-white/80 focus:outline-none focus:ring-2 focus:ring-brand-blue/50 focus:bg-white placeholder:text-slate-400 text-slate-800 text-sm font-sans transition-all shadow-sm"
              />
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="group bg-brand-dark text-white px-8 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-brand-blue transition-all duration-300 text-sm font-medium whitespace-nowrap flex-1 shadow-lg shadow-brand-dark/20 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Book Appointment
                    <ChevronsRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </motion.form>
          </div>

          <div className="flex-1 relative w-full h-[400px] lg:h-[450px]">
            {/* Main Image */}
            <motion.div variants={itemVariants} className="absolute right-0 top-0 w-[85%] h-full rounded-[2rem] overflow-hidden bg-brand-blue shadow-2xl shadow-brand-blue/20">
               <img 
                src="https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?q=80&w=800&auto=format&fit=crop" 
                alt="Dentist and patient" 
                className="w-full h-full object-cover opacity-80 transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </motion.div>

            {/* Floating Elements */}
            <motion.div 
              variants={floatingVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="absolute top-8 left-4 bg-white/95 rounded-2xl p-5 shadow-xl border border-white/50 w-44 cursor-pointer"
            >
              <div className="text-[10px] text-slate-500 mb-2 uppercase tracking-wider font-semibold">Patient Loyalty</div>
              <div className="flex items-end justify-between">
                <div className="text-xs text-slate-800 font-medium leading-tight font-sans">return for<br/>continued care</div>
                <div className="w-10 h-10 rounded-full border-2 border-brand-blue border-t-transparent flex items-center justify-center text-[11px] font-bold text-brand-blue">
                  79%
                </div>
              </div>
            </motion.div>

            <motion.div 
              variants={floatingVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="absolute bottom-12 left-0 bg-white/95 rounded-2xl p-5 shadow-xl border border-white/50 w-48 cursor-pointer"
            >
              <div className="text-[10px] text-slate-500 mb-1 uppercase tracking-wider font-semibold">3D Scanning</div>
              <div className="text-xs text-slate-800 font-medium leading-tight mb-3 font-sans">traditional x-rays</div>
              <div className="w-full h-20 bg-brand-light rounded-xl overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=400&auto=format&fit=crop" 
                  alt="3D scan" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white text-[10px] font-bold shadow-lg">
                    360°
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              variants={floatingVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="absolute top-1/2 right-0 translate-x-1/4 -translate-y-1/2 bg-white/95 rounded-2xl p-5 shadow-xl border border-white/50 flex flex-col items-start gap-4 cursor-pointer"
            >
              <div className="text-sm text-slate-800 font-medium font-sans">Choose the right<br/>Doctor</div>
              <div className="flex -space-x-3">
                <img src="https://i.pravatar.cc/100?img=1" alt="Doctor" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" loading="lazy" />
                <img src="https://i.pravatar.cc/100?img=2" alt="Doctor" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" loading="lazy" />
                <img src="https://i.pravatar.cc/100?img=3" alt="Doctor" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" loading="lazy" />
                <div className="w-10 h-10 rounded-full bg-brand-blue flex items-center justify-center text-[11px] font-bold text-white border-2 border-white z-10 shadow-sm">
                  +20
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
