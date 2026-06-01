import { Service, PortfolioItem, PricingPackage, Review, BlogPost, FAQItem } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'wedding',
    title: 'Wedding Photography',
    description: 'Capturing the deep romance, raw emotion, and luxurious details of your special day. We tell your love story and preserve your promises in timeless heirloom portraits.',
    icon: 'Camera',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000',
    startingPrice: 1999,
    features: ['Multi-angle coverage', 'High-end photo editing', 'Custom leather heirloom album', 'Sneak peek in 48 hours']
  },
  {
    id: 'engagement',
    title: 'Engagement & Couples',
    description: 'Warm, candid, and romantic pre-wedding sessions at your favorite location. A beautiful opportunity to get comfortable in front of the lens before your wedding.',
    icon: 'Heart',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1000',
    startingPrice: 690,
    features: ['2-hour sunset shoot', 'Multiple outfit changes', '70+ fully retouched images', 'Location scouting assistance']
  },
  {
    id: 'corporate',
    title: 'Corporate Events & Branding',
    description: 'Polished, dynamic coverage of professional conferences, keynotes, galas, and executive portrait portfolios to elevate your brand presence.',
    icon: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1000',
    startingPrice: 1290,
    features: ['High-speed event turnaround', 'Candid and staged group photos', 'Professional commercial usage license', 'Step & repeat media wall coverage']
  },
  {
    id: 'birthday',
    title: 'Birthdays & Celebrations',
    description: 'Vibrant, joyful, and spontaneous event portraits catching the laughter, dynamic decorations, and timeless milestones of your festive gatherings.',
    icon: 'Cake',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1000',
    startingPrice: 490,
    features: ['Full guest group portraits', 'Cake cutting & speech highlights', 'Digital cloud link access', 'Flexible hourly add-ons']
  },
  {
    id: 'fashion',
    title: 'Fashion & Fine Art Editorial',
    description: 'Editorial-grade creative photography designed for brands, modeling agencies, designers, and unique styling portfolios requiring high visual impact.',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000',
    startingPrice: 1099,
    features: ['Creative direction & staging', 'Advanced aesthetic color grading', 'Magazine-ready high-end skin retouching', 'Studio strobe lighting setups']
  },
  {
    id: 'product',
    title: 'Commercial Product Logistics',
    description: 'Stunning commercial studio and environmental shots of your product suite to maximize conversion rates across e-commerce, print, and social campaigns.',
    icon: 'Package',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000',
    startingPrice: 799,
    features: ['Pure white isolation background', 'Aesthetic lifestyle styling', 'Ultra-high-resolution macro detail shots', 'Professional reflection & glare removal']
  },
  {
    id: 'destination',
    title: 'Destination Photography',
    description: 'Available worldwide. We travel with you to scenic landscapes, tropical coastal retreats, or historic cities to frame your adventures elegantly.',
    icon: 'Globe',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000',
    startingPrice: 2490,
    features: ['Pre-travel video itinerary calls', 'Full drone aerial landscape backdrops', 'Extended sunrise + sunset shoot windows', 'Express worldwide delivery']
  },
  {
    id: 'family',
    title: 'Family & Heirloom Portraits',
    description: 'Warm, heartwarming, and beautifully styled group photography that encapsulates the real relationships and milestones shared across generations.',
    icon: 'Users',
    image: 'https://images.unsplash.com/photo-1609234656388-0ff363383899?auto=format&fit=crop&q=80&w=1000',
    startingPrice: 399,
    features: ['Interactive, kid-friendly flow', 'Outdoor natural lighting sessions', 'Full household group setups', 'Fine-art canvas printing options']
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Ethereal Forest Romance',
    category: 'Weddings',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=1000',
    location: 'Emerald Woods, Portland',
    date: 'Spring 2025',
    photographer: 'Julien Mark'
  },
  {
    id: 'p2',
    title: 'High-Fashion Noir Concept',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1000',
    location: 'Metropolitan Studios, NY',
    date: 'Summer 2025',
    photographer: 'Sophia Sterling'
  },
  {
    id: 'p3',
    title: 'Ocean Cliffs Engagement',
    category: 'Portraits',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=1000',
    location: 'Amalfi Coast, Italy',
    date: 'Autumn 2025',
    photographer: 'Julien Mark'
  },
  {
    id: 'p4',
    title: 'Modern Tech Summit',
    category: 'Corporate',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000',
    location: 'Convention Center, SF',
    date: 'Winter 2025',
    photographer: 'Marcus Vance'
  },
  {
    id: 'p5',
    title: 'Lakeside GoldenHour Ceremony',
    category: 'Weddings',
    image: 'https://images.unsplash.com/photo-1519225495810-7517cbd14bc9?auto=format&fit=crop&q=80&w=1000',
    location: 'Lake Tahoe, Nevada',
    date: 'Spring 2026',
    photographer: 'Sophia Sterling'
  },
  {
    id: 'p6',
    title: 'Urban Neon Velvet Shoot',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000',
    location: 'Downtown Rooftops, Tokyo',
    date: 'Summer 2025',
    photographer: 'Julien Mark'
  },
  {
    id: 'p7',
    title: 'Sun-Drenched Island Dream',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1505232458627-539c17eb4022?auto=format&fit=crop&q=80&w=1000',
    location: 'Santorini Coastlines, Greece',
    date: 'Autumn 2025',
    photographer: 'Sophia Sterling'
  },
  {
    id: 'p8',
    title: 'Minimalist Studio Craft',
    category: 'Portraits',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000',
    location: 'The White Gallery, Paris',
    date: 'Spring 2026',
    photographer: 'Marcus Vance'
  }
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'pkg-basic',
    name: 'Basic',
    tagline: 'Ideal for intimate events and elegant solo portfolios.',
    price: 499,
    coverageHours: 4,
    editedPhotos: 150,
    albumIncluded: false,
    droneCoverage: false,
    videoHighlights: false,
    deliveryTime: '3 Weeks',
    features: [
      'Single Senior Photographer',
      'High-Resolution Online Gallery',
      'Personal Print Rights License',
      'Pre-Event Virtual Consultation',
      'Location Scouting'
    ]
  },
  {
    id: 'pkg-premium',
    name: 'Premium',
    tagline: 'Perfect balance of coverage and bespoke cinematic enhancements.',
    price: 1199,
    coverageHours: 8,
    editedPhotos: 350,
    albumIncluded: true,
    droneCoverage: true,
    videoHighlights: false,
    deliveryTime: '2 Weeks',
    popular: true,
    features: [
      'Two Senior Photographers',
      'Heirloom Standard Linen Album',
      'High-Resolution Photo Gallery',
      '4K Aerial Drone Landscapes',
      'Express Sneak Peek in 48 hours',
      '1 Engaging Social Media Short Video'
    ]
  },
  {
    id: 'pkg-luxury',
    name: 'Luxury',
    tagline: 'No compromises. Full-day multi-camera editorial production.',
    price: 2499,
    coverageHours: 12,
    editedPhotos: 650,
    albumIncluded: true,
    droneCoverage: true,
    videoHighlights: true,
    deliveryTime: '10 Days',
    features: [
      'Three Photographers + Creative Director',
      'Premium Handmade Italian Leather Album',
      'Full 4K Aerial Drone Photo & Video Coverage',
      'Full Cinematic Video Highlights Reel (5 min)',
      'Engagement and Bridal Portrait Sessions Included',
      'Premium 30x40" Cotton Gallery Canvas Print'
    ]
  },
  {
    id: 'pkg-custom',
    name: 'Custom',
    tagline: 'Customized scope fitted specifically to your global timeline.',
    price: 0,
    isCustom: true,
    coverageHours: 'Flexible',
    editedPhotos: 'Customized',
    albumIncluded: true,
    droneCoverage: false,
    videoHighlights: false,
    deliveryTime: 'Dynamic',
    features: [
      'Bespoke hourly configurations',
      'Select and add video, drone, or print options',
      'Domestic or international travel styling',
      'Select specific photographers & lighting assistants',
      'Dedicated digital artist colorist setup'
    ]
  }
];

export const CLIENT_TESTIMONIALS: Review[] = [
  {
    id: 'rev1',
    clientName: 'Alexander & Catherine',
    eventType: 'Wedding at Lake Como',
    rating: 5,
    comment: 'Absolute cinematic masterpieces! Working with this team felt so natural, and every single photograph transports us right back to the ocean breeze and teary vows. They took extreme care of our guests and delivered the photos ahead of schedule!',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    date: 'May 2025'
  },
  {
    id: 'rev2',
    clientName: 'Julianne Peterson',
    eventType: 'Vogue Editorial Showcase',
    rating: 5,
    comment: 'The lighting controls, editorial setups, and detailed eye of the main photographer are unparalleled. They curated our visual concept perfectly, guiding our team and delivering high-end skins and colors that needed zero external correction.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    date: 'February 2026'
  },
  {
    id: 'rev3',
    clientName: 'Marcus & Clara Vance',
    eventType: 'Bespoke Family Portraits',
    rating: 5,
    comment: 'Incredible patience with children and beautiful selection of outdoor locations! They turned a hectic photo shoot into an enjoyable sunny picnic afternoon, resulting in deep, rich portraits that now pride our primary living room wall.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    date: 'April 2026'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Ultimate Golden Hour Wedding Planning Guide',
    excerpt: 'Timing your ceremony to map alongside the perfect natural sunset window. Learn the exact timeline math our photographers use.',
    content: 'Natural lighting makes or breaks wedding photography. Golden hour, that glorious period shortly before sunset, yields soft, warm, glowing light and long romantic shadows. This guide shares professional lighting outlines, how to sync wedding planner programs with astronomical sunset, and coordinates for breathtaking results.',
    category: 'Wedding Tips',
    author: 'Julien Mark',
    date: 'May 12, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
    tags: ['Wedding', 'Golden Hour', 'Lighting', 'Planning']
  },
  {
    id: 'b2',
    title: 'Mastering Pose Comfort: Tips for Non-Models',
    excerpt: 'Camera shyness is completely natural. Here are 5 mental and physical exercises to look relaxed, authentic, and elongated.',
    content: 'Standing in front of a giant cinema lens can feel vulnerable. Our main philosophy is guidance over silent staring. In this article, we outline simple body weight offsets, natural arm placements, interactive focal offsets, and ways to relax the jawline to yield emotional genuineness in every single frame.',
    category: 'Guides',
    author: 'Sophia Sterling',
    date: 'April 24, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=800',
    tags: ['Couples', 'Posing', 'Confidence', 'Guides']
  },
  {
    id: 'b3',
    title: 'Photography Trends Redefining Luxury Events in 2026',
    excerpt: 'From architectural drone grids, fine art film palettes, to nostalgic direct-flash reception images. Explore what is in style.',
    content: 'Visually, event photography is evolving rapidly. High-profile clients are transitioning away from high-contrast hyper-digital aesthetics. Standard 35mm film film emulation, vintage grain overlays, ultra-wide ambient aerial tracking, and real candid paparazzi flash reception looks are taking over the world of luxury event planners.',
    category: 'Trends',
    author: 'Marcus Vance',
    date: 'March 18, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
    tags: ['Industry Trends', 'Film Emulation', 'Drone', 'Luxury']
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How far in advance should we secure our photoshoot date?',
    answer: 'We typically book wedding dates 9 to 18 months in advance, particularly for high-season weekends (May through October). Portrait, commercial, and fashion editorial bookings generally require 3 to 6 weeks notice depending on location scouting complexity.',
    category: 'Booking & Timeline'
  },
  {
    id: 'faq-2',
    question: 'How long until we receive our complete print gallery?',
    answer: 'A high-level customized sneak peek of 20 to 30 images is delivered digitally within 48 hours. The complete, detailed color-graded high-resolution gallery is delivered within 10 to 21 days depending on your selected tier package.',
    category: 'Delivery'
  },
  {
    id: 'faq-3',
    question: 'Do you bring backup photography gear and safety storage?',
    answer: 'Absolutely. Every photographer shoots with professional dual card-slot camera systems (dual Sony/Canon full frames), so your files are cloned in real-time. In addition, we carry redundant lighting systems, multi-lenses, and store all historical shoots securely on local encrypted RAID and cloud servers.',
    category: 'Equipment'
  },
  {
    id: 'faq-4',
    question: 'What is your cancellation and date postponement policy?',
    answer: 'A refundable 30% booking retainer secures your specific calendar date. If you need to reschedule or postpone, the entire secure retainer is fully transferable to any available date within 12 months, given a 30-day notice.',
    category: 'Booking & Timeline'
  },
  {
    id: 'faq-5',
    question: 'Are travel costs included for destination shoots?',
    answer: 'For regions within our standard radius (2 hours), travel costs are thoroughly covered. For destination bookings in faraway locations or international retreats, we coordinate and outline a flat, non-surprise travel fee covering flights, lodging, and local transit.',
    category: 'Pricing & Travel'
  }
];
