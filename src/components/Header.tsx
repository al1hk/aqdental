import { Menu, X, Phone, Clock, MapPin } from "lucide-react";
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

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Header height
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
      {/* Top Bar - Hidden on mobile, visible on desktop */}
      <div className={`hidden lg:flex items-center justify-between px-12 lg:px-24 py-2.5 absolute top-0 left-0 w-full z-50 text-white/80 text-xs font-sans tracking-wide transition-all duration-300 ${isScrolled ? 'opacity-0 pointer-events-none translate-y-[-100%]' : 'opacity-100 translate-y-0'}`}>
        <div className="flex items-center gap-6 max-w-[1400px] mx-auto w-full border-b border-white/10 pb-2.5 pt-2">
          <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
            <MapPin className="w-3.5 h-3.5" />
            <span>Shop #5 Family Heaven, Shaheed e Millat Road</span>
          </div>
          <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
            <Clock className="w-3.5 h-3.5" />
            <span>Mon - Sat: 12PM - 8PM | Fri: 2PM - 8PM</span>
          </div>
          <div className="ml-auto flex items-center gap-2 text-white font-medium hover:text-brand-light transition-colors cursor-pointer" onClick={() => scrollTo("book")}>
            <Phone className="w-3.5 h-3.5" />
            <span>Book Now</span>
          </div>
        </div>
      </div>

      <header 
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "top-0 bg-white/95 shadow-sm py-4 border-b border-slate-200/50" 
            : "top-0 lg:top-[40px] bg-transparent py-5 md:py-6"
        } px-6 md:px-12 lg:px-24`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <button onClick={() => scrollTo("home")} className="flex items-center gap-3 group">
            <div className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-300 overflow-hidden ${isScrolled ? 'bg-brand-dark shadow-md' : 'bg-white/10 border border-white/20'}`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isScrolled ? "white" : "white"} strokeWidth="2" className="relative z-10"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <div className="flex flex-col items-start">
              <span className={`text-xl md:text-2xl font-medium tracking-tight leading-none transition-colors duration-300 ${isScrolled ? 'text-slate-900' : 'text-white'}`}>AQ's Dental</span>
              <span className={`text-[10px] uppercase tracking-[0.2em] font-semibold mt-1 transition-colors duration-300 ${isScrolled ? 'text-slate-500' : 'text-white/70'}`}>& Aesthetic Clinic</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className={`hidden lg:flex items-center gap-10 px-8 py-3 rounded-full transition-all duration-300 ${isScrolled ? 'bg-slate-100/50' : 'bg-white/10 border border-white/20'}`}>
            {['About', 'Services', 'Doctors', 'Reviews'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase())} 
                className={`text-sm font-semibold transition-colors relative group ${isScrolled ? 'text-slate-600 hover:text-brand-dark' : 'text-white/80 hover:text-white'}`}
              >
                {item}
                <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out ${isScrolled ? 'bg-brand-blue' : 'bg-white'}`}></span>
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => scrollTo("book")}
              className={`relative overflow-hidden px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 group ${isScrolled ? 'bg-brand-dark text-white hover:bg-brand-blue' : 'bg-white text-brand-dark hover:bg-white/90 shadow-md'}`}
            >
              <span className="relative z-10">Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className={`lg:hidden relative z-50 p-2.5 rounded-full transition-all shadow-sm ${isScrolled ? 'text-slate-800 bg-slate-100 hover:bg-slate-200' : 'text-white bg-white/10 border border-white/20 hover:bg-white/20'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className={`w-5 h-5 ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`} /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white lg:hidden flex flex-col justify-center px-8"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="flex flex-col gap-8"
            >
              {['About', 'Services', 'Doctors', 'Reviews'].map((item, i) => (
                <motion.button 
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + (i * 0.05), duration: 0.3 }}
                  onClick={() => scrollTo(item.toLowerCase())} 
                  className="text-4xl font-light text-slate-900 text-left hover:text-brand-blue transition-colors"
                >
                  {item}
                </motion.button>
              ))}
              
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                onClick={() => scrollTo("book")}
                className="mt-8 bg-brand-dark text-white px-8 py-5 rounded-full text-lg font-medium w-full shadow-lg flex items-center justify-center gap-2"
              >
                Book Appointment
              </motion.button>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="mt-8 pt-8 border-t border-slate-200 flex flex-col gap-4 text-slate-500 font-sans"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-brand-blue" />
                  <span className="text-sm">Mon - Sat: 12PM - 8PM | Fri: 2PM - 8PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-brand-blue shrink-0" />
                  <span className="text-sm">Shop #5 Family Heaven, Shaheed e Millat Road</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
