import { Service, Project, Testimonial, ProcessStep } from './types';

export const SERVICES: Service[] = [
  {
    id: 'home-interior',
    title: 'Home Interior Design',
    description: 'Bespoke end-to-end residential designs that seamlessly blend luxury with daily functionality.',
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    category: 'Residential',
    details: [
      'Personalized style curation and theme selection',
      'Space-saving furniture layouts and custom cabinetry',
      'Premium lighting schemes and false ceiling designs',
      'Material sourcing, upholstery, and custom drapery'
    ]
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen Design',
    description: 'Ultra-modern, highly ergonomic kitchens crafted with water-resistant materials and premium finishes.',
    iconName: 'ChefHat',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    category: 'Kitchen',
    details: [
      'German & Italian modular hardware integrations',
      'Sleek acrylic, laminate, or PU painted shutters',
      'Smart storage pull-outs, pantry towers, and corner solutions',
      'Heat-resistant countertop selection (Quartz, Granite)'
    ]
  },
  {
    id: 'bedroom-styling',
    title: 'Bedroom Styling',
    description: 'Create a sanctuary of tranquility with rich fabrics, customized bed Backs, and warm ambient lighting.',
    iconName: 'Bed',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800',
    category: 'Residential',
    details: [
      'Custom headboards and premium wall panelling',
      'Integrated wardrobes with profile LED lighting',
      'Soothing color palettes for sleep optimization',
      'Layered lighting (task, accent, and mood lighting)'
    ]
  },
  {
    id: 'living-room',
    title: 'Living Room Design',
    description: 'Elegant entertainment hubs designed to make a grand statement for visitors and provide immense family comfort.',
    iconName: 'Tv',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
    category: 'Residential',
    details: [
      'Stunning TV console backdrops (Marble/Charcoal louvers)',
      'Custom-sized L-shaped sofas and luxury lounge chairs',
      'Statement chandeliers and premium wall arts',
      'Sophisticated texture paints and wallpaper styling'
    ]
  },
  {
    id: 'office-interior',
    title: 'Office Interior Design',
    description: 'Inspiring commercial and corporate spaces designed to boost productivity and reflect your corporate identity.',
    iconName: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    category: 'Commercial',
    details: [
      'Ergonomic workstation planning and space allocation',
      'Acoustic wall treatments and meeting room setups',
      'Reception lobbies that exude high-end authority',
      'Branded color themes and smart dynamic lighting'
    ]
  },
  {
    id: 'space-planning',
    title: 'Space Planning',
    description: 'Scientific layout optimization to maximize air-flow, movement, functionality, and visual balance.',
    iconName: 'Grid',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=800',
    category: 'Consultation',
    details: [
      'Scientific walkthrough analyses & movement mapping',
      'Furniture size selection & placement guides',
      'Aesthetic weight balancing and focal point design',
      'Vastu-compliant spatial distributions upon request'
    ]
  },
  {
    id: '3d-visualization',
    title: '3D Visualization',
    description: 'Photo-realistic 3D rendering of your spaces to walk through your future home before construction even starts.',
    iconName: 'Layers',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800',
    category: 'Visualization',
    details: [
      'Ultra-HD realistic 3D interior renders',
      'Realistic material texturing and lighting models',
      'Multiple design option previews to compare colors',
      'Virtual 360-degree interactive room walkthroughs'
    ]
  },
  {
    id: 'renovation-consultation',
    title: 'Renovation Consultation',
    description: 'Expert structural upgrade advice, material selection guides, and budgeting for old flat transformations.',
    iconName: 'Wrench',
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=800',
    category: 'Consultation',
    details: [
      'Detailed site inspection and structural integrity checks',
      'Comprehensive budget forecasting & phase planning',
      'Dampness solutions and structural correction tips',
      'Eco-friendly retrofitting and paint selection advice'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'The Golden Crest Villa',
    description: 'A luxurious duplex featuring brass accents, marble floors, and tailored ambient panels.',
    category: 'Luxury Living',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
    style: 'Luxury',
    location: 'Boring Road, Patna',
    size: '4,200 sq.ft',
    year: '2025'
  },
  {
    id: 'proj-2',
    title: 'Minimalist Haven',
    description: 'A soothing residential apartment defined by clean lines, warm woods, and serene negative spaces.',
    category: 'Modern Residence',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=800',
    style: 'Minimal',
    location: 'Bailey Road, Patna',
    size: '1,850 sq.ft',
    year: '2026'
  },
  {
    id: 'proj-3',
    title: 'Royal Heritage Lounge',
    description: 'Classic Patna bungalow revived with wooden ceiling carvings, warm velvet seating, and vintage chandeliers.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    style: 'Classic',
    location: 'Fraser Road, Patna',
    size: '2,900 sq.ft',
    year: '2025'
  },
  {
    id: 'proj-4',
    title: 'The Velvet Chamber',
    description: 'A deeply comfortable master bedroom styling with terracotta accents and sophisticated profile light guides.',
    category: 'Bedroom Styling',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800',
    style: 'Contemporary',
    location: 'Ashiana Nagar, Patna',
    size: '450 sq.ft',
    year: '2026'
  },
  {
    id: 'proj-5',
    title: 'Monolithic Obsidian Kitchen',
    description: 'A striking modern kitchen boasting dark quartz countertops, hidden handle shutters, and luxury lighting.',
    category: 'Kitchen Design',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
    style: 'Modern',
    location: 'Patliputra Colony, Patna',
    size: '320 sq.ft',
    year: '2025'
  },
  {
    id: 'proj-6',
    title: 'Co-Work Elevation Space',
    description: 'A sleek, collaborative corporate office utilizing muted sage palettes and custom acoustic ceiling rings.',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    style: 'Contemporary',
    location: 'Exhibition Road, Patna',
    size: '3,500 sq.ft',
    year: '2026'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'review-1',
    name: 'Dr. Sunita Verma',
    role: 'Homeowner, Boring Road',
    review: 'Decor 4 Adore transformed our Patna duplex into a literal masterpiece. Their attention to minor lighting details and the selection of premium gold accents surpassed all our expectations. Timely delivery and highly professional execution!',
    rating: 5,
    date: 'April 2026',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    verified: true
  },
  {
    id: 'review-2',
    name: 'Rajesh Kumar',
    role: 'MD, Sharda Builders',
    review: 'Absolutely brilliant team. They completed our complete office layout planning and modular executive desks on Exhibition Road. The 3D walkthrough renderings they shared beforehand match our built-out reality perfectly.',
    rating: 5,
    date: 'May 2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    verified: true
  },
  {
    id: 'review-3',
    name: 'Ananya Sen',
    role: 'Villa Owner, Kankarbagh',
    review: 'We hired them for our modular kitchen design and living room transformation. The choice of warm beige colors, terracotta accents, and smooth matte finishes is gorgeous. Highly recommended as the best luxury designers in Patna.',
    rating: 4,
    date: 'February 2026',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    verified: true
  },
  {
    id: 'review-4',
    name: 'Amitabh Prasad',
    role: 'Flat Owner, Bailey Road',
    review: 'Our 3BHK was styled meticulously by the Decor 4 Adore designers. They utilized every inch of space creatively. Highly trustable local studio, very transparent with estimates, and incredibly friendly designers!',
    rating: 5,
    date: 'June 2026',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    verified: true
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'step-1',
    stepNumber: '01',
    title: 'In-Depth Consultation',
    description: 'We meet at our Patna studio or your site to understand your taste, lifestyle, checklist, and target budget outline.',
    detailText: 'During this 1-hour session, we outline design aesthetics, review layout possibilities, and study architectural plans to establish a clear creative pathway.'
  },
  {
    id: 'step-2',
    stepNumber: '02',
    title: 'Space & Concept Planning',
    description: 'We craft optimized spatial layouts, initial color cards, and layout boards for your spaces.',
    detailText: 'You receive fully scaled 2D layout drawings that optimize movement flow, functional zones, and visual weight distribution.'
  },
  {
    id: 'step-3',
    stepNumber: '03',
    title: '3D Visualization & Approval',
    description: 'We generate highly detailed, life-like 3D renders so you can visualize every finish, fabric, and fixture.',
    detailText: 'This guarantees complete design alignment before any procurement. You see exactly how light pools, textures contrast, and custom furniture fits.'
  },
  {
    id: 'step-4',
    stepNumber: '04',
    title: 'Seamless Execution',
    description: 'Our skilled craftsmen, carpenters, and painters bring the approved concepts to life with strict quality checks.',
    detailText: 'We handle complete on-site coordination, material quality verification, plumbing details, false ceilings, and bespoke cabinetry installation.'
  },
  {
    id: 'step-5',
    stepNumber: '05',
    title: 'Luxurious Final Handover',
    description: 'We clean, detail, accessorize, and hand over a spectacular, polished space ready for you to live in.',
    detailText: 'The grand reveal! We conduct a thorough final walkthrough with you to ensure every hinge, paint coat, and light bulb is absolute perfection.'
  }
];

export const WHY_CHOOSE_US_ITEMS = [
  {
    title: 'Creative Design Philosophy',
    description: 'We don’t copy trends; we create highly individual spaces customized specifically to your lifestyle, balancing art and architectural sense.',
    icon: 'Sparkles'
  },
  {
    title: 'Strict Timely Delivery',
    description: 'We commit to strict milestone-based timelines. Our streamlined supply chain ensures no unrequested execution delays.',
    icon: 'Calendar'
  },
  {
    title: 'Luxurious Premium Finish',
    description: 'We use premium hardware and materials with precise edge-banding and painting techniques to deliver a seamless, five-star hotel finish.',
    icon: 'Award'
  },
  {
    title: 'Personalized Bespoke Solutions',
    description: 'Every element from custom sofas to profile closets is custom-designed and manufactured in our partner state-of-the-art facilities.',
    icon: 'Sliders'
  },
  {
    title: 'Client-Focused Transparent Flow',
    description: 'No hidden costs or budget surprises. We provide highly transparent estimations, regular photo updates, and absolute peace of mind.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Patna’s Trusted Design Hub',
    description: 'With our physical studio centrally located at Fraser Road, Patna, we have deep local vendor trust and reliable after-sales support.',
    icon: 'MapPin'
  }
];
