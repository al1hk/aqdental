import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const servicesList = [
  {
    id: "cosmetic",
    number: "01",
    name: "Porcelain Veneers & Bonding",
    description: "Custom handcrafted porcelain crafted to gently enhance your tooth shape, shade, and natural facial symmetry.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "orthodontics",
    number: "02",
    name: "Clear Aligners Therapy",
    description: "Virtually invisible, removable aligners that comfortably guide your teeth into optimal alignment without metal braces.",
    image: "https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "implants",
    number: "03",
    name: "Dental Implants",
    description: "Permanent, natural-feeling tooth replacements designed with computer precision for lifelong durability and ease.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "whitening",
    number: "04",
    name: "Laser Teeth Whitening",
    description: "Gentle in-clinic whitening that safely brightens your enamel up to 8 shades in a single relaxing 60-minute visit.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "restorative",
    number: "05",
    name: "Gentle Restorative Care",
    description: "Pain-free root canals, tooth-colored inlays, and crowns dedicated to saving and protecting your natural tooth structure.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "pediatric",
    number: "06",
    name: "Preventive & Family Dentistry",
    description: "Comprehensive checkups, deep cleanings, and anxiety-free pediatric visits for children and adults of all ages.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop",
  }
];

export default function Services() {
  const handleBookService = (serviceName: string) => {
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(new CustomEvent('select-service', { detail: { service: serviceName } }));
    }
  };

  return (
    <section id="services" className="px-6 py-28 md:px-12 lg:px-16 bg-[#F5F2EC] border-b border-[#E8E2D9]">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Simple, Pristine Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-brand-accent"></span>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-accent">
              Clinical Specialties
            </span>
            <span className="w-8 h-px bg-brand-accent"></span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#0B192C] leading-[1.12] tracking-tight mb-4">
            Thoughtful dental treatments,{" "}
            <span className="font-fraunces-italic font-normal text-brand-accent">
              crafted for your comfort.
            </span>
          </h2>

          <p className="text-slate-600 text-sm md:text-base font-light leading-relaxed">
            Select a service below to learn more or schedule your private consultation with our dedicated team.
          </p>
        </div>

        {/* Clean, Non-Confusing 3-Column Treatment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="bg-white border border-[#E8E2D9] flex flex-col justify-between group hover:border-[#0B192C] hover:shadow-lg transition-all duration-300"
            >
              {/* Image Frame */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-white/95 text-[#0B192C] px-2.5 py-1 text-[11px] font-serif font-medium shadow-sm">
                  {service.number}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7 sm:p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-serif text-[#0B192C] font-normal mb-3 group-hover:text-brand-accent transition-colors">
                  {service.name}
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6 font-light">
                  {service.description}
                </p>

                {/* Direct Simple Booking Action */}
                <div className="mt-auto pt-5 border-t border-[#EFEAE2]">
                  <button 
                    onClick={() => handleBookService(service.name)}
                    className="w-full py-3 border border-[#0B192C]/20 text-[#0B192C] group-hover:bg-[#0B192C] group-hover:text-white group-hover:border-[#0B192C] transition-all duration-300 text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Book Consultation</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}


