import React, { useState } from 'react';
import { MetaMindsLogo } from './Header';
import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  FileText, 
  HelpCircle, 
  Sparkles
} from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [modalType, setModalType] = useState<'privacy' | 'terms' | 'refund' | 'disclaimer' | null>(null);

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <footer className="bg-charcoal text-white pt-24 pb-12 px-6 md:px-12 relative overflow-hidden border-t border-neutral-850">
      {/* Premium ambient light flare in background */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-b from-[#0066CC]/10 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-y-1/2 w-[400px] h-[250px] bg-gradient-to-t from-[#66CC00]/5 to-transparent rounded-full blur-[100px] pointer-events-none" />
      
      {/* Decorative dot matrix background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-800"
        >
          {/* Brand/Hero Copy block */}
          <motion.div variants={itemVariants} className="md:col-span-5 flex flex-col justify-between">
            <div>
              {/* Brand Logo replacing the removed h3 heading */}
              <div className="mb-4">
                <MetaMindsLogo lightBg={false} />
              </div>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-sm font-medium">
                Build real projects with AI. No experience needed.
              </p>
            </div>

            {/* Micro branding */}
            <div className="mt-8 flex items-center gap-2 text-neutral-500 font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-[#66CC00] animate-pulse" />
              <span>Session active &middot; MetaMinds Academy</span>
            </div>
          </motion.div>

          {/* Links grid */}
          <motion.div variants={itemVariants} className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10">
            
            {/* Column: Quick Links */}
            <div>
              <h4 className="font-sans font-extrabold text-xs uppercase tracking-wider text-neutral-300 mb-6 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0066CC]" /> Quick Links
              </h4>
              <ul className="space-y-3.5 text-sm">
                <li>
                  <button 
                    onClick={() => onNavigate('hero')} 
                    className="text-neutral-400 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center gap-1 cursor-pointer font-medium text-left"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('about')} 
                    className="text-neutral-400 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center gap-1 cursor-pointer font-medium text-left"
                  >
                    Curriculum
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('work')} 
                    className="text-neutral-400 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center gap-1 cursor-pointer font-medium text-left"
                  >
                    Projects
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('faqs')} 
                    className="text-neutral-400 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center gap-1 cursor-pointer font-medium text-left"
                  >
                    FAQs
                  </button>
                </li>
              </ul>
            </div>

            {/* Column: Legal */}
            <div>
              <h4 className="font-sans font-extrabold text-xs uppercase tracking-wider text-neutral-300 mb-6 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#66CC00]" /> Legal
              </h4>
              <ul className="space-y-3.5 text-sm">
                <li>
                  <button 
                    onClick={() => setModalType('privacy')}
                    className="text-neutral-400 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center gap-1 cursor-pointer font-medium text-left"
                  >
                    Privacy
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setModalType('terms')}
                    className="text-neutral-400 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center gap-1 cursor-pointer font-medium text-left"
                  >
                    Terms
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setModalType('refund')}
                    className="text-neutral-400 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center gap-1 cursor-pointer font-medium text-left"
                  >
                    Refund
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setModalType('disclaimer')}
                    className="text-neutral-400 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center gap-1 cursor-pointer font-medium text-left"
                  >
                    Disclaimer
                  </button>
                </li>
              </ul>
            </div>

            {/* Column: Contact */}
            <div>
              <h4 className="font-sans font-extrabold text-xs uppercase tracking-wider text-neutral-300 mb-6 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Contact
              </h4>
              <ul className="space-y-3.5 text-sm">
                <li>
                  <a 
                    href="https://wa.me/919600123098"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-400 hover:text-[#66CC00] transition-all duration-300 hover:translate-x-1 flex items-center gap-1.5 font-medium"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a 
                    href="mailto:hello@metaminds.academy"
                    className="text-neutral-400 hover:text-[#0066CC] transition-all duration-300 hover:translate-x-1 flex items-center gap-1.5 font-medium"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a 
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="text-neutral-400 hover:text-pink-500 transition-all duration-300 hover:translate-x-1 flex items-center gap-1.5 font-medium"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a 
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="text-neutral-400 hover:text-red-500 transition-all duration-300 hover:translate-x-1 flex items-center gap-1.5 font-medium"
                  >
                    YouTube
                  </a>
                </li>
              </ul>
            </div>

          </motion.div>
        </motion.div>

        {/* Footer bottom bar */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 text-xs text-neutral-500 font-sans font-medium"
        >
          <p className="order-2 sm:order-1 text-center sm:text-left">
            &copy; 2026 MetaMinds Academy. All Rights Reserved.
          </p>
          <div className="order-1 sm:order-2 flex items-center gap-4">
            <span className="text-neutral-700">|</span>
            <div className="flex items-center gap-1 text-neutral-400 hover:text-white transition-colors duration-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0066CC]" />
              <span>Vibe Coding Pioneers</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Sleek inline interactive modals for Legal Policies */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl max-w-lg w-full relative shadow-2xl animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setModalType(null)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white text-sm font-bold bg-neutral-800 hover:bg-neutral-700 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200"
            >
              &times;
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0066CC]/10 flex items-center justify-center text-[#0066CC]">
                {modalType === 'privacy' && <ShieldAlert className="w-5 h-5" />}
                {modalType === 'terms' && <FileText className="w-5 h-5" />}
                {modalType === 'refund' && <Sparkles className="w-5 h-5" />}
                {modalType === 'disclaimer' && <HelpCircle className="w-5 h-5" />}
              </div>
              <h3 className="text-xl font-bold font-sans capitalize text-white">
                {modalType} Policy
              </h3>
            </div>
            <div className="text-neutral-300 text-sm leading-relaxed space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {modalType === 'privacy' && (
                <>
                  <p>Your privacy is very important to us. MetaMinds Academy takes strict measures to protect your digital identity and learning telemetry.</p>
                  <p>We do not sell, rent, or lease your educational records or usage logs to any advertising partners. Any data captured during coding interactions is utilized strictly to provide personalized coding assistants.</p>
                </>
              )}
              {modalType === 'terms' && (
                <>
                  <p>Welcome to MetaMinds Academy. By joining our courses, you agree to unleash your potential using modern AI-Powered workflows respectfully.</p>
                  <p>All source codes, course assets, curriculum material, and proprietary libraries are provided for your single educational access. Any bulk commercial distribution without permission is strictly prohibited.</p>
                </>
              )}
              {modalType === 'refund' && (
                <>
                  <p>We are fully confident in our curriculum. We offer a 100% money-back guarantee if you are not fully satisfied with your learning progress.</p>
                  <p>To request a refund, please reach out to us via email or WhatsApp within 14 days of purchase. We process all refunds within 3-5 business days with no questions asked.</p>
                </>
              )}
              {modalType === 'disclaimer' && (
                <>
                  <p>AI is a rapidly evolving tool. MetaMinds Academy teaches state-of-the-art methodology, prompting structures, and coding workflows.</p>
                  <p>While we train you to build real-world software incredibly fast, individual performance and job metrics vary based on consistency, practice, and personal drive.</p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setModalType(null)}
                className="bg-[#0066CC] hover:bg-[#0066CC]/90 text-white font-semibold text-xs px-5 py-2.5 rounded-xl cursor-pointer transition-colors duration-200"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
