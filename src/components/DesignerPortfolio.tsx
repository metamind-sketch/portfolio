import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
  Compass, 
  X,
  FileText,
  ArrowRight
} from 'lucide-react';

interface DesignerPortfolioProps {
  onBackToAgency: () => void;
}

export const DesignerPortfolio: React.FC<DesignerPortfolioProps> = ({ onBackToAgency }) => {
  const [activeProjectTab, setActiveProjectTab] = useState<'all' | 'logo' | 'typography' | 'thumbnails' | 'printing' | 'social' | 'ai_art'>('all');
  const [selectedProject, setSelectedProject] = useState<{
    id: string;
    title: string;
    category: string;
    description: string;
    visualElement: React.ReactNode;
    prompt?: string;
    style?: string;
    palette?: string;
  } | null>(null);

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
      description: 'A modern, vibrant dual-circle logo for a creative dynamic studio, utilizing bright yellow and sky-blue overlapping motifs with sleek lowercase display typography.',
      visualElement: (
        <div className="w-full h-full bg-[#FAF0D7] flex flex-col items-center justify-center p-6 relative overflow-hidden">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-neutral-500">LOGO DESIGN</div>
          <div className="flex -space-x-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-[#FFD93D] flex items-center justify-center text-neutral-900 font-extrabold shadow-md transform -rotate-12">Oh</div>
            <div className="w-16 h-16 rounded-full bg-[#6BCB77] flex items-center justify-center text-white font-extrabold shadow-md transform rotate-12">up</div>
          </div>
          <span className="font-display font-black text-2xl tracking-tighter text-neutral-800">ohup.ohup</span>
          <span className="text-[10px] uppercase tracking-widest text-[#4D96FF] font-bold mt-1">Creative Hub</span>
        </div>
      )
    },
    {
      id: 'logo-2',
      title: "Maya's Premium Attire",
      category: 'logo',
      description: "An elegant, high-end serif brand signature logo for 'Maya's Attire & Accessories'. Features premium deep gold typographic serifs on a dark royal charcoal canvas.",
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
      description: 'A specialized visual identity for developers and coder collectives. Incorporates digital code syntax tags styled with retro green accents and typewriter-style monospace labels.',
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
      description: 'A classic vintage script logo styled for an authentic old-school record store and music cafe. Features sepia textures, elegant line strokes, and balanced script typography.',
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
      description: 'A minimalist monogram designed for a luxury boutique agency. Features interlacing serif initials B and S with thin geometric rules and precise typographic kerning.',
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
      description: 'An organic brand logo for an eco-conscious wellness collective. Combines a stylized green leaf element with clean hand-drawn curved typography.',
      visualElement: (
        <div className="w-full h-full bg-[#F0FDF4] flex flex-col items-center justify-center p-6 relative">
          <div className="absolute top-2 left-2 text-[9px] font-mono text-emerald-600">ORGANIC ESSENCE</div>
          <svg viewBox="0 0 100 100" className="w-14 h-14 mb-2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 20 C65 20 75 35 75 55 C75 75 60 80 50 80 C40 80 25 75 25 55 C25 35 35 20 50 20 Z" fill="#66CC00" className="opacity-15" />
            <path d="M50 20 C60 35 60 65 50 80 C40 65 40 35 50 20" stroke="#66CC00" strokeWidth="2.5" />
            <path d="M50 40 C65 45 70 55 75 55" stroke="#66CC00" strokeWidth="2" strokeLinecap="round" />
            <path d="M50 55 C35 58 30 65 25 65" stroke="#66CC00" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="font-display font-bold text-base text-neutral-800">আমার মন</span>
          <span className="text-[9px] uppercase font-mono text-emerald-600 tracking-wider">Wellness Club</span>
        </div>
      )
    },

    // --- Typography ---
    {
      id: 'typo-1',
      title: 'Anondomoy Typography Art',
      category: 'typography',
      description: 'A beautiful typography design with stylized Bengali text expressing "Anondomoy" (Joyful). Incorporates custom vector ligatures and starry geometric sparkles.',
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
      description: 'An elegant typographic poster layout rendering romantic poetry words in custom-drawn cursive strokes. Accented with soft warm lighting outlines.',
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
      description: 'A typographic poster focus highlighting the mystical Bengali word "Maya" (Illusion/Affection). Hand-drawn curved lines connect characters with unique geometric symmetry.',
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
      description: 'A high-CTR YouTube thumbnail built with custom graphic elements. Combines extreme color contrast, bold warning typography, and a detailed analytical drop-off graph overlay.',
      visualElement: (
        <div className="w-full h-full bg-[#111111] flex flex-col justify-between p-4 relative text-white border border-red-500/30">
          <div className="bg-red-600 text-white font-black text-xs px-2.5 py-1 rounded w-fit uppercase tracking-widest animate-pulse">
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
      description: 'An executive-level finance thumbnail. Incorporates luxury gold colors, metallic textures, custom-engineered scale icons, and readable display text suitable for mobile feeds.',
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
      description: 'A modern education-tech thumbnail. Uses high-frequency gradient colors, clean tech app floating logos, and styled text layers to maximize engagement rates.',
      visualElement: (
        <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-4 relative text-white border border-indigo-500/20">
          <div className="absolute top-2 right-2 flex gap-1">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <div className="w-2 h-2 rounded-full bg-cyan-400" />
          </div>
          <span className="text-[8px] font-bold tracking-widest text-indigo-400 uppercase">2026 EDITION</span>
          <div className="my-2">
            <h4 className="text-base font-extrabold font-display leading-tight text-white uppercase">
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
      description: 'A highly artistic book cover design as shown in the video. Features a minimalist fine line-art profile of a woman in black strokes, centered beautifully on a rustic sandy beige and terracotta background.',
      visualElement: (
        <div className="w-full h-full bg-[#FAF5EB] flex items-center justify-center p-4 relative border border-[#DCD5C5] overflow-hidden">
          {/* Cover border frame */}
          <div className="absolute inset-2 border border-black/5 rounded" />
          {/* Left spine shadow */}
          <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
          
          <div className="text-center flex flex-col items-center relative z-10">
            <span className="text-[10px] font-serif uppercase tracking-widest text-neutral-400 mb-1">Poetic Anthology</span>
            <h4 className="text-3xl font-serif font-black text-neutral-800 mb-2">তুমি</h4>
            
            {/* Fine Line art profile face representation */}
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
      description: 'Double-sided premium business cards for high-end corporate accounts. Integrates sleek geometric foil patterns, custom card weights, and clear legible sans typography.',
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
      description: 'A conversion-focused social media advertising ad. Incorporates premium product lighting overlays, key technical spec callouts, and clean layout structures optimized for feeds.',
      visualElement: (
        <div className="w-full h-full bg-black flex flex-col justify-between p-4 relative text-white overflow-hidden">
          {/* Blue neon accent circle */}
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-600/30 rounded-full filter blur-xl" />
          
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[8px] text-blue-400 font-mono font-bold tracking-widest uppercase">Special Launch</span>
              <h4 className="text-sm font-black font-sans tracking-tight">iPhone 12 Pro</h4>
            </div>
            <span className="bg-blue-600 text-white text-[8px] font-mono font-bold px-2 py-0.5 rounded">NEW ARRIVAL</span>
          </div>
          <div className="flex items-center justify-center my-1 relative h-16">
            {/* Glowing product representation */}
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
      description: 'A highly engaging restaurant promotional banner. Uses warm orange-red colors, spicy graphical smoke layers, bold pricing fonts, and high-impact placement structures.',
      visualElement: (
        <div className="w-full h-full bg-[#EA580C] flex flex-col justify-between p-4 relative text-white overflow-hidden">
          {/* Red radial accent */}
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
            <span className="text-4xl">🍔</span>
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
      description: 'A cozy morning lifestyle post designed for a gourmet coffee house. Combines soothing brown-beige color filters, clean font layout guides, and cozy steam illustrations.',
      visualElement: (
        <div className="w-full h-full bg-[#271A12] flex flex-col justify-between p-4 relative text-[#E8D1C3]">
          <span className="text-[8px] font-mono tracking-widest text-amber-200 uppercase w-fit border-b border-amber-800/40 pb-0.5">ESTD 2020</span>
          <div className="my-1 text-center">
            <h4 className="text-sm font-serif italic text-amber-50">Delicious Meal</h4>
            <span className="text-xs font-sans font-bold tracking-widest block uppercase mt-0.5 text-[#E8D1C3]">FRESH COFFEE</span>
          </div>
          <div className="flex items-center justify-center my-1">
            <span className="text-4xl filter drop-shadow-[0_4px_10px_rgba(232,209,195,0.2)]">☕</span>
          </div>
          <div className="flex justify-between items-center text-[8px] font-mono text-amber-200/50">
            <span>Premium roast</span>
            <span>GET 20% OFF</span>
          </div>
        </div>
      )
    },
    // --- AI Generated Art Portfolio ---
    {
      id: 'ai-art-1',
      title: 'Macro Dewdrop Reflection',
      category: 'ai_art',
      description: 'An extreme close-up macro photograph showing a perfect transparent dewdrop resting on a vibrant green Monstera leaf. Light refracts beautifully within the droplet, capturing the micro-textures of nature in stunning photorealism.',
      prompt: 'Extreme close-up macro photograph of a transparent water dewdrop resting on a vibrant green monstera leaf, morning sunlight refracting inside the droplet, highly detailed, photorealistic, depth of field.',
      style: 'Photorealism / Nature Macro',
      palette: 'Vibrant Jungle Green, Sun-kissed Amber, Crisp Transparent White',
      visualElement: (
        <img 
          src="/src/assets/images/macro_dewdrop_1783135475713.jpg" 
          alt="Macro Dewdrop Reflection" 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )
    },
    {
      id: 'ai-art-2',
      title: 'Rainy Neo-Tokyo Neon',
      category: 'ai_art',
      description: 'A photorealistic nighttime cityscape capture of a rain-slicked Tokyo alleyway. Neon signs in high-contrast magenta and cyber cyan paint reflective ripples over wet asphalt as a lone umbrella figure walks under the glow.',
      prompt: 'Photorealistic shot of a rain-slicked street in neo-Tokyo at night, glowing neon signs in cyan and magenta reflected on the wet pavement, a lone figure walking with a glowing umbrella, atmospheric haze, cinematic lighting.',
      style: 'Photorealism / Cyberpunk Streetscape',
      palette: 'Electric Cyan, Hot Magenta, Midnight Obsidian, Rain-Slicked Ash',
      visualElement: (
        <img 
          src="/src/assets/images/cyberpunk_street_1783135490406.jpg" 
          alt="Rainy Neo-Tokyo Neon" 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )
    },
    {
      id: 'ai-art-3',
      title: 'Cosmic Vortex Swirl',
      category: 'ai_art',
      description: 'A rich oil-on-canvas abstract expressionist artwork portraying a stellar swirl or celestial vortex. Thick textured brushstrokes in deep midnight blues and blazing orange are highlighted by fine golden metallic flakes.',
      prompt: 'A dynamic abstract expressionist oil painting of a cosmic vortex, thick textured brushstrokes of deep ultramarine, fiery orange, and gold leaf accents, swirling energy and high contrast, modern fine art.',
      style: 'Abstract Expressionist Oil Painting',
      palette: 'Deep Ultramarine Blue, Fiery Orange, Gold Leaf Highlights, Midnight Charcoal',
      visualElement: (
        <img 
          src="/src/assets/images/cosmic_vortex_1783135502941.jpg" 
          alt="Cosmic Vortex Swirl" 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )
    },
    {
      id: 'ai-art-4',
      title: 'Bauhaus Earth Arches',
      category: 'ai_art',
      description: 'An elegant minimalist geometric abstract poster following Bauhaus design aesthetics. Flat geometric layouts combine arches, half-circles, and lines in a warm, sophisticated palette of terracotta, mustard, sage, and charcoal.',
      prompt: 'A minimalist Bauhaus-inspired geometric abstract art piece. Warm earthy color palette of terracotta, mustard yellow, sage green, and charcoal. Clean intersecting circles, arches, and lines with a subtle textured linen paper background.',
      style: 'Minimalist Geometric / Bauhaus Poster Art',
      palette: 'Terracotta Red, Ochre Mustard, Pale Sage Green, Carbon Charcoal, Warm Oatmeal Linen',
      visualElement: (
        <img 
          src="/src/assets/images/retro_geometric_1783135516562.jpg" 
          alt="Bauhaus Earth Arches" 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )
    },
    {
      id: 'ai-art-5',
      title: 'Woodland Druid Portrait',
      category: 'ai_art',
      description: 'A whimsical and detailed fantasy digital painting portraying a wise forest guardian or druid. Ethereal green eyes shine with natural magic while glowing oak foliage and tiny flora weave through their silver hair under soft moonlight.',
      prompt: 'An expressive character portrait of a mystical woodland druid, silver-green hair interwoven with glowing oak leaves, wise emerald eyes, soft ethereal forest glow, digital fantasy painting style, highly detailed.',
      style: 'Digital Fantasy Illustration',
      palette: 'Mystic Emerald, Ethereal Moonbeam Silver, Soft Lichen Green, Deep Bark Brown',
      visualElement: (
        <img 
          src="/src/assets/images/woodland_druid_1783135528800.jpg" 
          alt="Woodland Druid Portrait" 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )
    },
    {
      id: 'ai-art-6',
      title: 'The Cybernetic Visionary',
      category: 'ai_art',
      description: 'A striking portrait of a futuristic tech mastermind with elegant blue holographic microcircuits illuminating their skin. Styled in matte techwear against the background of a glowing server grid.',
      prompt: 'A high-fidelity portrait of a cybernetic engineer, sleek holographic implants along the jawline glowing neon blue, short dark hair, wearing reflective techwear, high-tech command center background, realistic cyber-art.',
      style: 'Futuristic Cyberpunk Character Design',
      palette: 'Luminous Neon Blue, Titanium Silver, Obsidian Techwear Black, Cool Grey Grids',
      visualElement: (
        <img 
          src="/src/assets/images/cyber_hologram_1783135543193.jpg" 
          alt="The Cybernetic Visionary" 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )
    },
    {
      id: 'ai-art-7',
      title: 'Golden River Canyon',
      category: 'ai_art',
      description: 'A cinematic landscape oil painting portraying a vast rust-colored canyon at sunset. A majestic river flows through the bottom, catching warm golden reflections of pink and violet clouds drifting overhead.',
      prompt: 'Breathtaking landscape painting of a massive deep canyon at golden hour, a winding river reflecting the pink and orange sky, cinematic scale, high contrast, warm natural color palette, fine oil painting style.',
      style: 'Fine Art Landscape / Impressionistic Oil Painting',
      palette: 'Warm Copper, Amber Gold, Dusty Lilac, River Reflection Blue, Canyon Rust',
      visualElement: (
        <img 
          src="/src/assets/images/golden_canyon_1783135555391.jpg" 
          alt="Golden River Canyon" 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )
    },
    {
      id: 'ai-art-8',
      title: 'Ethereal Ringworld Cascade',
      category: 'ai_art',
      description: 'A celestial sci-fi landscape displaying floating mossy landmasses under a giant cosmic planet. Pure waterfalls plunge into a teal-sky abyss while fantasy birds soar through double-sun rays.',
      prompt: 'An ethereal fantasy landscape of floating mossy islands with cascading waterfalls under a giant celestial ringed planet, soft purple and teal sky, majestic birds soaring, highly detailed digital concept art.',
      style: 'Celestial Sci-Fi / Digital Landscape Painting',
      palette: 'Teal Mist, Astral Violet, Forest Moss Green, Soft Sunray Yellow',
      visualElement: (
        <img 
          src="/src/assets/images/floating_islands_1783135568482.jpg" 
          alt="Ethereal Ringworld Cascade" 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )
    },
    {
      id: 'ai-art-9',
      title: 'Travertine Perfume Mockup',
      category: 'ai_art',
      description: 'A realistic studio product mockup of luxury fragrance in an elegant rectangular glass container. Positioned on solid beige travertine stone under soft, warm leaf shadows, highlighting professional commercial photography.',
      prompt: 'A high-end product mockup of a minimalist luxury perfume bottle on a smooth beige travertine stone block, soft studio lighting with gentle leaf shadows, elegant clean typography on glass label, photorealistic.',
      style: 'Product Studio Mockup / Commercial Photography',
      palette: 'Travertine Beige, Translucent Amber-Glass, Warm Leaf Shadow Olive, Crystal Clear White',
      visualElement: (
        <img 
          src="/src/assets/images/minimalist_perfume_1783135579711.jpg" 
          alt="Travertine Perfume Mockup" 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )
    },
    {
      id: 'ai-art-10',
      title: 'Obsidian Soundscapes Mockup',
      category: 'ai_art',
      description: 'A high-end product presentation of wireless over-ear headphones with custom brass hinges and obsidian-black matte cups. Placed on an architectural dark pedestal in a high-contrast minimalist exhibition hall.',
      prompt: 'A premium product design mockup of futuristic wireless over-ear headphones, matte obsidian black finish with polished brass metal accents, resting on a pedestal in a dark minimalist studio environment, soft key lighting, photorealistic.',
      style: 'Product Design Showcase / Tech Mockup',
      palette: 'Matte Obsidian Black, Polished Brass Gold, Exhibition Deep Grey, Soft Neon Cyan Sparks',
      visualElement: (
        <img 
          src="/src/assets/images/sleek_headphones_1783135624893.jpg" 
          alt="Obsidian Soundscapes Mockup" 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )
    }
  ];

  const filteredProjects = projects.filter(proj => {
    if (activeProjectTab === 'all') return true;
    return proj.category === activeProjectTab;
  });

  return (
    <div id="designer-portfolio-root" className="min-h-screen bg-[#FDFBF7] text-neutral-900 selection:bg-amber-900/10 selection:text-amber-950 relative overflow-hidden font-sans">
      
      {/* Decorative background vectors from the video */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#F5EFE1]/80 rounded-full filter blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F4EFE6]/90 rounded-full filter blur-3xl -z-10 pointer-events-none" />
      
      {/* Top Banner Switcher */}
      <div className="bg-amber-950/5 border-b border-amber-900/10 py-2.5 px-4 md:px-8 text-center flex flex-col sm:flex-row items-center justify-center gap-3 relative z-50">
        <span className="text-xs font-semibold text-neutral-600 tracking-wide">
          You are viewing the <span className="text-amber-950 font-black">Mehzabin Afroz</span> Graphic Designer Portfolio.
        </span>
        <button
          onClick={onBackToAgency}
          className="text-xs font-bold text-[#0066CC] hover:text-[#0052A3] transition-colors cursor-pointer flex items-center gap-1.5 border-b border-[#0066CC] leading-none pb-0.5"
        >
          <span>Return to MetaMinds Agency Website</span>
          <ArrowRight className="w-3.5 h-3.5 inline-block" />
        </button>
      </div>

      {/* --- Section 1: HEADER --- */}
      <header className="py-6 px-6 md:px-12 max-w-7xl mx-auto flex items-center justify-between border-b border-amber-900/5">
        <div className="flex flex-col">
          <span className="font-display font-black text-xl tracking-tighter text-neutral-950 leading-none">Mehzabin Afroz</span>
          <span className="text-[10px] uppercase font-mono font-bold tracking-[0.2em] text-amber-800/80 mt-1">Graphic designer</span>
        </div>
        
        {/* Navigation anchors */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-neutral-600">
          <a href="#about-me" className="hover:text-neutral-950 transition-colors">About me</a>
          <a href="#design-tools" className="hover:text-neutral-950 transition-colors">Design tools</a>
          <a href="#my-projects" className="hover:text-neutral-950 transition-colors">My projects</a>
          <a href="#lets-talk" className="hover:text-neutral-950 transition-colors">Contact</a>
        </nav>

        {/* Instagram/Socials Link */}
        <div className="flex items-center gap-4">
          <a 
            href="https://instagram.com/allabout_graphix" 
            target="_blank" 
            rel="noreferrer" 
            className="w-8 h-8 rounded-full bg-neutral-900/5 flex items-center justify-center text-neutral-700 hover:bg-neutral-900/10 hover:text-neutral-900 transition-all cursor-pointer"
            title="Instagram Portfolio"
          >
            <Instagram className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* --- Section 2: HERO --- */}
      <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto relative flex flex-col items-center justify-center text-center">
        
        {/* Left and Right Arch outlines from the video */}
        <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-12 opacity-30 select-none pointer-events-none hidden lg:block">
          <svg width="120" height="240" viewBox="0 0 120 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-amber-900/20">
            <rect x="0.5" y="0.5" width="119" height="239" rx="59.5" stroke="currentColor" strokeDasharray="3 3" />
            <rect x="15.5" y="15.5" width="89" height="209" rx="44.5" stroke="currentColor" strokeDasharray="3 3" />
          </svg>
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-12 opacity-30 select-none pointer-events-none hidden lg:block">
          <svg width="120" height="240" viewBox="0 0 120 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-amber-900/20">
            <rect x="0.5" y="0.5" width="119" height="239" rx="59.5" stroke="currentColor" strokeDasharray="3 3" />
            <rect x="15.5" y="15.5" width="89" height="209" rx="44.5" stroke="currentColor" strokeDasharray="3 3" />
          </svg>
        </div>

        {/* Big Overlapping "portfolio" Title with Red Cursive Signature */}
        <div className="relative select-none max-w-full">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display font-extrabold text-7xl sm:text-9xl md:text-[10rem] lg:text-[12rem] leading-none tracking-tighter text-neutral-900"
          >
            portfolio
          </motion.h1>
          
          {/* Cursive Red Signature Overlay */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: -6 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="absolute top-[32%] sm:top-[35%] md:top-[38%] left-[10%] sm:left-[22%] md:left-[26%] text-3xl sm:text-5xl md:text-6xl font-serif italic font-normal text-[#E11D48] whitespace-nowrap drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]"
          >
            Mehzabin Afroz
          </motion.div>
        </div>

        {/* Subtitle from the video */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-neutral-500 font-sans text-sm sm:text-base md:text-lg tracking-wide mt-8 max-w-xl"
        >
          From imagination to impactful visuals.
        </motion.p>

        {/* Curved arrow downwards button */}
        <motion.a 
          href="#about-me"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-12 w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-400 hover:text-neutral-900 hover:border-neutral-900 transition-colors cursor-pointer animate-bounce"
        >
          ↓
        </motion.a>
      </section>

      {/* --- Section 3: ABOUT ME --- */}
      <section id="about-me" className="py-24 bg-[#FAF7F0] border-t border-b border-amber-900/5 px-6 md:px-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Photo Frame Container on Left (4cols) */}
          <div className="md:col-span-5 flex justify-center relative">
            {/* Organic blobs background */}
            <div className="absolute inset-0 bg-[#EFEAD8]/60 rounded-[42%_58%_70%_30%_/_45%_45%_55%_55%] filter blur-xl -z-10 pointer-events-none animate-spin-slow opacity-60" />
            
            {/* Stylized Avatar Container */}
            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-[45%_55%_60%_40%_/_40%_50%_50%_60%] border-4 border-[#C1B296] bg-neutral-200 overflow-hidden relative shadow-lg transform hover:scale-102 transition-transform duration-500">
              {/* Artistic vector representation of Mehzabin Afroz */}
              <div className="absolute inset-0 bg-[#D4C3A3] flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-48 h-48 mt-12 text-neutral-800" fill="currentColor">
                  {/* Organic Head and Body Profile */}
                  <path d="M50 20 C38 20 30 30 30 42 C30 55 35 60 45 62 C30 65 20 72 20 85 L80 85 C80 72 70 65 55 62 C65 60 70 55 70 42 C70 30 62 20 50 20 Z" />
                  {/* Styled hair flow in bright color */}
                  <path d="M32 30 Q15 42 25 55 T35 32" fill="#E11D48" className="opacity-75" />
                  <path d="M68 30 Q85 42 75 55 T65 32" fill="#E11D48" className="opacity-75" />
                  {/* Creative glasses overlay representing graphic design vision */}
                  <circle cx="43" cy="40" r="6" fill="none" stroke="#F5F5F7" strokeWidth="2" />
                  <circle cx="57" cy="40" r="6" fill="none" stroke="#F5F5F7" strokeWidth="2" />
                  <line x1="49" y1="40" x2="51" y2="40" stroke="#F5F5F7" strokeWidth="2.5" />
                </svg>
              </div>

              {/* Floating micro items decoration */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full border border-amber-900/10 flex items-center gap-1 shadow-xs">
                <span className="text-xs">🎨</span>
                <span className="text-[10px] font-bold text-neutral-700 uppercase tracking-wider">Expert Designer</span>
              </div>
            </div>

            {/* Arched dashed outline border frame behind photocard */}
            <div className="absolute -inset-4 border border-dashed border-[#C1B296]/40 rounded-full -z-20 pointer-events-none" />
          </div>

          {/* Details Narrative on Right (7cols) */}
          <div className="md:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-8 h-[1px] bg-amber-900/30" />
              <h2 className="text-lg sm:text-xl font-globe font-bold text-neutral-950 tracking-wider uppercase">About me</h2>
            </div>

            <div className="space-y-4 text-neutral-600 font-sans text-sm sm:text-base leading-relaxed">
              <p className="font-semibold text-neutral-800">
                Hello! I'm <span className="text-[#E11D48] font-bold font-serif italic text-base sm:text-lg">Mehzabin Afroz</span>, a creative and detail-oriented Graphic Designer from Dhaka, Bangladesh.
              </p>
              
              <p>
                I completed my <span className="text-neutral-900 font-medium">B.Sc. in Computer Science and Engineering</span> at Ahsanullah University of Science and Technology. This unique technical background equips me with logical layout precision, digital software architecture comprehension, and structured problem-solving skills which I apply directly to modern visual branding.
              </p>
              
              <p>
                I have been working as a <span className="text-neutral-900 font-medium">Freelance Graphic Designer since 2020</span>. My professional design experience spans extensively across logo design, brand identity kits, typography posters, YouTube thumbnail design, printing media, and high-CTR social media visuals.
              </p>

              <p className="italic text-neutral-500 font-serif">
                "I enjoy creating clean, modern designs that balance aesthetics with purpose. I believe good design is not just about how it looks, but how it communicates and works. I'm always learning, improving, and striving to create meaningful visual experiences."
              </p>
            </div>

            {/* Core Specialties badges */}
            <div className="pt-4 flex flex-wrap gap-2.5">
              <span className="px-3 py-1 bg-amber-900/5 text-amber-900 rounded-md text-[10px] font-bold uppercase tracking-wider border border-amber-900/10">Logo Design</span>
              <span className="px-3 py-1 bg-amber-900/5 text-amber-900 rounded-md text-[10px] font-bold uppercase tracking-wider border border-amber-900/10">Brand Identity</span>
              <span className="px-3 py-1 bg-amber-900/5 text-amber-900 rounded-md text-[10px] font-bold uppercase tracking-wider border border-amber-900/10">Typography</span>
              <span className="px-3 py-1 bg-amber-900/5 text-amber-900 rounded-md text-[10px] font-bold uppercase tracking-wider border border-amber-900/10">Social Visuals</span>
            </div>
          </div>

        </div>
      </section>

      {/* --- Section 4: DESIGN TOOLS --- */}
      <section id="design-tools" className="py-24 px-6 md:px-12 max-w-7xl mx-auto text-center relative">
        <div className="flex flex-col items-center mb-12">
          <span className="text-[10px] uppercase font-mono font-bold tracking-[0.25em] text-neutral-400 mb-2">My Creative Stack</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-neutral-950">Design tools</h2>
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

        {/* Wireframe arch graphics for background */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none select-none">
          <svg width="400" height="150" viewBox="0 0 400 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-amber-900/10">
            <path d="M50 150 C50 70 117 0 200 0 C283 0 350 70 350 150" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M90 150 C90 90 140 30 200 30 C260 30 310 90 310 150" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          </svg>
        </div>
      </section>

      {/* --- Section 5: MY PROJECTS --- */}
      <section id="my-projects" className="py-24 bg-[#FAF7F0] border-t border-b border-amber-900/5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-[10px] uppercase font-mono font-bold tracking-[0.25em] text-neutral-400">Selected Works</span>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 mt-1 uppercase tracking-tight">
                My projects
              </h2>
            </div>

            {/* Categories Sub-Nav Selector */}
            <div className="flex flex-wrap gap-2 self-start md:self-end">
              {[
                { id: 'all', label: 'All Projects' },
                { id: 'logo', label: 'Logo & Branding' },
                { id: 'typography', label: 'Typography' },
                { id: 'thumbnails', label: 'Thumbnails' },
                { id: 'printing', label: 'Printing media' },
                { id: 'social', label: 'Social designs' },
                { id: 'ai_art', label: 'AI Art Portfolio' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveProjectTab(tab.id as any)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                    activeProjectTab === tab.id 
                      ? 'bg-neutral-950 text-white shadow-sm' 
                      : 'bg-neutral-900/5 text-neutral-600 hover:text-neutral-950 hover:bg-neutral-900/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Visual Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  key={proj.id}
                  onClick={() => setSelectedProject(proj)}
                  className="group bg-white rounded-2xl border border-amber-900/10 p-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.04)] hover:border-amber-900/20 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  {/* High Fidelity Visual Element representation */}
                  <div className="h-52 rounded-xl overflow-hidden relative shadow-inner mb-4 border border-amber-900/5">
                    {proj.visualElement}
                    
                    {/* Hover lightbox overlay */}
                    <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs z-20">
                      <div className="px-4 py-2 bg-white text-neutral-900 font-bold text-xs rounded-xl shadow-md transform scale-90 group-hover:scale-100 transition-transform duration-300 flex items-center gap-1">
                        <span>View Details</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>

                  <div className="px-1.5 pb-1.5 flex flex-col gap-1">
                    <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-[#E11D48]">
                      {proj.category === 'logo' ? 'Logo & Branding' : proj.category === 'typography' ? 'Typography Design' : proj.category === 'thumbnails' ? 'YouTube Thumbnail' : proj.category === 'printing' ? 'Printing & Layout' : proj.category === 'ai_art' ? 'AI Generated Art' : 'Social Media Asset'}
                    </span>
                    <h4 className="font-bold text-sm text-neutral-800 group-hover:text-[#E11D48] transition-colors leading-tight">
                      {proj.title}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* --- Section 6: LET'S TALK --- */}
      <section id="lets-talk" className="py-24 px-6 md:px-12 max-w-5xl mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Header/Cursive on Left (6cols) */}
          <div className="md:col-span-6 space-y-6">
            <div className="relative inline-block">
              <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight text-neutral-950">Let's talk</h2>
              
              {/* Dynamic decorative underline */}
              <div className="absolute bottom-[-10px] left-0 w-24 h-1.5 bg-[#E11D48] rounded-full" />
            </div>

            <p className="text-neutral-500 font-sans text-sm sm:text-base leading-relaxed max-w-md pt-4">
              Have an interesting question, a project opportunity, or want to collaborate together on outstanding visuals? 
              Get in touch today—I'd absolutely love to hear from you.
            </p>

            <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
              Available for contract work &amp; remote hires.
            </p>
          </div>

          {/* Contacts Data on Right (6cols) */}
          <div className="md:col-span-6 space-y-4">
            
            {/* Email card */}
            <div className="p-4 bg-white rounded-2xl border border-amber-900/10 flex items-center gap-4 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-amber-900/5 flex items-center justify-center text-[#E11D48] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] text-neutral-400 font-mono font-bold uppercase tracking-wider">Email Address</div>
                <a href="mailto:mehzabinafroz450@gmail.com" className="text-xs sm:text-sm font-bold text-neutral-800 hover:text-[#E11D48] transition-colors truncate block">
                  mehzabinafroz450@gmail.com
                </a>
              </div>
            </div>

            {/* Phone card */}
            <div className="p-4 bg-white rounded-2xl border border-amber-900/10 flex items-center gap-4 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-amber-900/5 flex items-center justify-center text-emerald-600 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] text-neutral-400 font-mono font-bold uppercase tracking-wider">Phone Number</div>
                <a href="tel:+8801806654837" className="text-xs sm:text-sm font-bold text-neutral-800 hover:text-[#E11D48] transition-colors block">
                  +8801806654837
                </a>
              </div>
            </div>

            {/* Social handles links row */}
            <div className="pt-4 flex items-center gap-3">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center hover:bg-[#E11D48] transition-all cursor-pointer shadow"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com/allabout_graphix" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center hover:bg-[#E11D48] transition-all cursor-pointer shadow"
                title="Instagram Portfolio"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center hover:bg-[#E11D48] transition-all cursor-pointer shadow"
                title="Facebook Contact"
              >
                <span className="font-sans font-black text-xs">f</span>
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* --- Footer copyright --- */}
      <footer className="py-8 border-t border-amber-900/5 text-center text-xs text-neutral-400 font-mono tracking-wider max-w-7xl mx-auto px-6">
        <div>
          &copy; {new Date().getFullYear()} Mehzabin Afroz. All visual art rights reserved.
        </div>
      </footer>

      {/* --- Lightbox Case Study Modal --- */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden flex items-center justify-center p-4">
            {/* Blur backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm"
            />

            {/* Modal Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative bg-white rounded-2xl w-full max-w-2xl shadow-[0_24px_70px_rgba(0,0,0,0.35)] overflow-hidden border border-neutral-100 z-50 p-6 flex flex-col gap-6"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-neutral-100 hover:bg-[#E11D48] hover:text-white text-neutral-600 p-2 rounded-full cursor-pointer transition-colors z-20"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="h-60 rounded-xl overflow-hidden relative shadow-inner border border-amber-900/5 mt-4">
                {selectedProject.visualElement}
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#E11D48]">
                  {selectedProject.category === 'logo' ? 'Logo & Branding' : selectedProject.category === 'typography' ? 'Typography Design' : selectedProject.category === 'thumbnails' ? 'YouTube Thumbnail' : selectedProject.category === 'printing' ? 'Printing & Layout' : selectedProject.category === 'ai_art' ? 'AI Generated Art' : 'Social Media Asset'}
                </span>
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-neutral-900 mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed mt-3">
                  {selectedProject.description}
                </p>

                {selectedProject.category === 'ai_art' && (
                  <div className="mt-5 space-y-4 pt-4 border-t border-neutral-100">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider">Artistic Style</span>
                        <span className="text-xs sm:text-sm font-semibold text-neutral-800">{selectedProject.style}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider">Color Palette</span>
                        <span className="text-xs sm:text-sm font-semibold text-neutral-800">{selectedProject.palette}</span>
                      </div>
                    </div>
                    <div className="bg-neutral-50 rounded-xl p-3.5 border border-neutral-200/50">
                      <span className="block text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Gemini Generation Prompt</span>
                      <p className="text-xs font-mono text-neutral-700 italic bg-white p-2.5 rounded border border-neutral-100 leading-relaxed shadow-xs">
                        "{selectedProject.prompt}"
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-neutral-100 pt-4 flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="bg-neutral-950 text-white font-bold text-xs px-5 py-2.5 rounded-lg hover:bg-[#E11D48] transition-colors cursor-pointer"
                >
                  Close View
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default DesignerPortfolio;
