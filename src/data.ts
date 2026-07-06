import { WorkItem, Testimonial, FAQItem } from './types';

export const portfolioItems: WorkItem[] = [
  {
    id: 'tech-shorts-1',
    title: 'The Secret iPhone Feature Apple Hid From You',
    creator: 'Alex TechVibe',
    views: '4.8M Views',
    platform: 'shorts',
    thumbnailUrl: 'linear-gradient(135deg, #1e1b4b 0%, #311042 100%)',
    videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
    category: 'Tech & Gadgets',
    duration: '0:52',
    clientGrowth: '+480% Viewer Retention',
    tags: ['Kinetic Captions', 'Pattern Interrupts', '3D Sound Design'],
    techniques: [
      'Visual Hooks in first 2 seconds to eliminate scrolling past',
      'High-speed zoom transitions to sync with speech cadence',
      'Color graded for neon high-contrast pop',
      'Custom cinematic sound effects for item unboxings'
    ],
    description: 'Alex had high-quality insights but was losing 60% of his viewers in the first 3 seconds. We rewrote his hook, added dynamic camera movements (zoom steps), and layered pop-art style kinetic captions. The result was his first multi-million view video.'
  },
  {
    id: 'finance-shorts-2',
    title: 'How Central Banks Secretly Control Your Cash',
    creator: 'Graham Capital',
    views: '2.1M Views',
    platform: 'shorts',
    thumbnailUrl: 'linear-gradient(135deg, #022c22 0%, #064e3b 100%)',
    videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
    category: 'Finance & Business',
    duration: '0:58',
    clientGrowth: '+124k Followers Gained',
    tags: ['B-Roll overlays', 'Documentary Style', 'Interactive Charts'],
    techniques: [
      'Historical archival footage overlay matching pacing',
      'Custom illustrated charts styled in cream/charcoal aesthetic',
      'Deep sub-bass SFX triggers for key conceptual reveals',
      'Texturing overlays (dust & film grain) for authority/vintage feel'
    ],
    description: 'Graham wanted an editorial, high-authority feel rather than "childish" neon captions. We crafted a custom documentary-style theme using vintage film textures, elegant serif typography, and premium orchestral sound design. This style drove 15% conversion to his newsletter.'
  },
  {
    id: 'fitness-promo-3',
    title: '3 Moves for 3D Shoulders (No Equipment)',
    creator: 'Coach Marcus',
    views: '1.2M Views',
    platform: 'promo',
    thumbnailUrl: 'linear-gradient(135deg, #450a0a 0%, #1c1917 100%)',
    videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
    category: 'Fitness & Gym',
    duration: '1:00',
    clientGrowth: '+45% Program Signups',
    tags: ['Glow highlights', 'Anatomy overlay', 'Upbeat Pacing'],
    techniques: [
      'Glow-masking active muscle groups as they work',
      'BPM-synchronized heavy beat drops on rep expansions',
      'High-energy overlay banners for workout step counts',
      'Speed-ramping (slow-mo on contraction, fast on release)'
    ],
    description: 'Marcus needed to sell his online workout template. We turned a simple smartphone-recorded workout into an elite athletic commercial. By speed-ramping the reps and drawing muscle-highlight outlines, the engagement spiked, leading to an immediate boost in digital sales.'
  },
  {
    id: 'podcast-long-4',
    title: 'Building a $100M SaaS with Zero Funding',
    creator: 'Founder Academy',
    views: '850k Views',
    platform: 'long',
    thumbnailUrl: 'linear-gradient(135deg, #1c1917 0%, #111111 100%)',
    videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
    category: 'Podcast Highlights',
    duration: '14:20',
    clientGrowth: '+28% Click-Through Rate',
    tags: ['Multicam editing', 'Sound leveling', 'Chapters'],
    techniques: [
      'Intelligent multicam switching based on conversation momentum',
      'Ambient focus-music layering underneath raw audio',
      'B-roll overlays illustrating products/metrics discussed',
      'Dynamic thumbnail integration inside the intro script'
    ],
    description: 'Founder Academy conducts 1-hour interviews. We trimmed the dead spaces, extracted the ultimate high-leverage 15-minute segments for YouTube, and integrated engaging widescreen graphics. This elevated their channel from an audio-only feed to a visually gripping talk show.'
  },
  {
    id: 'travel-long-5',
    title: 'I Spent 72 Hours in Tokyo’s Cheapest Cyber Capsule',
    creator: 'Sierra Explores',
    views: '3.5M Views',
    platform: 'long',
    thumbnailUrl: 'linear-gradient(135deg, #311042 0%, #031b4e 100%)',
    videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
    category: 'Travel & Vlogs',
    duration: '18:45',
    clientGrowth: '+1.2M Subscriber Milestone',
    tags: ['Color grading', 'Ambient SFX', 'Story pacing'],
    techniques: [
      'Cinematic color grading matching the neon Cyberpunk aesthetic',
      'Soundscapes of Tokyo city layered into the A-roll',
      'Custom maps showing geographic pinpoints dynamically',
      'Tension-building narrative loops'
    ],
    description: 'Sierra is a master storyteller but struggled with the massive volume of raw vlog files. We structured her 12 hours of footage into a tight 3-act narrative, balancing cinematic B-roll montages with raw cozy vlogging. The video trended #4 on YouTube in Travel.'
  },
  {
    id: 'saas-promo-6',
    title: 'Meet TaskFlow: Organize Projects with Zero friction',
    creator: 'TaskFlow Inc',
    views: '1.8M Views',
    platform: 'promo',
    thumbnailUrl: 'linear-gradient(135deg, #172554 0%, #0f172a 100%)',
    videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
    category: 'SaaS & Brand Ads',
    duration: '1:30',
    clientGrowth: '+62% App Installs',
    tags: ['SaaS Explainer', 'UI Animations', 'Voiceover master'],
    techniques: [
      'Sleek software UI zooming and cursor trace effects',
      'Vibrant pop-up isometric icons explaining benefits',
      'Sound design matching cursor clicks and keyboard strokes',
      'Clear, professional vocal balancing & mastering'
    ],
    description: 'TaskFlow wanted a high-impact product promo for their homepage and paid ads. We combined clean cursor-tracking UI recordings, fast paced animated kinetic tags, and a powerful voiceover. This ad increased their landing page signup conversion rate by 62%.'
  }
];

export const creatorTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Alex Rivera',
    handle: '@techvibe_alex',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    subscribers: '1.2M Subs',
    growth: 'Grew 400k in 3 months',
    content: 'MetaMinds completely transformed my editing workflow. I used to spend 15 hours editing a single short. Now, I just upload my raw takes, and they deliver a viral-ready masterclass. My retention rate literally doubled overnight! Cannot recommend them enough.',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Sierra Chen',
    handle: '@sierra_explores',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    subscribers: '3.4M Subs',
    growth: '+15M monthly views',
    content: 'Working with MetaMinds is like having a Hollywood editing team in my pocket. They understand narrative structure, pacing, and color grading perfectly. Their edits are what helped me cross the 3 Million subscriber mark this year.',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Graham Stephens',
    handle: '@graham_capital',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
    subscribers: '820k Subs',
    growth: '10% more newsletter leads',
    content: 'I run a serious financial media brand and was hesitant about standard "tiktok-brain" fast-paced edits. The MetaMinds team crafted a premium documentary style with gorgeous custom typography that respected my audience while maximizing watch time.',
    rating: 5
  }
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Is this course suitable for beginners?',
    answer: 'Yes! This course is designed for complete beginners. No coding experience is required.',
    category: 'general'
  },
  {
    id: 'faq-2',
    question: 'Is this a live course or recorded course?',
    answer: 'This is a 100% recorded course, so you can learn anytime at your own pace.',
    category: 'process'
  },
  {
    id: 'faq-3',
    question: 'Will I get lifetime access?',
    answer: 'Yes, you\'ll receive lifetime access to all recorded lessons and future updates (if included with your course).',
    category: 'general'
  },
  {
    id: 'faq-4',
    question: 'Will I get support if I have doubts?',
    answer: 'Yes, you can contact us through WhatsApp for course-related support.',
    category: 'revisions'
  }
];
