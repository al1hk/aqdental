import { ChevronDown, ChevronUp, PhoneCall, MessageSquare, HelpCircle } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = [
    {
      question: "How does the initial consultation and digital smile evaluation work?",
      answer: "During your comprehensive 45-minute consultation, our specialists perform high-resolution digital 3D intraoral scans, assess your facial aesthetic balance, and discuss your goals. You will view a simulation of expected outcomes before any treatment commences."
    },
    {
      question: "Will I experience any pain or discomfort during my procedures?",
      answer: "No. Our clinic operates on a strict zero-discomfort protocol. We use computer-controlled micro-anesthetic delivery that eliminates the painful stinging of traditional injections, accompanied by a tranquil, sensory-calming clinic environment."
    },
    {
      question: "What are the clinic's operating days and timings?",
      answer: "We are located at Medical Arts Pavilion, Central Medical Boulevard. We welcome patients Monday through Saturday from 12:00 PM to 8:00 PM, and on Friday from 2:00 PM to 8:00 PM."
    },
    {
      question: "How long do porcelain veneers and cosmetic restorations typically last?",
      answer: "With routine preventive care and biannual checkups, our ultra-high-density porcelain veneers and zirconia restorations typically maintain their immaculate luster and strength for 15 to 20+ years."
    },
    {
      question: "Can I book an appointment online or via WhatsApp?",
      answer: "Yes! You can choose your preferred specialist, treatment type, and time slot directly using the booking form below, or contact our concierge via WhatsApp for priority same-day scheduling."
    }
  ];

  return (
    <section id="faq" className="px-6 py-28 md:px-12 lg:px-16 bg-[#FAF9F6] border-b border-[#E8E2D9]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20">
        
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-px bg-brand-accent"></span>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-accent">
                Patient Clarity & Guidance
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#0B192C] leading-[1.12] tracking-tight mb-6">
              Answers to clarify your{" "}
              <span className="font-fraunces-italic font-normal text-brand-accent">
                treatment journey.
              </span>
            </h2>

            <p className="text-slate-600 text-base leading-relaxed font-light mb-10">
              We believe thorough patient education and complete transparency are essential for trusting, enduring relationships.
            </p>
          </div>

          {/* Quick Contact Card */}
          <div className="p-8 bg-[#0B192C] text-white border border-brand-accent/30 mt-6">
            <h4 className="text-xl font-serif text-white font-normal mb-2">Have a specific question?</h4>
            <p className="text-slate-300 text-xs leading-relaxed mb-6 font-light">
              Our clinical concierge is available during clinic hours to assist with personalized inquiries and treatment guidance.
            </p>
            
            <div className="space-y-3">
              <a 
                href="https://wa.me/923232074800" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-3 bg-brand-accent hover:bg-brand-accent-hover text-[#0B192C] text-xs uppercase tracking-[0.15em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp (0323 2074800)</span>
              </a>
              <a 
                href="tel:+923232074800" 
                className="w-full py-3 border border-white/20 hover:border-white text-white text-xs uppercase tracking-[0.15em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5 text-brand-accent" />
                <span>Call Desk: 0323 2074800</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Accordion Column */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-[#E8E2D9] border-y border-[#E8E2D9]">
            {faqs.map((faq, index) => (
              <div key={index} className="py-6">
                <button 
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex items-center justify-between text-left py-2 group cursor-pointer"
                >
                  <span className={`text-lg md:text-xl font-serif pr-6 transition-colors ${openIndex === index ? 'text-brand-accent' : 'text-[#0B192C] group-hover:text-brand-accent'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 border shrink-0 flex items-center justify-center transition-all ${openIndex === index ? 'border-brand-accent bg-brand-accent text-[#0B192C]' : 'border-[#0B192C]/20 text-[#0B192C] group-hover:border-brand-accent'}`}>
                    {openIndex === index ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pb-2 text-slate-600 text-sm md:text-base leading-relaxed font-light">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

