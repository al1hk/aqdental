import { motion } from "motion/react";
import { Instagram, MapPin, Clock, Phone, Shield, Calendar } from "lucide-react";

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#040A12] text-white pt-24 pb-12 px-6 md:px-12 lg:px-16 border-t border-white/10 relative">
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          
          {/* Brand & Address Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border border-brand-accent/40 bg-white/5 flex items-center justify-center">
                <span className="font-serif italic text-xl text-brand-accent">A</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif text-white tracking-tight leading-none">
                  Aura <span className="font-fraunces-italic font-normal text-brand-accent">Dental</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] font-medium text-slate-400 mt-1">
                  & Aesthetic Clinic
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed font-light mb-8 max-w-sm">
              An accredited center of excellence for comprehensive dentistry, invisible orthodontics, and refined facial aesthetics.
            </p>

            {/* Quick Contact Specs */}
            <div className="space-y-3 text-xs text-slate-300 font-sans">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                <span>Medical Arts Pavilion, Central Medical Boulevard</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                <span>Mon – Sat: 12:00 PM – 8:00 PM | Fri: 2:00 PM – 8:00 PM</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                <a href="tel:+923232074800" className="hover:text-brand-accent transition-colors">
                  0323 2074800 / +92 323 2074800
                </a>
              </div>
            </div>
          </div>

          {/* Treatments Column */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-accent mb-6">
              Clinical Treatments
            </h4>
            <ul className="space-y-3 text-xs text-slate-400 font-sans">
              <li><button onClick={() => scrollTo("services")} className="hover:text-white transition-colors text-left">Porcelain Veneers & Bonding</button></li>
              <li><button onClick={() => scrollTo("services")} className="hover:text-white transition-colors text-left">Clear Aligners & Orthodontics</button></li>
              <li><button onClick={() => scrollTo("services")} className="hover:text-white transition-colors text-left">Computer-Guided Implants</button></li>
              <li><button onClick={() => scrollTo("services")} className="hover:text-white transition-colors text-left">Laser Enamel Whitening</button></li>
              <li><button onClick={() => scrollTo("services")} className="hover:text-white transition-colors text-left">Microscopic Root Canal Therapy</button></li>
              <li><button onClick={() => scrollTo("services")} className="hover:text-white transition-colors text-left">Pediatric Dental Hygiene</button></li>
            </ul>
          </div>

          {/* Clinic Directory */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-accent mb-6">
              The Clinic
            </h4>
            <ul className="space-y-3 text-xs text-slate-400 font-sans">
              <li><button onClick={() => scrollTo("about")} className="hover:text-white transition-colors text-left">Our Philosophy</button></li>
              <li><button onClick={() => scrollTo("team")} className="hover:text-white transition-colors text-left">Medical Faculty</button></li>
              <li><button onClick={() => scrollTo("experience")} className="hover:text-white transition-colors text-left">Sterilization Standards</button></li>
              <li><button onClick={() => scrollTo("reviews")} className="hover:text-white transition-colors text-left">Patient Testimonials</button></li>
              <li><button onClick={() => scrollTo("faq")} className="hover:text-white transition-colors text-left">Frequently Asked</button></li>
              <li><button onClick={() => scrollTo("book")} className="hover:text-white transition-colors text-left">Book Consultation</button></li>
            </ul>
          </div>

          {/* Social & Concierge Widget */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-accent mb-6">
              Clinic Community
            </h4>
            
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block p-5 bg-white/5 border border-white/10 hover:border-brand-accent/50 transition-all group mb-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-none bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shrink-0">
                  <Instagram className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-white group-hover:text-brand-accent transition-colors">
                    @auradentalclinic
                  </span>
                  <span className="text-[10px] text-slate-400">Official Instagram Page</span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-3 border-t border-white/10">
                <span>1,200+ Smiles</span>
                <span>•</span>
                <span>Clinical Portfolio</span>
              </div>
            </a>

            <button 
              onClick={() => scrollTo("book")}
              className="w-full py-3 bg-brand-accent hover:bg-brand-accent-hover text-[#0B192C] text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>
          </div>

        </div>

        {/* Bottom Credits & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-brand-accent" />
            <span>© 2026 Aura Dental & Aesthetic Clinic. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6 text-[11px]">
            <span>Medical Arts Pavilion</span>
            <span>•</span>
            <span>WHO Standard Sterilization Compliant</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

