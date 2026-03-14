import { ChevronsRight } from "lucide-react";
import { motion } from "motion/react";

export default function ModernDentistry() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const scrollToBook = () => {
    const bookSection = document.getElementById('book');
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-brand-blue relative overflow-hidden min-h-[600px] flex items-center">
      {/* Background Image */}
      <div className="absolute right-0 top-0 w-full md:w-1/2 h-full">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/80 to-transparent z-10"></div>
        <motion.img 
          initial={{ scale: 1.05, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop" 
          alt="Dental treatment" 
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      
      {/* Circle cutout shape */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 0.5 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-brand-dark rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none"
      ></motion.div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 relative z-20 w-full">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 py-24"
        >
          <div className="max-w-xl">
            <motion.h2 variants={itemVariants} className="text-[3.5rem] md:text-[5.5rem] font-light text-white mb-12 leading-[1.05] tracking-tight">
              Modern dentistry.<br />Human care.
            </motion.h2>
            
            <motion.div variants={itemVariants} className="inline-flex items-center gap-3 bg-white/10 rounded-full px-6 py-3.5 border border-white/20 shadow-lg shadow-black/5">
              <span className="text-white text-sm font-medium tracking-wide">Clear Treatment Progress</span>
            </motion.div>
          </div>

          <div className="max-w-sm flex flex-col items-start md:items-end text-left md:text-right mt-12 md:mt-0">
            <motion.div variants={itemVariants} className="bg-white rounded-[2rem] p-8 mb-12 w-full max-w-[280px] shadow-xl border border-white/50 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-light/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-4xl md:text-5xl font-light text-brand-dark mb-2">12,000+</div>
                <div className="text-slate-500 text-xs uppercase tracking-widest font-semibold">happy smiles restored</div>
              </div>
            </motion.div>
            
            <motion.p variants={itemVariants} className="text-white/90 text-base md:text-lg mb-10 max-w-xs leading-relaxed font-sans">
              Advanced treatments tailored to your needs — always delivered with comfort and precision.
            </motion.p>
            
            <motion.button 
              variants={itemVariants}
              onClick={scrollToBook}
              className="bg-brand-dark text-white px-8 py-4 rounded-full flex items-center gap-3 hover:bg-white hover:text-brand-dark transition-colors duration-300 text-sm font-semibold tracking-wide shadow-xl group"
            >
              Schedule Appointment
              <ChevronsRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
