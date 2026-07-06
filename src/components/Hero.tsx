import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Star } from 'lucide-react';

interface HeroProps {
  onBookMeeting: () => void;
  onViewWork: () => void;
}

// Custom Reels icon as shown in the screenshot
export const ReelsIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <span className={`inline-flex items-center justify-center bg-gradient-to-tr from-[#0066CC] to-[#66CC00] rounded-xl shadow-[0_4px_12px_rgba(0,102,204,0.3)] border border-white/30 p-2 ${className}`}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full text-white">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M3 9h18" />
      <path d="M9 3v6" />
      <path d="M15 3v6" />
      <path d="M3 15h18" />
      <path d="m10 12 5 3-5 3v-6Z" fill="currentColor" />
    </svg>
  </span>
);

// TikTok icon
const TikTokIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-neutral-800">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.81-.74-3.94-1.69a6.83 6.83 0 0 1-2.14-2.83c-.03 2.15-.02 4.3-.03 6.45-.08 3.16-1.55 6.27-4.46 7.64-2.92 1.44-6.66.97-9.08-1.2A8.04 8.04 0 0 1 .43 12.33c-.22-3.15 1.12-6.39 3.65-8.14 2.37-1.72 5.67-2.02 8.35-.78a7.84 7.84 0 0 1 1.77 1.12c-.01-1.54-.01-3.08-.01-4.63h.33v.12ZM11.9 8.24c-1.57-.46-3.37.13-4.22 1.57-.84 1.4-.41 3.39.95 4.3 1.34.93 3.36.43 4.12-.99.55-.98.5-2.22.49-3.32h-.03c-.44-.01-.88-.01-1.31-.01l-.01.35c.01 1.35-.14 2.82-1.32 3.61a2.38 2.38 0 0 1-2.99-.23c-.76-.73-.97-1.92-.48-2.83.6-1.15 1.95-1.74 3.19-1.37.53.16.98.53 1.3 1.01V8.24h.02Z" />
  </svg>
);

// YouTube Shorts icon
const YouTubeShortsIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#FF0000]">
    <path d="M17.771 9.708a3.033 3.033 0 0 0-2.313-2.373 3.033 3.033 0 0 0-3.111 1.365L9.61 13.255a1.213 1.213 0 0 1-1.632.518 1.213 1.213 0 0 1-.518-1.632l2.737-4.555a3.033 3.033 0 0 0-2.313-4.555 3.033 3.033 0 0 0-3.111 1.365L2.037 8.951a5.459 5.459 0 0 0 4.12 7.74 5.459 5.459 0 0 0 5.124-3.112l2.737-4.555a1.213 1.213 0 0 1 1.632-.518 1.213 1.213 0 0 1 .518 1.632l-2.737 4.555a3.033 3.033 0 0 0 2.313 4.555 3.033 3.033 0 0 0 3.111-1.365l2.737-4.555a5.459 5.459 0 0 0-4.12-7.74z" />
  </svg>
);

// Facebook icon
const FacebookIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#1877F2]">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

// Instagram Gradient Icon
const InstagramIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#E1306C]">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export const Hero: React.FC<HeroProps> = ({ onBookMeeting, onViewWork }) => {
  // Orbit animations logic
  const orbitDuration = 45; // seconds for full orbit

  const orbitContainerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: orbitDuration,
        ease: 'linear',
        repeat: Infinity,
      },
    },
  };

  const counterOrbitVariants = {
    animate: {
      rotate: -360,
      transition: {
        duration: orbitDuration,
        ease: 'linear',
        repeat: Infinity,
      },
    },
  };

  return (
    <section id="hero" className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 md:px-8 py-16 overflow-hidden select-none">
      
      {/* 1. Orbiting Background Circle Path */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute w-[320px] h-[320px] sm:w-[500px] sm:h-[500px] md:w-[720px] md:h-[720px] rounded-full border border-neutral-200/50 -z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        
        {/* Animated Rotating Orbit Container */}
        <motion.div
          variants={orbitContainerVariants}
          animate="animate"
          className="relative w-full h-full"
        >
          {/* TikTok Icon - Positioned on Orbit */}
          <motion.div 
            variants={counterOrbitVariants}
            whileHover={{ scale: 1.15, rotate: 10 }}
            className="absolute top-[15%] left-[10%] -translate-x-1/2 -translate-y-1/2 bg-white border border-neutral-100 p-3 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.06)] cursor-pointer transition-shadow hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
            title="TikTok"
          >
            <TikTokIcon />
          </motion.div>

          {/* Facebook Icon - Positioned on Orbit */}
          <motion.div 
            variants={counterOrbitVariants}
            whileHover={{ scale: 1.15, rotate: -10 }}
            className="absolute bottom-[15%] left-[25%] -translate-x-1/2 -translate-y-1/2 bg-white border border-neutral-100 p-3 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.06)] cursor-pointer transition-shadow hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
            title="Facebook"
          >
            <FacebookIcon />
          </motion.div>

          {/* Instagram Icon - Positioned on Orbit */}
          <motion.div 
            variants={counterOrbitVariants}
            whileHover={{ scale: 1.15, rotate: 10 }}
            className="absolute top-[35%] right-[5%] -translate-x-1/2 -translate-y-1/2 bg-white border border-neutral-100 p-3 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.06)] cursor-pointer transition-shadow hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
            title="Instagram Reels"
          >
            <InstagramIcon />
          </motion.div>

          {/* YouTube Shorts Icon - Positioned on Orbit */}
          <motion.div 
            variants={counterOrbitVariants}
            whileHover={{ scale: 1.15, rotate: -10 }}
            className="absolute bottom-[20%] right-[15%] -translate-x-1/2 -translate-y-1/2 bg-white border border-neutral-100 p-3 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.06)] cursor-pointer transition-shadow hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
            title="YouTube Shorts"
          >
            <YouTubeShortsIcon />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative Blur Orbs */}
      <motion.div 
        animate={{
          y: [0, -18, 0],
          scale: [1, 1.05, 1],
          opacity: [0.8, 0.95, 0.8]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-10 w-72 h-72 bg-[#0066CC]/5 rounded-full filter blur-3xl -z-30" 
      />
      <motion.div 
        animate={{
          y: [0, 18, 0],
          scale: [1, 1.05, 1],
          opacity: [0.8, 0.95, 0.8]
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#66CC00]/5 rounded-full filter blur-3xl -z-30" 
      />



      {/* 3. Hero Headings */}
      <div className="max-w-4xl mx-auto z-10 px-2">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans font-extrabold text-4xl sm:text-6xl md:text-7xl leading-[1.08] tracking-tight text-neutral-900"
        >
          Agency That Makes Your
          <br className="hidden sm:block" />
          <motion.span 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic font-normal text-[#0066CC] relative inline-block mx-2 sm:mx-3"
          >
            Brand
          </motion.span>
          <motion.span
            animate={{ rotate: [0, -5, 5, -5, 0], scale: [1, 1.03, 0.98, 1.03, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 6 }}
            className="inline-block align-middle"
          >
            <ReelsIcon className="w-8 h-8 sm:w-11 sm:h-11 inline-block align-middle mx-1.5 mb-1.5 sm:mb-2.5" />
          </motion.span>
          <motion.span 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic font-normal text-[#66CC00] relative inline-block mx-1.5"
          >
            Unforgettable
          </motion.span>
        </motion.h1>

        {/* 4. Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-neutral-600 text-base sm:text-lg md:text-xl font-medium mt-6 max-w-2xl mx-auto"
        >
          Short-form video editing for Influencers, Creators and Brands
        </motion.p>

        {/* 5. CTAs Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <button
            onClick={onBookMeeting}
            className="w-full sm:w-auto overflow-hidden group bg-charcoal hover:bg-[#0066CC] text-white font-semibold text-base px-8 py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg active:scale-98"
          >
            <span>Get Started</span>
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            onClick={onViewWork}
            className="w-full sm:w-auto bg-white border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-800 font-semibold text-base px-8 py-4 rounded-xl transition-all duration-300 cursor-pointer shadow-xs active:scale-98"
          >
            View Our Works
          </button>
        </motion.div>
      </div>

      {/* Floating Sparkles decorative accent */}
      <motion.div 
        animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[15%] hidden lg:block opacity-40"
      >
        <svg className="w-8 h-8 text-[#66CC00] fill-[#66CC00]" viewBox="0 0 24 24">
          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
        </svg>
      </motion.div>
      <motion.div 
        animate={{ y: [0, 10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 left-[18%] hidden lg:block opacity-30"
      >
        <svg className="w-6 h-6 text-[#0066CC] fill-[#0066CC]" viewBox="0 0 24 24">
          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
        </svg>
      </motion.div>
    </section>
  );
};
