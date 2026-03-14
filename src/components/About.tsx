import { Star } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="px-6 py-24 md:px-12 lg:px-24 bg-white overflow-hidden">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 items-center"
      >
        <div className="flex-1">
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-blue">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <span className="text-sm font-semibold text-brand-blue uppercase tracking-widest">About us</span>
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-[3rem] md:text-[4rem] font-light text-slate-900 mb-16 max-w-lg leading-[1.1] tracking-tight">
            Expertise you can trust
          </motion.h2>

          <motion.div variants={containerVariants} className="grid grid-cols-2 gap-x-8 gap-y-12">
            <motion.div variants={itemVariants} className="group">
              <div className="text-5xl md:text-6xl font-light text-brand-dark mb-3 group-hover:text-brand-blue transition-colors duration-300">20+</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold">certified specialists</div>
            </motion.div>
            <motion.div variants={itemVariants} className="group">
              <div className="text-5xl md:text-6xl font-light text-brand-dark mb-3 group-hover:text-brand-blue transition-colors duration-300">50+</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold">advanced procedures offered</div>
            </motion.div>
            <motion.div variants={itemVariants} className="relative group">
              <div className="absolute -top-6 left-0 w-12 h-[2px] bg-brand-light group-hover:w-full transition-all duration-500"></div>
              <div className="text-5xl md:text-6xl font-light text-brand-dark mb-3 group-hover:text-brand-blue transition-colors duration-300">15</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold">years in practice</div>
            </motion.div>
            <motion.div variants={itemVariants} className="relative group">
              <div className="absolute -top-6 left-0 w-12 h-[2px] bg-brand-light group-hover:w-full transition-all duration-500"></div>
              <div className="text-5xl md:text-6xl font-light text-brand-dark mb-3 group-hover:text-brand-blue transition-colors duration-300">99%</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold">patient satisfaction rate</div>
            </motion.div>
          </motion.div>
        </div>

        <div className="flex-1 relative w-full flex justify-center lg:justify-end">
          <motion.div variants={itemVariants} className="relative w-full max-w-[500px] aspect-[4/5]">
            <div className="absolute inset-0 blob-shape overflow-hidden shadow-2xl shadow-brand-blue/10 border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1000&auto=format&fit=crop" 
                alt="Dentist working" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
            
            {/* Floating Badges */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, x: -20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
              whileHover={{ y: -5 }}
              className="absolute top-12 left-0 bg-white/95 rounded-2xl p-5 shadow-xl border border-white/50 flex flex-col gap-2 cursor-pointer"
            >
              <div className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Patient rate</div>
              <div className="flex items-center gap-1 text-[#5B88C6]">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current text-slate-200" />
              </div>
              <div className="text-2xl font-medium text-brand-blue mt-1">4.8<span className="text-sm text-slate-400">/5</span></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
              whileHover={{ y: -5 }}
              className="absolute bottom-24 right-4 bg-white/95 rounded-full px-8 py-4 shadow-xl border border-white/50 text-sm font-semibold text-slate-800 tracking-wide cursor-pointer"
            >
              Expert Hands
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
