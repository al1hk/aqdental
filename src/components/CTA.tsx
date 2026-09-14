import React, { useState, useEffect } from "react";
import { Calendar as CalendarIcon, Clock, User, Phone, Mail, Stethoscope, FileText, CheckCircle2, MapPin, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";

const services = [
  "Comprehensive Consultation & 3D Scan",
  "Cosmetic Dentistry & Veneers",
  "Clear Aligners & Orthodontics",
  "Dental Implants & Restorations",
  "In-Clinic Laser Teeth Whitening",
  "Pain-Free Restorative & Endodontics",
  "Pediatric & Family Dentistry"
];

const doctors = [
  "Any Available Specialist",
  "Dr. Emily Carter (Lead Cosmetic Practitioner)",
  "Dr. Michael Novak (Consultant Orthodontist)",
  "Dr. Sophia Bennett (Implantologist & Surgeon)",
  "Dr. Daniel Rossi (Pediatric Specialist)"
];

const timeSlots = [
  "12:30 PM",
  "02:00 PM",
  "03:30 PM",
  "04:45 PM",
  "06:00 PM",
  "07:15 PM"
];

export default function CTA() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: services[0],
    doctor: doctors[0],
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
    time: timeSlots[1],
    notes: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    reference: string;
    name: string;
    service: string;
    doctor: string;
    date: string;
    time: string;
  } | null>(null);

  // Listen for external trigger events from Services and Team cards
  useEffect(() => {
    const handleServiceSelect = (e: any) => {
      if (e.detail?.service) {
        const match = services.find(s => s.toLowerCase().includes(e.detail.service.toLowerCase()) || e.detail.service.toLowerCase().includes(s.toLowerCase()));
        setFormData(prev => ({ ...prev, service: match || e.detail.service }));
      }
    };

    const handleDoctorSelect = (e: any) => {
      if (e.detail?.doctor) {
        const match = doctors.find(d => d.toLowerCase().includes(e.detail.doctor.toLowerCase()));
        setFormData(prev => ({ ...prev, doctor: match || e.detail.doctor }));
      }
    };

    window.addEventListener('select-service', handleServiceSelect);
    window.addEventListener('select-doctor', handleDoctorSelect);
    return () => {
      window.removeEventListener('select-service', handleServiceSelect);
      window.removeEventListener('select-doctor', handleDoctorSelect);
    };
  }, []);

  const generateWhatsAppUrl = (refId?: string) => {
    // Format date elegantly if provided
    let formattedDate = formData.date;
    try {
      if (formData.date) {
        const [year, month, day] = formData.date.split('-');
        if (year && month && day) {
          const dateObj = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
          formattedDate = dateObj.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          });
        }
      }
    } catch {
      formattedDate = formData.date;
    }

    const lines = [
      `*AURA DENTAL & AESTHETIC CLINIC*`,
      `_Appointment & Consultation Request_`,
      `----------------------------------------`,
      ``,
      `*APPOINTMENT DETAILS*`,
      refId ? `- *Reference ID:* #${refId}` : `- *Booking Status:* Priority Consultation Request`,
      `- *Requested Treatment:* ${formData.service || 'Comprehensive Dental Consultation'}`,
      `- *Specialist / Doctor:* ${formData.doctor || 'Next Available Specialist'}`,
      `- *Preferred Date:* ${formattedDate || 'Earliest Available Date'}`,
      `- *Preferred Time Slot:* ${formData.time || 'Flexible'}`,
      ``,
      `*PATIENT INFORMATION*`,
      `- *Full Name:* ${formData.name || 'Not provided'}`,
      `- *Contact Number:* ${formData.phone || 'Not provided'}`,
      formData.email ? `- *Email Address:* ${formData.email}` : null,
      ``,
      formData.notes ? `*REASON FOR VISIT / CLINICAL NOTES*\n"${formData.notes}"\n` : null,
      `----------------------------------------`,
      `_Please verify clinical availability and confirm this appointment slot._`
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/923232074800?text=${text}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const referenceId = `AD-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmedBooking({
        reference: referenceId,
        name: formData.name,
        service: formData.service,
        doctor: formData.doctor,
        date: formData.date,
        time: formData.time
      });
      toast.success("Appointment Request Received", {
        description: `Reference #${referenceId}. Forwarding details to clinic WhatsApp (0323 2074800)...`
      });
      // Automatically open WhatsApp chat with prefilled booking details
      window.open(generateWhatsAppUrl(referenceId), '_blank');
    }, 800);
  };

  return (
    <section id="book" className="px-6 py-28 md:px-12 lg:px-16 bg-[#07111E] text-white relative overflow-hidden border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-brand-accent"></span>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-accent">
              Online Appointment Booking
            </span>
            <span className="w-8 h-px bg-brand-accent"></span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light leading-[1.1] tracking-tight mb-6">
            Begin your journey to a <br />
            <span className="font-fraunces-italic font-normal text-brand-accent">
              timeless, confident smile.
            </span>
          </h2>

          <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
            Reserve your private consultation with our distinguished dental specialists. Dedicated time, zero wait times, and bespoke clinical attention.
          </p>
        </div>

        {/* Main Booking Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Comprehensive Appointment Form */}
          <div className="lg:col-span-8 bg-[#0B192C] border border-white/10 p-8 sm:p-12 shadow-2xl">
            <h3 className="text-2xl font-serif font-normal text-white mb-2">
              Patient & Appointment Details
            </h3>
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-8 font-sans">
              Please complete the required information below
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Patient Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-brand-accent absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Sarah Mansoor"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors placeholder:text-slate-500 font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Phone Number (WhatsApp) *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-brand-accent absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input 
                      type="tel"
                      required
                      placeholder="+92 (300) 123-4567"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors placeholder:text-slate-500 font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-brand-accent absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input 
                    type="email"
                    placeholder="patient@example.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors placeholder:text-slate-500 font-sans"
                  />
                </div>
              </div>

              {/* Row 3: Treatment & Doctor Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Select Treatment / Service *
                  </label>
                  <div className="relative">
                    <Sparkles className="w-4 h-4 text-brand-accent absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select 
                      value={formData.service}
                      onChange={e => setFormData({ ...formData, service: e.target.value })}
                      className="w-full pl-11 pr-8 py-3.5 bg-[#0D1E35] border border-white/15 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors font-sans cursor-pointer appearance-none"
                    >
                      {services.map((s, idx) => (
                        <option key={idx} value={s} className="bg-[#0B192C] text-white">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Preferred Specialist
                  </label>
                  <div className="relative">
                    <Stethoscope className="w-4 h-4 text-brand-accent absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select 
                      value={formData.doctor}
                      onChange={e => setFormData({ ...formData, doctor: e.target.value })}
                      className="w-full pl-11 pr-8 py-3.5 bg-[#0D1E35] border border-white/15 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors font-sans cursor-pointer appearance-none"
                    >
                      {doctors.map((doc, idx) => (
                        <option key={idx} value={doc} className="bg-[#0B192C] text-white">
                          {doc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 4: Preferred Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <CalendarIcon className="w-4 h-4 text-brand-accent absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input 
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date}
                      onChange={e => setFormData({ ...formData, date: e.target.value })}
                      className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors font-sans cursor-pointer [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Preferred Time Slot *
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-brand-accent absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select 
                      value={formData.time}
                      onChange={e => setFormData({ ...formData, time: e.target.value })}
                      className="w-full pl-11 pr-8 py-3.5 bg-[#0D1E35] border border-white/15 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors font-sans cursor-pointer appearance-none"
                    >
                      {timeSlots.map((slot, idx) => (
                        <option key={idx} value={slot} className="bg-[#0B192C] text-white">
                          {slot} (Clinic Hours: 12PM - 8PM)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 5: Notes / Symptoms */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                  Symptoms or Specific Requests (Optional)
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-brand-accent absolute left-4 top-4 pointer-events-none" />
                  <textarea 
                    rows={3}
                    placeholder="Describe any existing dental discomfort, aesthetic goals, or past medical conditions..."
                    value={formData.notes}
                    onChange={e => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors placeholder:text-slate-500 font-sans resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-accent hover:bg-brand-accent-hover text-[#0B192C] py-4 px-8 text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-3 transition-all duration-300 shadow-xl shadow-brand-accent/10 disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-[#0B192C]/30 border-t-[#0B192C] rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <CalendarIcon className="w-4 h-4" />
                      <span>Confirm Consultation Request</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-400 justify-center pt-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-accent" />
                <span>No upfront fees required • Rescheduling available anytime</span>
              </div>
            </form>
          </div>

          {/* Right Column: Clinic Location & Live Booking Summary */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Live Appointment Summary Card */}
            <div className="p-8 bg-white/5 border border-white/10 text-white">
              <span className="text-[10px] text-brand-accent uppercase tracking-[0.2em] font-semibold block mb-2">
                Real-Time Summary
              </span>
              <h4 className="text-xl font-serif text-white font-normal mb-6">
                Your Consultation Overview
              </h4>

              <div className="space-y-4 text-xs">
                <div className="flex justify-between pb-3 border-b border-white/10">
                  <span className="text-slate-400">Treatment:</span>
                  <span className="font-medium text-white text-right max-w-[180px]">{formData.service}</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-white/10">
                  <span className="text-slate-400">Doctor:</span>
                  <span className="font-medium text-white text-right max-w-[180px]">{formData.doctor}</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-white/10">
                  <span className="text-slate-400">Date:</span>
                  <span className="font-medium text-brand-accent">{formData.date}</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-white/10">
                  <span className="text-slate-400">Time:</span>
                  <span className="font-medium text-brand-accent">{formData.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Clinical Fee:</span>
                  <span className="font-medium text-white">Evaluated Post-Consult</span>
                </div>
              </div>
            </div>

            {/* Direct Clinic Information */}
            <div className="p-8 bg-[#0B192C] border border-brand-accent/30 text-white">
              <div className="flex items-center gap-2 text-brand-accent mb-4">
                <MapPin className="w-4 h-4" />
                <span className="text-xs uppercase tracking-widest font-semibold">Location & Timings</span>
              </div>

              <div className="text-sm font-serif text-white mb-2">
                Aura Dental & Aesthetic Clinic
              </div>
              <p className="text-slate-300 text-xs leading-relaxed mb-6 font-light">
                Medical Arts Pavilion, Central Medical Boulevard.
              </p>

              <div className="space-y-2 text-xs text-slate-300 mb-6 border-t border-white/10 pt-4">
                <div className="flex justify-between">
                  <span className="text-slate-400">Mon – Thu:</span>
                  <span className="font-medium text-white">12:00 PM – 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Friday:</span>
                  <span className="font-medium text-brand-accent">2:00 PM – 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Saturday:</span>
                  <span className="font-medium text-white">12:00 PM – 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sunday:</span>
                  <span className="font-medium text-slate-500">Closed (Emergencies by Call)</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs">
                <span className="text-slate-400 block mb-1">Direct Clinic Line & WhatsApp:</span>
                <a href="tel:+923232074800" className="text-white font-medium hover:text-brand-accent transition-colors">
                  0323 2074800 / +92 323 2074800
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Interactive Booking Confirmation Modal */}
      <AnimatePresence>
        {confirmedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0B192C] border border-brand-accent/40 text-white max-w-lg w-full p-8 md:p-10 relative shadow-2xl"
            >
              <button 
                onClick={() => setConfirmedBooking(null)}
                className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 border border-brand-accent bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-6">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <span className="text-brand-accent text-[11px] uppercase tracking-[0.2em] font-semibold block mb-1">
                Booking Request Confirmed
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-white mb-4">
                We look forward to welcoming you, {confirmedBooking.name}.
              </h3>

              <p className="text-slate-300 text-xs leading-relaxed mb-6 font-light">
                Your appointment request has been logged under reference code <strong className="text-brand-accent font-semibold">{confirmedBooking.reference}</strong>. Our clinical receptionist will call or message you shortly to confirm room allocation.
              </p>

              <div className="bg-white/5 border border-white/10 p-4 space-y-2 text-xs mb-8">
                <div className="flex justify-between">
                  <span className="text-slate-400">Treatment:</span>
                  <span className="font-medium text-white">{confirmedBooking.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Doctor:</span>
                  <span className="font-medium text-white">{confirmedBooking.doctor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Date & Time:</span>
                  <span className="font-medium text-brand-accent">{confirmedBooking.date} at {confirmedBooking.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Clinic:</span>
                  <span className="text-white">Medical Arts Pavilion, Central Medical Blvd</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button 
                  onClick={() => setConfirmedBooking(null)}
                  className="flex-1 bg-brand-accent hover:bg-brand-accent-hover text-[#0B192C] py-3 text-xs uppercase tracking-[0.15em] font-semibold text-center transition-colors"
                >
                  Done
                </button>
                <button 
                  onClick={() => window.open(generateWhatsAppUrl(confirmedBooking.reference), '_blank')}
                  className="py-3 px-6 border border-[#25D366]/40 hover:border-[#25D366] text-[#25D366] text-xs uppercase tracking-[0.15em] font-semibold text-center transition-colors cursor-pointer"
                >
                  Message on WhatsApp (0323 2074800)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

