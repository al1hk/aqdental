import { Menu, X, Phone, Clock, MapPin, Calendar, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      {/* Top Luxury Announcement Bar */}
      <div className={`hidden lg:block w-full bg-[#07111E] text-slate-300 text-xs font-sans border-b border-white/10 transition-all duration-300 relative z-50 ${isScrolled ? 'opacity-0 h-0 overflow-hidden py-0' : 'opacity-100 py-2.5'}`}>
        <div className="max-w-[1400px] mx-auto px-8 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-8 text-[13px]">
            <div className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
              <MapPin className="w-3.5 h-3.5 text-brand-accent" />
              <span>Medical Arts Pavilion, Central Medical Boulevard</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
              <Clock className="w-3.5 h-3.5 text-brand-accent" />
              <span>Mon – Sat: 12:00 PM – 8:00 PM | Fri: 2:00 PM – 8:00 PM</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <a 
              href="tel:+923232074800" 
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-[13px]"
            >
              <Phone className="w-3.5 h-3.5 text-brand-accent" />
              <span>Direct: 0323 2074800</span>
            </a>
            <span className="text-white/20">|</span>
            <button 
              onClick={() => scrollTo("book")} 
              className="text-brand-accent hover:text-white transition-colors font-medium flex items-center gap-1.5 text-[13px] tracking-wide cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-brand-accent" />
              <span>Schedule Visit</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Luxury Header */}
      <header 
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "top-0 bg-[#0B192C]/95 backdrop-blur-md shadow-lg shadow-black/10 py-4 border-b border-white/10" 
            : "top-0 lg:top-[39px] bg-gradient-to-b from-[#07111E]/80 to-transparent py-6"
        } px-6 md:px-12 lg:px-16`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          
          {/* Brand Logo with Fraunces Italic */}
          <button onClick={() => scrollTo("home")} className="flex items-center gap-3 text-left group">
            <div className="w-10 h-10 border border-brand-accent/40 bg-white/5 flex items-center justify-center transition-all duration-300 group-hover:border-brand-accent group-hover:bg-brand-accent/10">
              <span className="font-serif italic text-xl text-brand-accent">A</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-serif text-white tracking-tight leading-none">
                Aura <span className="font-fraunces-italic font-normal text-brand-accent">Dental</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] font-medium text-slate-300/80 mt-1">
                & Aesthetic Clinic
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9">
            {[
              { label: "About", id: "about" },
              { label: "Treatments", id: "services" },
              { label: "Specialists", id: "team" },
              { label: "Experience", id: "experience" },
              { label: "Patient Reviews", id: "reviews" },
              { label: "FAQ", id: "faq" },
            ].map((item) => (
              <button 
                key={item.id}
                onClick={() => scrollTo(item.id)} 
                className="text-[13px] uppercase tracking-[0.15em] font-medium text-slate-200/90 hover:text-brand-accent transition-colors relative group py-2"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-brand-accent group-hover:w-full transition-all duration-300 ease-out"></span>
              </button>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            <button 
              onClick={() => scrollTo("book")}
              className="bg-brand-accent hover:bg-brand-accent-hover text-[#0B192C] px-6 py-2.5 text-xs uppercase tracking-[0.15em] font-semibold transition-all duration-300 flex items-center gap-2 shadow-md shadow-brand-accent/10 hover:shadow-brand-accent/20 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-white border border-white/20 hover:border-brand-accent transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-brand-accent" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0B192C] lg:hidden flex flex-col justify-between px-8 pt-28 pb-10 overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              {[
                { label: "About Clinic", id: "about" },
                { label: "Treatments & Services", id: "services" },
                { label: "Medical Specialists", id: "team" },
                { label: "Clinical Standards", id: "experience" },
                { label: "Patient Reviews", id: "reviews" },
                { label: "Frequently Asked", id: "faq" },
              ].map((item, i) => (
                <motion.button 
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                  onClick={() => scrollTo(item.id)} 
                  className="text-2xl font-serif text-white text-left hover:text-brand-accent transition-colors pb-3 border-b border-white/10 flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-brand-accent font-sans">0{i + 1}</span>
                </motion.button>
              ))}
              
              <button 
                onClick={() => scrollTo("book")}
                className="mt-6 bg-brand-accent text-[#0B192C] py-4 px-6 text-sm uppercase tracking-[0.15em] font-semibold text-center flex items-center justify-center gap-2 shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                Book Your Consultation
              </button>
            </div>

            <div className="pt-8 border-t border-white/10 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-accent shrink-0" />
                <span>Medical Arts Pavilion, Central Medical Boulevard</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-accent shrink-0" />
                <span>Mon – Sat: 12PM – 8PM | Fri: 2PM – 8PM</span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                <a href="tel:+923232074800" className="text-white hover:text-brand-accent font-medium transition-colors">
                  Call Clinic: 0323 2074800
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

