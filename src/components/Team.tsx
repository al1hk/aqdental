import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Team() {
  const doctors = [
    {
      name: "Dr. Emily Carter",
      role: "General Dentist",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop"
    },
    {
      name: "Dr. Michael Novak",
      role: "Orthodontist",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop"
    },
    {
      name: "Dr. Sophia Bennett",
      role: "Oral & Implant Surgeon",
      image: "https://images.unsplash.com/photo-1594824436951-7f12bc414286?q=80&w=400&auto=format&fit=crop"
    },
    {
      name: "Dr. Daniel Rossi",
      role: "Pediatric Dentist",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&auto=format&fit=crop"
    }
  ];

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
    <section id="team" className="px-6 py-24 md:px-12 lg:px-24 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col md:flex-row justify-between items-start gap-8 mb-20"
        >
          <div className="max-w-2xl">
            <motion.h2 variants={itemVariants} className="text-[2.5rem] md:text-[4rem] font-light text-slate-900 mb-6 leading-[1.05] tracking-tight">
              Our team of experts specialized care for every dental need
            </motion.h2>
            <motion.p variants={itemVariants} className="text-slate-500 text-base md:text-lg max-w-lg leading-relaxed font-sans">
              Our multidisciplinary team combines experience, precision, and a patient-centered approach to deliver comprehensive dental care in one trusted clinic.
            </motion.p>
          </div>
          <motion.div variants={itemVariants} className="flex items-center gap-3 bg-brand-light/50 px-5 py-2.5 rounded-full border border-brand-blue/10">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-blue shadow-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <span className="text-xs font-semibold text-brand-blue uppercase tracking-widest">Dental Specialists</span>
          </motion.div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
        >
          {doctors.map((doctor, index) => (
            <motion.div key={index} variants={itemVariants} className="flex flex-col items-center text-center group cursor-pointer">
              <div className="relative w-48 h-48 mb-8">
                <div className="absolute inset-0 rounded-full bg-brand-light scale-0 group-hover:scale-105 transition-transform duration-500 ease-out"></div>
                <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-100 border-4 border-white shadow-xl shadow-slate-200/50 z-10">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg z-20 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-brand-dark flex items-center justify-center text-white">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-medium text-slate-900 mb-2 group-hover:text-brand-blue transition-colors duration-300">{doctor.name}</h3>
              <p className="text-slate-500 text-sm font-sans uppercase tracking-wider font-medium">{doctor.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
