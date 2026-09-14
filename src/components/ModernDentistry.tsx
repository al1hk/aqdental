import { Calendar, ShieldCheck, Cpu, Heart, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function ModernDentistry() {
  const scrollToBook = () => {
    const bookSection = document.getElementById('book');
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const pillars = [
    {
      icon: ShieldCheck,
      title: "Class-B Autoclave Sterilization",
      desc: "Every surgical & diagnostic instrument undergoes a 5-step medical decontamination process exceeding global WHO clinic standards."
    },
    {
      icon: Cpu,
      title: "High-Definition 3D Scanning",
      desc: "Bid farewell to uncomfortable impressions. Digital intraoral cameras create flawless micro-accurate impressions in seconds."
    },
    {
      icon: Heart,
      title: "Gentle Pain-Free Dentistry",
      desc: "Computerized anesthetic delivery and gentle touch protocols ensure anxious patients feel entirely at ease throughout their visit."
    }
  ];

  return (
    <section id="experience" className="w-full bg-[#07111E] text-white relative py-28 px-6 md:px-12 lg:px-16 overflow-hidden border-b border-white/10">
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-px bg-brand-accent"></span>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-accent">
              Uncompromising Clinical Standards
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.12] tracking-tight text-white mb-6">
            Elevating modern dentistry into an{" "}
            <span className="font-fraunces-italic font-normal text-brand-accent">
              artful, reassuring ritual.
            </span>
          </h2>

          <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
            We believe clinical excellence and luxury hospitality should coexist. From soothing ambient acoustics to painless precision techniques, your peace of mind is paramount.
          </p>
        </div>

        {/* 3 Pillar Architectural Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="p-8 bg-white/5 border border-white/10 hover:border-brand-accent/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 border border-brand-accent/30 bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif text-white font-normal mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-2 text-xs text-brand-accent font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Clinical Protocol Verified</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Feature Highlight Banner */}
        <div className="p-8 md:p-12 border border-white/15 bg-gradient-to-r from-white/5 to-transparent flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-brand-accent text-xs uppercase tracking-[0.2em] font-semibold block mb-2">
              Bespoke Treatment Consultation
            </span>
            <h4 className="text-2xl md:text-3xl font-serif text-white font-light">
              Experience the difference at Aura Dental & Aesthetic Clinic.
            </h4>
          </div>

          <button 
            onClick={scrollToBook}
            className="w-full md:w-auto shrink-0 bg-brand-accent hover:bg-brand-accent-hover text-[#0B192C] px-8 py-4 text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-xl cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Schedule Your Visit</span>
          </button>
        </div>

      </div>
    </section>
  );
}

