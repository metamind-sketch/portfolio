import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { faqItems } from '../data';

interface FAQAccordionProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQAccordion: React.FC<FAQAccordionProps> = ({ question, answer, isOpen, onToggle }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    className={`group rounded-2xl border transition-all duration-300 overflow-hidden mb-4 ${
      isOpen
        ? 'bg-white border-[#0066CC] shadow-[0_12px_30px_rgba(0,102,204,0.06)]'
        : 'bg-white border-neutral-200/70 hover:border-neutral-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.02)]'
    }`}
  >
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between text-left px-6 py-5 cursor-pointer focus:outline-none select-none"
    >
      <div className="flex items-center gap-4">
        {/* Animated dynamic bullet point */}
        <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
          isOpen ? 'bg-[#0066CC] scale-125' : 'bg-[#66CC00] group-hover:scale-110'
        }`} />
        <span className={`font-sans font-extrabold text-sm sm:text-base pr-4 transition-colors duration-300 ${
          isOpen ? 'text-[#0066CC]' : 'text-neutral-800'
        }`}>
          {question}
        </span>
      </div>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
        isOpen ? 'bg-[#0066CC]/10 text-[#0066CC]' : 'bg-neutral-50 text-neutral-400 group-hover:bg-neutral-100 group-hover:text-neutral-600'
      }`}>
        <ChevronDown className={`w-4 h-4 transition-transform duration-500 ease-out ${isOpen ? 'rotate-180' : ''}`} />
      </div>
    </button>
    
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="px-6 pb-6 pt-1 border-t border-neutral-100/60">
            <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed max-w-3xl font-medium font-sans">
              {answer}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

export const FAQs: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1'); // default open first FAQ

  return (
    <section id="faqs" className="py-24 bg-neutral-50 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0066CC]/10 text-[#0066CC] rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" /> Course FAQ
          </div>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-neutral-900">
            Got queries? We have
            <br />
            <span className="font-serif italic font-normal text-[#66CC00] lowercase">the answers</span>
          </h2>
          <p className="text-neutral-500 text-sm md:text-base mt-4 max-w-xl mx-auto">
            Everything you need to know about the course structure, learning pace, WhatsApp support, and lifetime material access.
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-4">
          {faqItems.map((faq) => (
            <FAQAccordion
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={openId === faq.id}
              onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
            />
          ))}
        </div>

        {/* Dynamic CTA box */}
        <div className="mt-12 text-center p-6 border border-dashed border-neutral-200 rounded-2xl bg-neutral-100/50">
          <p className="text-neutral-500 text-xs font-medium">
            Still have an unanswered question about the course?
          </p>
          <button
            onClick={() => {
              window.open('https://wa.me/919600123098?text=Hello%20I%20have%20some%20questions%20about%20the%20course', '_blank');
            }}
            className="text-[#0066CC] text-xs font-bold hover:underline mt-2 inline-flex items-center gap-1 cursor-pointer focus:outline-none"
          >
            <Sparkles className="w-3.5 h-3.5" /> Contact support to help you decide
          </button>
        </div>

      </div>
    </section>
  );
};

export default FAQs;
