import { motion } from "motion/react";
import { ArrowUpRight, GraduationCap, Award } from "lucide-react";

export default function Team() {
  const doctors = [
    {
      name: "Dr. Emily Carter",
      credentials: "BDS, RDS, Aesthetic Restorations",
      role: "Lead Cosmetic Practitioner",
      experience: "12+ Years Experience",
      focus: "Porcelain Veneers & Smile Makeovers",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "Dr. Michael Novak",
      credentials: "BDS, FCPS (Orthodontics), MOrth",
      role: "Consultant Orthodontist",
      experience: "14+ Years Experience",
      focus: "Invisible Aligners & Complex Biomechanics",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "Dr. Sophia Bennett",
      credentials: "BDS, MDS (Oral & Maxillofacial Surgery)",
      role: "Implantologist & Oral Surgeon",
      experience: "15+ Years Experience",
      focus: "Computer-Guided Dental Implants",
      image: "https://images.unsplash.com/photo-1594824436951-7f12bc414286?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "Dr. Daniel Rossi",
      credentials: "BDS, Certificate in Pediatric Dentistry",
      role: "Pediatric & Preventive Specialist",
      experience: "10+ Years Experience",
      focus: "Gentle Infant & Child Dentistry",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop"
    }
  ];

  const handleBookDoctor = (docName: string) => {
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(new CustomEvent('select-doctor', { detail: { doctor: docName } }));
    }
  };

  return (
    <section id="team" className="px-6 py-28 md:px-12 lg:px-16 bg-[#FAF9F6] border-b border-[#E8E2D9]">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-px bg-brand-accent"></span>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-accent">
                Distinguished Specialists
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#0B192C] leading-[1.12] tracking-tight">
              Guided by experienced doctors dedicated to{" "}
              <span className="font-fraunces-italic font-normal text-brand-accent">
                your comfort & confidence.
              </span>
            </h2>
          </div>

          <p className="text-slate-600 text-sm md:text-base max-w-md font-light leading-relaxed">
            Our multi-disciplinary team combines internationally trained surgical precision, artistic cosmetic calibration, and warm bedside empathy.
          </p>
        </div>

        {/* Doctor Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white border border-[#E8E2D9] flex flex-col justify-between group hover:border-[#0B192C] hover:shadow-xl transition-all duration-500"
            >
              {/* Doctor Portrait */}
              <div className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden bg-slate-100">
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 bg-[#0B192C] text-white px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold">
                  {doctor.experience}
                </div>
              </div>

              {/* Doctor Details */}
              <div className="p-6 flex flex-col flex-1">
                <div className="text-[11px] font-semibold text-brand-accent uppercase tracking-wider mb-1">
                  {doctor.role}
                </div>

                <h3 className="text-xl font-serif text-[#0B192C] font-normal mb-1">
                  {doctor.name}
                </h3>

                <p className="text-xs text-slate-500 mb-4 font-sans">
                  {doctor.credentials}
                </p>

                <div className="mt-auto pt-4 border-t border-[#EFEAE2] space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <Award className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                    <span>{doctor.focus}</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleBookDoctor(doctor.name)}
                  className="w-full py-3 border border-[#0B192C]/30 text-[#0B192C] group-hover:bg-[#0B192C] group-hover:text-white transition-all duration-300 text-xs uppercase tracking-[0.15em] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Book with Doctor</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

