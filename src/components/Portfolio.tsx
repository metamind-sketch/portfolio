import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DynamicFluidAsset } from './DynamicFluidAsset';
import { 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Sparkles, 
  Palette, 
  CheckCircle, 
  Image as ImageIcon, 
  Briefcase, 
  User, 
  Users,
  Compass, 
  X,
  FileText,
  ArrowRight,
  Monitor,
  Heart,
  Cpu,
  Play,
  Pause,
  LayoutGrid
} from 'lucide-react';

interface PortfolioProps {
  onBookMeeting: () => void;
}

// 36 Authentic logos from the user's uploaded image model
const LOGO_SHOWCASE_ITEMS = [
  { id: 'coffee', name: 'Coffee Chat', sub: 'CoffeeChat', cat: 'Logo Designs', colors: ['#4E2A1D', '#FDFBF7'], desc: 'A warm, community-focused brand uniting coffee enthusiasts and conversation.', details: 'Combines a rich espresso palette with organic curves to represent connection over steam.', tools: ['Adobe Illustrator', 'Procreate'] },
  { id: 'fly', name: 'LOVE TO FLY', sub: 'Love to Fly', cat: 'Video Editing', colors: ['#0284C7', '#E0F2FE'], desc: 'High-end aeronautical branding with a soaring bird-heart motif.', details: 'Engineered for premium aviation services, combining fluid wind vectors with structural curves.', tools: ['Figma', 'Adobe Illustrator'] },
  { id: 'swimming', name: 'swimming', sub: 'Swimming Club', cat: 'Video Editing', colors: ['#0EA5E9', '#F0FDF4'], desc: 'Vibrant and playful aquatic typography with continuous fluid movement.', details: 'Tailored for professional athletic clubs, focusing on dynamic water splash mechanics.', tools: ['Adobe Illustrator', 'Figma'] },
  { id: 'success1', name: 'SUCCESS', sub: 'Success Ribbon', cat: 'Logo Designs', colors: ['#EF4444', '#3B82F6'], desc: 'Corporate double-ribbon S-curve showing infinite potential and global scaling.', details: 'Represents growth, financial convergence, and structural momentum for modern enterprises.', tools: ['Adobe Illustrator'] },
  { id: 'security', name: 'HOME SECURITY', sub: 'Home Security', cat: 'Ads Agency', colors: ['#DC2626', '#1E293B'], desc: 'Robust smart home protection shield containing an integrated security keyhole.', details: 'Designed for residential cybersecurity agencies, emphasizing physical and digital trust.', tools: ['Figma', 'Adobe Illustrator'] },
  { id: 'drawing', name: 'I LOVE DRAWING', sub: 'Love Drawing', cat: 'Poster Designs', colors: ['#EC4899', '#FFF1F2'], desc: 'A cheerful pencil heart representing creative expression and illustration values.', details: 'Features bright colored drawing leads arranged in a perfect geometric silhouette.', tools: ['Procreate', 'iPad Pro'] },
  { id: 'chathouse', name: 'Chat House', sub: 'Chat House', cat: 'Landing Page Design', colors: ['#06B6D4', '#ECFEFF'], desc: 'A welcoming residential layout intersecting with modern social communication nodes.', details: 'Perfect for local neighborhood networks, merging structural roofs with talk bubbles.', tools: ['Figma'] },
  { id: 'growtharrow', name: 'Growth Arrow', sub: 'Growth Arrow', cat: 'Logo Designs', colors: ['#3B82F6', '#EF4444'], desc: 'A cyclic momentum loop depicting trend forecasts and active financial growth.', details: 'Uses contrasting hot-and-cool vectors to illustrate dual-market agility and scale.', tools: ['Adobe Illustrator'] },
  { id: 'abstract', name: 'Abstract Shape', sub: 'Abstract Ribbon', cat: 'Landing Page Design', colors: ['#22C55E', '#111827'], desc: 'Futuristic 3D neon-ribbon design exploring space-bending brand values.', details: 'Features a beautiful green glossy wave gradient with a realistic dynamic shadow.', tools: ['Adobe Illustrator', 'Cinema 4D'] },
  { id: 'nll', name: 'N.LL SYMBOL', sub: 'NLL Symbol', cat: 'Logo Designs', colors: ['#475569', '#22C55E'], desc: 'A metallic letter "N" merged with a vibrant eco-tech green leaf outline.', details: 'Embodies sustainable technology, clean energy, and modern digital development standard.', tools: ['Figma', 'Adobe Illustrator'] },
  { id: 'diamond', name: 'DIAMOND', sub: 'Diamond Core', cat: 'Logo Designs', colors: ['#2563EB', '#E0F2FE'], desc: 'A clean geometric luxury diamond gemstone showcasing exquisite facets.', details: 'Tailored for high-end boutique houses, highlighting brilliance and geometric precision.', tools: ['Adobe Illustrator'] },
  { id: 'success2', name: 'SUCCESS', sub: 'Success S-Loop', cat: 'Logo Designs', colors: ['#DC2626', '#09090B'], desc: 'A continuous circular logo forming an elegant corporate S-curve.', details: 'A classic mark representing cyclic balance, complete loops, and industrial excellence.', tools: ['Adobe Illustrator'] },
  { id: 'mail', name: 'Fast Mail', sub: 'Fast Mail', cat: 'Ads Agency', colors: ['#EF4444', '#FFF5F5'], desc: 'A racing envelope icon utilizing pixel trails to signify rapid mail routing.', details: 'Created for dynamic logistics networks, showcasing horizontal momentum and velocity.', tools: ['Figma'] },
  { id: 'tax', name: 'TAX SERVICE', sub: 'Tax Service', cat: 'Logo Designs', colors: ['#27272A', '#F59E0B'], desc: 'A bold, high-contrast acronym containing a circular yellow pie-chart wedge.', details: 'Specifically engineered for financial advisers, symbolizing balance and asset sharing.', tools: ['Adobe Illustrator'] },
  { id: 'chatlock', name: 'Chat Lock', sub: 'Chat Lock', cat: 'Ads Agency', colors: ['#2563EB', '#EFF6FF'], desc: 'A blue conversational chat bubble wrapping a robust silver lock keyhole.', details: 'Optimized for encrypted messenger services, combining conversational ease with ironclad privacy.', tools: ['Figma'] },
  { id: 'infra1', name: 'infrastructure', sub: 'Blue Blueprint', cat: 'Landing Page Design', colors: ['#3B82F6', '#EFF6FF'], desc: 'Circular blueprint lineart representing soaring structural design frameworks.', details: 'Features fine vector grids, building columns, and blueprint coordinates.', tools: ['Adobe Illustrator'] },
  { id: 'starone', name: 'STAR ONE', sub: 'Star One', cat: 'Poster Designs', colors: ['#7C3AED', '#FFF1F2'], desc: 'An inspiring abstract figure lifting up a bright golden star.', details: 'Perfect for education or youth programs, representing individual achievement and support.', tools: ['Procreate', 'Adobe Illustrator'] },
  { id: 'spider', name: 'SPIDER', sub: 'Spider Emblem', cat: 'Poster Designs', colors: ['#78350F', '#FEF3C7'], desc: 'A highly symmetric geometric spider emblem with a retro gaming vibe.', details: 'A modular graphic design constructed using proportional segments and custom grids.', tools: ['Adobe Illustrator'] },
  { id: 'vision1', name: 'Healthy Vision', sub: 'Healthy Vision', cat: 'Poster Designs', colors: ['#14B8A6', '#F0FDFA'], desc: 'A clean medical-tech eye design centered around premium ocular health.', details: 'Combines dynamic eyelash vectors with a camera aperture lens shutter motif.', tools: ['Figma', 'Adobe Illustrator'] },
  { id: 'crown', name: 'CROWN', sub: 'Crown Smiley', cat: 'Video Editing', colors: ['#F97316', '#FEF3C7'], desc: 'A playful orange crown containing a happy smiling caricature inside.', details: 'Tailored for family brands and gaming servers, expressing warm lighthearted majesty.', tools: ['Adobe Illustrator', 'Procreate'] },
  { id: 'supreme', name: 'Supreme', sub: 'Supreme Loop', cat: 'Landing Page Design', colors: ['#16A34A', '#F0FDF4'], desc: 'A smooth, infinite green wave loop ribbon exploring continuous movement.', details: 'A modern design representing endless scalability, circular economy, and fluidity.', tools: ['Adobe Illustrator'] },
  { id: 'mind', name: 'Mind Puzzle', sub: 'Mind Puzzle', cat: 'Poster Designs', colors: ['#64748B', '#2563EB'], desc: 'A side-profile head outline with a bright blue puzzle piece in the core.', details: 'Perfect for mental health advocacy, cognitive research, and logical problem-solving.', tools: ['Figma', 'Adobe Illustrator'] },
  { id: 'laundry', name: 'the Laundry', sub: 'Laundry Swirl', cat: 'Ads Agency', colors: ['#0284C7', '#F0F9FF'], desc: 'A beautiful water swirl containing a pristine laundry t-shirt silhouette.', details: 'Represents freshness, eco-friendly cleaning soaps, and cyclic water motion.', tools: ['Adobe Illustrator'] },
  { id: 'computer', name: 'COMPUTER SERVICE', sub: 'Computer Service', cat: 'Ads Agency', colors: ['#10B981', '#ECFDF5'], desc: 'A green monitor frame enclosing a crossed screwdriver and wrench.', details: 'Ideal for hardware repairs and local tech hubs, showcasing instant tools support.', tools: ['Figma'] },
  { id: 'university', name: 'new university', sub: 'University Seal', cat: 'Poster Designs', colors: ['#D97706', '#FEF3C7'], desc: 'A classic academic seal with a prominent green letter "N" and laurels.', details: 'A prestigious visual symbol representing scholarship, history, and modern authority.', tools: ['Adobe Illustrator', 'InDesign'] },
  { id: 'cloud', name: 'Cloud Chat', sub: 'Cloud Chat', cat: 'Landing Page Design', colors: ['#DC2626', '#FEF2F2'], desc: 'A crimson red cloud with overlapping communication tails.', details: 'Designed for cloud-hosted chat services, prioritizing high speed and soft cloud curves.', tools: ['Figma'] },
  { id: 'vision2', name: 'Vision', sub: 'Vision Target', cat: 'Ads Agency', colors: ['#2563EB', '#EEF2F6'], desc: 'Concentric tech blue camera target lines outlining maximum precision.', details: 'Perfect for camera studios, optic laboratories, and spatial location services.', tools: ['Figma'] },
  { id: 'growthloop', name: 'Growth Arrow', sub: 'Growth Loop', cat: 'Logo Designs', colors: ['#10B981', '#EF4444'], desc: 'A continuous cycle of green and red momentum arrows.', details: 'Signifies market dualism, agile pivoting, and infinite economic feedback loops.', tools: ['Adobe Illustrator'] },
  { id: 'brainlock', name: 'BRAIN LOCK', sub: 'Brain Lock', cat: 'Ads Agency', colors: ['#06B6D4', '#ECFEFF'], desc: 'A high-contrast head profile with an integrated keyhole cut-out.', details: 'Tailored for intellectual property protections, cyber secrets, and brain security.', tools: ['Figma'] },
  { id: 'abstractwave', name: 'Abstract Shape', sub: 'Double Wave', cat: 'Landing Page Design', colors: ['#10B981', '#1E293B'], desc: 'Symmetrical lime green double wave lines representing perfect balance.', details: 'Created for creative modern consultancies, highlighting horizontal rhythm and wave curves.', tools: ['Adobe Illustrator'] },
  { id: 'infra2', name: 'infrastructure', sub: 'Skyscraper blueprint', cat: 'Landing Page Design', colors: ['#2563EB', '#EEF2F6'], desc: 'Skyscraper blueprint windows signifying architecture and design engineering.', details: 'A grid of vertical lines and lit cells representing towering architectural systems.', tools: ['Adobe Illustrator'] },
  { id: 'bulbfamily', name: 'BULB FAMILY', sub: 'Bulb Family', cat: 'Poster Designs', colors: ['#EC4899', '#FDF2F8'], desc: 'A happy lightbulb containing three smiling family light filaments.', details: 'An incredibly popular warm concept for creative family hubs and friendly workshops.', tools: ['Procreate', 'Adobe Illustrator'] },
  { id: 'multimedia', name: 'MULTIMEDIA', sub: 'Multimedia Vortex', cat: 'Video Editing', colors: ['#7C3AED', '#FFF1F2'], desc: 'A beautiful multi-colored vortex spiral of swirling brand ribbon petals.', details: 'Perfect for video networks, animation studios, and rich multimedia experiences.', tools: ['Adobe Illustrator', 'After Effects'] },
  { id: 'creativebrain', name: 'Creative Brain', sub: 'Brain Gears', cat: 'Poster Designs', colors: ['#2563EB', '#EFF6FF'], desc: 'A high-tech digital mind with overlapping mechanical cog wheels.', details: 'Ideal for technical engineering departments, innovative research labs, and cognitive software.', tools: ['Figma', 'Adobe Illustrator'] },
  { id: 'polygon', name: 'Polygon Diamond', sub: 'Polygon Diamond', cat: 'Logo Designs', colors: ['#E11D48', '#FEF2F2'], desc: 'A multifaceted starburst crystalline diamond gemstone.', details: 'An avant-garde luxury mark demonstrating geometric beauty, light split, and complexity.', tools: ['Adobe Illustrator'] },
  { id: 'rocket', name: 'Rocket Brain', sub: 'Rocket Brain', cat: 'Video Editing', colors: ['#10B981', '#F0FDF4'], desc: 'A green head profile outline with a launching space rocket inside.', details: 'A highly inspiring mark for tech accelerators and brainy startups blasting off.', tools: ['Figma', 'Adobe Illustrator'] }
];

const RenderLogoIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'coffee':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12 text-amber-900" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M30 45 h35 v20 c0 10 -8 15 -17 15 h-1 c-9 0 -17 -5 -17 -15 Z" fill="#4E2A1D" stroke="#4E2A1D" strokeWidth="4" />
          <path d="M65 50 c8 0 8 10 0 10" stroke="#4E2A1D" strokeWidth="4" strokeLinecap="round" />
          <motion.path 
            animate={{ y: [0, -3, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            d="M38 30 c0 -4 4 -4 4 -8 m8 8 c0 -4 4 -4 4 -8" 
            stroke="#4E2A1D" strokeWidth="2.5" strokeLinecap="round" 
          />
        </svg>
      );
    case 'fly':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <path d="M50 80 C15 50 15 25 50 25 C85 25 85 50 50 80 Z" fill="#0284C7" />
          <motion.path 
            animate={{ y: [-1, 1, -1], rotate: [-2, 2, -2] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            d="M50 30 L54 42 L66 42 L56 48 L60 60 L50 52 L40 60 L44 48 L34 42 L46 42 Z" 
            fill="white" 
          />
        </svg>
      );
    case 'swimming':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <motion.path 
            animate={{ x: [-2, 2, -2] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            d="M15 58 C30 53 40 63 50 58 C60 53 70 63 85 58" 
            stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" 
          />
          <motion.path 
            animate={{ x: [2, -2, 2] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            d="M15 68 C30 63 40 73 50 68 C60 63 70 73 85 68" 
            stroke="#0EA5E9" strokeWidth="3" opacity="0.6" strokeLinecap="round" 
          />
          <circle cx="50" cy="35" r="6" fill="#0EA5E9" />
          <path d="M38 46 C42 40 58 40 62 46" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'success1':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <defs>
            <linearGradient id="gRed" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>
            <linearGradient id="gBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <motion.g
            animate={{ rotate: [0, 4, -4, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          >
            <path d="M32 28 C48 28 36 72 68 72" stroke="url(#gRed)" strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M32 72 C64 72 52 28 68 28" stroke="url(#gBlue)" strokeWidth="10" strokeLinecap="round" fill="none" />
          </motion.g>
        </svg>
      );
    case 'security':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <polygon points="50,18 82,36 82,72 50,86 18,72 18,36" fill="#1E293B" />
          <polygon points="50,18 82,36 50,54 18,36" fill="#334155" />
          <polygon points="50,54 82,36 82,72 50,86" fill="#DC2626" opacity="0.9" />
          <circle cx="50" cy="54" r="10" fill="white" />
          <path d="M50 48 L50 55 L47 60 L53 60 L50 55" fill="#1E293B" />
        </svg>
      );
    case 'drawing':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <rect x="26" y="38" width="7" height="34" fill="#EC4899" rx="1" />
            <polygon points="26,38 29.5,25 33,38" fill="#FBCFE8" />
            <polygon points="28.5,29 29.5,25 30.5,29" fill="#EC4899" />

            <rect x="37" y="28" width="7" height="44" fill="#3B82F6" rx="1" />
            <polygon points="37,28 40.5,15 44,28" fill="#DBEAFE" />
            <polygon points="39.5,19 40.5,15 41.5,19" fill="#3B82F6" />

            <rect x="48" y="24" width="7" height="48" fill="#F59E0B" rx="1" />
            <polygon points="48,24 51.5,11 55,24" fill="#FEF3C7" />
            <polygon points="50.5,15 51.5,11 52.5,15" fill="#F59E0B" />

            <rect x="59" y="32" width="7" height="40" fill="#10B981" rx="1" />
            <polygon points="59,32 62.5,19 66,32" fill="#D1FAE5" />
            <polygon points="61.5,23 62.5,19 63.5,23" fill="#10B981" />
          </motion.g>
        </svg>
      );
    case 'chathouse':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#06B6D4" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 48 L50 22 L78 48 L78 78 L22 78 Z" />
          <motion.path 
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            d="M36 54 C36 48 44 45 49 45 C54 45 62 48 62 54 C62 60 54 63 49 63 L40 68 L42 61" 
            fill="#CFFAFE" 
          />
        </svg>
      );
    case 'growtharrow':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" strokeWidth="3.5">
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          >
            <path d="M32 50 A18 18 0 0 1 68 50" stroke="#3B82F6" strokeLinecap="round" />
            <polygon points="68,50 63,43 73,43" fill="#3B82F6" />

            <path d="M68 50 A18 18 0 0 1 32 50" stroke="#EF4444" strokeLinecap="round" />
            <polygon points="32,50 27,57 37,57" fill="#EF4444" />
          </motion.g>
        </svg>
      );
    case 'abstract':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <defs>
            <linearGradient id="gGreen3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <motion.path 
            animate={{ y: [-2, 2, -2], rotateX: [0, 10, 0], rotateY: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            d="M22 50 C40 22 32 78 78 50 C62 78 70 22 22 50 Z" 
            fill="url(#gGreen3)" 
          />
        </svg>
      );
    case 'nll':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" strokeWidth="2">
          <path d="M28 72 L28 28 L46 54 L46 28 M46 54 L64 28 L64 72" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <motion.path 
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            d="M48 38 C62 20 72 32 62 50 C52 68 38 46 48 38 Z" 
            fill="#22C55E" 
            stroke="#15803D" 
            strokeWidth="1.5" 
          />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#2563EB" strokeWidth="2">
          <polygon points="50,18 72,35 50,82 28,35" fill="#DBEAFE" />
          <polygon points="50,18 61,35 50,82" fill="#93C5FD" />
          <polygon points="50,18 39,35 50,82" fill="#60A5FA" />
          <line x1="28" y1="35" x2="72" y2="35" />
        </svg>
      );
    case 'success2':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" strokeWidth="5.5">
          <circle cx="50" cy="50" r="26" stroke="#09090B" />
          <motion.path 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 9, ease: "linear" }}
            d="M50 24 A26 26 0 0 1 76 50 A26 26 0 0 1 50 76" 
            stroke="#DC2626" 
            strokeLinecap="round" 
          />
        </svg>
      );
    case 'mail':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <motion.g
            animate={{ x: [-3, 3, -3] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <path d="M12 38 L50 60 L88 38 L88 72 L12 72 Z" fill="#EF4444" />
            <polygon points="12,38 50,20 88,38 50,54" fill="#FCA5A5" />
            <line x1="6" y1="46" x2="16" y2="46" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="4" y1="54" x2="13" y2="54" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          </motion.g>
        </svg>
      );
    case 'tax':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <text x="14" y="62" fontFamily="sans-serif" fontWeight="900" fontSize="32" fill="#27272A">T</text>
          <text x="62" y="62" fontFamily="sans-serif" fontWeight="900" fontSize="32" fill="#27272A">X</text>
          <motion.g
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            <circle cx="50" cy="46" r="12" fill="#F59E0B" />
            <path d="M50 46 L50 34 A12 12 0 0 1 62 46 Z" fill="#FEF3C7" />
          </motion.g>
        </svg>
      );
    case 'chatlock':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#2563EB" strokeWidth="3.5">
          <path d="M22 50 C22 36 36 26 50 26 C64 26 78 36 78 50 C78 64 64 74 50 74 L32 80 L36 72 C22 69 22 59 22 50 Z" fill="#DBEAFE" />
          <motion.circle 
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            cx="50" cy="50" r="3" fill="#2563EB" 
          />
          <path d="M50 53 L50 60" strokeLinecap="round" strokeWidth="2.5" />
        </svg>
      );
    case 'infra1':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#3B82F6" strokeWidth="1.5">
          <circle cx="50" cy="50" r="36" strokeDasharray="3,3" />
          <circle cx="50" cy="50" r="24" />
          <motion.path 
            animate={{ strokeDashoffset: [0, 16] }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            strokeDasharray="4,4"
            d="M36 76 L36 40 L50 22 L64 40 L64 76" 
          />
          <line x1="32" y1="76" x2="68" y2="76" strokeWidth="2.5" />
        </svg>
      );
    case 'starone':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <path d="M36 72 C36 54 46 44 50 44 C54 44 64 54 64 72" stroke="#7C3AED" strokeWidth="7" strokeLinecap="round" />
          <circle cx="50" cy="32" r="7" fill="#7C3AED" />
          <motion.polygon 
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            points="50,6 52.5,14 60.5,14 54,20 56.5,28 50,23 43.5,28 46,20 39.5,14 47.5,14" 
            fill="#EF4444" 
            stroke="#F59E0B" 
            strokeWidth="0.8" 
          />
        </svg>
      );
    case 'spider':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round">
          <circle cx="50" cy="50" r="10" fill="#FEF3C7" />
          <circle cx="50" cy="36" r="6" fill="#78350F" />
          <motion.path 
            animate={{ scaleY: [1, 0.92, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            d="M40 50 L24 40 L20 52 M40 57 L22 57 L17 68 M60 50 L76 40 L80 52 M60 57 L78 57 L83 68" 
          />
        </svg>
      );
    case 'vision1':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#14B8A6" strokeWidth="2.5">
          <path d="M18 50 C32 32 68 32 82 50 C68 68 32 68 18 50 Z" />
          <motion.circle 
            animate={{ r: [5, 10, 5] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            cx="50" cy="50" r="8" fill="#14B8A6" 
          />
          <circle cx="50" cy="50" r="13" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <motion.path 
            animate={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            d="M22 68 L26 36 L40 48 L50 30 L60 48 L74 36 L78 68 Z" 
            fill="#F97316" 
            stroke="#EA580C" 
            strokeWidth="2.5" 
            strokeLinejoin="round"
          />
          <circle cx="43" cy="57" r="2" fill="white" />
          <circle cx="57" cy="57" r="2" fill="white" />
          <path d="M47 62 Q50 65 53 62" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'supreme':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <defs>
            <linearGradient id="gGreen4" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <motion.path 
            animate={{ rotateY: [0, 180, 360] }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            d="M26 50 C26 60 38 60 48 50 C58 40 70 40 70 50 C70 60 58 60 48 50 C38 40 26 40 26 50 Z" 
            stroke="url(#gGreen4)" 
            strokeWidth="7" 
            strokeLinecap="round" 
            fill="none" 
          />
        </svg>
      );
    case 'mind':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#64748B" strokeWidth="2.5">
          <path d="M32 72 C32 72 27 68 27 54 C27 36 40 22 58 22 C72 22 77 36 77 50 C77 64 68 72 63 72 Z" strokeLinecap="round" />
          <motion.path 
            animate={{ x: [-2, 3, -2] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            d="M48 40 h8 v5 a2.5 2.5 0 0 1 2.5 2.5 a2.5 2.5 0 0 1 -2.5 2.5 v5 h-8 Z" 
            fill="#2563EB" 
            stroke="#1D4ED8" 
            strokeWidth="1.2" 
          />
        </svg>
      );
    case 'laundry':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          >
            <circle cx="50" cy="50" r="26" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="25 8 30 4" />
            <circle cx="50" cy="50" r="18" stroke="#38BDF8" strokeWidth="2" strokeDasharray="12 12" />
          </motion.g>
          <path d="M43 43 L47 39 L53 39 L57 43 L57 48 L54 48 L54 60 L46 60 L46 48 L43 48 Z" fill="white" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );
    case 'computer':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#10B981" strokeWidth="2.5">
          <rect x="22" y="27" width="56" height="36" rx="5" fill="#ECFDF5" />
          <path d="M43 63 L36 74 L64 74 L57 63" />
          <motion.g
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <line x1="39" y1="52" x2="61" y2="34" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="39" y1="34" x2="61" y2="52" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
          </motion.g>
        </svg>
      );
    case 'university':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#D97706" strokeWidth="1.5">
          <circle cx="50" cy="50" r="30" strokeWidth="2.5" />
          <motion.circle 
            animate={{ strokeDashoffset: [0, 32] }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            strokeDasharray="4, 4"
            cx="50" cy="50" r="24" 
          />
          <text x="38" y="60" fontFamily="sans-serif" fontWeight="900" fontSize="30" fill="#15803D" stroke="none">N</text>
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#DC2626" strokeWidth="3.5">
          <motion.path 
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            d="M26 53 C22 53 20 44 26 40 C24 31 35 22 44 29 C53 22 65 26 65 35 C74 35 74 46 67 50 L71 58 L58 52 Z" 
            fill="#FEF2F2" 
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vision2':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#2563EB" strokeWidth="2">
          <circle cx="50" cy="50" r="26" />
          <circle cx="50" cy="50" r="16" strokeDasharray="3,3" />
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          >
            <line x1="50" y1="12" x2="50" y2="88" />
            <line x1="12" y1="50" x2="88" y2="50" />
          </motion.g>
        </svg>
      );
    case 'growthloop':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" strokeWidth="3.5">
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
          >
            <path d="M32 50 A18 18 0 0 1 68 50" stroke="#10B981" strokeLinecap="round" />
            <path d="M68 50 A18 18 0 0 1 32 50" stroke="#EF4444" strokeLinecap="round" />
          </motion.g>
        </svg>
      );
    case 'brainlock':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#06B6D4" strokeWidth="2.5">
          <path d="M32 72 C32 72 27 68 27 54 C27 36 40 22 58 22 C72 22 77 36 77 50 C77 64 68 72 63 72 Z" fill="#ECFEFF" />
          <motion.circle 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            cx="54" cy="44" r="3" fill="#06B6D4" 
          />
          <path d="M54 48 L54 55" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'abstractwave':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round">
          <motion.path 
            animate={{ d: [
              "M16 40 Q34 26 50 40 T84 40",
              "M16 40 Q34 54 50 40 T84 40",
              "M16 40 Q34 26 50 40 T84 40"
            ]}}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          />
          <motion.path 
            animate={{ d: [
              "M16 60 Q34 74 50 60 T84 60",
              "M16 60 Q34 46 50 60 T84 60",
              "M16 60 Q34 74 50 60 T84 60"
            ]}}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            opacity="0.5"
          />
        </svg>
      );
    case 'infra2':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#2563EB" strokeWidth="2">
          <rect x="27" y="22" width="16" height="54" strokeDasharray="2,2" />
          <rect x="48" y="14" width="20" height="62" />
          <motion.rect 
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
            x="53" y="24" width="3.5" height="5" fill="#2563EB" 
          />
          <motion.rect 
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 2, delay: 1 }}
            x="33" y="36" width="3.5" height="5" fill="#2563EB" 
          />
        </svg>
      );
    case 'bulbfamily':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#EC4899" strokeWidth="2.5">
          <path d="M36 62 C32 52 27 42 36 24 C45 11 55 11 64 24 C73 42 68 52 64 62 Z" fill="#FDF2F8" />
          <rect x="43" y="62" width="14" height="8" fill="#EC4899" rx="1.5" />
          <motion.path 
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            d="M41 36 Q45 40 49 36 M51 36 Q55 40 59 36 M46 45 Q50 49 54 45" 
            strokeLinecap="round" 
            strokeWidth="2.2"
          />
        </svg>
      );
    case 'multimedia':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none">
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          >
            <circle cx="50" cy="50" r="22" stroke="#7C3AED" strokeWidth="5" strokeDasharray="18 8 25 4" />
            <circle cx="50" cy="50" r="15" stroke="#EC4899" strokeWidth="3" strokeDasharray="12 12" />
            <circle cx="50" cy="50" r="8" stroke="#F59E0B" strokeWidth="2.5" />
          </motion.g>
        </svg>
      );
    case 'creativebrain':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#2563EB" strokeWidth="2">
          <path d="M32 72 C32 72 27 68 27 54 C27 36 40 22 58 22 C72 22 77 36 77 50 C77 64 68 72 63 72 Z" />
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          >
            <circle cx="52" cy="42" r="7" strokeDasharray="3,1.5" />
          </motion.g>
        </svg>
      );
    case 'polygon':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#E11D48" strokeWidth="1.8">
          <motion.polygon 
            animate={{ scale: [1, 1.07, 1], rotate: [0, 4, -4, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            points="50,18 61,35 82,35 66,50 72,72 50,58 28,72 34,50 18,35 39,35" 
            fill="#FEF2F2" 
          />
          <line x1="50" y1="18" x2="50" y2="58" />
          <line x1="18" y1="35" x2="82" y2="35" />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" stroke="#10B981" strokeWidth="2">
          <path d="M32 72 C32 72 27 68 27 54 C27 36 40 22 58 22 C72 22 77 36 77 50 C77 64 68 72 63 72 Z" fill="#F0FDF4" />
          <motion.path 
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            d="M50 33 L55 45 L45 45 Z" 
            fill="#10B981" 
          />
          <motion.circle 
            animate={{ r: [1.5, 4, 1.5], opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            cx="50" cy="51" r="2.5" fill="#F59E0B" 
          />
        </svg>
      );
    default:
      return null;
  }
};

const VIDEO_SHOWCASE_ITEMS = [
  { id: 'cut', name: 'SPLIT & TRIM', sub: 'Precision Cut', isVideoEditingItem: true },
  { id: 'color', name: 'COLOR GRADE', sub: 'LUTs & Saturation', isVideoEditingItem: true },
  { id: 'audio', name: 'SOUND DESIGN', sub: 'SFX & Leveling', isVideoEditingItem: true },
  { id: 'effects', name: 'VFX COMPOSITE', sub: 'Visual Effects', isVideoEditingItem: true },
  { id: 'speed', name: 'SPEED RAMP', sub: 'Velocity Controls', isVideoEditingItem: true },
  { id: 'render', name: '4K RENDERING', sub: 'Ultra-HD Output', isVideoEditingItem: true },
  { id: 'motion', name: 'KINETIC TEXT', sub: 'Motion Graphics', isVideoEditingItem: true },
  { id: 'camera', name: 'B-ROLL SYNC', sub: 'Multi-Cam Match', isVideoEditingItem: true },
  { id: 'transitions', name: 'FX TRANSITION', sub: 'Seamless Cuts', isVideoEditingItem: true },
  { id: 'stabilize', name: 'STABILIZER', sub: 'Warp Smoothness', isVideoEditingItem: true },
  { id: 'subtitles', name: 'SUBTITLES AI', sub: 'Smart Captions', isVideoEditingItem: true },
  { id: 'intro', name: 'INTRO SEQUENCE', sub: 'Logo Animators', isVideoEditingItem: true }
];

const RenderVideoEditingIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'cut':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <line x1="9.8" y1="8.2" x2="20" y2="18.4" />
          <line x1="9.8" y1="15.8" x2="20" y2="5.6" />
        </svg>
      );
    case 'color':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
          <path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z" strokeDasharray="3 3" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      );
    case 'audio':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="10" x2="4" y2="14" />
          <line x1="8" y1="6" x2="8" y2="18" />
          <line x1="12" y1="2" x2="12" y2="22" />
          <line x1="16" y1="6" x2="16" y2="18" />
          <line x1="20" y1="10" x2="20" y2="14" />
        </svg>
      );
    case 'effects':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v1M12 20v1M4.22 4.22l.7.7M18.36 18.36l.7.7M1 12h1M20 12h1M4.22 19.78l.7-.7M18.36 5.64l.7-.7" />
          <polygon points="12,8 14,12 18,12 14,14 15,18 12,15 9,18 10,14 6,12 10,12" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'speed':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'render':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-pink-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <line x1="9" y1="1" x2="9" y2="4" />
          <line x1="15" y1="1" x2="15" y2="4" />
          <line x1="9" y1="20" x2="9" y2="23" />
          <line x1="15" y1="20" x2="15" y2="23" />
          <line x1="20" y1="9" x2="23" y2="9" />
          <line x1="20" y1="15" x2="23" y2="15" />
          <line x1="1" y1="9" x2="4" y2="9" />
          <line x1="1" y1="15" x2="4" y2="15" />
        </svg>
      );
    case 'motion':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 7 4 4 20 4 20 7" />
          <line x1="9" y1="20" x2="15" y2="20" />
          <line x1="12" y1="4" x2="12" y2="20" />
        </svg>
      );
    case 'camera':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 7l-7 5 7 5V7z" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
          <circle cx="6.5" cy="12" r="1.5" />
        </svg>
      );
    case 'transitions':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
          <line x1="7" y1="2" x2="7" y2="22" />
          <line x1="17" y1="2" x2="17" y2="22" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <line x1="2" y1="7" x2="7" y2="7" />
          <line x1="2" y1="17" x2="7" y2="17" />
          <line x1="17" y1="17" x2="22" y2="17" />
          <line x1="17" y1="7" x2="22" y2="7" />
        </svg>
      );
    case 'stabilize':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="3" />
          <line x1="12" y1="2" x2="12" y2="6" />
          <line x1="12" y1="18" x2="12" y2="22" />
          <line x1="2" y1="12" x2="6" y2="12" />
          <line x1="18" y1="12" x2="22" y2="12" />
        </svg>
      );
    case 'subtitles':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="7" y1="15" x2="11" y2="15" />
          <line x1="13" y1="15" x2="17" y2="15" />
          <line x1="7" y1="11" x2="17" y2="11" />
        </svg>
      );
    case 'intro':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-rose-500" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none" />
        </svg>
      );
  }
};

const AnimatedLetters: React.FC<{ text: string }> = ({ text }) => {
  const words = text.split(" ");
  
  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.1,
      }
    }
  };

  const letterVariants = {
    initial: { 
      opacity: 0, 
      y: 20,
      scale: 0.4,
      rotate: -15,
      filter: "blur(4px)"
    },
    animate: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      rotate: 0,
      filter: "blur(0px)",
      transition: { 
        type: "spring", 
        damping: 14, 
        stiffness: 180 
      }
    }
  };

  return (
    <motion.span 
      variants={containerVariants}
      initial="initial"
      animate="animate"
      className="inline-flex flex-wrap gap-x-2"
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={charIndex}
              variants={letterVariants}
              whileHover={{ 
                scale: 1.35, 
                color: "#B33A1F",
                y: -6,
                rotate: [0, -10, 10, 0],
                transition: { 
                  type: "spring",
                  stiffness: 400,
                  damping: 10
                } 
              }}
              className="inline-block cursor-default font-sans font-extrabold tracking-tight text-[#111827] origin-center select-none"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.span>
  );
};

export const Portfolio: React.FC<PortfolioProps> = ({ onBookMeeting }) => {
  const [activeProjectTab, setActiveProjectTab] = useState<'all' | 'Logo Designs' | 'Video Editing' | 'Poster Designs' | 'Ads Agency' | 'Landing Page Design'>('Logo Designs');
  const [brandFilterTab, setBrandFilterTab] = useState<'all' | 'Logo Designs' | 'Video Editing' | 'Poster Designs' | 'Ads Agency' | 'Landing Page Design'>('Logo Designs');
  const [selectedProject, setSelectedProject] = useState<{
    id: string;
    title: string;
    category: string;
    description: string;
    visualElement: React.ReactNode;
    toolsUsed: string[];
    details: string;
  } | null>(null);

  const [isMoving, setIsMoving] = useState(true);
  const [moveSpeed, setMoveSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');
  const [layoutMode, setLayoutMode] = useState<'moving' | 'grid'>('moving');

  const mojoWangProj = {
    id: 'mojo-wang',
    title: 'Mojo Wang Pop Art Portfolio',
    category: 'Branding & Illustration',
    toolsUsed: ['Adobe Photoshop', 'Procreate', 'Wacom Intuos'],
    description: 'Expressive graphic narratives, bold brush outlines, flat playful colors, and modern subcontinental visual stories inspired by city life and musical rhythm.',
    details: 'A complete brand portfolio identity matching high-impact commercial pop art elements with contemporary digital media. Ideal for lifestyle products, custom apparel designs, and brand editorial features.',
    visualElement: (
      <div className="w-full h-full bg-[#FFFAF0] flex flex-col justify-center items-center p-6 text-center">
        <div className="text-3xl animate-pulse">🎨</div>
        <div className="font-sans font-black tracking-widest text-sm text-[#B33A1F] uppercase mt-2">MOJO WANG</div>
        <div className="text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Creative Pop Art System</div>
      </div>
    )
  };

  const hurcaProj = {
    id: 'hurca',
    title: 'Hurca! Cyberpunk & Anime Designs',
    category: 'Digital Illustration',
    toolsUsed: ['Clip Studio Paint', 'Adobe Illustrator', 'Figma'],
    description: 'Sleek, neon-lit digital character sheets, high-ctr creator graphics, and action-packed science fiction layouts with extremely high visual contrast.',
    details: 'Custom illustrated gaming and content creator brand layouts. Combines rich gold-yellow gradients with deep celestial blues and magenta highlights designed for premium global streaming icons.',
    visualElement: (
      <div className="w-full h-full bg-[#1E1B4B] flex flex-col justify-center items-center p-6 text-center text-white">
        <div className="text-3xl animate-bounce">🚀</div>
        <div className="font-serif italic font-extrabold text-white text-base mt-2">Hurca!</div>
        <div className="text-[10px] text-[#FFD93D] uppercase tracking-widest mt-1">Cyberpunk Art Showcase</div>
      </div>
    )
  };

  const susannProj = {
    id: 'susann-hoffmann',
    title: "Susann Hoffmann Children's Book Works",
    category: 'Whimsical Illustration',
    toolsUsed: ['iPad Pro', 'Procreate', 'Adobe Photoshop'],
    description: "Delightful warm children's book designs, lovely animals, baking cookies scenes, and cozy house watercolor aesthetics designed to spread pure joy.",
    details: 'Warm storybook narrative illustrations centered around family, animals, and sweet nostalgia. Specially tailored with soft textured grain brushes for vintage physical printing paper compatibility.',
    visualElement: (
      <div className="w-full h-full bg-[#FAF3E0] flex flex-col justify-center items-center p-6 text-center">
        <div className="text-3xl">🐕</div>
        <div className="font-serif italic font-extrabold text-[#D04B3E] text-sm tracking-tight mt-2">susann hoffmann</div>
        <div className="text-[10px] text-neutral-500 uppercase tracking-widest mt-1">Whimsical Editorial Work</div>
      </div>
    )
  };

  const uranusProj = {
    id: 'uranus',
    title: 'URANUS Geometric branding & Layouts',
    category: 'Geometric Branding',
    toolsUsed: ['Figma Studio', 'Adobe Illustrator', 'Indesign'],
    description: 'High-contrast editorial layouts, minimalist grid systems, and bold geometric vector shapes designed for modern fast-growing lifestyle brands.',
    details: 'A clean, mathematically balanced visual framework using precise structural line designs and high-saturation panels to build immediate premium credibility and digital brand authority.',
    visualElement: (
      <div className="w-full h-full bg-neutral-950 flex flex-col justify-center items-center p-6 text-center text-white">
        <div className="text-3xl">📐</div>
        <div className="font-sans font-black tracking-widest text-sm text-white uppercase mt-2">URANUS</div>
        <div className="text-[10px] text-yellow-400 uppercase tracking-widest mt-1">Geometric Layout Matrix</div>
      </div>
    )
  };

  const designTools = [
    {
      id: 'photoshop',
      name: 'Adobe Photoshop',
      short: 'Ps',
      color: '#00C8FF',
      bgColor: 'bg-[#001C2C]',
      textColor: 'text-[#00C8FF]',
      desc: 'Expert photo manipulation, color grading, and raster-based digital art.'
    },
    {
      id: 'illustrator',
      name: 'Adobe Illustrator',
      short: 'Ai',
      color: '#FF9A00',
      bgColor: 'bg-[#2C1E00]',
      textColor: 'text-[#FF9A00]',
      desc: 'Precision vector designs, logos, typography, and clean layouts.'
    },
    {
      id: 'canva',
      name: 'Canva Pro',
      short: 'Cv',
      color: '#00D2C4',
      bgColor: 'bg-[#0B2524]',
      textColor: 'text-[#00D2C4]',
      desc: 'Rapid layout prototyping, content generation, and collaborative templates.'
    },
    {
      id: 'figma',
      name: 'Figma Studio',
      short: 'Fi',
      color: '#F24E1E',
      bgColor: 'bg-[#2C1510]',
      textColor: 'text-[#F24E1E]',
      desc: 'Interactive UI design, wireframing, and component prototyping.'
    }
  ];

  const projects = [
    // --- Logo & Branding ---
    {
      id: 'logo-1',
      title: 'Ohup Ohup Brand Identity',
      category: 'logo',
      toolsUsed: ['Adobe Illustrator', 'Figma'],
      description: 'A modern, vibrant dual-circle logo for a creative dynamic studio, utilizing bright yellow and sky-blue overlapping motifs with sleek lowercase display typography.',
      details: 'Designed to symbolize cooperation and convergence, this brand identity represents a modern creative hub. It is optimized for both digital avatars and physical studio merchandise with scalable vectors and rich high-contrast color choices.',
      visualElement: (
        <div className="w-full h-full bg-[#FAF0D7] flex flex-col items-center justify-center p-6 relative overflow-hidden">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-neutral-500">LOGO DESIGN</div>
          <div className="flex -space-x-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-[#FFD93D] flex items-center justify-center text-neutral-900 font-extrabold shadow-md transform -rotate-12">Oh</div>
            <div className="w-16 h-16 rounded-full bg-[#6BCB77] flex items-center justify-center text-white font-extrabold shadow-md transform rotate-12">up</div>
          </div>
          <span className="font-sans font-black text-2xl tracking-tighter text-neutral-800">ohup.ohup</span>
          <span className="text-[10px] uppercase tracking-widest text-[#4D96FF] font-bold mt-1">Creative Hub</span>
        </div>
      )
    },
    {
      id: 'logo-2',
      title: "Maya's Premium Attire",
      category: 'logo',
      toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop'],
      description: "An elegant, high-end serif brand signature logo for 'Maya's Attire & Accessories'. Features premium deep gold typographic serifs on a dark royal charcoal canvas.",
      details: "A bespoke signature system matching subcontinental traditional dress design values with global high-fashion luxury trends. The balanced monogram incorporates thin geometric hair-lines for visual prestige.",
      visualElement: (
        <div className="w-full h-full bg-[#1A1A1A] flex flex-col items-center justify-center p-6 relative border border-amber-500/20">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-amber-500/60">BRAND IDENTITY</div>
          <div className="w-16 h-16 rounded-full border-2 border-amber-400 flex items-center justify-center text-amber-400 font-serif italic text-3xl mb-3">M</div>
          <span className="font-serif font-medium text-xl tracking-[0.2em] text-amber-300 uppercase">MAYA'S</span>
          <span className="text-[8px] tracking-[0.3em] uppercase text-amber-400/60 mt-1">Attire & Accessories</span>
        </div>
      )
    },
    {
      id: 'logo-3',
      title: 'Coder Tag Logo',
      category: 'logo',
      toolsUsed: ['Figma', 'Adobe Illustrator'],
      description: 'A specialized visual identity for developers and coder collectives. Incorporates digital code syntax tags styled with retro green accents and typewriter-style monospace labels.',
      details: 'Built specifically to stand out on GitHub repositories, developers portfolios, and dark-themed code terminals. Emphasizes clean, low-light readability and modular tech accents.',
      visualElement: (
        <div className="w-full h-full bg-[#111827] flex flex-col items-center justify-center p-6 relative">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-emerald-500/60">SYSTEM TAG</div>
          <div className="flex items-center gap-1.5 font-mono text-emerald-400 text-lg mb-3 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1.5 rounded-lg shadow-inner">
            <span>&lt;</span>
            <span className="font-bold text-white tracking-widest">CODER</span>
            <span>/&gt;</span>
          </div>
          <span className="text-xs font-semibold tracking-wide text-neutral-400 uppercase">Interactive System</span>
        </div>
      )
    },
    {
      id: 'logo-4',
      title: 'Oldie Records Retro',
      category: 'logo',
      toolsUsed: ['Adobe Photoshop', 'Adobe Illustrator'],
      description: 'A classic vintage script logo styled for an authentic old-school record store and music cafe. Features sepia textures, elegant line strokes, and balanced script typography.',
      details: 'Inspired by early 80s vinyl record decals and old Dhaka vinyl culture. The script represents continuous acoustic waves and a premium, comforting nostalgia for collectors.',
      visualElement: (
        <div className="w-full h-full bg-[#F3ECE0] flex flex-col items-center justify-center p-6 relative">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-neutral-500">RETRO WORK</div>
          <div className="w-12 h-12 rounded-full border-4 border-dashed border-amber-900/40 flex items-center justify-center mb-3">
            <div className="w-6 h-6 rounded-full bg-amber-950" />
          </div>
          <span className="font-serif italic font-black text-3xl text-amber-950 tracking-tight">Oldie</span>
          <span className="text-[9px] font-mono tracking-widest uppercase text-amber-900/60 mt-1">— EST. 1985 —</span>
        </div>
      )
    },
    {
      id: 'logo-5',
      title: 'Balusha Fashion Monogram',
      category: 'logo',
      toolsUsed: ['Adobe Illustrator'],
      description: 'A minimalist monogram designed for a luxury boutique agency. Features interlacing serif initials B and S with thin geometric rules and precise typographic kerning.',
      details: 'A geometric masterpiece combining high-contrast editorial serif lines with modern luxury grids. Ideal for embossment on gift packaging, silk hang-tags, and luxury boxes.',
      visualElement: (
        <div className="w-full h-full bg-white flex flex-col items-center justify-center p-6 relative">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-neutral-400">LUXURY BRAND</div>
          <div className="text-4xl font-serif font-extralight tracking-tight text-neutral-800 mb-2 border-b border-neutral-200 pb-1 px-4">
            B <span className="text-neutral-400">&amp;</span> S
          </div>
          <span className="font-sans font-bold text-xs tracking-[0.25em] text-neutral-600 uppercase">BALUSHA</span>
        </div>
      )
    },
    {
      id: 'logo-6',
      title: 'Aamar Mon Leaf Logo',
      category: 'logo',
      toolsUsed: ['Adobe Illustrator', 'Canva Pro'],
      description: 'An organic brand logo for an eco-conscious wellness collective. Combines a stylized green leaf element with clean hand-drawn curved typography.',
      details: 'Reflects the peacefulness and vitality of nature. The custom curve work represents soft growth, mental clarity, and an earth-safe approach to holistic lifestyle design.',
      visualElement: (
        <div className="w-full h-full bg-[#F0FDF4] flex flex-col items-center justify-center p-6 relative">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-emerald-600">ORGANIC ESSENCE</div>
          <svg viewBox="0 0 100 100" className="w-14 h-14 mb-2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 20 C65 20 75 35 75 55 C75 75 60 80 50 80 C40 80 25 75 25 55 C25 35 35 20 50 20 Z" fill="#10B981" className="opacity-15" />
            <path d="M50 20 C60 35 60 65 50 80 C40 65 40 35 50 20" stroke="#10B981" strokeWidth="2.5" />
            <path d="M50 40 C65 45 70 55 75 55" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
            <path d="M50 55 C35 58 30 65 25 65" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="font-bold text-base text-neutral-800">আমার মন</span>
          <span className="text-[9px] uppercase font-mono text-emerald-600 tracking-wider">Wellness Club</span>
        </div>
      )
    },

    // --- Typography ---
    {
      id: 'typo-1',
      title: 'Anondomoy Typography Art',
      category: 'typography',
      toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop'],
      description: 'A beautiful typography design with stylized Bengali text expressing "Anondomoy" (Joyful). Incorporates custom vector ligatures and starry geometric sparkles.',
      details: 'Designed to capture the visual motion of happiness in lettering. Star points and sweeping ascenders represent energy, light, and modern cultural expressions.',
      visualElement: (
        <div className="w-full h-full bg-[#1E1B4B] flex flex-col items-center justify-center p-6 relative overflow-hidden text-white">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-indigo-300">TYPOGRAPHY</div>
          <div className="text-3xl font-serif italic text-indigo-200 tracking-wide mb-2 select-none">আনন্দময়</div>
          <p className="text-[10px] text-center max-w-[180px] text-indigo-300/80 italic font-serif leading-tight">
            "Spreading joy and light through letters."
          </p>
          <div className="absolute bottom-3 right-3 text-[9px] text-indigo-400 font-mono">Mehzabin 2026</div>
        </div>
      )
    },
    {
      id: 'typo-2',
      title: 'Amar Bhalobasha Poster',
      category: 'typography',
      toolsUsed: ['Adobe Illustrator'],
      description: 'An elegant typographic poster layout rendering romantic poetry words in custom-drawn cursive strokes. Accented with soft warm lighting outlines.',
      details: 'A visual celebration of love and Bengali heritage. Every stroke is balanced individually on an isometric grid to maximize harmonic design flow.',
      visualElement: (
        <div className="w-full h-full bg-[#451A03] flex flex-col items-center justify-center p-6 relative text-amber-50">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-amber-400/60">CONCEPT ART</div>
          <span className="text-2xl font-serif text-amber-200 italic mb-2">আমার ভালোবাসা</span>
          <span className="text-[10px] text-center text-amber-400/80 font-mono leading-normal max-w-[170px]">
            Typography is the voice of thoughts
          </span>
        </div>
      )
    },
    {
      id: 'typo-3',
      title: 'Moya Typographic Ligatures',
      category: 'typography',
      toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop'],
      description: 'A typographic poster focus highlighting the mystical Bengali word "Maya" (Illusion/Affection). Hand-drawn curved lines connect characters with unique geometric symmetry.',
      details: 'Abstract connection nodes represent ties, depth, and sweet affection. High gradient glows and deep space shadows build a spiritual visual universe.',
      visualElement: (
        <div className="w-full h-full bg-[#0F172A] flex flex-col items-center justify-center p-6 relative overflow-hidden">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-sky-400/60">POSTER DESIGN</div>
          <div className="relative">
            <span className="text-4xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-sky-400 tracking-wider">মায়া</span>
            <div className="absolute -inset-2 bg-gradient-to-r from-teal-500/10 to-sky-500/10 rounded-full filter blur-md -z-10" />
          </div>
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-3">An Abstract Connection</span>
        </div>
      )
    },

    // --- Thumbnail Design ---
    {
      id: 'thumb-1',
      title: '10 Mistakes Killing Your Profit',
      category: 'thumbnails',
      toolsUsed: ['Adobe Photoshop', 'Canva Pro'],
      description: 'A high-CTR YouTube thumbnail built with custom graphic elements. Combines extreme color contrast, bold warning typography, and a detailed analytical drop-off graph overlay.',
      details: 'Engineered specifically for financial content creators to boost CTR by over 14%. Bold red-white title structures are highly visible even on tiny mobile screens.',
      visualElement: (
        <div className="w-full h-full bg-[#111111] flex flex-col justify-between p-4 relative text-white border border-red-500/30">
          <div className="bg-red-600 text-white font-black text-xs px-2.5 py-1 rounded w-fit uppercase tracking-widest">
            CRITICAL INFO
          </div>
          <div className="my-2">
            <h4 className="text-base font-extrabold font-sans leading-tight text-white uppercase tracking-tight">
              10 MISTAKES <br />
              <span className="text-red-500 text-lg font-black">KILLING YOUR PROFIT</span>
            </h4>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#0066CC] bg-white font-bold px-2 py-0.5 rounded-full">FINANCE NICHE</span>
            <span className="text-[10px] text-emerald-400 font-bold font-mono">+14.2% CTR</span>
          </div>
        </div>
      )
    },
    {
      id: 'thumb-2',
      title: 'Build a $500K NEMT Empire',
      category: 'thumbnails',
      toolsUsed: ['Adobe Photoshop'],
      description: 'An executive-level finance thumbnail. Incorporates luxury gold colors, metallic textures, custom-engineered scale icons, and readable display text suitable for mobile feeds.',
      details: 'Designed for a high-value corporate consulting channel. Replaced standard noisy backgrounds with clean dark pine textures and metallic gold fonts to build supreme authority.',
      visualElement: (
        <div className="w-full h-full bg-[#052e16] flex flex-col justify-between p-4 relative text-white border border-amber-500/20">
          <span className="text-[9px] font-mono text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800/40 w-fit">
            CASE STUDY
          </span>
          <div className="my-2">
            <h4 className="text-base font-extrabold font-sans leading-tight uppercase tracking-tight text-neutral-100">
              BUILD A <span className="text-amber-400 text-lg">$500K</span> <br />
              NEMT EMPIRE
            </h4>
          </div>
          <div className="flex items-center justify-between border-t border-emerald-900/40 pt-2">
            <span className="text-[9px] text-emerald-300 font-bold uppercase tracking-wider">Business growth</span>
            <span className="text-[9px] text-yellow-300 font-mono font-bold">★ HIGH RETENTION</span>
          </div>
        </div>
      )
    },
    {
      id: 'thumb-3',
      title: 'Top AI Tools for Students',
      category: 'thumbnails',
      toolsUsed: ['Figma', 'Adobe Photoshop'],
      description: 'A modern education-tech thumbnail. Uses high-frequency gradient colors, clean tech app floating logos, and styled text layers to maximize engagement rates.',
      details: 'Engineered for a fast-growing ed-tech creator, maximizing visual clarity via sleek neon cyan titles and subtle gradient backdrops that trigger youth attention.',
      visualElement: (
        <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-4 relative text-white border border-indigo-500/20">
          <div className="absolute top-2 right-2 flex gap-1">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <div className="w-2 h-2 rounded-full bg-cyan-400" />
          </div>
          <span className="text-[8px] font-bold tracking-widest text-indigo-400 uppercase">2026 EDITION</span>
          <div className="my-2">
            <h4 className="text-base font-extrabold font-sans leading-tight text-white uppercase">
              TOP <span className="text-cyan-400 font-black">AI TOOLS</span> <br />
              STUDENTS SHOULD TRY
            </h4>
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono font-bold">
            <span>TECH TOOLS</span>
            <span className="text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">FREE API</span>
          </div>
        </div>
      )
    },

    // --- Printing Design ---
    {
      id: 'print-1',
      title: 'Tumi (তুমি) Book Cover',
      category: 'printing',
      toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop'],
      description: 'A highly artistic book cover design as shown in the video. Features a minimalist fine line-art profile of a woman in black strokes, centered beautifully on a rustic sandy beige and terracotta background.',
      details: 'A true poetic cover design representing the essence of human affection. Includes elegant, balanced Bangla script and beautiful terracotta blocks modeled on classic subcontinental cover art.',
      visualElement: (
        <div className="w-full h-full bg-[#FAF5EB] flex items-center justify-center p-4 relative border border-[#DCD5C5] overflow-hidden">
          <div className="absolute inset-2 border border-black/5 rounded" />
          <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
          
          <div className="text-center flex flex-col items-center relative z-10">
            <span className="text-[10px] font-serif uppercase tracking-widest text-neutral-400 mb-1">Poetic Anthology</span>
            <h4 className="text-3xl font-serif font-black text-neutral-800 mb-2">তুমি</h4>
            
            <div className="w-20 h-20 my-2 relative opacity-80">
              <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round">
                <path d="M40 20 Q55 20 58 35 Q56 45 48 50 Q60 55 60 70" />
                <path d="M52 35 C52 40 45 42 42 35" strokeWidth="1.5" />
                <path d="M30 45 L25 50 L32 55" strokeWidth="1.5" />
                <circle cx="48" cy="30" r="1.5" fill="#222" />
              </svg>
            </div>

            <span className="text-[9px] font-serif italic text-neutral-500 mt-2">মোঃ আতিকুর রহমান</span>
          </div>
        </div>
      )
    },
    {
      id: 'print-2',
      title: 'Luxury Corporate Business Cards',
      category: 'printing',
      toolsUsed: ['Adobe Illustrator'],
      description: 'Double-sided premium business cards for high-end corporate accounts. Integrates sleek geometric foil patterns, custom card weights, and clear legible sans typography.',
      details: 'Designed for executive leaders. Employs gold foil patterns on premium soft-touch black stock with precise alignment grids that guarantee absolute print accuracy.',
      visualElement: (
        <div className="w-full h-full bg-[#0F172A] flex flex-col justify-between p-5 relative text-white">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-500/20 to-transparent rounded-bl-full pointer-events-none" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-amber-500 flex items-center justify-center font-serif text-slate-950 font-bold text-xs">P</div>
            <span className="font-sans font-bold text-xs tracking-widest text-amber-400">P+ PIXELPEN</span>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-100">Aron Newman</div>
            <div className="text-[9px] text-slate-400">Senior Creative Lead</div>
          </div>
          <div className="flex justify-between items-center border-t border-slate-800 pt-2 text-[8px] text-slate-500 font-mono">
            <span>hello@pixelpen.com</span>
            <span>+1 415 902 4432</span>
          </div>
        </div>
      )
    },

    // --- Social Media Design ---
    {
      id: 'social-1',
      title: 'iPhone 12 Pro Campaign',
      category: 'social',
      toolsUsed: ['Adobe Photoshop', 'Figma'],
      description: 'A conversion-focused social media advertising ad. Incorporates premium product lighting overlays, key technical spec callouts, and clean layout structures optimized for feeds.',
      details: 'Built to achieve dynamic high engagement on Instagram stories. The neon background highlights product elegance and directs client gaze straight to the CTA button.',
      visualElement: (
        <div className="w-full h-full bg-black flex flex-col justify-between p-4 relative text-white overflow-hidden">
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-600/30 rounded-full filter blur-xl" />
          
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[8px] text-blue-400 font-mono font-bold tracking-widest uppercase">Special Launch</span>
              <h4 className="text-sm font-black font-sans tracking-tight">iPhone 12 Pro</h4>
            </div>
            <span className="bg-blue-600 text-white text-[8px] font-mono font-bold px-2 py-0.5 rounded">NEW ARRIVAL</span>
          </div>
          <div className="flex items-center justify-center my-1 relative h-16">
            <div className="w-8 h-16 border-2 border-slate-800 rounded-lg flex items-center justify-center relative bg-slate-950 shadow-[0_0_15px_rgba(37,99,235,0.4)]">
              <div className="w-2 h-2 rounded-full bg-blue-500/40 absolute top-2" />
              <div className="w-4 h-8 border border-slate-800/40 rounded bg-slate-900" />
            </div>
          </div>
          <div className="flex justify-between items-center text-[8px] text-slate-500 font-bold font-mono">
            <span>5G LEAGUE</span>
            <span className="text-blue-400">ORDER TODAY →</span>
          </div>
        </div>
      )
    },
    {
      id: 'social-2',
      title: 'Delicious Spicy Burger Ads',
      category: 'social',
      toolsUsed: ['Adobe Photoshop', 'Canva Pro'],
      description: 'A highly engaging restaurant promotional banner. Uses warm orange-red colors, spicy graphical smoke layers, bold pricing fonts, and high-impact placement structures.',
      details: 'Crafted for a food-tech delivery platform, achieving massive CTR peaks during lunch hours. Saturated red-orange hues triggers direct appetite responses.',
      visualElement: (
        <div className="w-full h-full bg-[#EA580C] flex flex-col justify-between p-4 relative text-white overflow-hidden">
          <div className="absolute inset-0 bg-radial from-transparent to-red-950/30" />
          <div className="flex justify-between items-start relative z-10">
            <div>
              <span className="text-[8px] bg-yellow-400 text-neutral-900 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">HOT OFFER</span>
              <h4 className="text-base font-black font-sans tracking-tight uppercase leading-none mt-1">DELICIOUS <br />BURGER</h4>
            </div>
            <div className="w-10 h-10 rounded-full bg-yellow-400 text-neutral-950 font-black text-xs flex flex-col items-center justify-center leading-none rotate-12 shadow">
              <span>$99</span>
              <span className="text-[6px]">ONLY</span>
            </div>
          </div>
          <div className="flex items-center justify-center my-1">
            <span className="text-4xl animate-bounce">🍔</span>
          </div>
          <div className="text-center relative z-10">
            <span className="text-[9px] font-mono font-bold tracking-widest text-yellow-300">LIMITED STOCK • SPICY FLAVORS</span>
          </div>
        </div>
      )
    },
    {
      id: 'social-3',
      title: 'Coffee Bar Morning Ads',
      category: 'social',
      toolsUsed: ['Adobe Photoshop', 'Canva Pro'],
      description: 'A cozy morning lifestyle post designed for a gourmet coffee house. Combines soothing brown-beige color filters, clean font layout guides, and cozy steam illustrations.',
      details: 'A soothing warm post promoting cozy morning vibes. Soft serif lettering pairs with minimal textures to draw audience attention to breakfast packages.',
      visualElement: (
        <div className="w-full h-full bg-[#271A12] flex flex-col justify-between p-4 relative text-[#E8D1C3]">
          <span className="text-[8px] font-mono tracking-widest text-amber-200 uppercase w-fit border-b border-amber-800/40 pb-0.5">ESTD 2020</span>
          <div className="my-1 text-center">
            <h4 className="text-sm font-serif italic text-amber-50">Delicious Meal</h4>
            <span className="text-xs font-sans font-bold tracking-widest block uppercase mt-0.5 text-[#E8D1C3]">FRESH COFFEE</span>
          </div>
          <div className="flex items-center justify-center my-1">
            <span className="text-4xl">☕</span>
          </div>
          <div className="flex justify-between items-center text-[8px] font-mono text-amber-200/50">
            <span>Premium roast</span>
            <span>GET 20% OFF</span>
          </div>
        </div>
      )
    }
  ];

  const filteredProjects = projects.filter(proj => {
    if (activeProjectTab === 'all') return true;
    return proj.category === activeProjectTab;
  });

  const activeProjects = activeProjectTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeProjectTab);

  const row1 = activeProjects.filter((_, idx) => idx % 2 === 0);
  const row2 = activeProjects.filter((_, idx) => idx % 2 !== 0);

  const makeSeamlessRow = (rowItems: typeof projects) => {
    if (rowItems.length === 0) return [];
    let list = [...rowItems];
    while (list.length < 8) {
      list = [...list, ...rowItems];
    }
    return [...list, ...list];
  };

  const finalRow1 = makeSeamlessRow(row1.length > 0 ? row1 : activeProjects);
  const finalRow2 = makeSeamlessRow(row2.length > 0 ? row2 : activeProjects);

  const RenderRealPosterCard = ({ designIndex, idx }: { designIndex: number; idx: number }) => {
    switch (designIndex % 7) {
      case 0: // Blue Poster: MAKE YOUR PASSION A PROFESSION
        return (
          <div key={idx} className="w-24 h-36 bg-gradient-to-b from-blue-600 via-blue-700 to-blue-900 text-white rounded-xl overflow-hidden border border-blue-500/30 shadow-lg relative p-2 flex flex-col justify-between shrink-0 select-none">
            {/* Top Bar */}
            <div className="flex justify-between items-center opacity-90">
              <span className="text-[4px] font-sans font-black tracking-widest uppercase">PIXELPEN</span>
              <span className="text-[4px] bg-yellow-400 text-blue-950 font-bold px-1 rounded-sm">LIVE</span>
            </div>
            
            {/* Main Title and Curve */}
            <div className="my-1 text-center flex flex-col items-center">
              <span className="text-[4px] text-yellow-300 font-mono tracking-wider block uppercase">MAKE YOUR PASSION</span>
              <h4 className="text-[7px] font-extrabold font-sans leading-none tracking-tight text-white uppercase mt-0.5">
                A PROFESSION
              </h4>
              <div className="w-8 h-[1px] bg-yellow-400 mt-0.5 rounded-full" />
              <span className="text-[3.5px] text-neutral-300 font-sans tracking-wide block uppercase mt-0.5">WITH SPECIALIZED COURSES</span>
            </div>

            {/* Middle Grid Mock */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-[4px] font-mono text-white/40 border-b border-white/10 pb-0.5">
                <span>REGISTRATIONS OPEN</span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <div className="bg-white/10 p-0.5 rounded-sm flex flex-col items-center justify-center">
                  <span className="text-[3px] text-yellow-400 font-bold leading-none text-center">SOCIAL MEDIA</span>
                  <span className="text-[2px] text-white/60 text-center">MANAGER</span>
                </div>
                <div className="bg-white/10 p-0.5 rounded-sm flex flex-col items-center justify-center">
                  <span className="text-[3px] text-yellow-400 font-bold leading-none text-center">SEO EXPERT</span>
                  <span className="text-[2px] text-white/60 text-center">STRATEGIST</span>
                </div>
              </div>
            </div>

            {/* Bottom Contact Details */}
            <div className="flex justify-between items-center text-[3px] font-mono text-white/60 border-t border-white/10 pt-1">
              <span>www.pixelpen.com</span>
              <span className="text-yellow-400">+1 415 902</span>
            </div>
          </div>
        );

      case 1: // Green Poster: MAKE YOUR PASSION A PROFESSION
        return (
          <div key={idx} className="w-24 h-36 bg-gradient-to-b from-emerald-800 via-emerald-900 to-neutral-950 text-white rounded-xl overflow-hidden border border-emerald-500/30 shadow-lg relative p-2 flex flex-col justify-between shrink-0 select-none">
            <div className="flex justify-between items-center opacity-90">
              <span className="text-[4px] font-sans font-black tracking-widest uppercase text-emerald-300">CREATIVE STUDIO</span>
              <span className="text-[3.5px] text-neutral-400">ESTD 2026</span>
            </div>
            
            <div className="my-1 text-center flex flex-col items-center">
              <span className="text-[4px] text-emerald-400 font-mono tracking-wider block uppercase">MAKE YOUR PASSION</span>
              <h4 className="text-[7px] font-black font-sans leading-none tracking-tight text-white uppercase mt-0.5">
                A PROFESSION
              </h4>
              <div className="w-8 h-[1px] bg-emerald-400 mt-0.5 rounded-full" />
              <span className="text-[3.5px] text-neutral-300 font-sans tracking-wide block uppercase mt-0.5">WITH SPECIALIZED COURSES</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-[4px] font-mono text-emerald-400 border-b border-emerald-800/40 pb-0.5">
                <span>CREATIVE COURSES</span>
              </div>
              <div className="grid grid-cols-3 gap-0.5">
                <div className="bg-emerald-950/60 border border-emerald-800/30 p-0.5 rounded-sm text-center">
                  <span className="text-[2.5px] text-emerald-300 font-bold block uppercase leading-none">GRAPHIC</span>
                  <span className="text-[2px] text-white/50 block leading-none">DESIGN</span>
                </div>
                <div className="bg-emerald-950/60 border border-emerald-800/30 p-0.5 rounded-sm text-center">
                  <span className="text-[2.5px] text-emerald-300 font-bold block uppercase leading-none">3D ART</span>
                  <span className="text-[2px] text-white/50 block leading-none">DESIGN</span>
                </div>
                <div className="bg-emerald-950/60 border border-emerald-800/30 p-0.5 rounded-sm text-center">
                  <span className="text-[2.5px] text-emerald-300 font-bold block uppercase leading-none">PHOTO</span>
                  <span className="text-[2px] text-white/50 block leading-none">GRAPHY</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-[3px] font-mono text-emerald-400/80 border-t border-emerald-900/40 pt-1">
              <span>www.yourstudio.com</span>
              <span className="text-emerald-300">ENROL NOW</span>
            </div>
          </div>
        );

      case 2: // Plum/Magenta Poster: BEAUTY & DESIGN
        return (
          <div key={idx} className="w-24 h-36 bg-gradient-to-b from-pink-900 via-fuchsia-950 to-neutral-950 text-white rounded-xl overflow-hidden border border-pink-500/30 shadow-lg relative p-2 flex flex-col justify-between shrink-0 select-none">
            <div className="flex justify-between items-center opacity-90">
              <span className="text-[4px] font-sans font-black tracking-widest uppercase text-pink-300">GLAMOUR ACADEMY</span>
              <span className="text-[3.5px] text-pink-400 bg-pink-950/80 px-1 py-0.2 rounded-sm font-bold">LIMITED</span>
            </div>
            
            <div className="my-1 text-center flex flex-col items-center">
              <span className="text-[4px] text-pink-400 font-mono tracking-wider block uppercase">MAKE YOUR PASSION</span>
              <h4 className="text-[7px] font-black font-sans leading-none tracking-tight text-white uppercase mt-0.5">
                A PROFESSION
              </h4>
              <div className="w-8 h-[1px] bg-pink-400 mt-0.5 rounded-full" />
              <span className="text-[3.5px] text-pink-200 font-sans tracking-wide block uppercase mt-0.5">WITH SPECIALIZED COURSES</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-[4px] font-mono text-pink-400 border-b border-pink-900/40 pb-0.5">
                <span>BEAUTY COURSES</span>
              </div>
              <div className="grid grid-cols-3 gap-0.5">
                <div className="bg-pink-950/60 border border-pink-800/30 p-0.5 rounded-sm text-center">
                  <span className="text-[2.5px] text-pink-300 font-bold block uppercase leading-none">HAIR</span>
                  <span className="text-[2px] text-white/50 block leading-none">STYLIST</span>
                </div>
                <div className="bg-pink-950/60 border border-pink-800/30 p-0.5 rounded-sm text-center">
                  <span className="text-[2.5px] text-pink-300 font-bold block uppercase leading-none">BEAUTY</span>
                  <span className="text-[2px] text-white/50 block leading-none">CARE</span>
                </div>
                <div className="bg-pink-950/60 border border-pink-800/30 p-0.5 rounded-sm text-center">
                  <span className="text-[2.5px] text-pink-300 font-bold block uppercase leading-none">MAKEUP</span>
                  <span className="text-[2px] text-white/50 block leading-none">ARTIST</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-[3px] font-mono text-pink-400 border-t border-pink-950/60 pt-1">
              <span>www.glamacademy.com</span>
              <span className="text-pink-300 font-bold">JOIN TODAY</span>
            </div>
          </div>
        );

      case 3: // White/Culinary Poster: CHEF & CUISINE
        return (
          <div key={idx} className="w-24 h-36 bg-gradient-to-b from-stone-50 via-stone-100 to-stone-200 text-stone-900 rounded-xl overflow-hidden border border-stone-300 shadow-lg relative p-2 flex flex-col justify-between shrink-0 select-none">
            <div className="flex justify-between items-center opacity-90">
              <span className="text-[4px] font-sans font-black tracking-widest uppercase text-stone-600">CULINARY GOURMET</span>
              <span className="text-[3.5px] bg-red-600 text-white px-1 py-0.2 rounded-sm font-bold">HOT</span>
            </div>
            
            <div className="my-1 text-center flex flex-col items-center">
              <span className="text-[4px] text-red-600 font-mono tracking-wider block uppercase">MAKE YOUR PASSION</span>
              <h4 className="text-[7px] font-black font-sans leading-none tracking-tight text-stone-900 uppercase mt-0.5">
                A PROFESSION
              </h4>
              <div className="w-8 h-[1px] bg-red-600 mt-0.5 rounded-full" />
              <span className="text-[3.5px] text-stone-600 font-sans tracking-wide block uppercase mt-0.5">WITH SPECIALIZED COURSES</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-[4px] font-mono text-stone-700 border-b border-stone-300 pb-0.5">
                <span>CULINARY COURSES</span>
              </div>
              <div className="grid grid-cols-3 gap-0.5">
                <div className="bg-stone-300/40 border border-stone-300/60 p-0.5 rounded-sm text-center">
                  <span className="text-[2.5px] text-stone-800 font-bold block uppercase leading-none">CHEF</span>
                  <span className="text-[2px] text-stone-500 block leading-none">TRAINING</span>
                </div>
                <div className="bg-stone-300/40 border border-stone-300/60 p-0.5 rounded-sm text-center">
                  <span className="text-[2.5px] text-stone-800 font-bold block uppercase leading-none">BAR</span>
                  <span className="text-[2px] text-stone-500 block leading-none">TENDER</span>
                </div>
                <div className="bg-stone-300/40 border border-stone-300/60 p-0.5 rounded-sm text-center">
                  <span className="text-[2.5px] text-stone-800 font-bold block uppercase leading-none">PASTRY</span>
                  <span className="text-[2px] text-stone-500 block leading-none">CHEF</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-[3px] font-mono text-stone-600 border-t border-stone-300 pt-1">
              <span>www.chefprofession.com</span>
              <span className="text-red-600 font-bold">APPLY NOW</span>
            </div>
          </div>
        );

      case 4: // Light Blue E-Learning: ONLINE Learning & Courses
        return (
          <div key={idx} className="w-24 h-36 bg-gradient-to-b from-sky-400 via-sky-500 to-blue-700 text-white rounded-xl overflow-hidden border border-sky-300/30 shadow-lg relative p-2 flex flex-col justify-between shrink-0 select-none">
            <div className="absolute top-0 right-0 w-8 h-8 bg-sky-200/15 rounded-bl-full pointer-events-none" />
            
            <div className="flex justify-between items-center opacity-90">
              <span className="text-[4.5px] font-sans font-black tracking-tight text-white">POSTER A4</span>
              <span className="text-[3.5px] font-mono italic text-sky-200">E-Learning</span>
            </div>

            <div className="my-1.5 flex flex-col items-start">
              <div className="w-3 h-0.5 bg-white/70 mb-1" />
              <h4 className="text-[7.5px] font-black font-sans leading-none tracking-tight text-white uppercase text-left">
                ONLINE <br />
                LEARNING <span className="text-yellow-300">&amp;</span> <br />
                COURSES
              </h4>
              <span className="text-[2.5px] font-mono text-sky-100 uppercase mt-1 tracking-widest">Upgrade your skillsets</span>
            </div>

            {/* Middle Mock Illustration */}
            <div className="flex items-center gap-1 my-1 bg-white/10 p-1 rounded-md">
              <span className="text-xs">💻</span>
              <div className="flex flex-col text-left">
                <span className="text-[3px] text-yellow-300 font-extrabold leading-none">SUBSCRIBE NOW</span>
                <span className="text-[2.5px] text-white/85 leading-none mt-0.5">AND GET 25% OFF</span>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center text-[3px] font-mono text-sky-200 border-t border-sky-400/40 pt-1">
              <span>www.yoursite.com</span>
              <span className="text-white font-bold">JOIN STUDY →</span>
            </div>
          </div>
        );

      case 5: // Forest Green Learn From Home
        return (
          <div key={idx} className="w-24 h-36 bg-gradient-to-b from-[#0B2516] via-[#103D22] to-neutral-950 text-white rounded-xl overflow-hidden border border-emerald-500/20 shadow-lg relative p-2 flex flex-col justify-between shrink-0 select-none">
            <div className="flex justify-between items-center opacity-90">
              <span className="text-[4.5px] font-mono text-emerald-400 tracking-wider">LOGO HERE</span>
              <div className="flex gap-0.5">
                <div className="w-1 h-1 rounded-full bg-emerald-400" />
                <div className="w-1 h-1 rounded-full bg-emerald-400" />
                <div className="w-1 h-1 rounded-full bg-emerald-400" />
              </div>
            </div>

            <div className="my-1.5 text-left">
              <h4 className="text-[8px] font-black font-sans leading-none tracking-tight text-white uppercase">
                ONLINE <br />
                <span className="text-emerald-400">LEARNING</span> <br />
                COURSES
              </h4>
              <p className="text-[3px] text-emerald-300 font-bold uppercase mt-1 tracking-widest text-left">LEARN FROM HOME</p>
            </div>

            {/* Split Screen Graphics Mockup */}
            <div className="grid grid-cols-2 gap-1 my-1">
              <div className="bg-emerald-900/40 rounded-sm border border-emerald-800/30 p-0.5 flex flex-col justify-center items-center">
                <span className="text-xs">👩‍💻</span>
                <span className="text-[2px] text-white/60 uppercase">Interactive</span>
              </div>
              <div className="bg-emerald-900/40 rounded-sm border border-emerald-800/30 p-0.5 flex flex-col justify-center items-center">
                <span className="text-xs">📚</span>
                <span className="text-[2px] text-white/60 uppercase">Specialized</span>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center text-[3px] font-mono text-emerald-400 border-t border-emerald-900/40 pt-1">
              <span>www.yourwebsite.com</span>
              <span className="text-white font-bold bg-emerald-600 px-1 rounded-sm py-0.2">+123 456</span>
            </div>
          </div>
        );

      default: // Purple / Yellow Online Courses Up to 30% Off
        return (
          <div key={idx} className="w-24 h-36 bg-gradient-to-b from-[#3B0764] via-[#581C87] to-[#1E1B4B] text-white rounded-xl overflow-hidden border border-purple-500/20 shadow-lg relative p-2 flex flex-col justify-between shrink-0 select-none">
            {/* Top */}
            <div className="flex justify-between items-center opacity-90">
              <span className="text-[4px] font-sans font-bold tracking-widest uppercase text-purple-300">ONLINE ACADEMY</span>
              <span className="text-[3px] text-yellow-300 bg-yellow-950 px-1 rounded-sm font-bold">LIMITED TIME</span>
            </div>

            {/* Center Heading with Yellow Accent */}
            <div className="my-1 text-center">
              <h4 className="text-[8px] font-black font-sans leading-none tracking-tight text-yellow-300 uppercase">
                ONLINE <br />
                COURSES
              </h4>
              <span className="text-[2.5px] font-serif italic text-purple-200 mt-0.5 block">Unlock your true potential</span>
            </div>

            {/* Offer details */}
            <div className="bg-yellow-400 text-neutral-900 p-1 rounded-md my-1 text-center flex flex-col items-center justify-center rotate-2 shadow-sm">
              <span className="text-[4px] font-extrabold leading-none uppercase">UP TO</span>
              <span className="text-[8px] font-black leading-none my-0.5">30% OFF</span>
              <span className="text-[3px] font-bold leading-none uppercase">ENROL TODAY</span>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center text-[3px] font-mono text-purple-300 border-t border-purple-900/40 pt-1">
              <span>www.academycourses.com</span>
              <span className="text-yellow-300 font-extrabold">ENROL NOW →</span>
            </div>
          </div>
        );
    }
  };

  const getDynamicTitles = () => {
    switch (activeProjectTab) {
      case 'Video Editing':
        return {
          subtitle: "CREATIVE",
          title1: "VIDEO EDITING",
          title2: "DESIGNS"
        };
      case 'Poster Designs':
        return {
          subtitle: "CREATIVE",
          title1: "POSTER & GRAPHIC",
          title2: "DESIGNS"
        };
      case 'Ads Agency':
        return {
          subtitle: "CREATIVE",
          title1: "ADS AGENCY",
          title2: "CAMPAIGNS"
        };
      case 'Landing Page Design':
        return {
          subtitle: "CREATIVE",
          title1: "LANDING PAGE",
          title2: "DESIGNS"
        };
      case 'Logo Designs':
      default:
        return {
          subtitle: "CREATIVE",
          title1: "LOGO & BRANDS",
          title2: "DESIGNS"
        };
    }
  };

  const dynamicTitles = getDynamicTitles();

  const getMarqueeImages = () => {
    if (activeProjectTab === 'Video Editing') {
      return {
        row1: [
          "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1542204172-e7052809a53c?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1512070673790-ee6f199a2040?auto=format&fit=crop&w=240&h=160&q=80"
        ],
        row2: [
          "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=240&h=160&q=80"
        ],
        row3: [
          "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=240&h=160&q=80"
        ],
        row4: [
          "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=240&h=160&q=80"
        ],
        row5: [
          "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=240&h=160&q=80",
          "https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=240&h=160&q=80"
        ]
      };
    } else if (activeProjectTab === 'Poster Designs') {
      return {
        row1: [
          "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=240&h=320&q=80"
        ],
        row2: [
          "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1579783922514-0090966f671d?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1547891654-e66ed7edd96c?auto=format&fit=crop&w=240&h=320&q=80"
        ],
        row3: [
          "https://images.unsplash.com/photo-1501472312651-726afd116ff1?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1561070791-36c113006238?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=240&h=320&q=80"
        ],
        row4: [
          "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1579783922514-0090966f671d?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=240&h=320&q=80"
        ],
        row5: [
          "https://images.unsplash.com/photo-1501472312651-726afd116ff1?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1561070791-36c113006238?auto=format&fit=crop&w=240&h=320&q=80",
          "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=240&h=320&q=80"
        ]
      };
    }
    return {
      row1: [],
      row2: [],
      row3: [],
      row4: [
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=240&h=160&q=80",
        "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=240&h=160&q=80",
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=240&h=160&q=80",
        "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=240&h=160&q=80",
        "https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=240&h=160&q=80",
        "https://images.unsplash.com/photo-1541462608141-2f52c6f1d43f?auto=format&fit=crop&w=240&h=160&q=80"
      ],
      row5: [
        "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=240&h=160&q=80",
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=240&h=160&q=80",
        "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=240&h=160&q=80",
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=240&h=160&q=80",
        "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=240&h=160&q=80",
        "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=240&h=160&q=80"
      ]
    };
  };

  const dynamicMarqueeImages = getMarqueeImages();

  const getDynamicShowcaseItems = () => {
    const matched = LOGO_SHOWCASE_ITEMS.filter(item => item.cat === activeProjectTab);
    return matched.length > 0 ? matched : LOGO_SHOWCASE_ITEMS;
  };

  const dynamicShowcaseItems = getDynamicShowcaseItems();

  const makeSeamlessShowcase = (items: any[], minLength: number = 12) => {
    let result = [...items];
    while (result.length < minLength) {
      result = [...result, ...items];
    }
    return result;
  };

  const isVideoEditing = activeProjectTab === 'Video Editing';

  const showcaseRow1 = isVideoEditing 
    ? makeSeamlessShowcase(VIDEO_SHOWCASE_ITEMS) 
    : makeSeamlessShowcase(dynamicShowcaseItems);
  const showcaseRow2 = isVideoEditing 
    ? makeSeamlessShowcase([...VIDEO_SHOWCASE_ITEMS].reverse()) 
    : makeSeamlessShowcase([...dynamicShowcaseItems].reverse());
  const showcaseRow3 = isVideoEditing 
    ? makeSeamlessShowcase([...VIDEO_SHOWCASE_ITEMS].slice().sort(() => 0.5 - Math.random())) 
    : makeSeamlessShowcase([...dynamicShowcaseItems].slice().sort(() => 0.5 - Math.random()));

  return (
    <div id="work" className="bg-[#FDFBF7] text-neutral-900 selection:bg-amber-900/10 selection:text-amber-950 relative overflow-hidden font-sans border-t border-neutral-200/50">
      
      {/* Decorative background vectors from the video */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#F5EFE1]/80 rounded-full filter blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F4EFE6]/90 rounded-full filter blur-3xl -z-10 pointer-events-none" />

      {/* --- Section 3: ABOUT ME --- */}
      <section id="about-me" className="py-24 bg-white text-neutral-800 border-b border-neutral-100 px-6 md:px-12 relative overflow-hidden">
        
        {/* Decorative Grid Dot Patterns with Zoom in/out animation */}
        <motion.div 
          animate={{ scale: [1, 1.15, 0.9, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-12 left-12 w-40 h-40 bg-[radial-gradient(rgba(0,0,0,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" 
        />
        <motion.div 
          animate={{ scale: [1, 0.85, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 right-12 w-40 h-40 bg-[radial-gradient(rgba(0,0,0,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" 
        />

        {/* Decorative Individual Floating/Zooming Dots */}
        <motion.div 
          animate={{ scale: [0.5, 1.5, 0.5], opacity: [0.2, 0.8, 0.2], y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] right-[15%] w-3 h-3 bg-[#0066CC] rounded-full pointer-events-none blur-[1px]"
        />
        <motion.div 
          animate={{ scale: [1.5, 0.5, 1.5], opacity: [0.7, 0.3, 0.7], x: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[25%] left-[20%] w-2 h-2 bg-[#66CC00] rounded-full pointer-events-none blur-[0.5px]"
        />
        <motion.div 
          animate={{ scale: [0.6, 1.4, 0.6], opacity: [0.3, 0.9, 0.3], y: [0, 25, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[60%] right-[8%] w-4 h-4 bg-red-500 rounded-full pointer-events-none blur-[1.5px]"
        />
        <motion.div 
          animate={{ scale: [1.3, 0.7, 1.3], opacity: [0.5, 0.1, 0.5] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[45%] left-[45%] w-2.5 h-2.5 bg-yellow-500 rounded-full pointer-events-none"
        />

        {/* Animated spotlights behind the logo avatar on the left */}
        <motion.div 
          animate={{
            scale: [1, 1.2, 0.9, 1],
            x: [0, 30, -20, 0],
            y: [0, -20, 15, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[20%] left-[10%] w-72 h-72 bg-[#0066CC]/8 rounded-full filter blur-3xl pointer-events-none" 
        />
        <motion.div 
          animate={{
            scale: [1, 0.85, 1.1, 1],
            x: [0, -25, 15, 0],
            y: [0, 15, -20, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-[20%] left-[5%] w-64 h-64 bg-red-600/5 rounded-full filter blur-3xl pointer-events-none" 
        />
        <motion.div 
          animate={{
            scale: [1, 1.15, 0.95, 1],
            x: [0, 20, -10, 0],
            y: [0, -10, 25, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-[40%] left-[15%] w-80 h-80 bg-[#66CC00]/5 rounded-full filter blur-[100px] pointer-events-none" 
        />

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Photo Frame Container on Left (4cols) */}
          <div className="md:col-span-5 flex justify-center relative">
            {/* Rotating paint/brush glow layer behind logo avatar */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-8 bg-gradient-to-tr from-[#0066CC]/10 via-red-600/5 to-[#66CC00]/10 rounded-full filter blur-xl -z-10" 
            />
            
            {/* Stylized Avatar Container with white background as requested */}
            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-[45%_55%_60%_40%_/_40%_50%_50%_60%] border-4 border-red-600/10 bg-white overflow-hidden relative shadow-[0_15px_35px_rgba(0,0,0,0.08)] transform hover:scale-102 transition-transform duration-500 flex flex-col items-center justify-center">
              
              {/* Decorative radial overlay */}
              <div className="absolute inset-0 bg-radial from-transparent to-neutral-500/5 pointer-events-none" />
              
              {/* Artistic representation of MetaMinds Logo */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                <svg viewBox="0 0 120 120" className="w-40 h-40 drop-shadow-[0_8px_24px_rgba(0,102,204,0.15)]" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="metaBlue" x1="20" y1="20" x2="60" y2="100" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0088FF" />
                      <stop offset="100%" stopColor="#0044CC" />
                    </linearGradient>
                    <linearGradient id="metaGreen" x1="100" y1="20" x2="60" y2="100" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#88FF00" />
                      <stop offset="100%" stopColor="#339900" />
                    </linearGradient>
                    <filter id="logoShadow" x="-10%" y="-10%" width="130%" height="130%">
                      <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.2" />
                    </filter>
                  </defs>

                  {/* Left Blue Figure */}
                  <g filter="url(#logoShadow)">
                    {/* Head */}
                    <circle cx="32" cy="22" r="8" fill="url(#metaBlue)" />
                    {/* Left vertical pillar and diagonal arm */}
                    <path d="M 22 80 V 38 C 22 33 26 29 31 29 C 36 29 40 33 40 38 V 52 L 56 64 L 51 68 L 34 55 V 80 H 22 Z" fill="url(#metaBlue)" />
                  </g>

                  {/* Right Green Figure */}
                  <g filter="url(#logoShadow)">
                    {/* Head */}
                    <circle cx="88" cy="22" r="8" fill="url(#metaGreen)" />
                    {/* Right vertical pillar and diagonal arm */}
                    <path d="M 98 80 V 38 C 98 33 94 29 89 29 C 84 29 80 33 80 38 V 52 L 64 64 L 69 68 L 86 55 V 80 H 98 Z" fill="url(#metaGreen)" />
                  </g>

                  {/* Handshake fingers and clasp details */}
                  <g filter="url(#logoShadow)">
                    {/* Clasping hands overlap */}
                    <path d="M 52 61 C 49 58 46 58 44 60 L 39 65" stroke="url(#metaBlue)" strokeWidth="4.5" strokeLinecap="round" />
                    <path d="M 68 61 C 71 58 74 58 76 60 L 81 65" stroke="url(#metaGreen)" strokeWidth="4.5" strokeLinecap="round" />
                    
                    {/* Green fingers wrapping blue hand */}
                    <path d="M 54 62 C 53 60 50 60 49 62" stroke="url(#metaGreen)" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 56 64 C 55 62 52 62 51 64" stroke="url(#metaGreen)" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 58 66 C 57 64 54 64 53 66" stroke="url(#metaGreen)" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 60 68 C 59 66 56 66 55 68" stroke="url(#metaGreen)" strokeWidth="3" strokeLinecap="round" />

                    {/* Blue fingers wrapping green hand */}
                    <path d="M 66 62 C 67 60 70 60 71 62" stroke="url(#metaBlue)" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 64 64 C 65 62 68 62 69 64" stroke="url(#metaBlue)" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 62 66 C 63 64 66 64 67 66" stroke="url(#metaBlue)" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 60 68 C 61 66 64 66 65 68" stroke="url(#metaBlue)" strokeWidth="3" strokeLinecap="round" />
                  </g>
                </svg>

                {/* Subtext inside the circular card (Clean "MetaMinds", agency removed as requested) */}
                <div className="text-center mt-1.5">
                  <span className="font-sans font-black text-sm sm:text-base tracking-widest uppercase">
                    <span className="text-[#0088FF]">Meta</span>
                    <span className="text-[#88FF00]">Minds</span>
                  </span>
                </div>
              </div>

            </div>

            {/* Redesigned Floating Creative Badge with red styling as requested */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-4 -right-4 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-red-200 shadow-lg flex items-center gap-2"
            >
              <div className="w-6.5 h-6.5 rounded-lg bg-red-600 flex items-center justify-center text-white shrink-0 shadow-sm shadow-red-600/20">
                <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-black tracking-wider text-red-600 uppercase leading-tight">
                  Trusted Choice
                </span>
                <span className="text-[8px] font-mono font-bold text-neutral-400 uppercase tracking-widest mt-0.5">
                  100% Original
                </span>
              </div>
            </motion.div>

            {/* Arched dashed outline border frame behind photocard */}
            <div className="absolute -inset-4 border border-dashed border-neutral-200 rounded-full -z-20 pointer-events-none" />
          </div>

          {/* Details Narrative on Right (7cols) */}
          <div className="md:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-8 h-[1px] bg-red-500/50" />
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-sm font-globe font-bold text-red-500 tracking-wider uppercase"
              >
                About me
              </motion.h2>
            </div>

            <div className="space-y-5 text-neutral-600 font-sans text-sm sm:text-base leading-relaxed">
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-extrabold bg-gradient-to-r from-[#0066CC] to-[#66CC00] bg-clip-text text-transparent text-lg sm:text-xl tracking-tight leading-snug"
              >
                Helping Businesses Build, <br className="hidden sm:inline" />
                Market & Grow Online.
              </motion.p>
              
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-neutral-500 font-medium text-xs sm:text-sm"
              >
                I specialize in Social Media Marketing, Creative Design, Meta Ads, Video Editing, and Landing Page Design, delivering professional digital solutions that help brands increase visibility, generate leads, and grow with confidence.
              </motion.p>
            </div>

          </div>

        </div>

        {/* Moving font animation marquee at the bottom of the section */}
        <div className="w-full overflow-hidden bg-neutral-50/80 py-3 border-y border-neutral-100/80 relative mt-16 rounded-xl max-w-5xl mx-auto">
          <div className="flex whitespace-nowrap">
            <motion.div
              className="flex gap-12 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-neutral-600 shrink-0"
              animate={{ x: [0, "-50%"] }}
              transition={{
                ease: "linear",
                duration: 20,
                repeat: Infinity,
              }}
            >
              <div className="flex gap-12 shrink-0 pr-12">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F97316] shrink-0" />
                  Your Growth is My Priority. Every project is crafted with creativity, strategy, and a focus on measurable business results.
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F97316] shrink-0" />
                  Your Growth is My Priority. Every project is crafted with creativity, strategy, and a focus on measurable business results.
                </span>
              </div>
              <div className="flex gap-12 shrink-0 pr-12">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F97316] shrink-0" />
                  Your Growth is My Priority. Every project is crafted with creativity, strategy, and a focus on measurable business results.
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F97316] shrink-0" />
                  Your Growth is My Priority. Every project is crafted with creativity, strategy, and a focus on measurable business results.
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Section 4: DESIGN TOOLS --- */}
      <section id="design-tools" className="py-24 px-6 md:px-12 max-w-7xl mx-auto text-center relative border-b border-amber-900/5">
        <div className="flex flex-col items-center mb-12">
          <span className="text-[10px] uppercase font-mono font-bold tracking-[0.25em] text-neutral-400 mb-2">My Creative Stack</span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-neutral-950">Design tools</h2>
          <div className="w-12 h-1 bg-[#E11D48] rounded-full mt-3" />
        </div>

        {/* Stack list container */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {designTools.map((tool) => (
            <div 
              key={tool.id}
              className="bg-white rounded-2xl border border-amber-900/10 p-6 flex flex-col items-center text-center shadow-[0_4px_15px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.03)] hover:border-amber-900/20 hover:-translate-y-1 transition-all duration-300"
            >
              {/* App Rounded Square Icon with exact colors */}
              <div className={`w-14 h-14 rounded-xl ${tool.bgColor} flex items-center justify-center font-bold text-2xl ${tool.textColor} shadow-md border border-white/15 select-none font-sans`}>
                {tool.short}
              </div>

              <h4 className="font-bold text-sm text-neutral-800 mt-4">{tool.name}</h4>
              <p className="text-[11px] text-neutral-400 mt-2 leading-relaxed">{tool.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Section 5: MY PROJECTS --- */}
      <section id="my-projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative">
        
        {/* --- Header matching user's video screen --- */}
        <div className="bg-[#FAF7F2] border border-amber-900/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-center gap-6 mb-12 shadow-[0_2px_10px_rgba(0,0,0,0.01)] relative overflow-hidden">
          {/* Left Floral Line Decoration */}
          <div className="absolute left-0 top-0 bottom-0 w-24 opacity-25 flex items-center justify-center pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full text-amber-700" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M10 80 Q30 50 50 50 T90 20" />
              <path d="M30 65 C25 50 40 45 45 55" />
              <path d="M70 35 C65 20 80 15 85 25" />
              <circle cx="50" cy="50" r="4" fill="currentColor" />
              <circle cx="90" cy="20" r="3" fill="currentColor" />
            </svg>
          </div>

          <div className="text-center z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-[#B33A1F] uppercase">
              MY PROJECTS
            </h2>
            <div className="h-[3px] bg-[#B33A1F] w-20 mx-auto mt-3 rounded-full" />
          </div>

          {/* Right Barcode/Stripe lines matching the screen */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden sm:flex gap-1 opacity-20 pointer-events-none z-10">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="w-[3px] h-12 bg-neutral-900" />
            ))}
          </div>
        </div>

        {/* Category Toggles */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-12 bg-[#FAF7F0]/80 p-1.5 rounded-xl border border-amber-900/10 w-fit mx-auto">
          {[
            { id: 'Logo Designs', label: 'Logo Designs' },
            { id: 'Video Editing', label: 'Video Editing' },
            { id: 'Poster Designs', label: 'Poster Designs' },
            { id: 'Ads Agency', label: 'Ads Agency' },
            { id: 'Landing Page Design', label: 'Landing Page Design' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveProjectTab(tab.id as any);
                setBrandFilterTab(tab.id as any);
              }}
              className={`px-3 py-1.5 rounded-lg text-[9px] sm:text-[10px] font-bold font-sans transition-all cursor-pointer uppercase tracking-wider ${
                activeProjectTab === tab.id
                  ? 'bg-[#111827] text-white shadow-xs' 
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Unified Showcase Panel - Modeled exactly after the user's uploaded image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch select-none">
          
          {/* Brand Grid Container spanning full width */}
          <div 
            id="brand-grid-container"
            className="lg:col-span-12 flex flex-col gap-6"
          >
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.15 }}
              className="w-full"
            >
              {/* Simplified Presentation Deck Wrapper */}
              <div className="relative mx-auto max-w-5xl w-full rounded-2xl border border-amber-900/10 bg-[#FAF8F5] shadow-[0_15px_45px_rgba(0,0,0,0.03)] overflow-hidden">
                
                {/* Presentation Deck Content */}
                <div className="relative p-6 sm:p-10 md:p-12 min-h-[320px] sm:min-h-[400px] md:min-h-[460px] lg:min-h-[500px] flex flex-col justify-center overflow-hidden select-none">
                    
                    {/* Subtle grid paper overlay */}
                    <div className="absolute inset-0 bg-[radial-gradient(#C5A880_0.8px,transparent_0.8px)] [background-size:20px_20px] opacity-[0.08] pointer-events-none" />
                    
                    {/* Decorative Grid Dot Patterns with Zoom in/out animation */}
                    <motion.div 
                      animate={{ scale: [1, 1.15, 0.9, 1] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-6 left-6 w-32 h-32 bg-[radial-gradient(rgba(197,168,128,0.15)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" 
                    />
                    <motion.div 
                      animate={{ scale: [1, 0.85, 1.15, 1] }}
                      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute bottom-6 right-6 w-32 h-32 bg-[radial-gradient(rgba(197,168,128,0.15)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" 
                    />

                    {/* Decorative Individual Floating/Zooming Dots */}
                    <motion.div 
                      animate={{ scale: [0.5, 1.5, 0.5], opacity: [0.2, 0.8, 0.2], y: [0, -15, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-[10%] right-[25%] w-2.5 h-2.5 bg-[#0066CC] rounded-full pointer-events-none blur-[0.5px]"
                    />
                    <motion.div 
                      animate={{ scale: [1.5, 0.5, 1.5], opacity: [0.6, 0.2, 0.6], x: [0, 10, 0] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute bottom-[15%] left-[25%] w-2 h-2 bg-[#66CC00] rounded-full pointer-events-none blur-[0.5px]"
                    />
                    <motion.div 
                      animate={{ scale: [0.6, 1.4, 0.6], opacity: [0.3, 0.7, 0.3], y: [0, 20, 0] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-[50%] right-[5%] w-3 h-3 bg-red-500 rounded-full pointer-events-none blur-[1px]"
                    />
                    <motion.div 
                      animate={{ scale: [1.2, 0.8, 1.2], opacity: [0.4, 0.1, 0.4] }}
                      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-[35%] left-[45%] w-2 h-2 bg-yellow-500 rounded-full pointer-events-none"
                    />
                    {/* Extra high-fidelity colorful floating dots to create rich interactive depth */}
                    <motion.div 
                      animate={{ scale: [0.8, 1.3, 0.8], opacity: [0.3, 0.8, 0.3], x: [0, -15, 15, 0], y: [0, 10, -10, 0] }}
                      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-[20%] left-[8%] w-3 h-3 bg-[#E040FB] rounded-full pointer-events-none blur-[0.5px]"
                    />
                    <motion.div 
                      animate={{ scale: [1.3, 0.7, 1.3], opacity: [0.5, 0.15, 0.5], y: [0, -25, 25, 0] }}
                      transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="absolute bottom-[28%] right-[12%] w-2 h-2 bg-[#FF6D00] rounded-full pointer-events-none"
                    />
                    <motion.div 
                      animate={{ scale: [0.6, 1.5, 0.6], opacity: [0.2, 0.9, 0.2], x: [0, 20, -10, 0] }}
                      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                      className="absolute top-[70%] left-[35%] w-2.5 h-2.5 bg-[#00E5FF] rounded-full pointer-events-none blur-[0.5px]"
                    />
                    <motion.div 
                      animate={{ scale: [1.1, 0.5, 1.1], opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      className="absolute top-[15%] right-[45%] w-1.5 h-1.5 bg-[#FF2E93] rounded-full pointer-events-none"
                    />
                    <motion.div 
                      animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.2, 0.7, 0.2], y: [0, 15, -15, 0] }}
                      transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                      className="absolute bottom-[8%] left-[42%] w-2.5 h-2.5 bg-[#00FF87] rounded-full pointer-events-none blur-[1px]"
                    />
                    <motion.div 
                      animate={{ scale: [1.4, 0.8, 1.4], opacity: [0.6, 0.2, 0.6], x: [0, -12, 12, 0] }}
                      transition={{ duration: 10.5, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
                      className="absolute top-[48%] left-[18%] w-2 h-2 bg-[#7C4DFF] rounded-full pointer-events-none"
                    />
                    
                    {/* Slide Content Split Grid */}
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                      
                      {/* Left Content Area: Responsive Bento Grid of Vector Designs (7 Cols) */}
                      <div className="md:col-span-7">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeProjectTab}
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 15 }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                            className="grid grid-cols-2 gap-4"
                          >
                            {/* LOGO DESIGNS CATEGORY */}
                            {(activeProjectTab === 'Logo Designs' || activeProjectTab === 'All' as any) && (
                              <>
                                {/* Card 1: Step by Step (Playful yet highly professional, clever brandmark) */}
                                <div 
                                  onClick={() => setSelectedProject({
                                    title: "Step by Step Branding",
                                    description: "A playful yet highly professional, clever brandmark combining a foot-step footprint with dynamic typography.",
                                    details: "Engineered for an innovative lifestyle and wellness brand. Seamlessly integrates a friendly footprint vector into the letter 'S' of 'Step', representing progress, guidance, and continuous motion. Paired with polished rounded typography to evoke trust and approachability.",
                                    toolsUsed: ['Brand Strategy', 'Logo Design', 'Vector Illustration', 'Typography'],
                                    visualElement: (
                                      <div className="w-full h-full bg-[#F0F7F6] flex flex-col justify-center items-center p-4 border border-[#0a9396]/15">
                                        <div className="relative mb-1 w-28 h-20 flex items-center justify-center">
                                          <svg viewBox="0 0 160 110" className="w-full h-full text-[#0a9396]" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            {/* Footprint S */}
                                            <path 
                                              d="M 68 34 C 48 24, 30 30, 28 46 C 26 62, 65 60, 63 78 C 61 94, 42 98, 32 90" 
                                              stroke="#0a9396" 
                                              strokeWidth="10" 
                                              strokeLinecap="round" 
                                              strokeLinejoin="round" 
                                              fill="none" 
                                            />
                                            {/* Toes with dynamic Zoom In/Out & Side-by-Side motion */}
                                            <motion.circle 
                                              cx="26" cy="27" r="3.5" fill="#0a9396" 
                                              animate={{ scale: [1, 1.4, 0.6, 1], x: [0, 4, -4, 0] }}
                                              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0 }}
                                            />
                                            <motion.circle 
                                              cx="36" cy="18" r="4.5" fill="#0a9396" 
                                              animate={{ scale: [1, 1.4, 0.6, 1], x: [0, 5, -5, 0] }}
                                              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                                            />
                                            <motion.circle 
                                              cx="48" cy="13" r="5.5" fill="#0a9396" 
                                              animate={{ scale: [1, 1.4, 0.6, 1], x: [0, 6, -6, 0] }}
                                              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                                            />
                                            <motion.circle 
                                              cx="62" cy="12" r="6.5" fill="#0a9396" 
                                              animate={{ scale: [1, 1.4, 0.6, 1], x: [0, 7, -7, 0] }}
                                              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                                            />
                                            <motion.circle 
                                              cx="78" cy="16" r="8.5" fill="#0a9396" 
                                              animate={{ scale: [1, 1.4, 0.6, 1], x: [0, 8, -8, 0] }}
                                              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                                            />

                                            {/* Large Array of Background space-dots animating zoom (scale) and side-by-side (x) */}
                                            {[
                                              { cx: 12, cy: 15, r: 1.8, op: 0.25, d: 0.1, xShift: 5, dur: 4 },
                                              { cx: 50, cy: 10, r: 1.5, op: 0.2, d: 0.5, xShift: -4, dur: 3.5 },
                                              { cx: 90, cy: 12, r: 2.1, op: 0.3, d: 0.9, xShift: 6, dur: 4.2 },
                                              { cx: 120, cy: 8, r: 1.4, op: 0.18, d: 1.2, xShift: -5, dur: 3.8 },
                                              { cx: 145, cy: 15, r: 2.5, op: 0.35, d: 0.3, xShift: 7, dur: 4.5 },
                                              
                                              { cx: 15, cy: 45, r: 2.2, op: 0.35, d: 0, xShift: 5, dur: 4.1 },
                                              { cx: 135, cy: 25, r: 2.8, op: 0.4, d: 0.7, xShift: -6, dur: 4.4 },
                                              { cx: 145, cy: 75, r: 3.0, op: 0.3, d: 1.4, xShift: 5, dur: 5.0 },
                                              { cx: 20, cy: 85, r: 2.0, op: 0.4, d: 2.0, xShift: -4, dur: 5.2 },
                                              { cx: 110, cy: 95, r: 1.8, op: 0.35, d: 1.0, xShift: 6, dur: 4.6 },
                                              
                                              { cx: 155, cy: 45, r: 1.6, op: 0.22, d: 1.5, xShift: -5, dur: 3.9 },
                                              { cx: 8, cy: 65, r: 2.3, op: 0.28, d: 0.8, xShift: 4, dur: 4.3 },
                                              { cx: 125, cy: 60, r: 1.5, op: 0.2, d: 1.9, xShift: -6, dur: 4.7 },
                                              { cx: 35, cy: 105, r: 2.0, op: 0.3, d: 1.1, xShift: 5, dur: 4.0 },
                                              { cx: 65, cy: 102, r: 1.7, op: 0.25, d: 2.3, xShift: -4, dur: 4.8 },
                                              { cx: 88, cy: 106, r: 2.2, op: 0.32, d: 0.4, xShift: 6, dur: 4.1 },
                                              { cx: 150, cy: 100, r: 1.9, op: 0.25, d: 1.7, xShift: -5, dur: 4.6 },
                                              
                                              { cx: 40, cy: 45, r: 1.3, op: 0.15, d: 0.6, xShift: 3, dur: 3.6 },
                                              { cx: 115, cy: 40, r: 1.4, op: 0.18, d: 1.3, xShift: -3, dur: 3.8 }
                                            ].map((dot, i) => (
                                              <motion.circle
                                                key={`space-dot-modal-${i}`}
                                                cx={dot.cx}
                                                cy={dot.cy}
                                                r={dot.r}
                                                fill="#0a9396"
                                                opacity={dot.op}
                                                animate={{ 
                                                  scale: [1, 1.6, 0.4, 1], 
                                                  x: [0, dot.xShift, -dot.xShift, 0] 
                                                }}
                                                transition={{ 
                                                  duration: dot.dur, 
                                                  repeat: Infinity, 
                                                  ease: "easeInOut", 
                                                  delay: dot.d 
                                                }}
                                              />
                                            ))}

                                            {/* Text */}
                                            <text x="75" y="52" className="font-sans font-bold text-[34px]" fill="#0a9396" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 800 }}>tep</text>
                                            <text x="96" y="70" className="font-sans font-semibold text-[15px]" fill="#0a9396" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 600 }}>by</text>
                                            <text x="75" y="98" className="font-sans font-bold text-[34px]" fill="#0a9396" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 800 }}>Step</text>
                                          </svg>
                                        </div>
                                      </div>
                                    )
                                  })}
                                  className="bg-[#F0F7F6] border border-[#0a9396]/20 rounded-xl p-4 flex flex-col justify-center items-center h-28 sm:h-32 text-[#0a9396] shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group"
                                >
                                  <div className="text-center flex flex-col items-center">
                                    <div className="relative w-16 h-12 opacity-95 group-hover:scale-105 transition-transform flex items-center justify-center">
                                      <svg viewBox="0 0 160 110" className="w-full h-full text-[#0a9396]" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        {/* Footprint S */}
                                        <path 
                                          d="M 68 34 C 48 24, 30 30, 28 46 C 26 62, 65 60, 63 78 C 61 94, 42 98, 32 90" 
                                          stroke="#0a9396" 
                                          strokeWidth="10" 
                                          strokeLinecap="round" 
                                          strokeLinejoin="round" 
                                          fill="none" 
                                        />
                                        {/* Toes with dynamic Zoom In/Out & Side-by-Side motion */}
                                        <motion.circle 
                                          cx="26" cy="27" r="3.5" fill="#0a9396" 
                                          animate={{ scale: [1, 1.4, 0.6, 1], x: [0, 4, -4, 0] }}
                                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0 }}
                                        />
                                        <motion.circle 
                                          cx="36" cy="18" r="4.5" fill="#0a9396" 
                                          animate={{ scale: [1, 1.4, 0.6, 1], x: [0, 5, -5, 0] }}
                                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                                        />
                                        <motion.circle 
                                          cx="48" cy="13" r="5.5" fill="#0a9396" 
                                          animate={{ scale: [1, 1.4, 0.6, 1], x: [0, 6, -6, 0] }}
                                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                                        />
                                        <motion.circle 
                                          cx="62" cy="12" r="6.5" fill="#0a9396" 
                                          animate={{ scale: [1, 1.4, 0.6, 1], x: [0, 7, -7, 0] }}
                                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                                        />
                                        <motion.circle 
                                          cx="78" cy="16" r="8.5" fill="#0a9396" 
                                          animate={{ scale: [1, 1.4, 0.6, 1], x: [0, 8, -8, 0] }}
                                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                                        />

                                        {/* Large Array of Background space-dots animating zoom (scale) and side-by-side (x) */}
                                        {[
                                          { cx: 12, cy: 15, r: 1.8, op: 0.25, d: 0.1, xShift: 5, dur: 4 },
                                          { cx: 50, cy: 10, r: 1.5, op: 0.2, d: 0.5, xShift: -4, dur: 3.5 },
                                          { cx: 90, cy: 12, r: 2.1, op: 0.3, d: 0.9, xShift: 6, dur: 4.2 },
                                          { cx: 120, cy: 8, r: 1.4, op: 0.18, d: 1.2, xShift: -5, dur: 3.8 },
                                          { cx: 145, cy: 15, r: 2.5, op: 0.35, d: 0.3, xShift: 7, dur: 4.5 },
                                          
                                          { cx: 15, cy: 45, r: 2.2, op: 0.35, d: 0, xShift: 5, dur: 4.1 },
                                          { cx: 135, cy: 25, r: 2.8, op: 0.4, d: 0.7, xShift: -6, dur: 4.4 },
                                          { cx: 145, cy: 75, r: 3.0, op: 0.3, d: 1.4, xShift: 5, dur: 5.0 },
                                          { cx: 20, cy: 85, r: 2.0, op: 0.4, d: 2.0, xShift: -4, dur: 5.2 },
                                          { cx: 110, cy: 95, r: 1.8, op: 0.35, d: 1.0, xShift: 6, dur: 4.6 },
                                          
                                          { cx: 155, cy: 45, r: 1.6, op: 0.22, d: 1.5, xShift: -5, dur: 3.9 },
                                          { cx: 8, cy: 65, r: 2.3, op: 0.28, d: 0.8, xShift: 4, dur: 4.3 },
                                          { cx: 125, cy: 60, r: 1.5, op: 0.2, d: 1.9, xShift: -6, dur: 4.7 },
                                          { cx: 35, cy: 105, r: 2.0, op: 0.3, d: 1.1, xShift: 5, dur: 4.0 },
                                          { cx: 65, cy: 102, r: 1.7, op: 0.25, d: 2.3, xShift: -4, dur: 4.8 },
                                          { cx: 88, cy: 106, r: 2.2, op: 0.32, d: 0.4, xShift: 6, dur: 4.1 },
                                          { cx: 150, cy: 100, r: 1.9, op: 0.25, d: 1.7, xShift: -5, dur: 4.6 },
                                          
                                          { cx: 40, cy: 45, r: 1.3, op: 0.15, d: 0.6, xShift: 3, dur: 3.6 },
                                          { cx: 115, cy: 40, r: 1.4, op: 0.18, d: 1.3, xShift: -3, dur: 3.8 }
                                        ].map((dot, i) => (
                                          <motion.circle
                                            key={`space-dot-grid-${i}`}
                                            cx={dot.cx}
                                            cy={dot.cy}
                                            r={dot.r}
                                            fill="#0a9396"
                                            opacity={dot.op}
                                            animate={{ 
                                              scale: [1, 1.6, 0.4, 1], 
                                              x: [0, dot.xShift, -dot.xShift, 0] 
                                            }}
                                            transition={{ 
                                              duration: dot.dur, 
                                              repeat: Infinity, 
                                              ease: "easeInOut", 
                                              delay: dot.d 
                                            }}
                                          />
                                        ))}

                                        {/* Text */}
                                        <text x="75" y="52" className="font-sans font-bold text-[34px]" fill="#0a9396" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 800 }}>tep</text>
                                        <text x="96" y="70" className="font-sans font-semibold text-[15px]" fill="#0a9396" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 600 }}>by</text>
                                        <text x="75" y="98" className="font-sans font-bold text-[34px]" fill="#0a9396" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 800 }}>Step</text>
                                      </svg>
                                    </div>
                                    <div className="text-[6.5px] sm:text-[7.5px] tracking-[0.22em] font-sans font-bold text-[#0a9396] uppercase mt-2">STEP BY STEP</div>
                                  </div>
                                </div>

                                {/* Card 2: Organic Company & Split Brand Identities (Matching the user's uploaded images with no empty space) */}
                                <div 
                                  onClick={() => setSelectedProject({
                                    title: "Organic Leaf Bird & Split Brand Identities",
                                    description: "Masterful graphic designs spanning organic negative-space animal silhouettes and high-contrast split-branding corporate identity assets.",
                                    details: "The Organic Leaf Bird logo utilizes warm olive-to-forest green gradients on a clean white background to form a bird and plant hybrid representing growth and natural harmony. The Split Brand Identity represents a dual-concept presentation, showing a white vector symbol on a dark textured canvas next to its black-on-transparent vector original, demonstrating pure geometric versatility.",
                                    toolsUsed: ['Vector Illustration', 'Corporate Identity', 'Logo Design', 'SVG Typography', 'Dual-Tone Branding'],
                                    visualElement: (
                                      <div className="w-full h-full bg-[#0a0f1d] flex flex-col justify-between items-stretch p-0 border border-slate-800 min-h-[320px]">
                                        {/* Organic Showcase inside the visualElement */}
                                        <div className="flex-1 bg-white flex items-center justify-center p-6 relative overflow-hidden">
                                          <svg viewBox="0 0 160 160" className="w-auto h-32 max-h-[90%]" xmlns="http://www.w3.org/2000/svg">
                                            <defs>
                                              <linearGradient id="organicLeafGradModal" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#8A9A5B" />
                                                <stop offset="50%" stopColor="#2E7D32" />
                                                <stop offset="100%" stopColor="#1B5E20" />
                                              </linearGradient>
                                            </defs>
                                            <g transform="translate(0, -5)">
                                              {/* Central Bird Neck & Head */}
                                              <path 
                                                d="M 80,95 
                                                   C 78,75 72,65 70,55 
                                                   C 68,45 70,35 80,32 
                                                   C 85,30 90,34 92,38 
                                                   C 90,40 86,40 84,38 
                                                   C 80,36 77,39 77,44 
                                                   C 77,49 81,53 82,58 
                                                   C 83,63 81,75 80,95 Z" 
                                                fill="url(#organicLeafGradModal)" 
                                              />
                                              {/* Left Leaf curving up */}
                                              <path 
                                                d="M 80,95 
                                                   C 60,95 45,80 42,60 
                                                   C 40,50 43,40 48,35 
                                                   C 49,38 52,45 54,50 
                                                   C 58,58 68,70 80,95 Z" 
                                                fill="url(#organicLeafGradModal)" 
                                                opacity="0.9"
                                              />
                                              {/* Right Leaf curving up */}
                                              <path 
                                                d="M 80,95 
                                                   C 100,95 115,80 118,60 
                                                   C 120,50 117,40 112,35 
                                                   C 111,38 108,45 106,50 
                                                   C 102,58 92,70 80,95 Z" 
                                                fill="url(#organicLeafGradModal)" 
                                              />
                                              {/* Cutout Leaf details (veins) */}
                                              <path 
                                                d="M 55,62 C 50,58 47,52 46,46 C 51,50 54,55 55,62 Z" 
                                                fill="#FFFFFF" 
                                                opacity="0.45"
                                              />
                                              <path 
                                                d="M 105,62 C 110,58 113,52 114,46 C 109,50 106,55 105,62 Z" 
                                                fill="#FFFFFF" 
                                                opacity="0.45"
                                              />
                                            </g>
                                            <text 
                                              x="80" 
                                              y="122" 
                                              textAnchor="middle" 
                                              fill="#111111" 
                                              style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontSize: '13px', letterSpacing: '0.08em' }}
                                            >
                                              COMPANY
                                            </text>
                                            <text 
                                              x="80" 
                                              y="136" 
                                              textAnchor="middle" 
                                              fill="#666666" 
                                              style={{ fontFamily: '"Inter", sans-serif', fontWeight: 600, fontSize: '8px', letterSpacing: '0.06em' }}
                                            >
                                              Tagline Here
                                            </text>
                                          </svg>
                                        </div>

                                        {/* Split Brand Logo Showcase inside the visualElement */}
                                        <div className="flex-1 bg-[#121212] flex items-center justify-center p-0 relative overflow-hidden border-t border-slate-800">
                                          <svg viewBox="0 0 240 100" preserveAspectRatio="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                                            <defs>
                                              <pattern id="popCheckerboard" width="8" height="8" patternUnits="userSpaceOnUse">
                                                <rect width="8" height="8" fill="#ffffff" />
                                                <rect width="4" height="4" fill="#e5e5e5" />
                                                <rect x="4" y="4" width="4" height="4" fill="#e5e5e5" />
                                              </pattern>
                                              <filter id="popShadow" x="-20%" y="-20%" width="140%" height="140%">
                                                <feDropShadow dx="-1.5" dy="1.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.4" />
                                              </filter>
                                              <clipPath id="popSplitLeft">
                                                <rect x="0" y="0" width="120" height="100" />
                                              </clipPath>
                                              <clipPath id="popSplitRight">
                                                <rect x="120" y="0" width="120" height="100" />
                                              </clipPath>
                                            </defs>

                                            {/* Left side: dark charcoal background, white symbol with drop shadow, white text */}
                                            <g clipPath="url(#popSplitLeft)">
                                              <rect x="0" y="0" width="240" height="100" fill="#212121" />
                                              <path d="M 120,12 A 30,30 0 0,0 120,72 L 120,67 A 25,25 0 0,1 120,17 Z" fill="#ffffff" filter="url(#popShadow)" />
                                              <path d="M 120,18 C 115,26 114,50 114,67 L 120,67 Z" fill="#ffffff" filter="url(#popShadow)" />
                                              <path d="M 111,67 C 111,48 115,35 117,26 C 107,37 104,50 104,67 Z" fill="#ffffff" filter="url(#popShadow)" />
                                              <path d="M 101,67 C 101,53 108,40 112,33 C 96,42 95,54 95,67 Z" fill="#ffffff" filter="url(#popShadow)" />
                                              <text x="120" y="88" textAnchor="middle" fill="#ffffff" style={{ fontFamily: '"Inter", "Montserrat", sans-serif', fontWeight: 900, fontSize: '15px', letterSpacing: '0.12em' }}>BRAND</text>
                                            </g>

                                            {/* Right side: checkerboard transparent background, black symbol, black text */}
                                            <g clipPath="url(#popSplitRight)">
                                              <rect x="0" y="0" width="240" height="100" fill="url(#popCheckerboard)" />
                                              <path d="M 120,12 A 30,30 0 0,1 120,72 L 120,67 A 25,25 0 0,0 120,17 Z" fill="#000000" />
                                              <path d="M 120,18 C 125,26 126,50 126,67 L 120,67 Z" fill="#000000" />
                                              <path d="M 129,67 C 129,48 125,35 123,26 C 133,37 136,50 136,67 Z" fill="#000000" />
                                              <path d="M 139,67 C 139,53 132,40 128,33 C 144,42 145,54 145,67 Z" fill="#000000" />
                                              <text x="120" y="88" textAnchor="middle" fill="#000000" style={{ fontFamily: '"Inter", "Montserrat", sans-serif', fontWeight: 900, fontSize: '15px', letterSpacing: '0.12em' }}>BRAND</text>
                                            </g>

                                            {/* Perfect hairline slice divider */}
                                            <line x1="120" y1="0" x2="120" y2="100" stroke="#444444" strokeWidth="0.5" opacity="0.5" />
                                          </svg>
                                        </div>
                                      </div>
                                    )
                                  })}
                                  className="col-span-1 row-span-2 h-full min-h-[242px] sm:min-h-[276px] bg-[#0c1322] border border-blue-900/30 rounded-xl flex flex-col justify-between items-stretch text-white shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group p-0"
                                >
                                  <div className="absolute inset-0 bg-radial from-blue-500/5 to-transparent pointer-events-none group-hover:from-blue-500/10 transition-all z-10" />
                                  
                                  {/* Render exact visual content layout with no empty space */}
                                  <div className="w-full flex flex-col items-stretch justify-between flex-1">
                                    {/* Logo 1: Organic Company Logo */}
                                    <div className="flex-1 bg-white flex items-center justify-center p-3 relative overflow-hidden">
                                      <svg viewBox="0 0 160 160" className="w-auto h-20 max-h-[90%] transition-transform group-hover:scale-105 duration-300" xmlns="http://www.w3.org/2000/svg">
                                        <defs>
                                          <linearGradient id="organicLeafGradCard" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#8A9A5B" />
                                            <stop offset="50%" stopColor="#2E7D32" />
                                            <stop offset="100%" stopColor="#1B5E20" />
                                          </linearGradient>
                                        </defs>
                                        <g transform="translate(0, -5)">
                                          {/* Central Bird Neck & Head */}
                                          <path 
                                            d="M 80,95 
                                               C 78,75 72,65 70,55 
                                               C 68,45 70,35 80,32 
                                               C 85,30 90,34 92,38 
                                               C 90,40 86,40 84,38 
                                               C 80,36 77,39 77,44 
                                               C 77,49 81,53 82,58 
                                               C 83,63 81,75 80,95 Z" 
                                            fill="url(#organicLeafGradCard)" 
                                          />
                                          {/* Left Leaf curving up */}
                                          <path 
                                            d="M 80,95 
                                               C 60,95 45,80 42,60 
                                               C 40,50 43,40 48,35 
                                               C 49,38 52,45 54,50 
                                               C 58,58 68,70 80,95 Z" 
                                            fill="url(#organicLeafGradCard)" 
                                            opacity="0.9"
                                          />
                                          {/* Right Leaf curving up */}
                                          <path 
                                            d="M 80,95 
                                               C 100,95 115,80 118,60 
                                               C 120,50 117,40 112,35 
                                               C 111,38 108,45 106,50 
                                               C 102,58 92,70 80,95 Z" 
                                            fill="url(#organicLeafGradCard)" 
                                          />
                                          {/* Cutout Leaf details (veins) */}
                                          <path 
                                            d="M 55,62 C 50,58 47,52 46,46 C 51,50 54,55 55,62 Z" 
                                            fill="#FFFFFF" 
                                            opacity="0.45"
                                          />
                                          <path 
                                            d="M 105,62 C 110,58 113,52 114,46 C 109,50 106,55 105,62 Z" 
                                            fill="#FFFFFF" 
                                            opacity="0.45"
                                          />
                                        </g>
                                        <text 
                                          x="80" 
                                          y="122" 
                                          textAnchor="middle" 
                                          fill="#111111" 
                                          style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontSize: '13px', letterSpacing: '0.08em' }}
                                        >
                                          COMPANY
                                        </text>
                                        <text 
                                          x="80" 
                                          y="136" 
                                          textAnchor="middle" 
                                          fill="#666666" 
                                          style={{ fontFamily: '"Inter", sans-serif', fontWeight: 600, fontSize: '8px', letterSpacing: '0.06em' }}
                                        >
                                          Tagline Here
                                        </text>
                                      </svg>
                                    </div>

                                    {/* Logo 2: Split Brand Logo */}
                                    <div className="flex-1 bg-[#121212] flex items-center justify-center p-0 relative overflow-hidden border-t border-slate-800">
                                      <svg viewBox="0 0 240 100" preserveAspectRatio="none" className="w-full h-full transition-transform group-hover:scale-105 duration-300" xmlns="http://www.w3.org/2000/svg">
                                        <defs>
                                          <pattern id="cardCheckerboard" width="8" height="8" patternUnits="userSpaceOnUse">
                                            <rect width="8" height="8" fill="#ffffff" />
                                            <rect width="4" height="4" fill="#e5e5e5" />
                                            <rect x="4" y="4" width="4" height="4" fill="#e5e5e5" />
                                          </pattern>
                                          <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="140%">
                                            <feDropShadow dx="-1.5" dy="1.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.4" />
                                          </filter>
                                          <clipPath id="cardSplitLeft">
                                            <rect x="0" y="0" width="120" height="100" />
                                          </clipPath>
                                          <clipPath id="cardSplitRight">
                                            <rect x="120" y="0" width="120" height="100" />
                                          </clipPath>
                                        </defs>

                                        {/* Left side: dark charcoal background, white symbol with drop shadow, white text */}
                                        <g clipPath="url(#cardSplitLeft)">
                                          <rect x="0" y="0" width="240" height="100" fill="#212121" />
                                          <path d="M 120,12 A 30,30 0 0,0 120,72 L 120,67 A 25,25 0 0,1 120,17 Z" fill="#ffffff" filter="url(#cardShadow)" />
                                          <path d="M 120,18 C 115,26 114,50 114,67 L 120,67 Z" fill="#ffffff" filter="url(#cardShadow)" />
                                          <path d="M 111,67 C 111,48 115,35 117,26 C 107,37 104,50 104,67 Z" fill="#ffffff" filter="url(#cardShadow)" />
                                          <path d="M 101,67 C 101,53 108,40 112,33 C 96,42 95,54 95,67 Z" fill="#ffffff" filter="url(#cardShadow)" />
                                          <text x="120" y="88" textAnchor="middle" fill="#ffffff" style={{ fontFamily: '"Inter", "Montserrat", sans-serif', fontWeight: 900, fontSize: '15px', letterSpacing: '0.12em' }}>BRAND</text>
                                        </g>

                                        {/* Right side: checkerboard transparent background, black symbol, black text */}
                                        <g clipPath="url(#cardSplitRight)">
                                          <rect x="0" y="0" width="240" height="100" fill="url(#cardCheckerboard)" />
                                          <path d="M 120,12 A 30,30 0 0,1 120,72 L 120,67 A 25,25 0 0,0 120,17 Z" fill="#000000" />
                                          <path d="M 120,18 C 125,26 126,50 126,67 L 120,67 Z" fill="#000000" />
                                          <path d="M 129,67 C 129,48 125,35 123,26 C 133,37 136,50 136,67 Z" fill="#000000" />
                                          <path d="M 139,67 C 139,53 132,40 128,33 C 144,42 145,54 145,67 Z" fill="#000000" />
                                          <text x="120" y="88" textAnchor="middle" fill="#000000" style={{ fontFamily: '"Inter", "Montserrat", sans-serif', fontWeight: 900, fontSize: '15px', letterSpacing: '0.12em' }}>BRAND</text>
                                        </g>

                                        {/* Perfect hairline slice divider */}
                                        <line x1="120" y1="0" x2="120" y2="100" stroke="#444444" strokeWidth="0.5" opacity="0.5" />
                                      </svg>
                                    </div>
                                  </div>
                                  
                                  <div className="w-full text-center py-2 bg-[#050913] border-t border-white/5 z-20">
                                    <div className="text-[6.5px] sm:text-[7.5px] tracking-[0.25em] font-sans font-black text-white/95 uppercase">ORGANIC &amp; SPLIT BRAND</div>
                                  </div>
                                </div>

                                {/* Card 3: AETHER (Ultra-sleek space cyber cosmic emblem) */}
                                <div 
                                  onClick={() => setSelectedProject({
                                    title: "AETHER Aerospace Systems",
                                    description: "A cosmic, high-fidelity vector emblem representing aerospace engineering, deep-space exploration, and orbital dynamics.",
                                    details: "Engineered with precision concentric orbit lines intersecting a high-contrast silver starlight nucleus. Crafted to express futuristic confidence, technical expertise, and infinite scale.",
                                    toolsUsed: ['Vector Math', 'Adobe Illustrator', 'Futuristic Typography', 'Astro Branding'],
                                    visualElement: (
                                      <div className="w-full h-full bg-[#030712] flex flex-col justify-center items-center text-white p-4 border border-[#1e293b]">
                                        <div className="relative mb-1">
                                          <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none">
                                            <defs>
                                              <linearGradient id="aetherOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#38BDF8" />
                                                <stop offset="50%" stopColor="#818CF8" />
                                                <stop offset="100%" stopColor="#C084FC" />
                                              </linearGradient>
                                            </defs>
                                            <ellipse cx="50" cy="50" rx="36" ry="12" stroke="url(#aetherOrbitGrad)" strokeWidth="1.5" transform="rotate(-30 50 50)" strokeDasharray="3 2" opacity="0.6" />
                                            <ellipse cx="50" cy="50" rx="42" ry="16" stroke="url(#aetherOrbitGrad)" strokeWidth="2.5" transform="rotate(25 50 50)" />
                                            <path 
                                              d="M 50 24 L 53 43 L 72 46 L 53 49 L 50 68 L 47 49 L 28 46 L 47 43 Z" 
                                              fill="#FFFFFF" 
                                            />
                                            <circle cx="50" cy="46" r="3" fill="#38BDF8" />
                                          </svg>
                                        </div>
                                        <div className="text-[10px] tracking-[0.3em] font-sans font-black text-white uppercase mt-2">AETHER</div>
                                        <div className="text-[5.5px] font-mono tracking-widest text-[#38BDF8] uppercase">AEROSPACE TECHNOLOGY</div>
                                      </div>
                                    )
                                  })}
                                  className="bg-[#030712] border border-neutral-800 rounded-xl p-4 flex flex-col justify-center items-center h-28 sm:h-32 text-[#38BDF8] shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group"
                                >
                                  <div className="absolute inset-0 bg-radial from-indigo-500/10 to-transparent opacity-80 pointer-events-none" />
                                  <div className="text-center flex flex-col items-center">
                                    <div className="relative w-12 h-12 opacity-95 group-hover:scale-105 transition-transform flex items-center justify-center">
                                      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                                        <defs>
                                          <linearGradient id="aetherOrbitCard" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#38BDF8" />
                                            <stop offset="100%" stopColor="#C084FC" />
                                          </linearGradient>
                                        </defs>
                                        <ellipse cx="50" cy="50" rx="36" ry="12" stroke="url(#aetherOrbitCard)" strokeWidth="1.8" transform="rotate(-30 50 50)" opacity="0.6" />
                                        <ellipse cx="50" cy="50" rx="42" ry="16" stroke="url(#aetherOrbitCard)" strokeWidth="2.8" transform="rotate(25 50 50)" />
                                        <path d="M 50 28 L 52 43 L 67 45 L 52 47 L 50 62 L 48 47 L 33 45 L 48 43 Z" fill="#FFFFFF" />
                                      </svg>
                                    </div>
                                    <div className="text-[10px] sm:text-[11px] tracking-[0.25em] font-sans font-black text-white uppercase mt-2">AETHER</div>
                                    <div className="text-[5px] sm:text-[5.5px] tracking-[0.18em] font-mono text-cyan-400 uppercase">AEROSPACE</div>
                                  </div>
                                </div>

                              </>
                            )}

                            {/* ADS AGENCY & LANDING PAGES / CORPORATE MODELS (Second & Third Images) */}
                            {(activeProjectTab === 'Ads Agency' || activeProjectTab === 'Landing Page Design') && (
                              <>
                                {/* Card 1: AI VIBE CODING MASTERY Standard (Image 1) */}
                                <div 
                                  onClick={() => setSelectedProject({
                                    title: "AI Vibe Coding Mastery - Poster v1",
                                    description: "Standard promotional advertisement banner designed for the 3-in-1 AI Vibe Coding Mastery bundle.",
                                    details: "A beautiful, premium digital banner featuring an executive dark theme, neon-glowing laptop interface, custom-illustrated waving robot, and clean promotional copy promoting a high-yield learning path.",
                                    toolsUsed: ['UI/UX Design', 'Figma', 'Vector Illustration', 'Marketing Design'],
                                    visualElement: (
                                      <div className="w-full h-full bg-[#050112] flex items-center justify-between p-4 relative overflow-hidden text-white font-sans">
                                        {/* Background gradient effects */}
                                        <div className="absolute top-1/2 left-2/3 -translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-purple-600/20 rounded-full blur-2xl pointer-events-none" />
                                        <div className="absolute top-1/3 left-1/4 -translate-y-1/2 -translate-x-1/2 w-32 h-32 bg-cyan-600/10 rounded-full blur-2xl pointer-events-none" />
                                        
                                        {/* Left Side Content */}
                                        <div className="flex-1 flex flex-col justify-center items-start z-10 max-w-[55%]">
                                          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-[6px] sm:text-[7px] uppercase font-black tracking-widest px-1.5 py-0.5 rounded-full mb-1">
                                            3 In 1 Bundle
                                          </div>
                                          <h1 className="text-[11px] sm:text-xs font-black tracking-tight leading-none text-white uppercase drop-shadow-md">
                                            AI VIBE CODING <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">MASTERY</span>
                                          </h1>
                                          <p className="text-[5.5px] sm:text-[6px] text-cyan-300 font-mono tracking-wider uppercase mt-1 leading-none">
                                            No coding experience needed
                                          </p>
                                          <div className="flex items-center gap-1.5 mt-2 bg-yellow-500/10 border border-yellow-500/20 px-1 py-0.5 rounded">
                                            <span className="text-[6.5px] sm:text-[7.5px] font-black text-yellow-400">₹699 ONLY</span>
                                            <span className="text-[5px] sm:text-[5.5px] text-neutral-400 line-through">₹2,999</span>
                                          </div>
                                        </div>

                                        {/* Right Side Vector Scene */}
                                        <div className="flex items-center justify-center gap-1 z-10 relative">
                                          {/* Glowing Laptop */}
                                          <div className="relative">
                                            <svg viewBox="0 0 100 60" className="w-[72px] sm:w-[84px] h-auto drop-shadow-[0_0_12px_rgba(34,211,238,0.3)]">
                                              <rect x="15" y="5" width="70" height="42" rx="3" fill="#0f0b29" stroke="#1e1548" strokeWidth="1" />
                                              <rect x="17" y="7" width="66" height="38" rx="2" fill="#04020f" />
                                              <circle cx="50" cy="26" r="12" fill="none" stroke="#22d3ee" strokeWidth="1" strokeDasharray="3 1" />
                                              <text x="50" y="29" textAnchor="middle" fill="#22d3ee" className="font-sans font-black text-[10px]">AI</text>
                                              <path d="M 5,47 L 95,47 C 95,47 92,54 85,54 L 15,54 C 8,54 5,47 5,47 Z" fill="#2d3748" />
                                              <rect x="35" y="48" width="30" height="2" fill="#4a5568" rx="0.5" />
                                            </svg>
                                          </div>
                                          {/* Mini Waving Robot */}
                                          <div className="absolute -left-3 bottom-0 scale-75">
                                            <svg viewBox="0 0 60 70" className="w-[32px] sm:w-[36px] h-auto drop-shadow-[0_0_8px_rgba(168,85,247,0.35)]">
                                              <rect x="12" y="15" width="36" height="26" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.5" />
                                              <rect x="16" y="19" width="28" height="18" rx="6" fill="#0a0524" />
                                              <ellipse cx="23" cy="28" rx="3.5" ry="2.5" fill="#22d3ee" />
                                              <ellipse cx="37" cy="28" rx="3.5" ry="2.5" fill="#22d3ee" />
                                              <rect x="29" y="8" width="2" height="7" fill="#cbd5e1" />
                                              <circle cx="30" cy="7" r="2.5" fill="#a855f7" />
                                              <rect x="18" y="44" width="24" height="20" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.5" />
                                              <circle cx="30" cy="52" r="3.5" fill="#a855f7" opacity="0.8" />
                                              <path d="M 18,48 C 12,46 8,36 10,34 C 12,32 16,40 18,44 Z" fill="#ffffff" />
                                              <path d="M 42,48 C 48,50 52,56 50,58 C 48,60 44,52 42,48 Z" fill="#ffffff" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    )
                                  })}
                                  className="bg-[#050112] rounded-xl p-3 flex flex-col justify-between h-28 sm:h-32 text-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group border border-purple-950/20"
                                >
                                  {/* Preview layout in the bento grid card */}
                                  <div className="absolute inset-0 bg-radial from-purple-500/5 to-transparent pointer-events-none group-hover:from-purple-500/10 transition-all z-10" />
                                  <div className="flex justify-between items-start">
                                    <span className="text-[6.5px] sm:text-[7px] uppercase tracking-widest text-purple-400 font-bold bg-purple-500/10 px-1 py-0.5 rounded">3-in-1 Ad</span>
                                    <span className="text-[6px] sm:text-[6.5px] text-yellow-400 font-black tracking-widest uppercase">₹699 ONLY</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 mt-1.5 min-w-0">
                                    <div className="w-8 h-8 rounded-full bg-purple-950/40 border border-purple-500/20 flex items-center justify-center shrink-0">
                                      <Sparkles className="w-4 h-4 text-purple-400" />
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                      <span className="font-sans font-black text-[9.5px] sm:text-[10.5px] tracking-tight text-white leading-none truncate">AI VIBE CODING</span>
                                      <span className="text-[6px] font-mono text-purple-300 tracking-wider uppercase mt-1 truncate">3-in-1 Course Poster</span>
                                    </div>
                                  </div>
                                  <div className="text-[5px] sm:text-[5.5px] text-cyan-300/80 font-mono uppercase tracking-widest leading-none">
                                    TAMIL • RECORDED CLASS • LIFETIME
                                  </div>
                                </div>

                                {/* Card 2: AI VIBE CODING MASTERY Target Audience (Image 2) */}
                                <div 
                                  onClick={() => setSelectedProject({
                                    title: "AI Vibe Coding Mastery - Poster v2",
                                    description: "Target audience promotional advertisement banner designed for the 3-in-1 AI Vibe Coding Mastery bundle.",
                                    details: "A customized variation of the marketing banner focusing on the target demographic of students, freelancers, and business owners, highlighting a structured friendly learning path with Tamil explanation.",
                                    toolsUsed: ['UI/UX Design', 'Figma', 'Vector Illustration', 'Marketing Design'],
                                    visualElement: (
                                      <div className="w-full h-full bg-[#050112] flex items-center justify-between p-4 relative overflow-hidden text-white font-sans">
                                        {/* Background gradient effects */}
                                        <div className="absolute top-1/2 left-2/3 -translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-purple-600/20 rounded-full blur-2xl pointer-events-none" />
                                        <div className="absolute top-1/3 left-1/4 -translate-y-1/2 -translate-x-1/2 w-32 h-32 bg-cyan-600/10 rounded-full blur-2xl pointer-events-none" />
                                        
                                        {/* Left Side Content */}
                                        <div className="flex-1 flex flex-col justify-center items-start z-10 max-w-[55%]">
                                          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-[6px] sm:text-[7px] uppercase font-black tracking-widest px-1.5 py-0.5 rounded-full mb-1">
                                            Perfect For All
                                          </div>
                                          <h1 className="text-[11px] sm:text-xs font-black tracking-tight leading-none text-white uppercase drop-shadow-md">
                                            AI VIBE CODING <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">MASTERY</span>
                                          </h1>
                                          <p className="text-[5.5px] sm:text-[6px] text-cyan-300 font-mono tracking-wider uppercase mt-1 leading-none">
                                            Students • Freelancers • Businesses
                                          </p>
                                          <div className="flex items-center gap-1.5 mt-2 bg-yellow-500/10 border border-yellow-500/20 px-1 py-0.5 rounded">
                                            <span className="text-[6.5px] sm:text-[7.5px] font-black text-yellow-400">₹699 ONLY</span>
                                            <span className="text-[5px] sm:text-[5.5px] text-neutral-400 line-through">₹2,999</span>
                                          </div>
                                        </div>

                                        {/* Right Side Vector Scene */}
                                        <div className="flex items-center justify-center gap-1 z-10 relative">
                                          {/* Glowing Laptop */}
                                          <div className="relative">
                                            <svg viewBox="0 0 100 60" className="w-[72px] sm:w-[84px] h-auto drop-shadow-[0_0_12px_rgba(34,211,238,0.3)]">
                                              <rect x="15" y="5" width="70" height="42" rx="3" fill="#0f0b29" stroke="#1e1548" strokeWidth="1" />
                                              <rect x="17" y="7" width="66" height="38" rx="2" fill="#04020f" />
                                              <circle cx="50" cy="26" r="12" fill="none" stroke="#22d3ee" strokeWidth="1" strokeDasharray="3 1" />
                                              <text x="50" y="29" textAnchor="middle" fill="#22d3ee" className="font-sans font-black text-[10px]">AI</text>
                                              <path d="M 5,47 L 95,47 C 95,47 92,54 85,54 L 15,54 C 8,54 5,47 5,47 Z" fill="#2d3748" />
                                              <rect x="35" y="48" width="30" height="2" fill="#4a5568" rx="0.5" />
                                            </svg>
                                          </div>
                                          {/* Mini Waving Robot */}
                                          <div className="absolute -left-3 bottom-0 scale-75">
                                            <svg viewBox="0 0 60 70" className="w-[32px] sm:w-[36px] h-auto drop-shadow-[0_0_8px_rgba(168,85,247,0.35)]">
                                              <rect x="12" y="15" width="36" height="26" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.5" />
                                              <rect x="16" y="19" width="28" height="18" rx="6" fill="#0a0524" />
                                              <ellipse cx="23" cy="28" rx="3.5" ry="2.5" fill="#22d3ee" />
                                              <ellipse cx="37" cy="28" rx="3.5" ry="2.5" fill="#22d3ee" />
                                              <rect x="29" y="8" width="2" height="7" fill="#cbd5e1" />
                                              <circle cx="30" cy="7" r="2.5" fill="#a855f7" />
                                              <rect x="18" y="44" width="24" height="20" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.5" />
                                              <circle cx="30" cy="52" r="3.5" fill="#a855f7" opacity="0.8" />
                                              <path d="M 18,48 C 12,46 8,36 10,34 C 12,32 16,40 18,44 Z" fill="#ffffff" />
                                              <path d="M 42,48 C 48,50 52,56 50,58 C 48,60 44,52 42,48 Z" fill="#ffffff" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    )
                                  })}
                                  className="bg-[#050112] rounded-xl p-3 flex flex-col justify-between h-28 sm:h-32 text-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group border border-purple-950/20"
                                >
                                  {/* Preview layout in the bento grid card */}
                                  <div className="absolute inset-0 bg-radial from-purple-500/5 to-transparent pointer-events-none group-hover:from-purple-500/10 transition-all z-10" />
                                  <div className="flex justify-between items-start">
                                    <span className="text-[6.5px] sm:text-[7px] uppercase tracking-widest text-purple-400 font-bold bg-purple-500/10 px-1 py-0.5 rounded">Demographic Ad</span>
                                    <span className="text-[6px] sm:text-[6.5px] text-yellow-400 font-black tracking-widest uppercase">₹699 ONLY</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 mt-1.5 min-w-0">
                                    <div className="w-8 h-8 rounded-full bg-purple-950/40 border border-purple-500/20 flex items-center justify-center shrink-0">
                                      <Users className="w-4 h-4 text-purple-400" />
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                      <span className="font-sans font-black text-[9.5px] sm:text-[10.5px] tracking-tight text-white leading-none truncate">AI VIBE CODING</span>
                                      <span className="text-[6px] font-mono text-purple-300 tracking-wider uppercase mt-1 truncate">Targeted Demographic Poster</span>
                                    </div>
                                  </div>
                                  <div className="text-[5px] sm:text-[5.5px] text-cyan-300/80 font-mono uppercase tracking-widest leading-none">
                                    STUDENTS • FREELANCERS • BUSINESS OWNERS
                                  </div>
                                </div>

                                {/* Card 3: voltora eco (Colorful smart lightbulb) */}
                                <div 
                                  onClick={() => setSelectedProject({
                                    title: "voltora eco Smart Grid Logo",
                                    description: "An energy-focused modern logo integrating lightbulbs with sustainable solar rings.",
                                    details: "Utilizes high-contrast orange, green, and blue filament layers to represent diverse, clean power architectures and digital monitoring metrics.",
                                    toolsUsed: ['Adobe Illustrator', 'SVG Canvas', 'Gradient Mapping'],
                                    visualElement: (
                                      <div className="w-full h-full bg-[#FAFAFA] flex flex-col justify-center items-center text-neutral-800 p-4 border border-neutral-100">
                                        <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center mb-1">
                                          <span className="w-3 h-3 bg-orange-500 rounded-full animate-ping" />
                                        </div>
                                        <div className="text-xs font-bold">voltora eco</div>
                                      </div>
                                    )
                                  })}
                                  className="bg-[#FAFAFA] border border-neutral-200/80 rounded-xl p-4 flex flex-col justify-between h-28 sm:h-32 text-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group"
                                >
                                  <div className="flex justify-between items-start">
                                    <span className="text-[7px] uppercase tracking-widest text-neutral-400 font-bold font-mono">Eco Tech</span>
                                    <span className="text-[6.5px] text-orange-500 font-bold">• ACTIVE •</span>
                                  </div>
                                  <div className="flex items-center gap-2 mt-1">
                                    <div className="w-8 h-8 rounded-full bg-white border border-neutral-200 shadow-xs flex items-center justify-center shrink-0">
                                      <svg viewBox="0 0 100 100" className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="8">
                                        <path d="M50 25a15 15 0 1 1-10 25l3 6h14l3-6a15 15 0 0 1-10-25z" />
                                      </svg>
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                      <span className="font-sans font-bold text-xs tracking-tight text-neutral-900 leading-none truncate">voltora eco</span>
                                      <span className="text-[6.5px] font-mono text-neutral-500 uppercase tracking-widest mt-1 truncate">Energy Intelligence</span>
                                    </div>
                                  </div>
                                  <div className="text-[5.5px] text-neutral-400 font-mono uppercase tracking-widest">
                                    GEN-4 ENERGY CO.
                                  </div>
                                </div>

                                {/* Card 4: WHITEWALL (3D hexagonal WP logo) */}
                                <div 
                                  onClick={() => setSelectedProject({
                                    title: "WHITEWALL Structural Engineering Identity",
                                    description: "An interlocking 3D hex-shield monogram depicting geometric columns.",
                                    details: "Specially tailored for large scale architecture and commercial building groups, expressing solid structure, clean modern lines, and modern steel/concrete grids.",
                                    toolsUsed: ['Figma', 'AutoCAD', 'Adobe Illustrator'],
                                    visualElement: (
                                      <div className="w-full h-full bg-white flex flex-col justify-center items-center text-[#0066CC] p-4 border border-neutral-100">
                                        <div className="w-10 h-10 bg-[#0066CC]/5 border border-[#0066CC]/10 rounded-lg flex items-center justify-center text-[#0066CC] mb-2">
                                          <LayoutGrid className="w-5 h-5" />
                                        </div>
                                        <span className="font-sans font-black text-xs uppercase">WHITEWALL</span>
                                      </div>
                                    )
                                  })}
                                  className="bg-white border border-neutral-200/80 rounded-xl p-4 flex flex-col justify-between h-28 sm:h-32 text-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group"
                                >
                                  <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                                  <div className="flex justify-between items-start">
                                    <span className="text-[7px] uppercase tracking-widest text-[#0066CC] font-black">Architecture</span>
                                    <span className="text-[6.5px] bg-blue-50 text-[#0066CC] px-1.5 py-0.5 rounded font-mono">STRUCT</span>
                                  </div>
                                  <div className="flex items-center gap-2 mt-1">
                                    <div className="w-8 h-8 bg-[#0066CC]/5 border border-[#0066CC]/10 rounded-lg flex items-center justify-center text-[#0066CC] shrink-0">
                                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                      </svg>
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                      <span className="font-sans font-black text-[11px] tracking-wide text-[#0066CC] leading-none uppercase truncate">WHITEWALL</span>
                                      <span className="text-[6px] font-mono text-neutral-500 tracking-wider uppercase mt-1 truncate">Projects Ltd.</span>
                                    </div>
                                  </div>
                                  <div className="text-[5.5px] text-neutral-400 font-mono uppercase tracking-widest">
                                    STRUCTURAL DEVELOPMENT CO.
                                  </div>
                                </div>
                              </>
                            )}

                            {/* POSTER DESIGNS (High fidelity vertical layouts) */}
                            {activeProjectTab === 'Poster Designs' && (
                              <>
                                {/* Poster 1: Creative Vision Layout */}
                                <div 
                                  onClick={() => setSelectedProject({
                                    title: "Creative Vision Poster Design",
                                    description: "Bold Swiss-modern typography poster with generous negative space and overlapping lines.",
                                    details: "Designed to showcase modern layout composition, high-contrast color pairings, and creative type scaling across fine print mediums.",
                                    toolsUsed: ['Adobe Illustrator', 'InDesign', 'Pantone Solid Coated'],
                                    visualElement: (
                                      <div className="w-full h-full bg-[#1A1A1A] text-white p-4 flex flex-col justify-between">
                                        <span className="text-[8px] tracking-widest">CREATIVE STUDY</span>
                                        <span className="text-lg font-bold font-sans">VISION / 26</span>
                                      </div>
                                    )
                                  })}
                                  className="col-span-1 bg-[#1A1A1A] text-white rounded-xl p-4 flex flex-col justify-between h-56 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-neutral-800 relative overflow-hidden group"
                                >
                                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                                  <div className="flex justify-between items-start font-mono text-[7px] text-neutral-400">
                                    <span>POSTER // 01</span>
                                    <span>2026 EDITION</span>
                                  </div>
                                  <div className="my-auto flex flex-col">
                                    <span className="text-[8px] tracking-[0.4em] font-mono text-blue-400 uppercase font-black">CREATIVE</span>
                                    <h4 className="text-xl sm:text-2xl font-black tracking-tighter leading-none font-sans uppercase mt-1">VISION</h4>
                                    <p className="text-[7px] text-neutral-400 leading-relaxed mt-2 font-mono">
                                      EXPLORING GRAPHIC LIMITS THROUGH STRUCTURAL VECTOR COMPOSITION.
                                    </p>
                                  </div>
                                  <div className="flex justify-between items-center border-t border-neutral-800 pt-2 text-[6px] font-mono text-neutral-500">
                                    <span>STUDIO RUN</span>
                                    <span>N° 44109</span>
                                  </div>
                                </div>

                                {/* Poster 2: Abstract Exhibition Layout */}
                                <div 
                                  onClick={() => setSelectedProject({
                                    title: "Abstract Exhibition Poster Design",
                                    description: "High-contrast aesthetic gallery poster with geometric colored blocks.",
                                    details: "Utilizes solid flat-color blocks paired with heavy sans-serif display typography for maximum visual rhythm and classic Bauhaus balance.",
                                    toolsUsed: ['Figma', 'Adobe Illustrator', 'Vector Composition'],
                                    visualElement: (
                                      <div className="w-full h-full bg-[#FAF8F5] text-neutral-900 p-4 flex flex-col justify-between border border-neutral-200">
                                        <span className="text-[8px] tracking-widest text-neutral-400">EXHIBITION SERIES</span>
                                        <span className="text-lg font-black uppercase">BAUHAUS</span>
                                      </div>
                                    )
                                  })}
                                  className="col-span-1 bg-[#FAF8F5] text-neutral-900 border border-neutral-200 rounded-xl p-4 flex flex-col justify-between h-56 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group"
                                >
                                  <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-red-500/5 rounded-full blur-xl pointer-events-none" />
                                  <div className="flex justify-between items-start font-mono text-[7px] text-neutral-400">
                                    <span>POSTER // 02</span>
                                    <span>BAUHAUS GRIDS</span>
                                  </div>
                                  <div className="my-auto flex flex-col">
                                    <div className="flex gap-1.5 mb-2">
                                      <span className="w-3 h-3 rounded-full bg-red-500" />
                                      <span className="w-3 h-3 bg-yellow-400" />
                                      <span className="w-3 h-3 bg-blue-500 rounded-xs" />
                                    </div>
                                    <span className="text-[8px] tracking-[0.3em] font-mono text-neutral-500 uppercase">EXHIBITION</span>
                                    <h4 className="text-xl sm:text-2xl font-black tracking-tighter leading-none font-sans uppercase mt-0.5">MODERNIST</h4>
                                  </div>
                                  <div className="flex justify-between items-center border-t border-neutral-100 pt-2 text-[6px] font-mono text-neutral-400">
                                    <span>LONDON GALLERY</span>
                                    <span>JULY 2026</span>
                                  </div>
                                </div>
                              </>
                            )}

                            {/* VIDEO EDITING (Horizontal player timelines) */}
                            {activeProjectTab === 'Video Editing' && (
                              <>
                                {/* Video 1: Cinematic Vlog Frame */}
                                <div 
                                  onClick={() => setSelectedProject({
                                    title: "Cinematic Nature Vlog Opening",
                                    description: "Cinematic horizontal landscape video player frame mockup with timelines.",
                                    details: "Integrates smooth progress markers, custom audio levels, and a beautiful layout representing modern editorial video production value.",
                                    toolsUsed: ['After Effects', 'Premiere Pro', 'DaVinci Resolve'],
                                    visualElement: (
                                      <div className="w-full h-full bg-[#030712] text-white p-4 flex flex-col justify-between">
                                        <span className="text-[8px] tracking-widest text-emerald-400">PLAYING SEQUENCE</span>
                                        <span className="text-md font-bold">CINEMATIC NATURE // 01</span>
                                      </div>
                                    )
                                  })}
                                  className="col-span-2 bg-[#030712] text-white rounded-xl p-4 flex flex-col justify-between h-56 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-neutral-800 relative overflow-hidden group"
                                >
                                  {/* Fake video background thumbnail image */}
                                  <div className="absolute inset-0 opacity-40 group-hover:opacity-50 transition-opacity">
                                    <img 
                                      src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=400&h=300&q=80" 
                                      alt="Forest clip" 
                                      className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                                      referrerPolicy="no-referrer"
                                    />
                                  </div>
                                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-neutral-950/70 pointer-events-none" />
                                  
                                  <div className="relative z-10 flex justify-between items-center">
                                    <div className="flex items-center gap-1.5 bg-neutral-900/80 backdrop-blur-xs px-2 py-0.5 rounded border border-white/10 text-[7px] font-mono font-bold tracking-wider text-red-500 uppercase">
                                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> LIVE PREVIEW
                                    </div>
                                    <span className="text-[7.5px] font-mono text-neutral-300">00:04:12 // 00:15:00</span>
                                  </div>

                                  <div className="relative z-10 my-auto flex justify-center">
                                    <div className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xs flex items-center justify-center border border-white/25 transition-all group-hover:scale-110">
                                      <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                                    </div>
                                  </div>

                                  <div className="relative z-10 flex flex-col gap-1">
                                    <span className="text-[8px] tracking-widest text-emerald-400 font-mono uppercase font-black">ACTIVE TIMELINE</span>
                                    <div className="flex items-center gap-3">
                                      <div className="h-1 bg-neutral-700 rounded-full flex-1 overflow-hidden">
                                        <div className="h-full bg-emerald-400 w-[28%] rounded-full" />
                                      </div>
                                      <span className="text-[7px] font-mono text-neutral-400">VOL: 85%</span>
                                    </div>
                                  </div>
                                </div>
                              </>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* Right Content Area: Giant Editorial Typography Headline (5 Cols) */}
                      <div className="md:col-span-5 flex flex-col justify-center text-center md:text-left h-full">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeProjectTab}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                          >
                            {/* Dynamic editorial labels based on the selected tab */}
                            {activeProjectTab === 'Logo Designs' && (
                              <div className="flex flex-col gap-1">
                                <h1 className="font-serif font-black text-blue-600 text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none tracking-tight">
                                  LOGO &amp;
                                </h1>
                                <h2 className="font-sans font-black text-green-500 text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter leading-none">
                                  BRANDING
                                </h2>
                                <p className="text-neutral-500 text-[10px] sm:text-xs leading-relaxed max-w-sm mt-3 font-medium">
                                  Professional logos and complete branding solutions that give your business a strong, consistent, and modern identity.
                                </p>
                              </div>
                            )}

                            {activeProjectTab === 'Ads Agency' && (
                              <div className="flex flex-col gap-1">
                                <span className="text-xs font-mono font-bold tracking-[0.3em] text-blue-600 uppercase mb-1">DIGITAL BRAND</span>
                                <h1 className="font-serif font-black text-blue-600 text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none tracking-tight">
                                  DIGITAL &amp;
                                </h1>
                                <h2 className="font-sans font-black text-neutral-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter leading-none">
                                  STRATEGY
                                </h2>
                                <p className="text-neutral-500 text-[10px] sm:text-xs leading-relaxed max-w-sm mt-3 font-medium">
                                  Deploying modular interfaces, clean visual hierarchy, and high-fidelity mockups built around sustainable tech services.
                                </p>
                              </div>
                            )}

                            {activeProjectTab === 'Landing Page Design' && (
                              <div className="flex flex-col gap-1">
                                <span className="text-xs font-mono font-bold tracking-[0.3em] text-blue-600 uppercase mb-1">DIGITAL BRAND</span>
                                <h1 className="font-serif font-black text-blue-600 text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none tracking-tight">
                                  LANDING &amp;
                                </h1>
                                <h2 className="font-sans font-black text-neutral-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter leading-none">
                                  WEBSITES
                                </h2>
                                <p className="text-neutral-500 text-[10px] sm:text-xs leading-relaxed max-w-sm mt-3 font-medium">
                                  Deploying modular interfaces, clean visual hierarchy, and high-fidelity mockups built around sustainable tech services.
                                </p>
                              </div>
                            )}

                            {activeProjectTab === 'Poster Designs' && (
                              <div className="flex flex-col gap-1">
                                <span className="text-xs font-mono font-bold tracking-[0.3em] text-red-600 uppercase mb-1">PRINT ARTWORK</span>
                                <h1 className="font-serif font-black text-red-600 text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none tracking-tight">
                                  POSTER &amp;
                                </h1>
                                <h2 className="font-sans font-black text-neutral-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter leading-none">
                                  METAMINDS_2026
                                </h2>
                                <p className="text-neutral-500 text-[10px] sm:text-xs leading-relaxed max-w-sm mt-3 font-medium">
                                  Utilizing heavy modernist typography, Swiss compositions, and solid background color tones for display media.
                                </p>
                              </div>
                            )}

                            {activeProjectTab === 'Video Editing' && (
                              <div className="flex flex-col gap-1">
                                <span className="text-xs font-mono font-bold tracking-[0.3em] text-emerald-600 uppercase mb-1">MOTION SHOWCASE</span>
                                <h1 className="font-serif font-black text-emerald-600 text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none tracking-tight">
                                  VIDEO &amp;
                                </h1>
                                <h2 className="font-sans font-black text-neutral-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter leading-none">
                                  EDITING
                                </h2>
                                <p className="text-neutral-500 text-[10px] sm:text-xs leading-relaxed max-w-sm mt-3 font-medium">
                                  Curating visual timelines, dynamic sound structures, cinematic pacing, and clean lower-thirds animation kits.
                                </p>
                              </div>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </div>

                    </div>

                  </div>

              </div>
            </motion.div>
          </div>
        </div>

        {/* --- Section 5B: TYPOGRAPHY SHOWCASE (Directly modeled from the user's uploaded laptop screen) --- */}
        <div 
          id="typography-showcase" 
          className="mt-16 bg-[#F4EBE1] border border-amber-900/15 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-[0_12px_45px_rgba(139,90,43,0.04)] select-none"
        >
          {/* Authentic linen board subtle background texture */}
          <div className="absolute inset-0 bg-[radial-gradient(#C4A482_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/5 pointer-events-none" />

          {/* Decorative Grid Dot Patterns with Zoom in/out animation */}
          <motion.div 
            animate={{ scale: [1, 1.15, 0.9, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-12 left-12 w-40 h-40 bg-[radial-gradient(rgba(139,90,43,0.1)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" 
          />
          <motion.div 
            animate={{ scale: [1, 0.85, 1.15, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-12 right-12 w-40 h-40 bg-[radial-gradient(rgba(139,90,43,0.1)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" 
          />

          {/* Decorative Individual Floating/Zooming Dots */}
          <motion.div 
            animate={{ scale: [0.5, 1.5, 0.5], opacity: [0.2, 0.8, 0.2], y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[15%] right-[15%] w-3 h-3 bg-[#0066CC] rounded-full pointer-events-none blur-[1px]"
          />
          <motion.div 
            animate={{ scale: [1.5, 0.5, 1.5], opacity: [0.7, 0.3, 0.7], x: [0, 15, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[25%] left-[20%] w-2 h-2 bg-[#66CC00] rounded-full pointer-events-none blur-[0.5px]"
          />
          <motion.div 
            animate={{ scale: [0.6, 1.4, 0.6], opacity: [0.3, 0.9, 0.3], y: [0, 25, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[60%] right-[8%] w-4 h-4 bg-red-500 rounded-full pointer-events-none blur-[1.5px]"
          />
          <motion.div 
            animate={{ scale: [1.3, 0.7, 1.3], opacity: [0.5, 0.1, 0.5] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[45%] left-[45%] w-2.5 h-2.5 bg-yellow-500 rounded-full pointer-events-none"
          />
          {/* Extra high-fidelity colorful floating dots to create rich interactive depth */}
          <motion.div 
            animate={{ scale: [0.8, 1.3, 0.8], opacity: [0.3, 0.8, 0.3], x: [0, -20, 20, 0], y: [0, 15, -15, 0] }}
            transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[25%] left-[10%] w-3.5 h-3.5 bg-[#E040FB] rounded-full pointer-events-none blur-[1px]"
          />
          <motion.div 
            animate={{ scale: [1.4, 0.6, 1.4], opacity: [0.6, 0.2, 0.6], y: [0, -30, 30, 0] }}
            transition={{ duration: 11.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
            className="absolute bottom-[35%] right-[18%] w-2 h-2 bg-[#FF6D00] rounded-full pointer-events-none"
          />
          <motion.div 
            animate={{ scale: [0.5, 1.6, 0.5], opacity: [0.2, 0.9, 0.2], x: [0, 25, -15, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
            className="absolute top-[75%] left-[30%] w-3 h-3 bg-[#00E5FF] rounded-full pointer-events-none blur-[0.5px]"
          />
          <motion.div 
            animate={{ scale: [1.2, 0.4, 1.2], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute top-[20%] right-[38%] w-2 h-2 bg-[#FF2E93] rounded-full pointer-events-none"
          />
          <motion.div 
            animate={{ scale: [0.7, 1.5, 0.7], opacity: [0.2, 0.8, 0.2], y: [0, 20, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
            className="absolute bottom-[12%] left-[48%] w-3 h-3 bg-[#00FF87] rounded-full pointer-events-none blur-[1.5px]"
          />
          <motion.div 
            animate={{ scale: [1.3, 0.7, 1.3], opacity: [0.5, 0.2, 0.5], x: [0, -18, 18, 0] }}
            transition={{ duration: 10.8, repeat: Infinity, ease: "easeInOut", delay: 2.8 }}
            className="absolute top-[52%] left-[15%] w-2 h-2 bg-[#7C4DFF] rounded-full pointer-events-none"
          />

          {/* Section Heading matching the screenshot */}
          <div className="relative z-10 text-center mb-10">
            <h3 
              className="font-sans font-extrabold text-lg sm:text-xl md:text-2xl tracking-[0.15em] text-[#B33A1F] uppercase drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"
              style={{ fontFamily: '"Inter", sans-serif' }}
            >
              Visiting &amp; Voucher Designs
            </h3>
            <div className="h-[2px] bg-[#B33A1F]/20 w-36 mx-auto mt-3 rounded-full" />
          </div>

          {/* 4 Interactive High-Fidelity Business Cards Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            
            {/* Card 1: Urbanleaf Plants & Nursery Card */}
            <div 
              onClick={() => setSelectedProject({
                title: "Urbanleaf - Plants & Nursery Business Card",
                description: "A beautifully crafted botanical-themed business card for a green plant nursery, detailed with custom plant vectors and elegant Tamil typography.",
                details: "Features complete regional nursery details, complete with a beautiful central brandmark ('urbanleaf'), contact phone numbers, custom QR code, elegant botanical decorations including hand-crafted potted plant and compost vectors, and a solid light green footer address bar.",
                toolsUsed: ['Botanical Layout', 'Regional Typography', 'Custom Flora Vector', 'Identity Design'],
                visualElement: (
                  <div className="w-full h-full bg-[#FAFBF7] flex flex-col justify-between relative overflow-hidden border border-[#D0E1C0] select-none font-sans shadow-md rounded-xl" style={{ minHeight: '100%' }}>
                    {/* Top Left Hanging Leaves */}
                    <div className="absolute top-0 left-0 w-20 h-10 opacity-90 pointer-events-none z-10">
                      <svg viewBox="0 0 100 50" className="w-full h-full text-[#5B8C51]" fill="currentColor">
                        <path d="M0,0 Q15,10 35,5 Q20,15 0,8" />
                        <path d="M0,0 Q25,18 50,10 Q30,22 0,15" />
                        <path d="M0,0 Q35,25 70,12 Q40,30 0,22" />
                        <path d="M0,0 Q40,35 85,15 Q45,38 0,30" />
                        <path d="M0,0 Q45,45 100,20 Q50,48 0,38" />
                      </svg>
                    </div>

                    {/* Top Right Hanging Leaves */}
                    <div className="absolute top-0 right-0 w-20 h-10 opacity-90 pointer-events-none z-10" style={{ transform: 'scaleX(-1)' }}>
                      <svg viewBox="0 0 100 50" className="w-full h-full text-[#4A723F]" fill="currentColor">
                        <path d="M0,0 Q15,10 35,5 Q20,15 0,8" />
                        <path d="M0,0 Q25,18 50,10 Q30,22 0,15" />
                        <path d="M0,0 Q35,25 70,12 Q40,30 0,22" />
                        <path d="M0,0 Q40,35 85,15 Q45,38 0,30" />
                      </svg>
                    </div>

                    {/* Top Header Row with Slogan, Owner, Contacts, and QR */}
                    <div className="p-2.5 pb-1 flex justify-between items-start z-10 relative">
                      {/* Left Side: Owner */}
                      <div className="text-left mt-1.5">
                        <span className="text-[10px] sm:text-[11px] font-bold text-[#E53935] tracking-tight mr-1">உரிமை :</span>
                        <span className="text-[10px] sm:text-[11px] font-extrabold text-neutral-800 tracking-tight">kavinn</span>
                      </div>

                      {/* Center Top: Slogan */}
                      <div className="text-center">
                        <span className="text-[11px] sm:text-[12px] font-extrabold text-[#E53935] tracking-wide flex items-center justify-center gap-1">
                          சிவனே துணை <span className="text-[10px]">🙏</span>
                        </span>
                      </div>

                      {/* Right: Phone Numbers & QR Code */}
                      <div className="flex items-start gap-2 text-right">
                        <div className="flex flex-col text-[10px] font-extrabold text-neutral-900 leading-tight mt-0.5">
                          <span>6361977049</span>
                          <span>9600123098</span>
                        </div>
                        {/* Vector QR Code */}
                        <div className="w-9 h-9 border border-neutral-300 bg-white p-0.5 shadow-xs flex items-center justify-center rounded-xs">
                          <svg viewBox="0 0 29 29" className="w-full h-full text-black" fill="currentColor">
                            <path d="M0 0h7v7H0zm2 2v3h3V2zm0 20h7v7H0zm2 2v3h3V24zm20-24h7v7h-7zm2 2v3h3V2z" />
                            <rect x="9" y="1" width="2" height="2" />
                            <rect x="13" y="0" width="3" height="2" />
                            <rect x="17" y="2" width="2" height="4" />
                            <rect x="9" y="5" width="4" height="2" />
                            <rect x="1" y="9" width="3" height="2" />
                            <rect x="6" y="11" width="4" height="2" />
                            <rect x="11" y="8" width="2" height="4" />
                            <rect x="15" y="10" width="3" height="3" />
                            <rect x="20" y="9" width="2" height="2" />
                            <rect x="25" y="11" width="3" height="2" />
                            <rect x="1" y="15" width="2" height="3" />
                            <rect x="5" y="14" width="4" height="2" />
                            <rect x="10" y="16" width="3" height="2" />
                            <rect x="14" y="15" width="2" height="4" />
                            <rect x="18" y="13" width="4" height="2" />
                            <rect x="24" y="15" width="4" height="2" />
                            <rect x="9" y="21" width="2" height="2" />
                            <rect x="13" y="20" width="3" height="3" />
                            <rect x="18" y="21" width="2" height="4" />
                            <rect x="21" y="19" width="4" height="2" />
                            <rect x="25" y="23" width="3" height="3" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Main Logo in Center: urbanleaf */}
                    <div className="flex flex-col items-center justify-center my-0.5 z-10 relative">
                      <div className="relative flex flex-col items-center">
                        {/* Sweeping Leaf shape */}
                        <svg viewBox="0 0 100 30" className="w-24 h-7 text-[#4CAF50]" fill="currentColor">
                          <path d="M10,25 C30,10 65,5 90,15 C60,20 35,22 10,25 Z" />
                          <path d="M50,10 C58,15 70,18 80,16 C68,14 58,11 50,10 Z" fill="#2E7D32" opacity="0.4" />
                        </svg>
                        {/* Logo text */}
                        <div className="flex items-baseline -mt-3.5">
                          <span className="text-[18px] font-extrabold tracking-tight text-neutral-800">urban</span>
                          <span className="text-[18px] font-extrabold tracking-tight text-[#4CAF50]">leaf</span>
                        </div>
                        <span className="text-[4.5px] tracking-[0.25em] text-neutral-400 font-extrabold uppercase -mt-1 block">MENTAL HEALTH THERAPY</span>
                      </div>
                    </div>

                    {/* Middle Big Tamil Slogan Text */}
                    <div className="text-center px-4 z-10 relative mt-1">
                      <p className="text-[9.5px] sm:text-[10.5px] font-black text-neutral-900 leading-tight tracking-wide">
                        இங்கு அனைத்து வகையான செடிகளும் கிடைக்கும்
                      </p>
                      <p className="text-[9.5px] sm:text-[10.5px] font-black text-neutral-900 leading-tight tracking-wide mt-0.5">
                        செடிகள், தொட்டிகள், உரங்கள் அனைத்தும் ஒரே இடத்தில்
                      </p>
                    </div>

                    {/* Beautiful Botanical Scenery Row */}
                    <div className="w-full flex justify-between items-end px-6 z-10 relative mt-2 mb-1" style={{ minHeight: '40px' }}>
                      {/* Left-side framing branch */}
                      <div className="w-[12%] h-10 text-[#4A723F]">
                        <svg viewBox="0 0 40 80" className="w-full h-full" fill="currentColor">
                          <path d="M5,80 Q25,50 35,10 Q28,25 15,40 Q10,55 5,80" />
                          <circle cx="20" cy="45" r="4" />
                          <circle cx="26" cy="30" r="4.5" />
                          <circle cx="31" cy="18" r="4" />
                          <circle cx="12" cy="55" r="3.5" />
                        </svg>
                      </div>

                      {/* Broad leaf plant in pot */}
                      <div className="w-[14%] flex flex-col items-center">
                        <svg viewBox="0 0 50 60" className="w-full h-auto">
                          <ellipse cx="25" cy="52" rx="15" ry="5" fill="#C97A52" />
                          <path d="M12,52 L15,38 L35,38 L38,52 Z" fill="#D88F67" />
                          <ellipse cx="25" cy="38" rx="10" ry="2" fill="#B26C48" />
                          <path d="M25,38 C15,20 10,10 8,2 L15,10 C18,18 22,28 25,38 Z" fill="#4CAF50" />
                          <path d="M25,38 C35,20 40,10 42,2 L35,10 C32,18 28,28 25,38 Z" fill="#388E3C" />
                          <path d="M25,38 C20,15 22,5 25,0 C28,5 30,15 25,38 Z" fill="#81C784" />
                          <path d="M25,38 C12,28 8,22 4,12 L14,18 C18,24 22,32 25,38 Z" fill="#2E7D32" />
                          <path d="M25,38 C38,28 42,22 46,12 L36,18 C32,24 28,32 25,38 Z" fill="#1B5E20" />
                        </svg>
                      </div>

                      {/* Blooming plant with white flowers */}
                      <div className="w-[14%] flex flex-col items-center">
                        <svg viewBox="0 0 50 60" className="w-full h-auto">
                          <ellipse cx="25" cy="54" rx="14" ry="4" fill="#A16244" />
                          <path d="M13,54 L16,42 L34,42 L37,54 Z" fill="#B77353" />
                          <path d="M25,42 Q10,15 8,0 Q18,18 25,42" fill="#66BB6A" />
                          <path d="M25,42 Q40,15 42,0 Q32,18 25,42" fill="#4CAF50" />
                          <path d="M25,42 Q20,10 25,2 Q30,10 25,42" fill="#A5D6A7" />
                          <path d="M25,42 Q30,25 38,15 Q30,30 25,42" fill="#2E7D32" />
                          <path d="M25,42 Q20,25 12,15 Q20,30 25,42" fill="#1B5E20" />
                          <circle cx="8" cy="2" r="2.5" fill="#FFF" />
                          <circle cx="42" cy="2" r="2.5" fill="#FFF" />
                          <circle cx="25" cy="1" r="2" fill="#FFF" />
                          <circle cx="15" cy="12" r="2" fill="#FFF" />
                          <circle cx="35" cy="12" r="2" fill="#FFF" />
                        </svg>
                      </div>

                      {/* Organic Booster Bottles & bag */}
                      <div className="w-[18%] flex items-end justify-center relative">
                        <svg viewBox="0 0 60 50" className="w-full h-auto">
                          <path d="M10,48 L15,10 L45,10 L50,48 Z" fill="#D7CCC8" />
                          <path d="M15,10 L30,15 L45,10" stroke="#8D6E63" strokeWidth="2" fill="none" />
                          <ellipse cx="30" cy="28" rx="8" ry="8" fill="#FFF" opacity="0.4" />
                          <circle cx="30" cy="28" r="4" fill="#81C784" />
                          <path d="M12,48 L12,25 Q12,20 18,18 L18,15 L26,15 L26,18 Q32,20 32,25 L32,48 Z" fill="#5D4037" />
                          <rect x="18" y="12" width="8" height="3" fill="#90A4AE" />
                          <rect x="14" y="28" width="16" height="15" fill="#F8BBD0" />
                          <circle cx="22" cy="35" r="3" fill="#81C784" />
                          <path d="M30,48 L30,32 Q30,29 34,28 L34,26 L42,26 L42,28 Q46,29 46,32 L46,48 Z" fill="#FFA000" />
                          <rect x="34" y="24" width="8" height="2" fill="#78909C" />
                          <rect x="32" y="34" width="12" height="11" fill="#C8E6C9" />
                          <circle cx="38" cy="39" r="2.5" fill="#4CAF50" />
                        </svg>
                      </div>

                      {/* Dense leafy succulent fern */}
                      <div className="w-[14%] flex flex-col items-center">
                        <svg viewBox="0 0 50 50" className="w-full h-auto">
                          <circle cx="25" cy="35" r="12" fill="#2E7D32" />
                          <circle cx="15" cy="25" r="10" fill="#388E3C" />
                          <circle cx="35" cy="25" r="10" fill="#1B5E20" />
                          <circle cx="25" cy="18" r="11" fill="#4CAF50" />
                          <circle cx="20" cy="30" r="9" fill="#81C784" opacity="0.8" />
                          <circle cx="30" cy="30" r="9" fill="#A5D6A7" opacity="0.8" />
                        </svg>
                      </div>

                      {/* Compost/Soil Bag with sprout */}
                      <div className="w-[14%] flex flex-col items-center">
                        <svg viewBox="0 0 50 50" className="w-full h-auto">
                          <path d="M10,48 L13,20 Q25,18 37,20 L40,48 Z" fill="#FFE0B2" />
                          <ellipse cx="25" cy="20" rx="12" ry="3" fill="#D7CCC8" />
                          <circle cx="25" cy="34" r="7" fill="#81C784" opacity="0.4" />
                          <path d="M21,34 Q25,30 29,34" stroke="#E65100" strokeWidth="2" fill="none" />
                          <ellipse cx="25" cy="20" rx="10" ry="4" fill="#3E2723" />
                          <path d="M22,18 Q20,12 16,10 Q22,14 22,18" stroke="#4CAF50" strokeWidth="2" fill="none" />
                          <path d="M28,18 Q30,12 34,10 Q28,14 28,18" stroke="#4CAF50" strokeWidth="2" fill="none" />
                          <ellipse cx="16" cy="10" rx="3" ry="1.5" fill="#81C784" transform="rotate(-30 16 10)" />
                          <ellipse cx="34" cy="10" rx="3" ry="1.5" fill="#81C784" transform="rotate(30 34 10)" />
                        </svg>
                      </div>

                      {/* Right-side framing branch */}
                      <div className="w-[12%] h-10 text-[#4A723F]" style={{ transform: 'scaleX(-1)' }}>
                        <svg viewBox="0 0 40 80" className="w-full h-full" fill="currentColor">
                          <path d="M5,80 Q25,50 35,10 Q28,25 15,40 Q10,55 5,80" />
                          <circle cx="20" cy="45" r="4" />
                          <circle cx="26" cy="30" r="4.5" />
                          <circle cx="31" cy="18" r="4" />
                        </svg>
                      </div>
                    </div>

                    {/* Footer Address Band */}
                    <div className="bg-[#A1D183] py-2 px-3 text-center z-10 relative border-t border-[#8CBF6E]">
                      <p className="text-[10px] sm:text-[11px] font-black text-[#1E3F10] leading-none tracking-wide flex items-center justify-center gap-1">
                        <span>📍</span> முகவரி: தர்மபுரி - பென்னாகரம் Main Road, ஆதனூர்- 636810,
                      </p>
                    </div>
                  </div>
                )
              })}
              className="bg-[#EDF5E7] border border-[#D2E7C4] rounded-2xl p-3 flex flex-col justify-between h-56 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group shadow-lg"
            >
              <div className="absolute top-2 right-2 bg-emerald-100 text-[#2E7D32] text-[6px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider z-10">
                Nursery Card
              </div>
              <div className="w-full my-auto group-hover:scale-[1.02] transition-transform duration-300">
                <div className="w-full bg-[#FAFBF7] p-2 rounded-lg border border-[#D5E6CA] flex items-center shadow-inner" style={{ minHeight: '120px' }}>
                  <div className="w-12 h-12 bg-[#81C784] rounded-full flex items-center justify-center text-white shrink-0 shadow">
                    <svg viewBox="0 0 100 100" className="w-8 h-8 text-white" fill="currentColor">
                      <path d="M50 15 C35 35 15 45 15 65 C15 80 30 85 50 85 C70 85 85 80 85 65 C85 45 65 35 50 15 Z" />
                    </svg>
                  </div>
                  <div className="ml-3 text-left">
                    <h5 className="font-extrabold text-neutral-800 text-xs leading-none uppercase">Urbanleaf Nursery</h5>
                    <p className="text-[7px] text-[#2E7D32] font-bold uppercase tracking-wider mt-1">NURSERY &amp; WELLNESS</p>
                    <p className="text-[6px] text-neutral-400 font-medium leading-normal mt-0.5 truncate max-w-[120px]">Botanical illustration template with Tamil script.</p>
                  </div>
                </div>
              </div>
              <div className="border-t border-neutral-100 pt-1.5 flex justify-between items-center text-neutral-500 font-sans text-[7px] font-bold">
                <span>01 // URBANLEAF</span>
                <span className="text-[#2E7D32] font-extrabold">VIEW MOCKUP</span>
              </div>
            </div>

            {/* Card 2: Urbanleaf Green the Earth Event Card */}
            <div 
              onClick={() => setSelectedProject({
                title: "Urbanleaf - Green the Earth Campaign",
                description: "A modern awareness campaign flyer designed with hand illustrations and fresh organic colors.",
                details: "Features a highly modern organic layout promoting reforestation. Designed with an elegant circular cutout showing hands cupping soil and sprouts, a bold letterpress header, floating leaves, and complete calendar/location details for the workshop event.",
                toolsUsed: ['Event Layout', 'Double-layer Clipping', 'Environmental Identity', 'Vector Leaf Styling'],
                visualElement: (
                  <div className="w-full h-full bg-[#FAFDFC] flex flex-col justify-between relative overflow-hidden border border-[#C5E1A5] select-none font-sans shadow-md rounded-xl" style={{ minHeight: '100%' }}>
                    {/* Top Left Wave Background in Forest Green */}
                    <div className="absolute top-0 left-0 w-[55%] h-[40%] bg-[#2E7D32] [clip-path:ellipse(100%_80%_at_0%_0%)] z-10 flex flex-col justify-start p-3 pl-4">
                      {/* urbanleaf logo in white */}
                      <div className="flex flex-col text-left">
                        <div className="flex items-baseline gap-0.5">
                          <span className="text-[12px] font-black tracking-tight text-white">urban</span>
                          <span className="text-[12px] font-black tracking-tight text-[#AED581]">leaf</span>
                        </div>
                        <span className="text-[3.2px] tracking-[0.2em] text-[#C8E6C9] font-bold uppercase -mt-1 block">MENTAL HEALTH THERAPY</span>
                      </div>
                    </div>

                    {/* Large Hanging Leaf at top center */}
                    <div className="absolute top-0 left-[42%] w-12 h-14 opacity-90 z-20 pointer-events-none">
                      <svg viewBox="0 0 50 60" className="w-full h-full text-[#4CAF50]" fill="currentColor">
                        <path d="M25,0 C12,12 8,24 15,48 C20,38 25,30 25,0 Z" />
                        <path d="M25,0 C38,12 42,24 35,48 C30,38 25,30 25,0 Z" fill="#388E3C" />
                        <path d="M25,5 Q20,15 15,22 M25,12 Q20,22 17,30 M25,20 Q21,30 19,38" stroke="#AED581" strokeWidth="1" strokeLinecap="round" />
                        <path d="M25,5 Q30,15 35,22 M25,12 Q30,22 33,30 M25,20 Q29,30 31,38" stroke="#2E7D32" strokeWidth="1" strokeLinecap="round" />
                      </svg>
                    </div>

                    {/* Scattered Leaf bottom left */}
                    <div className="absolute bottom-6 left-2 w-10 h-10 opacity-85 z-20 pointer-events-none rotate-[45deg]">
                      <svg viewBox="0 0 50 50" className="w-full h-full text-[#81C784]" fill="currentColor">
                        <path d="M25,0 C12,10 8,20 15,40 C20,30 25,25 25,0 Z" />
                        <path d="M25,0 C38,10 42,20 35,40 C30,30 25,25 25,0 Z" fill="#4CAF50" />
                      </svg>
                    </div>

                    {/* Scattered Leaf bottom right */}
                    <div className="absolute bottom-6 right-[42%] w-10 h-10 opacity-85 z-20 pointer-events-none rotate-[-60deg]">
                      <svg viewBox="0 0 50 50" className="w-full h-full text-[#66BB6A]" fill="currentColor">
                        <path d="M25,0 C12,10 8,20 15,40 C20,30 25,25 25,0 Z" />
                        <path d="M25,0 C38,10 42,20 35,40 C30,30 25,25 25,0 Z" fill="#388E3C" />
                      </svg>
                    </div>

                    {/* Right Side: Circular Window showing Hands cupping soil with a sprout */}
                    <div className="absolute right-[-10px] top-[10px] bottom-[30px] w-[50%] z-10 flex items-center justify-center">
                      <div className="relative w-36 h-36 rounded-full border-[6px] border-[#81C784]/90 overflow-hidden bg-[#FAFDF6] shadow-md flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-b from-[#E8F5E9] to-[#C8E6C9]" />
                        <svg viewBox="0 0 100 100" className="absolute w-full h-full p-2 z-10">
                          <circle cx="50" cy="40" r="30" fill="#FFF" opacity="0.4" />
                          <path d="M50,60 C50,42 48,30 50,15" stroke="#4CAF50" strokeWidth="4" strokeLinecap="round" fill="none" />
                          <path d="M50,42 C49,34 49,25 50,15" stroke="#81C784" strokeWidth="2" strokeLinecap="round" fill="none" />
                          <path d="M50,28 C38,28 30,22 30,12 C40,12 48,20 50,28 Z" fill="#81C784" />
                          <path d="M48,26 C42,20 38,18 32,14" stroke="#C8E6C9" strokeWidth="1" fill="none" />
                          <path d="M50,20 C62,20 70,12 70,2 C60,2 52,10 50,20 Z" fill="#4CAF50" />
                          <path d="M51,18 C56,12 60,10 66,4" stroke="#81C784" strokeWidth="1" fill="none" />
                          <ellipse cx="50" cy="15" rx="3" ry="5" fill="#A5D6A7" />
                          <path d="M25,65 Q50,50 75,65 Q85,75 75,85 L25,85 Q15,75 25,65 Z" fill="#3E2723" />
                          <circle cx="35" cy="65" r="1.5" fill="#5D4037" />
                          <circle cx="45" cy="62" r="1.5" fill="#1A0C08" />
                          <circle cx="55" cy="60" r="1.5" fill="#5D4037" />
                          <circle cx="65" cy="64" r="1.5" fill="#1A0C08" />
                          <circle cx="50" cy="70" r="2" fill="#1A0C08" />
                          <circle cx="40" cy="72" r="1" fill="#7B5E57" />
                          <circle cx="60" cy="71" r="1" fill="#7B5E57" />
                          <path d="M5,85 C10,75 25,72 35,76 L30,95 L5,95 Z" fill="#78909C" opacity="0.9" />
                          <path d="M5,85 L35,76" stroke="#546E7A" strokeWidth="1" fill="none" />
                          <path d="M22,88 C25,72 40,65 52,72 C45,78 40,84 32,92 Z" fill="#FFCCBC" />
                          <path d="M35,68 Q40,64 45,72" stroke="#FFAB91" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                          <path d="M38,71 Q43,67 47,74" stroke="#FFAB91" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                          <path d="M39,75 Q44,71 48,78" stroke="#FFAB91" strokeWidth="3" strokeLinecap="round" fill="none" />
                          <path d="M95,85 C90,75 75,72 65,76 L70,95 L95,95 Z" fill="#78909C" opacity="0.9" />
                          <path d="M95,85 L65,76" stroke="#546E7A" strokeWidth="1" fill="none" />
                          <path d="M78,88 C75,72 60,65 48,72 C55,78 60,84 68,92 Z" fill="#FFD5C6" />
                          <path d="M65,68 Q60,64 55,72" stroke="#FFB9A7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                          <path d="M62,71 Q57,67 53,74" stroke="#FFB9A7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                          <path d="M61,75 Q56,71 52,78" stroke="#FFB9A7" strokeWidth="3" strokeLinecap="round" fill="none" />
                          <path d="M45,72 Q50,75 55,72" stroke="#3E2723" strokeWidth="1" fill="none" opacity="0.3" />
                        </svg>
                      </div>
                    </div>

                    {/* Main Left Content: Title "GREEN THE EARTH" and metadata */}
                    <div className="flex-1 flex flex-col justify-end p-4 pr-[48%] pb-1.5 text-left z-10 relative">
                      <div className="mb-2">
                        <h3 className="text-[20px] sm:text-[24px] font-black text-[#2E7D32] leading-[1.05] tracking-tight uppercase">
                          GREEN
                        </h3>
                        <h3 className="text-[20px] sm:text-[24px] font-black text-[#2E7D32] leading-[1.05] tracking-tight uppercase">
                          THE EARTH
                        </h3>
                      </div>

                      {/* Event Metadata: Icons & text */}
                      <div className="space-y-1.5 text-neutral-700 text-[9px] font-extrabold">
                        {/* Calendar */}
                        <div className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5 text-[#2E7D32]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span>12 december, 2026</span>
                        </div>

                        {/* Location */}
                        <div className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5 text-[#2E7D32]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>123 Anywhere St., Any City</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Dark Green Bar */}
                    <div className="bg-[#1B5E20] py-2 px-3 text-center z-10 relative border-t border-[#124116]">
                      <p className="text-[10px] font-extrabold text-white tracking-widest uppercase">
                        Registration to www.urbanleaf.com
                      </p>
                    </div>
                  </div>
                )
              })}
              className="bg-[#EAEAEA] border border-neutral-300 rounded-2xl p-3 flex flex-col justify-between h-56 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group shadow-lg"
            >
              <div className="absolute top-2 right-2 bg-neutral-800 text-white text-[6px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider z-10">
                Green Event
              </div>
              <div className="w-full my-auto group-hover:scale-[1.02] transition-transform duration-300">
                <div className="w-full bg-[#FAFDFC] p-2 rounded-lg border border-[#C5E1A5] flex items-center justify-between shadow-inner" style={{ minHeight: '120px' }}>
                  <div className="text-left">
                    <h5 className="font-black text-neutral-800 text-xs leading-none uppercase">Green the Earth</h5>
                    <p className="text-[7px] text-[#2E7D32] font-bold uppercase tracking-wider mt-1">ENVIRONMENTAL DAY</p>
                    <p className="text-[6px] text-neutral-400 font-medium leading-normal mt-0.5 truncate max-w-[100px]">Creative nature theme card illustration.</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-[#81C784] overflow-hidden bg-[#E8F5E9]">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-[#4CAF50]" fill="currentColor">
                      <circle cx="50" cy="50" r="30" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="border-t border-neutral-200 pt-1.5 flex justify-between items-center text-neutral-500 font-sans text-[7px] font-bold">
                <span>02 // ECO-FRIENDLY</span>
                <span className="text-neutral-900 font-extrabold">VIEW MOCKUP</span>
              </div>
            </div>

            {/* Card 3: Vinay Computers */}
            <div 
              onClick={() => setSelectedProject({
                title: "Vinay Computers - Technical Service Card",
                description: "A highly practical and vibrant local IT services layout featuring a vivid pink service banner, hardware vector grids, and a solid red footer.",
                details: "Includes a realistic service deck structure: custom orange spiral logo, letter-spaced corporate title, eye-catching magenta bar with a list of service keywords, beautiful monochrome diagrams of standard computer peripherals, custom security seal (NP AV), and a prominent red bottom contacts banner.",
                toolsUsed: ['Vibrant Banner', 'Hardware Vector Illustrations', 'Local Business Template', 'Layout Grid'],
                visualElement: (
                  <div className="w-full h-full bg-white flex flex-col justify-between relative overflow-hidden border border-neutral-200 select-none font-sans shadow-md rounded-xl" style={{ minHeight: '100%' }}>
                    
                    {/* Header: Title and Logo */}
                    <div className="p-2 flex items-center justify-between">
                      <div className="text-left">
                        <div className="flex items-center gap-1">
                          {/* Small abstract flame curve logo */}
                          <svg viewBox="0 0 100 100" className="w-3 h-3 text-orange-600" fill="currentColor">
                            <path d="M50 10 C35 30 30 50 45 70 C60 90 85 70 65 45 C55 35 60 25 70 15 C55 12 52 10 50 10 Z" />
                          </svg>
                          <span className="text-[11px] font-extrabold tracking-[0.18em] text-[#111111]">VINAY</span>
                        </div>
                        <h4 className="text-[10px] font-black tracking-widest text-[#111111] leading-none">COMPUTERS</h4>
                      </div>
                      <div className="text-[4px] font-mono text-neutral-400">EST. 2012</div>
                    </div>

                    {/* Saturated Magenta Service Bar */}
                    <div className="bg-[#E11D74] text-white py-1 px-2 text-[4.5px] font-extrabold tracking-wide uppercase text-center leading-none">
                      Services: Laptop / Printer Repairing, Wifi Setup, Network Connection, Security Camera, Data Recovery
                    </div>

                    {/* Hardware Grid Row */}
                    <div className="px-3 py-1 flex justify-around items-center bg-neutral-50/50">
                      {/* PC Icon */}
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-neutral-600" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="3" width="20" height="13" rx="1.5" />
                        <path d="M8 21h8M12 16v5" />
                      </svg>
                      {/* Printer Icon */}
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-neutral-600" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
                        <path d="M6 9V3h12v6M6 14h12v6H6z" />
                      </svg>
                      {/* CCTV Camera */}
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-neutral-600" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 7.5L14 12V4.5L21 9V7.5zM3 5h11v11H3z" />
                      </svg>
                      {/* Scanner */}
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-neutral-600" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M2 17h20v4H2zM21 7l-16 4M2 13h19" />
                      </svg>
                      {/* Laptop */}
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-neutral-600" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="4" y="4" width="16" height="12" rx="1" />
                        <path d="M2 20h20v2H2z" />
                      </svg>
                    </div>

                    {/* Bottom row: Shield Logo & Solid Crimson Banner */}
                    <div className="flex items-end">
                      {/* Antivirus Logo Shield */}
                      <div className="w-[30%] px-1 py-1 flex flex-col justify-center items-center">
                        <div className="flex items-center gap-0.5 bg-[#4CAF50] text-white px-1 py-0.2 rounded-xs shadow-xs" style={{ transform: 'scale(0.85)' }}>
                          <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12c5.16-1.26 9-6.45 9-12V5l-9-4zm-2 15l-4-4l1.41-1.41L10 13.17l5.59-5.59L17 9l-7 7z" /></svg>
                          <span className="text-[5px] font-black">NP AV</span>
                        </div>
                        <span className="text-[3.5px] text-[#4CAF50] font-bold leading-none mt-0.5">Real Protect</span>
                      </div>

                      {/* Red Contact Details Banner */}
                      <div className="w-[70%] bg-[#D32F2F] text-white p-1.5 pl-2 text-left relative">
                        {/* Cut effect */}
                        <div className="absolute left-[-8px] top-0 bottom-0 w-[8px] bg-[#D32F2F] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
                        <div className="text-[4px] leading-tight opacity-90 font-medium truncate">Secunderabad, Telapata - 502103</div>
                        <div className="text-[4.5px] font-extrabold tracking-wide mt-0.5 leading-none truncate">
                          Mob: 1234567890 | E-mail: yourname@gmail.com
                        </div>
                      </div>
                    </div>

                  </div>
                )
              })}
              className="bg-white border border-neutral-200 rounded-2xl p-3 flex flex-col justify-between h-56 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group shadow-lg"
            >
              <div className="absolute top-2 right-2 bg-pink-100 text-[#E11D74] text-[6px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider z-10">
                IT Service Card
              </div>
              <div className="w-full my-auto group-hover:scale-[1.02] transition-transform duration-300">
                <div className="w-full bg-[#FAF9F6] p-2 rounded-lg border border-neutral-100 flex flex-col justify-between shadow-inner" style={{ minHeight: '120px' }}>
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-neutral-800 text-xs">VINAY COMPUTERS</span>
                    <span className="text-[6px] text-[#E11D74] font-black uppercase tracking-wider">Services</span>
                  </div>
                  <div className="h-[2px] bg-[#E11D74] w-12 my-1" />
                  <p className="text-[6px] text-neutral-400 font-medium leading-normal mt-0.5">Vivid technical deck with vector diagrams and deep red contact banners.</p>
                  <div className="flex gap-2 mt-1.5">
                    <span className="bg-red-50 text-[#D32F2F] text-[5px] font-bold px-1 rounded">DECK_03</span>
                    <span className="bg-green-50 text-[#4CAF50] text-[5px] font-bold px-1 rounded">NP_AV_SHIELD</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-neutral-100 pt-1.5 flex justify-between items-center text-neutral-500 font-sans text-[7px] font-bold">
                <span>03 // IT COMPUTERS</span>
                <span className="text-[#D32F2F] font-extrabold">VIEW MOCKUP</span>
              </div>
            </div>

            {/* Card 4: A.B. Computer */}
            <div 
              onClick={() => setSelectedProject({
                title: "A.B. Computer - Elegant Green Card",
                description: "A highly sophisticated corporate sales and services business card styled with leaf watermarks, elegant script typography, and vector brand stamps.",
                details: "Replicates custom branding with a soft mint backdrop. Features include a detailed luxury serif monogram (AB) with circular laurel vectors, elegant cursive handwriting calligraphy layout, crisp sales and repairing annotations, clean horizontal alignment frames, and a beautiful collection of IT tech brand badges at the footer.",
                toolsUsed: ['Elegant Calligraphy', 'Luxury Monogram', 'Eco Organic Theming', 'Brand Stamp Grid'],
                visualElement: (
                  <div className="w-full h-full bg-gradient-to-br from-[#E8F5E9] to-[#F1F8E9] flex flex-col justify-between p-3.5 relative overflow-hidden border border-emerald-200/60 select-none shadow-md rounded-xl" style={{ minHeight: '100%' }}>
                    {/* Leafy watermarks */}
                    <div className="absolute top-0 left-0 w-8 h-8 opacity-20 text-emerald-800">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 8C13 8 10 11 9 15C8 11 5 8 1 8C1 12 3 17 9 19C15 17 17 12 17 8Z" /></svg>
                    </div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 opacity-20 text-emerald-800" style={{ transform: 'rotate(180deg)' }}>
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 8C13 8 10 11 9 15C8 11 5 8 1 8C1 12 3 17 9 19C15 17 17 12 17 8Z" /></svg>
                    </div>

                    {/* Top center Monogram */}
                    <div className="flex flex-col items-center">
                      <div className="relative flex items-center justify-center w-7 h-7 rounded-full border border-emerald-800/20 bg-white shadow-xs">
                        {/* Minimal laurels */}
                        <svg viewBox="0 0 100 100" className="absolute inset-0 text-emerald-800/30" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="50" cy="50" r="45" strokeDasharray="3 4" />
                        </svg>
                        <span className="text-[9px] font-serif font-extrabold text-emerald-800 italic" style={{ fontFamily: '"Playfair Display", serif' }}>AB</span>
                      </div>
                    </div>

                    {/* Script Cursive Heading */}
                    <div className="text-center my-0.5">
                      <h4 
                        className="text-[17px] font-medium text-emerald-900 leading-none italic"
                        style={{ fontFamily: '"Playfair Display", "Georgia", serif', letterSpacing: '0.02em' }}
                      >
                        A.B. Computer
                      </h4>
                      <p className="text-[5.5px] text-emerald-700 font-extrabold tracking-[0.25em] uppercase mt-0.5 leading-none">
                        Sales, Services &amp; Repairing
                      </p>
                    </div>

                    {/* Fine horizontal divider */}
                    <div className="h-[1px] bg-emerald-800/10 w-44 mx-auto my-0.5" />

                    {/* Aligned details */}
                    <div className="text-center text-[4.8px] font-bold text-neutral-600 leading-tight">
                      <p>Secunderabad, Telapata - 502103</p>
                      <p className="mt-0.5">
                        E-mail : <span className="text-emerald-800">yourname@gmail.com</span> | Website : <span className="text-emerald-800">www.yourwebsite.com</span>
                      </p>
                    </div>

                    {/* Brand stamps row */}
                    <div className="mt-1 flex justify-center items-center gap-1.5 opacity-75">
                      <div className="text-[3.5px] font-black uppercase text-neutral-400 bg-white px-1 py-0.2 border border-neutral-200 rounded-sm">intel</div>
                      <div className="text-[3.5px] font-black italic uppercase text-neutral-400 bg-white px-1 py-0.2 border border-neutral-200 rounded-sm">hp</div>
                      <div className="text-[3.5px] font-black uppercase tracking-tighter text-neutral-400 bg-white px-1 py-0.2 border border-neutral-200 rounded-sm">DELL</div>
                      <div className="text-[3.5px] font-black lowercase text-neutral-400 bg-white px-1 py-0.2 border border-neutral-200 rounded-sm">acer</div>
                      <div className="text-[3.5px] font-black uppercase tracking-tight text-neutral-400 bg-white px-1 py-0.2 border border-neutral-200 rounded-sm">ASUS</div>
                      <div className="text-[3.5px] font-black lowercase text-neutral-400 bg-white px-1 py-0.2 border border-neutral-200 rounded-sm">lenovo</div>
                    </div>

                  </div>
                )
              })}
              className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex flex-col justify-between h-56 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden group shadow-lg"
            >
              <div className="absolute top-2 right-2 bg-emerald-100 text-emerald-800 text-[6px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider z-10">
                Eco Elegant
              </div>
              <div className="w-full my-auto group-hover:scale-[1.02] transition-transform duration-300">
                <div className="w-full bg-[#F4FAF3] p-2 rounded-lg border border-emerald-100 flex flex-col justify-between shadow-inner" style={{ minHeight: '120px' }}>
                  <div className="flex justify-between items-center">
                    <span className="font-serif italic font-bold text-emerald-800 text-xs">A.B. Computer</span>
                    <span className="text-[5.5px] text-emerald-600 font-extrabold uppercase tracking-widest">Luxury AB</span>
                  </div>
                  <div className="h-[2px] bg-emerald-200 w-10 my-1" />
                  <p className="text-[6px] text-neutral-400 font-medium leading-normal mt-0.5">Elegant mint backdrop with customized cursive calligraphy script.</p>
                  <div className="flex gap-2 mt-1.5">
                    <span className="bg-emerald-100 text-emerald-800 text-[5px] font-bold px-1 rounded">DECK_04</span>
                    <span className="bg-neutral-100 text-neutral-500 text-[5px] font-bold px-1 rounded">MULTIBRANDS</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-emerald-100 pt-1.5 flex justify-between items-center text-emerald-600 font-sans text-[7px] font-bold">
                <span>04 // ELEGANT COMPUTER</span>
                <span className="text-emerald-800 font-extrabold">VIEW MOCKUP</span>
              </div>
            </div>

          </div>
        </div>

        {/* High-Fidelity Project Case Study Spec Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden flex items-center justify-center p-4">
              {/* Blur backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 bg-neutral-950/75 backdrop-blur-xs"
              />

              {/* Modal Container */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4 }}
                className="relative bg-[#FDFBF7] rounded-3xl w-full max-w-4xl shadow-[0_24px_70px_rgba(0,0,0,0.3)] overflow-hidden border border-amber-900/10 z-50 grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
              >
                
                {/* Left side preview (md: 5cols) */}
                <div className="md:col-span-5 bg-white p-6 md:p-8 flex flex-col justify-between border-r border-amber-900/10 relative min-h-[250px] md:min-h-none">
                  <div className="h-full flex flex-col justify-center">
                    <div className="h-56 rounded-2xl overflow-hidden relative mb-6 flex items-center justify-center bg-neutral-50/50 p-2 border border-neutral-100 shadow-inner">
                      <div className="w-full max-w-[340px] aspect-[1.58/1] h-auto shadow-md rounded-xl overflow-hidden shrink-0">
                        {selectedProject.visualElement}
                      </div>
                    </div>

                    <div className="bg-[#FAF7F0] p-4 rounded-xl border border-amber-900/5 font-mono text-[10px] text-neutral-500 space-y-1.5">
                      <div className="font-bold text-neutral-800 uppercase tracking-wider mb-1.5 pb-1 border-b border-amber-900/5 flex items-center gap-1.5">
                        <Palette className="w-3.5 h-3.5 text-[#E11D48]" /> Creative Palette
                      </div>
                      <div className="flex justify-between">
                        <span>ACCENT PRIMARY:</span>
                        <span className="font-bold text-[#E11D48]">#E11D48</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ACCENT SECONDARY:</span>
                        <span className="font-bold text-amber-950">#451A03</span>
                      </div>
                      <div className="flex justify-between">
                        <span>PRODUCTION TOOL:</span>
                        <span className="font-bold text-neutral-700">{selectedProject.toolsUsed[0]}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right side narrative details (md: 7cols) */}
                <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between relative">
                  {/* Close button */}
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-6 right-6 bg-[#FAF7F0] hover:bg-[#E11D48] hover:text-white text-neutral-600 p-2 rounded-full cursor-pointer transition-colors z-20 shadow-xs"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-3">
                      <Sparkles className="w-3.5 h-3.5" /> Project Specification
                    </div>

                    <h3 className="text-xl sm:text-2xl font-serif italic font-black text-neutral-900 mb-4 leading-tight">
                      {selectedProject.title}
                    </h3>

                    {/* Summary paragraph */}
                    <div className="mb-6 space-y-3">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Concept Overview</h4>
                      <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed font-medium">
                        {selectedProject.description}
                      </p>
                    </div>

                    {/* Specification Narrative */}
                    <div className="mb-6 space-y-3">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Design Implementation</h4>
                      <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                        {selectedProject.details}
                      </p>
                    </div>

                    {/* Tools list */}
                    <div className="mb-8">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-3">Tools Employed</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.toolsUsed.map((tool, i) => (
                          <span key={i} className="px-3 py-1 bg-amber-900/5 text-amber-900 border border-amber-900/10 text-xs font-semibold rounded-md">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Booking CTA footer link */}
                  <div className="border-t border-neutral-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-left">
                      <div className="text-[9px] text-neutral-400 uppercase font-mono font-bold">Commission Project</div>
                      <div className="text-xs font-bold text-neutral-700">Replicate or build a customized style!</div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedProject(null);
                        onBookMeeting();
                      }}
                      className="w-full sm:w-auto bg-amber-950 hover:bg-[#E11D48] text-white font-bold text-xs px-6 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <span>Commission Similar Design</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </section>

    </div>
  );
};
export default Portfolio;
