import { ChevronDown, ChevronUp, Play } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = [
    {
      question: "How often should I visit the dentist?",
      answer: "We recommend scheduling a check-up and professional cleaning every 6 months. However, your dentist may suggest more frequent visits depending on your oral health needs."
    },
    {
      question: "Are dental treatments painful?",
      answer: "Modern dentistry has advanced significantly to minimize discomfort. We use state-of-the-art techniques and local anesthesia to ensure your treatments are as pain-free as possible."
    },
    {
      question: "Do you offer dental implants?",
      answer: "Yes, we offer comprehensive dental implant services, from single tooth replacement to full mouth restorations, using advanced 3D planning for precise placement."
    },
    {
      question: "Do you treat children?",
      answer: "Absolutely! Our pediatric dentistry team is specially trained to provide gentle, comprehensive care for children of all ages in a welcoming environment."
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="faq" className="px-6 py-24 md:px-12 lg:px-24 bg-brand-bg overflow-hidden">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex-1"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-blue shadow-sm">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <span className="text-sm font-semibold text-brand-blue uppercase tracking-widest">FAQ</span>
          </motion.div>

          <motion.div variants={itemVariants} className="relative w-64 h-64 mx-auto lg:mx-0 rounded-full bg-gradient-to-br from-brand-light to-[#DCE8F5] flex items-center justify-center mb-12 overflow-hidden shadow-2xl shadow-brand-blue/10 border-8 border-white group">
            <div className="absolute inset-0 bg-brand-blue/5 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=400&auto=format&fit=crop" 
              alt="Tooth model" 
              className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
          </motion.div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex-[2]"
        >
          <motion.h2 variants={itemVariants} className="text-[2.5rem] md:text-[4rem] font-light text-slate-900 mb-16 leading-[1.05] tracking-tight max-w-2xl">
            Get clear answers to your questions
          </motion.h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div 
                variants={itemVariants}
                key={index} 
                className={`border-b border-slate-200/60 pb-6 transition-all duration-300 ${openIndex === index ? 'pt-2' : ''}`}
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex items-center justify-between text-left group py-4"
                >
                  <span className={`text-xl md:text-2xl font-medium transition-colors duration-300 ${openIndex === index ? 'text-brand-blue' : 'text-slate-800 group-hover:text-brand-blue'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${openIndex === index ? 'bg-brand-blue text-white shadow-md' : 'bg-slate-100 text-slate-400 group-hover:bg-brand-light group-hover:text-brand-blue'}`}>
                    {openIndex === index ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 pb-6 flex flex-col md:flex-row gap-8 items-start">
                        <p className="text-slate-500 text-base md:text-lg leading-relaxed max-w-lg flex-1 font-sans">
                          {faq.answer}
                        </p>
                        
                        {index === 0 && (
                          <div className="flex-1 flex flex-col items-start gap-6 w-full md:w-auto">
                            <button className="bg-brand-dark text-white px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide hover:bg-brand-blue transition-colors shadow-lg shadow-brand-dark/20">
                              Learn more
                            </button>
                            
                            <div className="relative rounded-2xl overflow-hidden aspect-video w-full max-w-[240px] bg-slate-100 group cursor-pointer ml-auto shadow-xl shadow-slate-200/50 border border-white">
                              <img 
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=400&auto=format&fit=crop" 
                                alt="Dental video thumbnail" 
                                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors duration-500"></div>
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center text-brand-dark group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-lg">
                                  <Play className="w-5 h-5 fill-current ml-1" />
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
