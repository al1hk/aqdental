import { Star, CheckCircle } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mansoor",
    treatment: "Porcelain Veneers & Smile Makeover",
    location: "Verified Patient",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    quote: "I've always suffered from intense dental anxiety, but the tranquil ambiance and gentle hands at the clinic completely changed my perspective. My veneers look astonishingly natural, not artificially opaque. Truly world-class!",
    rating: 5,
  },
  {
    id: 2,
    name: "Imran Sheikh",
    treatment: "Clear Aligners Therapy",
    location: "Verified Patient",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    quote: "From the initial 3D digital scan to the final retainer, the orthodontic team was remarkable. My teeth were completely aligned in 9 months without any metal brackets. Highly recommend!",
    rating: 5,
  },
  {
    id: 3,
    name: "Dr. Ayesha Tariq",
    treatment: "Dental Implant & Crown",
    location: "Verified Patient",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    quote: "As a physician myself, sterile clinical rigor was my highest requirement. The sterilization standards here are impeccable. The implant procedure was virtually painless and felt like a normal filling.",
    rating: 5,
  },
  {
    id: 4,
    name: "Kamran Zuberi",
    treatment: "Laser Enamel Whitening",
    location: "Verified Patient",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "Did the in-clinic whitening right before an important family celebration. Zero tooth sensitivity during or after, and my teeth lightened by at least 6 shades in under an hour. Outstanding service!",
    rating: 5,
  },
  {
    id: 5,
    name: "Zainab Farooq",
    treatment: "Pediatric & Preventive Care",
    location: "Verified Patient",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    quote: "My 7-year-old was terrified of dentists due to a prior bad experience. The pediatric team made her giggle throughout the visit. She actually asked when we can go back to the clinic!",
    rating: 5,
  }
];

export default function Testimonials() {
  // Duplicated list for seamless infinite loop
  const marqueeItems = [...testimonials, ...testimonials];

  return (
    <section id="reviews" className="py-28 bg-[#F5F2EC] border-b border-[#E8E2D9] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 mb-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-brand-accent"></span>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-accent">
              Verified Patient Experiences
            </span>
            <span className="w-8 h-px bg-brand-accent"></span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#0B192C] leading-[1.12] tracking-tight mb-4">
            Authentic stories from patients who entrust us with{" "}
            <span className="font-fraunces-italic font-normal text-brand-accent">
              their radiant smiles.
            </span>
          </h2>
          <p className="text-slate-500 text-xs uppercase tracking-widest font-medium">
            Hover over any review to pause the stream
          </p>
        </div>
      </div>

      {/* Seamless Marquee Loop Track with Subtle Side Fades */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right Soft Fade Vignettes */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#F5F2EC] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#F5F2EC] to-transparent z-10 pointer-events-none"></div>

        {/* Marquee Track */}
        <div className="animate-marquee flex gap-8 px-4 py-4">
          {marqueeItems.map((item, index) => (
            <div 
              key={`${item.id}-${index}`}
              className="w-[320px] sm:w-[420px] shrink-0 bg-white border border-[#E8E2D9] p-8 md:p-9 flex flex-col justify-between hover:border-[#0B192C] hover:shadow-xl transition-all duration-300 select-none"
            >
              <div>
                {/* Rating & Treatment */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex gap-1 text-[#EAB308]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-brand-accent uppercase tracking-wider">
                    {item.treatment}
                  </span>
                </div>

                <p className="font-fraunces text-slate-800 text-base md:text-lg leading-relaxed mb-8 italic font-light">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Patient Attribution */}
              <div className="flex items-center gap-4 pt-6 border-t border-[#EFEAE2]">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-11 h-11 rounded-none object-cover border border-[#E8E2D9]"
                  loading="lazy"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-semibold text-sm text-[#0B192C]">{item.name}</h4>
                    <CheckCircle className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                  </div>
                  <p className="text-xs text-slate-500">{item.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


