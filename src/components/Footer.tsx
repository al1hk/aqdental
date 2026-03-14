import { motion } from "motion/react";
import { Instagram } from "lucide-react";

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <footer className="bg-brand-dark text-white pt-24 pb-8 px-6 md:px-12 lg:px-24 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-blue/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20"
        >
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <span className="text-xl font-medium tracking-tight">AQ's Dental & Aesthetic Clinic</span>
            </div>
            <div className="text-sm text-white/70 mb-4 leading-relaxed font-sans max-w-xs">
              Shop #5 Family Heaven,<br />
              Shaheed e Millat Road
            </div>
            <div className="text-sm text-white/70 mb-8 font-sans">
              Mon - Sat: 12PM - 8PM<br />
              Fri: 2PM - 8PM
            </div>
            
            {/* Instagram Widget */}
            <a 
              href="https://instagram.com/aqsdentalandaestheticclinics" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex flex-col gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white">
                  <Instagram className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white group-hover:text-brand-light transition-colors">@aqsdentalandaestheticclinics</span>
                  <span className="text-[10px] text-white/60 uppercase tracking-wider">Follow us on Instagram</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-3 border-t border-white/10">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-white">224</span>
                  <span className="text-[10px] text-white/50 uppercase tracking-wider">Posts</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-white">1,131</span>
                  <span className="text-[10px] text-white/50 uppercase tracking-wider">Followers</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-white">40</span>
                  <span className="text-[10px] text-white/50 uppercase tracking-wider">Following</span>
                </div>
              </div>
            </a>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-white text-sm font-semibold mb-6 uppercase tracking-widest">About</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">About Clinic</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">Our Doctors</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">Technology</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">Reviews</a></li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-white text-sm font-semibold mb-6 uppercase tracking-widest">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">General Dentistry</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">Cosmetic Dentistry</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">Aesthetic Treatments</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">Orthodontics</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">Dental Implants</a></li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-white text-sm font-semibold mb-6 uppercase tracking-widest">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">Privacy policy</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">Term of use</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block font-sans">Cookie policy</a></li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-end justify-between pt-12 border-t border-white/10"
        >
          <div className="text-[12vw] md:text-[8vw] font-light leading-none tracking-tighter mb-8 md:mb-0 opacity-90 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            AQ's Dental
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-12 items-start md:items-center pb-2">
            <div className="text-xs text-white/50 whitespace-nowrap font-sans uppercase tracking-wider">
              © 2026 AQ's Dental & Aesthetic Clinic
            </div>
            <div className="text-xs text-white/50 whitespace-nowrap font-sans uppercase tracking-wider">
              All rights reserved
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
