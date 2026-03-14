import { motion } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    role: "Cosmetic Patient",
    image: "https://i.pravatar.cc/150?img=5",
    text: "I've always been anxious about dental visits, but the team at AQ's Dental completely changed that. The aesthetic results are beyond my expectations! My veneers look incredibly natural.",
    rating: 5,
  },
  {
    id: 2,
    name: "James L.",
    role: "Orthodontics",
    image: "https://i.pravatar.cc/150?img=11",
    text: "State-of-the-art facility and incredibly professional staff. My Invisalign treatment was seamless from start to finish. They explained every step clearly.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily R.",
    role: "General Dentistry",
    image: "https://i.pravatar.cc/150?img=9",
    text: "The best dental clinic in the city. The environment is so relaxing, and the doctors are incredibly gentle. I actually look forward to my checkups now!",
    rating: 5,
  },
  {
    id: 4,
    name: "Michael T.",
    role: "Implantology",
    image: "https://i.pravatar.cc/150?img=12",
    text: "After losing a tooth, I was devastated. The implant procedure here was painless, and the new tooth matches perfectly. Truly life-changing work.",
    rating: 5,
  },
  {
    id: 5,
    name: "Jessica W.",
    role: "Teeth Whitening",
    image: "https://i.pravatar.cc/150?img=4",
    text: "I came in for a whitening session before my wedding, and the results were stunning. The staff made me feel like a VIP the entire time.",
    rating: 5,
  }
];

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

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
    <section id="reviews" className="px-6 py-24 md:px-12 lg:px-24 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16"
        >
          <div>
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-dark shadow-sm">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <span className="text-sm font-semibold text-brand-blue uppercase tracking-widest">Patient Stories</span>
            </motion.div>
            <motion.h2 variants={itemVariants} className="text-[2.5rem] md:text-[4rem] font-light text-slate-900 max-w-2xl leading-[1.05] tracking-tight">
              Real smiles, <br/>
              <span className="font-medium text-brand-dark">real experiences.</span>
            </motion.h2>
          </div>
          
          {/* Desktop Navigation Controls */}
          <motion.div variants={itemVariants} className="hidden md:flex items-center gap-4 pb-4">
            <button 
              onClick={() => scroll('left')} 
              className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-dark hover:text-white hover:border-brand-dark hover:shadow-lg transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={() => scroll('right')} 
              className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-dark hover:text-white hover:border-brand-dark hover:shadow-lg transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-12 pt-4 items-stretch [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {testimonials.map((testimonial) => (
            <motion.div 
              key={testimonial.id}
              variants={itemVariants} 
              className="w-[85vw] md:w-[400px] shrink-0 snap-start bg-[#F8FAFC] rounded-[2rem] p-8 md:p-10 flex flex-col relative overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 min-h-[380px]"
            >
              <Quote className="absolute top-8 right-8 w-24 h-24 text-brand-blue/5 -rotate-12" />
              
              <div className="flex gap-1 text-[#F59E0B] mb-8 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              
              <p className="text-slate-700 text-lg leading-relaxed font-sans mb-10 relative z-10 flex-1">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 relative z-10 mt-auto pt-6 border-t border-slate-200/60">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mt-2 md:hidden">
          <button 
            onClick={() => scroll('left')} 
            className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-dark hover:text-white transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={() => scroll('right')} 
            className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-dark hover:text-white transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
