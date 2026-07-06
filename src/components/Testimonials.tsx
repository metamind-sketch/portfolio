import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star } from 'lucide-react';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  ringColor: string;
  accentClass: string;
  position: { left?: string; right?: string; top: string };
  dotOffset?: string;
}

const testimonialsData: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Alan D.',
    role: 'Maison Laura Jewelry',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'The assembly quality is fantastic! The ease of including images and texts makes it incredibly easy to create professional videos in a much shorter time than using professional software.',
    rating: 5,
    ringColor: 'border-yellow-400',
    accentClass: 'bg-yellow-400',
    position: { left: '10%', top: '15%' },
    dotOffset: 'left-4 top-20'
  },
  {
    id: 't-2',
    name: 'Sarah K.',
    role: 'Solas Beauty & Wellness',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'The creative pacing, dynamic colors, and high-converting hooks grew our TikTok sales by over 140% in just six weeks. Truly exceptional work!',
    rating: 5,
    ringColor: 'border-green-400',
    accentClass: 'bg-green-400',
    position: { left: '2%', top: '50%' },
    dotOffset: 'left-10 top-2/3'
  },
  {
    id: 't-3',
    name: 'David B.',
    role: 'Nova Smart Tech',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Outstanding logo design and brand guidelines. Extremely clear and helped us establish unified visual elements across all our product apps.',
    rating: 5,
    ringColor: 'border-[#0066CC]',
    accentClass: 'bg-[#0066CC]',
    position: { left: '12%', top: '82%' },
    dotOffset: 'left-1/4 bottom-10'
  },
  {
    id: 't-4',
    name: 'Graham S.',
    role: 'Graham Stephens Capital',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'I run a serious financial media brand. The team crafted a premium style with gorgeous custom typography that respected my audience while maximizing watch time.',
    rating: 5,
    ringColor: 'border-red-500',
    accentClass: 'bg-red-500',
    position: { right: '11%', top: '12%' },
    dotOffset: 'right-12 top-24'
  },
  {
    id: 't-5',
    name: 'Sierra C.',
    role: 'Sierra Explores',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Working with them is like having a Hollywood team in my pocket. They understand narrative structure, pacing, and color grading perfectly.',
    rating: 5,
    ringColor: 'border-blue-500',
    accentClass: 'bg-blue-500',
    position: { right: '1%', top: '55%' },
    dotOffset: 'right-4 top-1/2'
  },
  {
    id: 't-6',
    name: 'Marcus J.',
    role: 'AeroFlow SaaS',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'We needed an elite developer and high-impact UI/UX designer. These landing pages look incredible and converted visitors at a record 24.5% rate.',
    rating: 5,
    ringColor: 'border-emerald-500',
    accentClass: 'bg-emerald-500',
    position: { right: '10%', top: '85%' },
    dotOffset: 'right-1/4 bottom-14'
  }
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeTestimonial = testimonialsData[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="about" className="py-24 bg-[#FAFDFD] px-6 md:px-12 relative overflow-hidden border-t border-neutral-100 select-none">
      
      {/* Curved dashed layout decor connector behind the card */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        <svg viewBox="0 0 1440 600" className="w-full h-full text-neutral-200/60" fill="none" stroke="currentColor" strokeWidth="1.5">
          {/* Subtle curved connecting paths */}
          <path d="M 150,150 Q 720,400 1290,150" strokeDasharray="6 6" />
          <path d="M 80,320 Q 720,520 1360,320" strokeDasharray="6 6" className="opacity-40" />
        </svg>
      </div>

      {/* Floating subtle colored decorative bubbles */}
      <div className="absolute top-1/3 left-10 w-4 h-4 rounded-full border-2 border-yellow-400 opacity-60 animate-pulse hidden lg:block" />
      <div className="absolute bottom-1/4 left-1/5 w-3 h-3 bg-blue-400 rounded-full opacity-40 hidden lg:block" />
      <div className="absolute top-1/4 right-12 w-3.5 h-3.5 rounded-full border-2 border-pink-400 opacity-50 hidden lg:block" />
      <div className="absolute bottom-1/3 right-8 w-2 h-2 bg-green-400 rounded-full opacity-60 hidden lg:block" />

      <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">

        {/* --- Custom Requested Title --- */}
        <div className="text-center mb-16 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-[#111827]">
            What Our Users Say About Us
          </h2>
          <p className="text-neutral-500 text-xs sm:text-sm mt-3 font-medium">
            Join the fast-growing brands and social creators who transformed their content performance and conversions.
          </p>
        </div>

        {/* --- Interactive Reviews Stage --- */}
        <div className="w-full relative min-h-[460px] md:min-h-[400px] flex items-center justify-center px-4">
          
          {/* High-fidelity Floating Client Avatars (Absolute positioning matching image, shown on all screen sizes) */}
          <div className="absolute inset-0 block pointer-events-auto">
            {testimonialsData.map((t, idx) => {
              const isActive = activeIndex === idx;
              return (
                <motion.button
                  key={t.id}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    left: t.position.left,
                    right: t.position.right,
                    top: t.position.top,
                  }}
                  animate={{
                    scale: isActive ? 1.2 : 1.0,
                    y: [0, idx % 2 === 0 ? -6 : 6, 0],
                  }}
                  transition={{
                    scale: { duration: 0.3, type: "spring", stiffness: 200, damping: 15 },
                    y: {
                      repeat: Infinity,
                      duration: 3 + (idx * 0.7),
                      ease: "easeInOut"
                    }
                  }}
                  className="absolute p-0.5 sm:p-1 bg-white rounded-full border border-neutral-100/80 shadow-md cursor-pointer transition-all focus:outline-none z-20 group"
                >
                  {/* Pulsing indicator when active */}
                  {isActive && (
                    <motion.span 
                      initial={{ scale: 0.8, opacity: 0.8 }}
                      animate={{ scale: 1.4, opacity: 0 }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                      className={`absolute -inset-2 rounded-full border-2 border-neutral-400/40 pointer-events-none`}
                    />
                  )}

                  {/* Aesthetic backing decoration shadows matching the screenshot */}
                  {t.id === 't-1' && (
                    <div className="absolute -top-1 -left-1 w-10 h-10 sm:w-16 sm:h-16 bg-yellow-400/20 rounded-full -z-10 blur-[2px]" />
                  )}
                  {t.id === 't-2' && (
                    <div className="absolute -inset-1 border border-green-400/30 rounded-full -z-10" />
                  )}
                  {t.id === 't-4' && (
                    <div className="absolute -top-1 -right-1 w-10 h-10 sm:w-16 sm:h-16 bg-red-400/20 rounded-full -z-10 blur-[2px]" />
                  )}
                  {t.id === 't-5' && (
                    <div className="absolute -inset-1 border border-blue-400/30 rounded-full -z-10" />
                  )}

                  <div className={`relative w-10 h-10 xs:w-12 xs:h-12 sm:w-16 sm:h-16 rounded-full border-2 sm:border-4 ${t.ringColor} overflow-hidden transition-all duration-300 ${
                    isActive ? 'scale-105 shadow-[0_0_12px_rgba(0,0,0,0.12)] ring-2 sm:ring-4 ring-neutral-900/5' : 'opacity-80 group-hover:opacity-100'
                  }`}>
                    <img 
                      src={t.avatar} 
                      alt={t.name} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Tiny notification-like active accent dot */}
                    {isActive && (
                      <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 ${t.accentClass} border border-white sm:border-2 rounded-full`} />
                    )}
                  </div>

                  {/* Name tooltip hover */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-neutral-900 text-white text-[9px] font-sans font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
                    {t.name}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Central Testimonial Card */}
          <motion.div 
            layout
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="w-[84%] xs:w-[86%] sm:w-full max-w-2xl bg-white border border-neutral-200/70 rounded-[32px] p-6 xs:p-8 sm:p-12 md:p-14 shadow-[0_20px_50px_rgba(0,0,0,0.03)] text-center relative z-10 cursor-pointer hover:shadow-[0_25px_60px_rgba(0,0,0,0.05)] transition-shadow duration-300"
          >
            {/* Testimonial Active Quote Narrative */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="space-y-5"
              >
                {/* Active Client Avatar - Centered with spring animation */}
                <div className="flex justify-center">
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0, rotate: -8 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 140, damping: 14 }}
                    className={`relative w-20 h-20 rounded-full border-4 ${activeTestimonial.ringColor} shadow-md overflow-hidden bg-neutral-50`}
                  >
                    <img 
                      src={activeTestimonial.avatar} 
                      alt={activeTestimonial.name} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                    {/* Tiny pulse ring */}
                    <span className="absolute inset-0 rounded-full ring-4 ring-white/30 animate-pulse pointer-events-none" />
                    {/* Active accent dot badge */}
                    <span className={`absolute bottom-0 right-0 w-4 h-4 rounded-full ${activeTestimonial.accentClass} border-2 border-white`} />
                  </motion.div>
                </div>

                {/* Author Info (At the top of the content inside the card) */}
                <div className="pb-1">
                  <div className="font-sans font-black text-neutral-900 text-base sm:text-lg">
                    {activeTestimonial.name}
                  </div>
                  <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mt-0.5">
                    {activeTestimonial.role}
                  </div>
                </div>

                {/* Elegant Star Rating block */}
                <div className="flex items-center justify-center gap-1">
                  {[...Array(activeTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400 stroke-1" />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-neutral-700 text-sm sm:text-base md:text-lg font-sans font-medium leading-relaxed max-w-lg mx-auto">
                  "{activeTestimonial.content}"
                </p>
              </motion.div>
            </AnimatePresence>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
