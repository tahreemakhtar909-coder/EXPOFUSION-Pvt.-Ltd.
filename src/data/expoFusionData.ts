import portfolioAlpImg from '../assets/images/regenerated_image_1796852022645.jpg';
import portfolioArfinImg from '../assets/images/regenerated_image_1796854866684.jpg';
import portfolioSilkonImg from '../assets/images/regenerated_image_1796854868397.jpg';
import portfolioSchneiderImg from '../assets/images/regenerated_image_1796854870279.jpg';
import portfolioBenqImg from '../assets/images/regenerated_image_1796854872144.jpg';
import portfolioUltratechImg from '../assets/images/regenerated_image_1796854875597.jpg';
import portfolioSupremeImg from '../assets/images/regenerated_image_1796854877169.jpg';
import portfolioOutlookImg from '../assets/images/regenerated_image_1796863591719.jpg';
import portfolioUniqueImg from '../assets/images/regenerated_image_1796864790338.webp';
import portfolioHsbcImg from '../assets/images/regenerated_image_1796864350980.webp';
import serviceStallDesignImg from '../assets/images/service_stall_design_real_1796873925998.jpg';
import serviceStallFabricationImg from '../assets/images/service_stall_fabrication_real_1796873927517.jpg';
import serviceCorporateEventsImg from '../assets/images/service_corporate_events_real_1796873928329.jpg';
import serviceEventManpowerImg from '../assets/images/service_event_manpower_real_1796873928976.jpg';
import serviceCommercialInteriorsImg from '../assets/images/service_commercial_interiors_real_1796873931137.jpg';
import serviceGlobalExhibitionsImg from '../assets/images/service_global_exhibitions_real_1796873930134.jpg';
import eventDealerLaunchImg from '../assets/images/corp_event_delhi_dealer_photo_1796874436252.jpg';
import eventLeadershipSummitImg from '../assets/images/corp_event_bengaluru_panel_photo_1796874437725.jpg';
import eventDubaiForumImg from '../assets/images/corp_event_dubai_summit_photo_1796874439648.jpg';
import eventAwardsGalaImg from '../assets/images/corp_event_mumbai_gala_photo_1796874438709.jpg';

export interface OfficeLocation {
  city: string;
  label: string;
  lines: string[];
}

export interface StatItem {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
}

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  selectOption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  city: string;
  country: string;
  region: 'India' | 'International';
  category: 'Exhibition Stalls' | 'Corporate Events' | 'Branding';
  industry: string;
  sqm: number;
  year: number;
  scope: string;
  image: string;
  imagePosition?: string;
  displayMeta?: string;
  allProjectsOnly?: boolean;
  summary: string;
}

export interface HighlightSlide {
  id: string;
  show: string;
  location: string;
  size: string;
  client: string;
  image: string;
  projectId: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  text: string;
}

export interface DifferentiatorItem {
  num: string;
  title: string;
  text: string;
}

export interface WalkthroughItem {
  id: string;
  title: string;
  event: string;
  location: string;
  specs: string;
  image: string;
  video?: string;
  description: string;
  deliverables: string[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  location: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type WorkshopCategory =
  | 'Mock-Up Assembly'
  | 'Joinery & Millwork'
  | 'Metalwork & Finishing'
  | 'Modular Inventory';

export interface WorkshopPhoto {
  id: string;
  src: string;
  title: string;
  category: WorkshopCategory;
  caption: string;
  featured?: boolean;
}

export const BRAND = {
  name: 'EXPOFUSION',
  legalName: 'EXPOFUSION Pvt. Ltd.',
  email: 'contacts@expofusion.in',
  phone: '+91 93153 53360',
  phoneHref: 'tel:+919315353360',
  phones: [
    { display: '+91 93153 53360', href: 'tel:+919315353360' },
    { display: '+91 72754 84773', href: 'tel:+917275484773' },
    { display: '+91 95993 70754', href: 'tel:+919599370754' },
    { display: '+91 62321 43847', href: 'tel:+916232143847' },
  ],
  whatsapp: '916232143847',
  whatsappDisplay: '+91 62321 43847',
  whatsappTelHref: 'tel:+916232143847',
  instagram: 'https://www.instagram.com/expofusion.in',
  instagramHandle: '@expofusion.in',
  tagline: 'Creating Experiences. Building Extraordinary Spaces.',
  subTagline:
    'Turnkey exhibition stall fabrication, corporate event setups and commercial interior execution across 50+ Indian cities and global markets — designed, built and installed by one in-house team.',
};

export interface WhatsAppTopic {
  id: string;
  label: string;
  message: string;
}

export const WHATSAPP_TOPICS: WhatsAppTopic[] = [
  {
    id: 'general',
    label: 'General Project Enquiry',
    message:
      'Hello EXPOFUSION! I would like to discuss an upcoming exhibition stall, corporate event, or commercial interior project.',
  },
  {
    id: 'stall',
    label: 'Exhibition Stall Design & Build',
    message:
      'Hello EXPOFUSION! I am looking for turnkey exhibition stall design and fabrication. Could your project desk share layout and pricing details?',
  },
  {
    id: 'events',
    label: 'Corporate Events & Conferences',
    message:
      'Hello EXPOFUSION! We are planning a corporate event / conference setup and would like to discuss stage production, LED walls, and execution.',
  },
  {
    id: 'interiors',
    label: 'Commercial Interior Execution',
    message:
      'Hello EXPOFUSION! We are interested in turnkey commercial interior execution for an office, showroom, or experience hub.',
  },
];

export function getWhatsAppUrl(message: string = WHATSAPP_TOPICS[0].message): string {
  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const HERO_SLIDES = [
  {
    src: '/assets/aistudio/IMG-20261210-WA0099_f387cb79.jpg',
    alt: 'Custom IPCA CSICON 2026 medical conference pavilion featuring ornate entrance archway and sculptural display built by EXPOFUSION',
    caption: 'IPCA · CSICON 2026 78th Annual Conference Pavilion & Entrance Arch',
  },
  {
    src: '/assets/aistudio/IMG-20261210-WA0111_7744ad90.jpg',
    alt: 'Custom arched white-and-orange exhibition pavilion for Extramarks featuring sculpted overhead 3D signage, interactive smart display bays, and Pencil AI experience zone built by EXPOFUSION',
    caption: 'Extramarks · Custom Arched EdTech & Interactive Experience Pavilion',
  },
  {
    src: '/assets/aistudio/IMG-20261210-WA0043_2823da2e.jpg',
    alt: 'Red and white heavy machinery corner exhibition stand built for Aries India Earthmovers Private Limited',
    caption: 'Aries India Earthmovers · Heavy Machinery Corner Exhibition Build',
  },
  {
    src: '/assets/aistudio/IMG-20261210-WA0071_c96ebfdf.jpg',
    alt: 'Custom illuminated OSG precision tooling and automotive solutions exhibition pavilion featuring 3D backlit signage, LED video wall, and blue perimeter floor lighting built by EXPOFUSION',
    caption: 'OSG · Precision Tooling & Automotive Solutions Illuminated Pavilion',
  },
];

export const STATS: StatItem[] = [
  { value: 480, suffix: '+', label: 'Projects Delivered' },
  { value: 50, suffix: '+', label: 'Cities Across India' },
  { value: 14, suffix: '', label: 'Countries Executed' },
  { value: 1.2, suffix: 'M', decimals: 1, label: 'Sq Ft Fabricated' },
];

export const CLIENT_BRANDS: { name: string; sector: string }[] = [
  { name: 'ROBUS INDIA', sector: 'Post Printing Machinery' },
  { name: 'SUPERTECH MACHINERY', sector: 'Industrial Machinery' },
  { name: 'MENZEL ENGINEERING', sector: 'Engineering' },
  { name: 'PHARMAFFILIATE', sector: 'Pharmaceutical Services' },
  { name: 'CIPLA', sector: 'Pharmaceuticals' },
  { name: 'LUPIN', sector: 'Pharmaceuticals' },
  { name: 'IPCA', sector: 'Pharmaceuticals' },
  { name: 'KESAR DRUGS PVT LTD', sector: 'Pharmaceuticals' },
  { name: 'MILTON', sector: 'Home & Lifestyle' },
  { name: 'SUPREME', sector: 'Manufacturing' },
  { name: 'ULTRATECH CEMENT', sector: 'Cement & Building Materials' },
  { name: 'BKT TYRE', sector: 'Tyres & Automotive' },
  { name: 'JK TYRE', sector: 'Tyres & Automotive' },
  { name: 'HAIER', sector: 'Home Appliances' },
  { name: 'LLOYD', sector: 'Consumer Electronics' },
  { name: 'EPSON', sector: 'Printing & Imaging' },
  { name: 'ZEE BHARAT', sector: 'Healthcare & Pharma' },
  { name: 'BINACO TEXTILE', sector: 'Textiles' },
  { name: 'OPERA CLOTHING', sector: 'Fashion & Apparel' },
  { name: 'RAIVENS', sector: 'Security & Electronics' },
];

export const EXECUTION_CITIES: string[] = [
  'Mumbai',
  'New Delhi',
  'Bengaluru',
  'Hyderabad',
  'Dubai',
  'Chennai',
  'Kolkata',
  'Greater Noida',
  'Noida',
  'Navi Mumbai',
  'Gurugram',
  'Pune',
  'Ahmedabad',
  'Gandhinagar',
  'Coimbatore',
  'Indore',
  'Jaipur',
  'Kochi',
  'Goa',
  'Raipur',
];

export const OFFICES: OfficeLocation[] = [
  {
    city: 'Mumbai',
    label: 'Registered Office',
    lines: ['Unit 1204, One BKC, Bandra Kurla Complex', 'Mumbai 400051, India'],
  },
  {
    city: 'Delhi NCR',
    label: 'Fabrication Workshop',
    lines: ['Plot 44, Sector 63, Phase II', 'Noida 201301, India'],
  },
  {
    city: 'Dubai',
    label: 'International Desk',
    lines: ['Office 806, Bay Square, Business Bay', 'Dubai, United Arab Emirates'],
  },
  {
    city: 'Bengaluru',
    label: 'South India Studio',
    lines: ['Level 5, Prestige Trade Tower, Palace Road', 'Bengaluru 560001, India'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'exhibition-stall-design',
    num: '01',
    title: 'Exhibition Stall Design & 3D Visualization',
    shortTitle: 'Stall Design & 3D',
    description:
      'Our spatial architects translate your brand brief into detailed CAD floorplans, tactile wood and fabric material boards, and photo-real 3D booth visualizations engineered around organiser rules and visitor flow.',
    deliverables: [
      '2D CAD floorplans & organiser rigging feasibility checks',
      'Photo-real 3D renders & lighting layout studies',
      'Curated laminate, fabric & finish material boards',
    ],
    image: serviceStallDesignImg,
    imageAlt:
      'Exhibition architects reviewing 2D booth floorplans, 3D stall renders on dual monitors, and tactile timber and textile material swatches in the design studio',
    selectOption: 'Exhibition Stall Design',
  },
  {
    id: 'exhibition-stall-fabrication',
    num: '02',
    title: 'Exhibition Stall Fabrication & Construction',
    shortTitle: 'Stall Fabrication',
    description:
      'Precision structural assembly inside our 42,000 sq ft in-house workshops — combining custom carpentry, CNC-cut fascia panels, and modular aluminum truss systems built, dry-fitted, and installed by our own crew.',
    deliverables: [
      'Custom wooden joinery & aluminum truss structures',
      'In-house CNC routing, metalwork, paint & print',
      'Pre-dispatch workshop dry-fit & on-site dismantling',
    ],
    image: serviceStallFabricationImg,
    imageAlt:
      'Skilled workshop technicians assembling an aluminum truss and plywood exhibition platform structure inside a bright fabrication bay',
    selectOption: 'Exhibition Stall Fabrication',
  },
  {
    id: 'corporate-events',
    num: '03',
    title: 'Corporate Events & Conferences',
    shortTitle: 'Corporate Events',
    description:
      'Full-scale production for annual leadership summits, keynote conventions, and town halls — pairing custom stage platforms, panoramic LED walls, overhead truss lighting, and line-array audio under one show director.',
    deliverables: [
      'Custom keynote stages & panoramic LED backdrops',
      'Overhead truss lighting & concert-grade auditorium audio',
      'Live show calling, multi-cam switching & delegate seating',
    ],
    image: serviceCorporateEventsImg,
    imageAlt:
      'Keynote speaker presenting on a wide illuminated conference stage with a panoramic LED backdrop, overhead lighting truss, and full corporate audience',
    selectOption: 'Corporate Events & Conferences',
  },
  {
    id: 'event-manpower',
    num: '04',
    title: 'On-Demand Event Manpower',
    shortTitle: 'Event Manpower',
    description:
      'Trained, uniformed exhibition hostesses, visitor check-in coordinators, and multilingual brand ambassadors equipped for digital badge scanning, VIP hospitality, and high-volume trade floor lead capture.',
    deliverables: [
      'Uniformed registration & digital badge check-in desks',
      'Multilingual booth hostesses & product demonstrators',
      'Dedicated floor supervisors & show-day coordinators',
    ],
    image: serviceEventManpowerImg,
    imageAlt:
      'Uniformed exhibition coordinators and hostesses in navy blazers assisting trade show delegates at a digital visitor check-in and badge printing desk',
    selectOption: 'On-Demand Event Manpower',
  },
  {
    id: 'commercial-interiors',
    num: '05',
    title: 'Commercial Interior Execution',
    shortTitle: 'Commercial Interiors',
    description:
      'Turnkey build-outs for contemporary corporate offices, sunlit reception lobbies, glass-partitioned boardrooms, and client experience hubs — executing custom timber slat walls, stone joinery, MEP, and lighting on a single contract.',
    deliverables: [
      'Corporate reception lobbies & executive boardrooms',
      'Bespoke timber millwork, stone counters & glass partitions',
      'Integrated lighting, acoustic finishes & single-POC handover',
    ],
    image: serviceCommercialInteriorsImg,
    imageAlt:
      'Sunlit contemporary corporate office reception featuring warm oak slat wall paneling, white marble counter, terrazzo flooring, and glass-walled executive boardroom',
    selectOption: 'Commercial Interior Execution',
  },
  {
    id: 'global-turnkey-solutions',
    num: '06',
    title: 'Complete Global Exhibition Solutions',
    shortTitle: 'Global Turnkey Delivery',
    description:
      'End-to-end international pavilion delivery across major global trade fairs — from custom double-deck meeting lounges and suspended hall rigging to local compliance, customs clearance, and show-week support.',
    deliverables: [
      'Double-deck pavilions & suspended truss lighting rigs',
      'Venue fire-code approvals, freight & customs management',
      'On-ground vetted partners & 24/7 show-week project desk',
    ],
    image: serviceGlobalExhibitionsImg,
    imageAlt:
      'Custom two-storey white and timber corporate exhibition pavilion with upper-level glass meeting lounge and overhead truss lighting inside a busy international trade hall',
    selectOption: 'Complete Exhibition Solution',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p-hsbc',
    title: 'HSBC — Architectural Brand Pavilion',
    client: 'HSBC',
    city: 'Dubai',
    country: 'UAE',
    region: 'International',
    category: 'Exhibition Stalls',
    industry: 'Banking & Finance',
    sqm: 48,
    year: 2026,
    scope: 'Cantilevered truss beam, graphic print walls, hospitality lounge',
    image: portfolioHsbcImg,
    allProjectsOnly: true,
    summary:
      'Striking red-and-white diagonal architectural pavilion crowned by a cantilevered 3D HSBC signage beam, backlit vertical display walls, private B2B lounge seating, and perimeter platform illumination.',
  },
  {
    id: 'p-unique',
    title: 'Unique Xtra Tuff Vices — Illuminated Corner Pavilion',
    client: 'Unique Xtra Tuff Vices',
    city: 'Dubai',
    country: 'UAE',
    region: 'International',
    category: 'Exhibition Stalls',
    industry: 'Industrial Tooling',
    sqm: 36,
    year: 2026,
    scope: 'Rounded illuminated fascia, LED product boards, glass counters',
    image: portfolioUniqueImg,
    allProjectsOnly: true,
    summary:
      'Crisp white-and-blue open corner booth featuring curved edge-lit fascia branding, blue beam pergola accents with hanging foliage, illuminated product matrix walls, and underlit display counters.',
  },
  {
    id: 'p-ipca',
    title: 'IPCA — CSICON 2026 Conference Pavilion',
    client: 'IPCA Laboratories',
    city: 'Mumbai',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Pharmaceuticals',
    sqm: 54,
    year: 2026,
    scope: 'Architectural archway, hexagonal graphic wall, sculptural display',
    image: '/assets/aistudio/IMG-20261210-WA0099_f387cb79.jpg',
    allProjectsOnly: true,
    summary:
      'Ornate illuminated entrance archway with dual temple-inspired pillars, backlit hexagonal committee branding wall, and custom sculptural medical centerpiece built for CSICON 2026.',
  },
  {
    id: 'p-extramarks',
    title: 'Extramarks — Arched EdTech & Interactive Experience Pavilion',
    client: 'Extramarks Education',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'EdTech & Education',
    sqm: 48,
    year: 2025,
    scope: 'Sculpted triple-arch structure, 3D fascia signage, interactive demo bays',
    image: '/assets/aistudio/IMG-20261210-WA0111_7744ad90.jpg',
    imagePosition: 'object-[50%_45%]',
    allProjectsOnly: true,
    summary:
      'Signature orange-and-white triple-arch EdTech pavilion featuring a cantilevered sculpted 3D Extramarks header, dedicated Pencil AI showcase podium, wall-mounted smart display zones, and a custom curved reception counter.',
  },
  {
    id: 'p-aries',
    title: 'Aries India Earthmovers — Heavy Machinery Corner Booth',
    client: 'Aries India Earthmovers Pvt. Ltd.',
    city: 'Greater Noida',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Heavy Machinery',
    sqm: 36,
    year: 2025,
    scope: 'Structural steel & wood fascia, heavy component plinths, branding',
    image: '/assets/aistudio/IMG-20261210-WA0043_2823da2e.jpg',
    allProjectsOnly: true,
    summary:
      'Crimson-and-white corner machinery showcase engineered with reinforced product plinths, backlit grader technical specification boards, and dual-side illuminated fascia signage.',
  },
  {
    id: 'p-alp',
    title: 'ALP Aeroflex — Hexagonal Tower Island Pavilion',
    client: 'ALP Aeroflex',
    city: 'Mumbai',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Industrial Manufacturing',
    sqm: 54,
    year: 2025,
    scope: 'Twin hexagonal modular towers, high-gloss deck, lounge seating',
    image: portfolioAlpImg,
    imagePosition: 'object-[50%_20%]',
    allProjectsOnly: true,
    summary:
      'Full-island showcase anchored by two architectural hexagonal product & landmark display towers, a glossy red floor deck, and a brick-textured central hospitality bar.',
  },
  {
    id: 'p-osg-automotive',
    title: 'OSG — Precision Tooling & Automotive Solutions Pavilion',
    client: 'OSG India',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Precision Tooling & Automotive',
    sqm: 64,
    year: 2025,
    scope: 'Illuminated 3D fascia signage, LED video wall, underlit deck & demo counters',
    image: '/assets/aistudio/IMG-20261210-WA0071_c96ebfdf.jpg',
    imagePosition: 'object-[50%_45%]',
    allProjectsOnly: true,
    summary:
      'Open-corner white-and-blue engineering pavilion featuring illuminated 3D OSG roof signage, a full-bleed LED display wall, blue perimeter floor lighting, curved reception desk, and live tooling demonstration counters.',
  },
  {
    id: 'p10',
    title: 'OUTLOOK INDIA (EDANA) — Conference & Stage Production',
    client: 'EDANA · OUTLOOK INDIA',
    city: 'Mumbai',
    country: 'India',
    region: 'India',
    category: 'Corporate Events',
    industry: 'Corporate Conference',
    sqm: 220,
    year: 2025,
    scope: 'Main stage backdrop, twin LED screens, audio & seating',
    image: portfolioOutlookImg,
    summary:
      'Executive ballroom conference setup featuring a seamless wide-format printed main stage backdrop, dual high-brightness side LED projection walls, podium and panel staging, and full delegate banquet coordination.',
  },
  {
    id: 'p-ev-dealer',
    title: 'Haier India — Annual Dealer Convention & Keynote',
    client: 'Haier India',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Corporate Events',
    industry: 'Consumer Appliances',
    sqm: 350,
    year: 2026,
    scope: 'Tri-panel panoramic LED wall, full-span truss rigging, stage & banquet AV',
    image: eventDealerLaunchImg,
    summary:
      'Grand five-star hotel ballroom dealer convention featuring a three-bay wide-format LED backdrop, full-width overhead aluminum lighting truss, custom keynote podium staging, and round-table delegate coordination.',
  },
  {
    id: 'p-ev-summit',
    title: 'Cipla Leadership Summit — Executive Panel & Conclave',
    client: 'Cipla',
    city: 'Bengaluru',
    country: 'India',
    region: 'India',
    category: 'Corporate Events',
    industry: 'Pharmaceuticals & Healthcare',
    sqm: 180,
    year: 2025,
    scope: 'Custom stage riser, architectural panel backdrop, twin side screens & audio',
    image: eventLeadershipSummitImg,
    summary:
      'Executive leadership panel setup featuring a carpeted stage riser with white leather fireside seating, clean geometric navy-and-white backdrop framing, twin high-brightness presentation screens, and live conference sound.',
  },
  {
    id: 'p-ev-dubai',
    title: 'BKT International — Global Partner Forum',
    client: 'BKT International',
    city: 'Dubai',
    country: 'UAE',
    region: 'International',
    category: 'Corporate Events',
    industry: 'Automotive & Industrial',
    sqm: 200,
    year: 2026,
    scope: 'Stepped illuminated stage wings, central LED wall, truss lighting & classroom setup',
    image: eventDubaiForumImg,
    summary:
      'International partner summit hosted in Dubai, combining tiered edge-lit white scenic stage wings, a central high-resolution LED video wall, overhead spotlight rigging, and classroom-style executive seating.',
  },
  {
    id: 'p-ev-gala',
    title: 'UltraTech Cement — Annual Excellence Awards & Gala Night',
    client: 'UltraTech Cement',
    city: 'Mumbai',
    country: 'India',
    region: 'India',
    category: 'Corporate Events',
    industry: 'Corporate Gala & Awards',
    sqm: 250,
    year: 2025,
    scope: 'Awards stage & LED wall, vertical truss lighting towers, sound & banquet staging',
    image: eventAwardsGalaImg,
    summary:
      'Grand Mumbai ballroom awards evening featuring a wide elevated stage framed by black truss lighting towers, warm gold-and-navy LED backdrop visuals, concert-grade audio, and full formal banquet coordination.',
  },
  {
    id: 'p1',
    title: 'Arfin India Limited — Fluted Corner Pavilion',
    client: 'Arfin India Limited',
    city: 'Mumbai',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Metals & Manufacturing',
    sqm: 36,
    year: 2025,
    scope: '3D design, custom fabrication, lighting, site execution',
    image: portfolioArfinImg,
    summary:
      'Custom architectural corner pavilion featuring fluted charcoal cladding with warm perimeter halo lighting, backlit technical walls, illuminated triangular display shelving, and an angled reception desk.',
  },
  {
    id: 'p5',
    title: 'Silkon Group — Curvilinear Textile & Yarn Pavilion',
    client: 'Silkon Group',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Textiles & Apparel',
    sqm: 48,
    year: 2025,
    scope: 'Turnkey fabrication, backlit showcase walls, lounge fit-out',
    image: portfolioSilkonImg,
    summary:
      'Curvilinear illuminated header fascia with subtle blue halo trim, arched backlit yarn-spool showcase niche, digital vertical brand display, and an open textile gallery with central visitor lounge.',
  },
  {
    id: 'p2',
    title: 'Schneider Electric — Advancing Energy Tech Booth',
    client: 'Schneider Electric',
    city: 'Bengaluru',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Energy & Automation',
    sqm: 36,
    year: 2025,
    scope: 'Design, fabrication, LED lighting, live PLC/HMI demo setup',
    image: portfolioSchneiderImg,
    summary:
      'Three-bay architectural booth anchored by a green-lit circular focal ring, illuminated vertical light fins, live robotics & PLC demonstration stations, and perimeter LED-edged flooring.',
  },
  {
    id: 'p4',
    title: 'BenQ Education — Interactive Display Pavilion',
    client: 'BenQ',
    city: 'Greater Noida',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Technology',
    sqm: 48,
    year: 2025,
    scope: 'Fabrication, backlit print walls, interactive AV integration',
    image: portfolioBenqImg,
    summary:
      'Teal-and-white open portal pavilion integrating backlit hardware specification walls, large-format interactive display bays, and a spacious visitor briefing zone.',
  },
  {
    id: 'p7',
    title: 'UltraTech Cement — Building & Sustainability Pavilion',
    client: 'UltraTech Cement',
    city: 'Mumbai',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Cement & Building Materials',
    sqm: 27,
    year: 2025,
    scope: 'Turnkey fabrication, illuminated pillars, graphic print',
    image: portfolioUltratechImg,
    summary:
      'Full-span black structural pavilion featuring twin illuminated vertical product pillars for Tilefixo and Enviroplus, a central sustainability wall, and a custom angled reception counter.',
  },
  {
    id: 'p8',
    title: 'Supreme Furniture — Colonnade Corner Showcase',
    client: 'Supreme Furniture',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Manufacturing & Furniture',
    sqm: 36,
    year: 2025,
    scope: 'Design, custom carpentry, product shelving, underlit deck',
    image: portfolioSupremeImg,
    summary:
      'Wood-accented white colonnade corner pavilion with a raised underlit red deck, backlit cantilevered wall displays, dual-level product staging, and hanging greenery.',
  },
  {
    id: 'b-p20-universal',
    title: 'G20 | P20 India 2023 — Universal Development Pole Banner',
    client: 'G20 · P20 Bharat 2023',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Branding',
    industry: 'Government & Summit Branding',
    sqm: 0,
    year: 2023,
    scope: 'Pole banner printing, weather-resistant flex mounting, outdoor installation',
    image: '/assets/aistudio/09_Making_Benefits_of_Development_f9774feb.jpg',
    imagePosition: 'object-[50%_20%]',
    displayMeta: 'Outdoor Pole Banner',
    summary:
      'Daylight avenue pole banner produced for G20 | P20 Bharat 2023 featuring the "Making Benefits of Development Universal and All-Inclusive" campaign along a tree-lined corridor in New Delhi.',
  },
  {
    id: 'b-p20-one-sun-taj',
    title: 'G20 | P20 India 2023 — One Sun, One World Hoarding (Taj Mansingh)',
    client: 'G20 · P20 Bharat 2023',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Branding',
    industry: 'Government & Summit Branding',
    sqm: 0,
    year: 2023,
    scope: 'Large-format roadside hoarding fabrication, structural framing, night installation',
    image: '/assets/aistudio/06_One_Sun_One_World_B_0a3bb69a.jpg',
    imagePosition: 'object-[50%_26%]',
    displayMeta: 'Roadside Hoarding',
    summary:
      'High-visibility G20 | P20 Bharat 2023 roadside hoarding displaying "One Sun, One World, One Grid for a Better Future" outside Taj Mahal Hotel on Man Singh Road, New Delhi.',
  },
  {
    id: 'b-g20-global-south-b',
    title: 'G20 India 2023 — Giving Voice to the Global South Banner',
    client: 'G20 Bharat 2023',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Branding',
    industry: 'Government & Summit Branding',
    sqm: 0,
    year: 2023,
    scope: 'Double-sided pole kiosk graphic, night-time avenue rigging, site audit',
    image: '/assets/aistudio/04_Giving_Voice_Global_South_B_4eb87276.jpg',
    imagePosition: 'object-[50%_20%]',
    displayMeta: 'Outdoor Pole Banner',
    summary:
      'Illuminated street-pole branding panel installed near Jor Bagh Metro Station, New Delhi for the G20 Bharat 2023 summit carrying the "Giving Voice to the Global South" message.',
  },
  {
    id: 'b-g20-inclusive',
    title: 'G20 India 2023 — Inclusive & Action-Oriented Banner',
    client: 'G20 Bharat 2023',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Branding',
    industry: 'Government & Summit Branding',
    sqm: 0,
    year: 2023,
    scope: 'Vertical pole branding print, clamped street mounting, verification',
    image: '/assets/aistudio/03_Inclusive_Ambitious_Decisive_ebfb75f8.jpg',
    imagePosition: 'object-[50%_10%]',
    displayMeta: 'Outdoor Pole Banner',
    summary:
      'Vertical boulevard pole banner installed at BK Dutt Colony, New Delhi showcasing the "Inclusive, Ambitious, Decisive and Action-Oriented" G20 Bharat 2023 visual identity.',
  },
  {
    id: 'b-g20-resources',
    title: 'G20 India 2023 — Resources & Representation Banner',
    client: 'G20 Bharat 2023',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Branding',
    industry: 'Government & Summit Branding',
    sqm: 0,
    year: 2023,
    scope: 'High-contrast flex printing, median pole installation, quality inspection',
    image: '/assets/aistudio/02_Resources_and_Representation_1792ac41.jpg',
    imagePosition: 'object-[50%_22%]',
    displayMeta: 'Outdoor Pole Banner',
    summary:
      'Central-median pole banner fabricated and deployed near Jor Bagh Metro Station, New Delhi for G20 Bharat 2023 highlighting "Resources and Representation for all!".',
  },
  {
    id: 'b-p20-working-together',
    title: 'G20 | P20 India 2023 — Working Together Hoarding',
    client: 'G20 · P20 Bharat 2023',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Branding',
    industry: 'Government & Summit Branding',
    sqm: 0,
    year: 2023,
    scope: 'Wide-format vinyl print, roadside board installation, night QA check',
    image: '/assets/aistudio/08_Working_Together_0ec10647.jpg',
    imagePosition: 'object-[50%_24%]',
    displayMeta: 'Roadside Hoarding',
    summary:
      'Wide-format P20 parliamentary summit hoarding placed along Prithviraj Road, New Delhi featuring the "Working Together for a Better and Prosperous Planet" creative.',
  },
  {
    id: 'b-p20-life-a',
    title: 'G20 | P20 India 2023 — Encouraging LiFE Hoarding (Prithviraj Rd)',
    client: 'G20 · P20 Bharat 2023',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Branding',
    industry: 'Government & Summit Branding',
    sqm: 0,
    year: 2023,
    scope: 'Large-format roadside branding panel, illuminated placement, site handover',
    image: '/assets/aistudio/07_Encouraging_LiFE_A_83cf0352.jpg',
    imagePosition: 'object-[50%_24%]',
    displayMeta: 'Roadside Hoarding',
    summary:
      'Summit awareness hoarding installed at 15 Prithviraj Road, New Delhi promoting "Encouraging LiFE: Lifestyle for the Environment" for G20 | P20 Bharat 2023.',
  },
  {
    id: 'b-p20-one-sun-a',
    title: 'G20 | P20 India 2023 — One Sun, One World Hoarding (Rabindra Nagar)',
    client: 'G20 · P20 Bharat 2023',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Branding',
    industry: 'Government & Summit Branding',
    sqm: 0,
    year: 2023,
    scope: 'Large-format print production, structural mounting, field verification',
    image: '/assets/aistudio/05_One_Sun_One_World_A_8159d836.jpg',
    imagePosition: 'object-[50%_24%]',
    displayMeta: 'Roadside Hoarding',
    summary:
      'G20 | P20 Bharat 2023 roadside display mounted near Jammu & Kashmir House on Prithviraj Road, Rabindra Nagar, New Delhi.',
  },
  {
    id: 'b-p20-life-b',
    title: 'G20 | P20 India 2023 — Encouraging LiFE Hoarding (Aurangzeb Rd)',
    client: 'G20 · P20 Bharat 2023',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Branding',
    industry: 'Government & Summit Branding',
    sqm: 0,
    year: 2023,
    scope: 'Wide-format banner printing, roadside frame mounting, route deployment',
    image: '/assets/aistudio/10_Encouraging_LiFE_B_55bd836d.jpg',
    imagePosition: 'object-[50%_24%]',
    displayMeta: 'Roadside Hoarding',
    summary:
      'Night-time roadside hoarding executed at 1 Prithviraj Road, New Delhi as part of the G20 | P20 Bharat 2023 "Encouraging LiFE" city-branding rollout.',
  },
  {
    id: 'b-g20-global-south-a',
    title: 'G20 India 2023 — Global South Corridor Banner (Night View)',
    client: 'G20 Bharat 2023',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Branding',
    industry: 'Government & Summit Branding',
    sqm: 0,
    year: 2023,
    scope: 'Street-pole banner installation, corridor branding, overnight QA audit',
    image: '/assets/aistudio/01_Giving_Voice_Global_South_A_2d87db12.jpg',
    imagePosition: 'object-[50%_18%]',
    displayMeta: 'Outdoor Pole Banner',
    summary:
      'Close-range corridor installation view of the G20 Bharat 2023 "Giving Voice to the Global South" pole banner along the Jor Bagh approach route in New Delhi.',
  },
];

export const HIGHLIGHT_EXTRA_PROJECTS: ProjectItem[] = [
  {
    id: 'h-skf',
    title: 'SKF India — 100 Years Dual-Corner Industrial Pavilion',
    client: 'SKF India',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Bearings & Industrial Engineering',
    sqm: 48,
    year: 2025,
    scope: '3D illuminated signage, blue-white fascia, digital condition-monitoring bay',
    image: '/assets/aistudio/IMG-20261210-WA0051_9790a439.jpg',
    summary:
      'Dual-corner architectural industrial pavilion built for SKF featuring raised 3D backlit logos, blue LED trim fascia, glass reception desk, and dedicated condition-monitoring technical consultation bays.',
  },
  {
    id: 'h-copeland',
    title: 'Copeland · Emerson — Curved Double-Deck HVAC Pavilion',
    client: 'Copeland · Emerson',
    city: 'Greater Noida',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Climate & HVAC Engineering',
    sqm: 96,
    year: 2025,
    scope: 'Curved double-deck structural build, glass mezzanine, recessed LED fascia',
    image: '/assets/aistudio/IMG_cfdab28c-1969-4fbc-8ab2-063458f0f916_9d4850f4.jpg',
    summary:
      'Monumental double-height rounded corner pavilion built for Copeland and Emerson featuring an upper-deck glass VIP lounge, suspended panoramic LED screen, heavy equipment plinths, and an illuminated curved island counter.',
  },
  {
    id: 'h-milton',
    title: 'Milton · Treo — Timber Pergola Lifestyle Showcase',
    client: 'Milton · Treo',
    city: 'New Delhi',
    country: 'India',
    region: 'India',
    category: 'Exhibition Stalls',
    industry: 'Consumer Houseware & Kitchen',
    sqm: 54,
    year: 2025,
    scope: 'Architectural wood cladding, backlit display bays, multi-screen AV',
    image: '/assets/aistudio/IMG-20261210-WA0062_06ad546e.jpg',
    summary:
      'Multi-bay consumer retail showcase for Milton and Treo uniting warm natural oak paneling, backlit crimson 3D logo headers, glowing lifestyle lightboxes, and terraced product display shelving.',
  },
];

export const HIGHLIGHTS: HighlightSlide[] = [
  {
    id: 'h1',
    show: 'DIDAC India',
    location: 'Bengaluru, India',
    size: '36 SQM Edge-Lit Pavilion',
    client: 'Schneider Electric',
    image: '/assets/aistudio/IMG-20261210-WA0020_7bd0711a.jpg',
    projectId: 'p2',
  },
  {
    id: 'h2',
    show: 'Paper & Industrial Expo',
    location: 'New Delhi, India',
    size: '48 SQM Corner Pavilion',
    client: 'SKF India',
    image: '/assets/aistudio/IMG-20261210-WA0051_9790a439.jpg',
    projectId: 'h-skf',
  },
  {
    id: 'h3',
    show: 'ACREX India',
    location: 'Greater Noida, India',
    size: '96 SQM Double-Deck',
    client: 'Copeland · Emerson',
    image: '/assets/aistudio/IMG_cfdab28c-1969-4fbc-8ab2-063458f0f916_9d4850f4.jpg',
    projectId: 'h-copeland',
  },
  {
    id: 'h4',
    show: 'Global Banking Expo',
    location: 'Dubai, UAE',
    size: '48 SQM Island Pavilion',
    client: 'HSBC',
    image: '/assets/aistudio/Intl-booth_f9977c62.webp',
    projectId: 'p-hsbc',
  },
  {
    id: 'h5',
    show: 'Infrastructure Summit',
    location: 'Mumbai, India',
    size: '27 SQM Structural Build',
    client: 'UltraTech Cement',
    image: '/assets/aistudio/IMG-20261210-WA0108_d8605984.jpg',
    projectId: 'p7',
  },
  {
    id: 'h6',
    show: 'Gifts & Home Expo',
    location: 'New Delhi, India',
    size: '54 SQM Timber Island',
    client: 'Milton · Treo',
    image: '/assets/aistudio/IMG-20261210-WA0062_06ad546e.jpg',
    projectId: 'h-milton',
  },
];

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    num: '01',
    title: '100% In-House Production',
    text: 'Our 42,000 sq ft Noida and Mumbai workshops run CNC routing, carpentry, metal fabrication, spray-paint booths, and large-format print under one roof — no third-party surprises or hidden mark-ups.',
  },
  {
    num: '02',
    title: 'Pan-India & Global Network',
    text: 'Dedicated crews and vetted production partners in 50+ Indian cities and global markets, ensuring a Frankfurt or Dubai handover feels as seamless as a Delhi or Mumbai build.',
  },
  {
    num: '03',
    title: 'On-Time Handover Guarantee',
    text: 'Locked build schedules with staged quality checks and daily photo logs to your inbox. If we miss a committed handover window, the onsite crew cost is on us.',
  },
  {
    num: '04',
    title: 'One Dedicated Project Manager',
    text: 'A single accountable owner from first architectural sketch to post-show dismantle — reachable on WhatsApp, present on site, and fluent in your timezone.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Brief & Feasibility',
    text: 'We read the organiser manual before we sketch. Dimensions, height limits, rigging points, fire codes, and customs timelines are mapped within the first 48 hours.',
  },
  {
    num: '02',
    title: 'Concept & 3D Design',
    text: 'Photo-real 3D walkthroughs with tactile material boards, lighting studies, and a transparent line-item BOQ — approved before a single panel is cut.',
  },
  {
    num: '03',
    title: 'In-House Production',
    text: 'Fabricated inside our Noida and Mumbai workshops with staged quality inspections. Client sign-off photos at frame, skin, and finish stages prior to dispatch.',
  },
  {
    num: '04',
    title: 'On-Site Execution',
    text: 'Our crew, our tools, our site supervisor. Overnight build windows met cleanly with daily visual progress reports straight to your project team.',
  },
  {
    num: '05',
    title: 'Show Support & Dismantling',
    text: 'Standby technical technicians throughout show days, followed by clean dismantling, reusable module recovery, and venue handback on schedule.',
  },
];

export const WALKTHROUGHS: WalkthroughItem[] = [
  {
    id: 'w1',
    title: 'RAIVENS Robotics Open Corner Pavilion',
    event: 'Automation & Robotics Expo',
    location: 'India Trade Hall',
    specs: 'Blue LED Fascia · Autonomous Bot Arena',
    image: '/images/expofusion/realStand1.jpg',
    video: '/assets/aistudio/VID-20261210-WA0096_3aa101d4.mp4',
    description:
      'Custom three-side open corner pavilion built for RAIVENS featuring perimeter blue LED edge lighting, recessed product lightboxes, and open-floor navigation lanes for live autonomous robot demonstrations.',
    deliverables: ['Custom Fascia Fabrication', 'LED Edge Illumination', 'Live Demo Floor Integration'],
  },
  {
    id: 'w2',
    title: 'AOS Products Sculpted Rotunda & Canopy Stand',
    event: 'Botanical & Essentials Showcase',
    location: 'Booth 3.F17 · India',
    specs: 'Sculpted Arch Canopy · Neon-Green Base Platform',
    image: '/images/expofusion/heroStall2.png',
    video: '/assets/aistudio/VID-20261210-WA0142_3acad7f1.mp4',
    description:
      'Architecturally curved overhead canopy, vertical slatted rotunda with 360-degree digital screen column, sculpted illuminated swirl side-feature, and CNC jaali accent panels for AOS Products Private Limited.',
    deliverables: ['Curved CNC Joinery', 'Rotunda Digital Column', 'Backlit Product Vitrine'],
  },
  {
    id: 'w3',
    title: 'Pharmaffiliates Illuminated Corner CRO Pavilion',
    event: 'CPHI Pharma Showcase',
    location: 'Booth 2D37 · India',
    specs: 'Hexagonal Backlit Wall · Illuminated Reception Desk',
    image: '/images/expofusion/realStand3.jpg',
    video: '/assets/aistudio/VID-20261210-WA0113_22c77a21.mp4',
    description:
      'High-visibility corner pharma pavilion for Pharmaffiliates featuring overhead cyan truss-integrated branding, illuminated hexagonal crescent backdrop, backlit graphics walls, and multiple buyer meeting zones.',
    deliverables: ['Overhead Fascia & Rigging', 'Custom Cutout Brand Wall', 'Hospitality Seating & Counter'],
  },
  {
    id: 'w4',
    title: 'IPCA — CSICON 2026 Architectural Medical Pavilion',
    event: 'CSICON 2026 Congress',
    location: 'Conference Exhibition Hall',
    specs: 'Walk-Through Heritage Gallery · Espresso Lounge',
    image: '/images/expofusion/realHall2.jpg',
    video: '/assets/aistudio/VID-20261210-WA0009_8bcf7cbb.mp4',
    description:
      'Immersive walk-through congress pavilion fabricated for IPCA at CSICON 2026, complete with arched sandstone gateway, Wall of Honour gallery, India State Chapters map, backlit medical panels, and private discussion lounge.',
    deliverables: ['Walk-Through Interior Architecture', 'Backlit Heritage Panels', 'VIP Lounge & Espresso Bar'],
  },
  {
    id: 'w5',
    title: 'Fine Paper Source 8-Bay Backlit Showcase Wall',
    event: 'Paper & Packaging Trade Expo',
    location: 'India Exhibition Centre',
    specs: 'Floor-to-Ceiling Lightboxes · Corner Fit-Out',
    image: '/images/expofusion/heroStage.png',
    video: '/assets/aistudio/VID-20261210-WA0143_5ec73eb6.mp4',
    description:
      'High-impact modular corner exhibition wall system engineered for Fine Paper Source Pvt. Ltd., pairing seamless floor-to-ceiling backlit SEG graphic bays with reception counter joinery and crisp specification displays.',
    deliverables: ['Seamless Backlit Lightboxes', 'Large-Format SEG Graphics', 'Reception Counter & Lighting'],
  },
  {
    id: 'w6',
    title: 'Laxmi Wire Industries Modular Corner Stand',
    event: 'Industrial Wire & Packaging Expo',
    location: 'Greater Noida, India',
    specs: 'Branded Reception Counter · Full Wall Graphic Panels',
    image: '/images/expofusion/realHall2.jpg',
    video: '/assets/aistudio/VID-20261210-WA0144_c10cd73c.mp4',
    description:
      'Clean modular corner stand fit-out for Shree Laxmi Wire Industries featuring a custom-branded front reception desk, full-height seamless corporate graphic panels, and overhead exhibition track spotlighting.',
    deliverables: ['Custom Branded Reception Desk', 'Full-Height Wall Graphics', 'Track Lighting & Carpet Fit-Out'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'We handed EXPOFUSION our 48 sqm industrial robotics pavilion in Bengaluru on a tight schedule. They delivered the custom fabrication, venue compliance, and on-site execution seamlessly. Our stall stood out across the entire exhibition hall.',
    name: 'Vikram Deshmukh',
    role: 'Head of Marketing & Events',
    company: 'Robus India',
    location: 'Bengaluru, Karnataka',
  },
  {
    quote:
      'Three cities, four days apart, one brand system. Their project managers kept all three builds identical in finish and finish date. That is rare.',
    name: 'Aditya Raval',
    role: 'Marketing Director',
    company: 'UltraTech Cement',
    location: 'Dubai & Mumbai',
  },
  {
    quote:
      'From the 3D walkthrough to the last cable coil, everything was accounted for. The stall ran flawlessly for four days and was stripped in six hours.',
    name: 'Dr. Neha Kulkarni',
    role: 'VP Communications',
    company: 'IPCA Laboratories',
    location: 'Greater Noida, India',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Does EXPOFUSION design and fabricate custom exhibition stalls?',
    answer:
      'Yes. We handle everything in-house — from organiser manual feasibility checks and photo-real 3D concepts to full structural fabrication inside our 42,000 sq ft Noida and Mumbai workshops, followed by installation and dismantling.',
  },
  {
    question: 'Do you provide 3D design concepts before fabrication begins?',
    answer:
      'Yes. Once you share your brief, booth size, and show dates, our design team delivers layout options, 3D visual walkthroughs, material boards, and a line-item costed BOQ within three working days before a single panel is cut.',
  },
  {
    question: 'What booth sizes and structural systems do you build?',
    answer:
      'We fabricate everything from 12 sqm modular Octanorm and Maxima stands to 250+ sqm custom wooden and double-deck island pavilions with suspended rigging, mezzanine theatres, and integrated LED walls.',
  },
  {
    question: 'Which cities and countries does EXPOFUSION execute in?',
    answer:
      'With studios and workshops in Mumbai, Delhi NCR (Noida), Bengaluru, and an international desk in Dubai, we execute across 50+ Indian cities and global markets including Germany, UAE, USA, UK, Singapore, Bahrain, Saudi Arabia, and Thailand.',
  },
  {
    question: 'Do you handle dismantling, logistics, and organiser approvals?',
    answer:
      'Yes. Our turnkey scope covers organiser technical approvals, fire-safety and rigging documentation, freight logistics, on-site build supervision, standby show-day technicians, and post-event dismantling.',
  },
  {
    question: 'How is the cost of an exhibition stall or corporate event calculated?',
    answer:
      'Pricing depends on booth footprint (SQM), open sides, structural height or double-deck requirements, AV/LED wall integration, and venue location. Write to us at contacts@expofusion.in or submit the project enquiry form for a tailored, transparent estimate.',
  },
];

export const WORKSHOP_CATEGORIES: ('All' | WorkshopCategory)[] = [
  'All',
  'Mock-Up Assembly',
  'Joinery & Millwork',
  'Metalwork & Finishing',
  'Modular Inventory',
];

export const WORKSHOP_PHOTOS: WorkshopPhoto[] = [
  {
    id: 'ws-01',
    src: '/assets/aistudio/IMG-20261210-WA0127_3dbbd393.jpg',
    title: 'Full-Scale Booth Portal Dry Mock-Up',
    category: 'Mock-Up Assembly',
    caption:
      'Full-height custom exhibition portal frame and perimeter walls pre-assembled inside the main fabrication bay for dimensional and structural sign-off prior to dispatch.',
    featured: true,
  },
  {
    id: 'ws-02',
    src: '/assets/aistudio/IMG-20261210-WA0132_8ca8f1e4.jpg',
    title: 'In-House Structural Steel Welding',
    category: 'Metalwork & Finishing',
    caption:
      'Custom hexagonal mild-steel frames welded and ground on the metalwork floor to support suspended signage and architectural fascia geometry.',
    featured: true,
  },
  {
    id: 'ws-03',
    src: '/assets/aistudio/IMG-20261210-WA0130_48fa2ac9.jpg',
    title: 'Curved MDF Fascia & Pneumatic Joinery',
    category: 'Joinery & Millwork',
    caption:
      'Precision-cut curved fascia profiles and chamfered trim pieces assembled on our carpentry workbenches alongside wrapped column modules.',
    featured: true,
  },
  {
    id: 'ws-04',
    src: '/assets/aistudio/IMG-20261210-WA0124_e9a19f16.jpg',
    title: 'High-Bay Pre-Dispatch Trial Fit',
    category: 'Mock-Up Assembly',
    caption:
      'Evening quality check under high-bay lighting verifying doorway tolerances, load-bearing timber panels, and seamless alignment before venue load-in.',
    featured: true,
  },
  {
    id: 'ws-05',
    src: '/assets/aistudio/IMG-20261210-WA0131_f12881b6.jpg',
    title: 'Rounded-Corner Display Shell Craft',
    category: 'Joinery & Millwork',
    caption:
      'Seamless bent-ply and MDF display unit fabricated with radius corners, ready for lamination and concealed LED strip integration.',
    featured: true,
  },
  {
    id: 'ws-06',
    src: '/assets/aistudio/IMG-20261210-WA0125_c9f24c8a.jpg',
    title: 'Multi-Panel Backdrop & Platform Framing',
    category: 'Mock-Up Assembly',
    caption:
      'In-house carpenters assembling heavy-duty raised floor sub-frames against a full-width plywood backdrop wall inside the main shed.',
    featured: true,
  },
  {
    id: 'ws-07',
    src: '/assets/aistudio/IMG-20261210-WA0129_7d0929e1.jpg',
    title: 'Boxed Structural Beams & Wiring Channels',
    category: 'Joinery & Millwork',
    caption:
      'Internally braced MDF structural columns and fascia headers engineered with hollow channels for clean concealed power and lighting runs.',
    featured: true,
  },
  {
    id: 'ws-08',
    src: '/assets/aistudio/IMG-20261210-WA0139_ef361bb3.jpg',
    title: 'Seamless Wall Putty & Surface Prep',
    category: 'Metalwork & Finishing',
    caption:
      'Hand-finishing and joint filling across oversized exhibition wall panels prior to primer coat, spray paint, or vinyl graphic application.',
    featured: true,
  },
  {
    id: 'ws-09',
    src: '/assets/aistudio/IMG-20261210-WA0126_74f8c1b6.jpg',
    title: 'Corner Stand & Store-Room Partition Fit',
    category: 'Mock-Up Assembly',
    caption:
      'Integrated pantry and storage enclosure pre-fitted alongside the main open-portal exhibition structure to ensure zero on-site cutting.',
  },
  {
    id: 'ws-10',
    src: '/assets/aistudio/IMG-20261210-WA0133_37db6719.jpg',
    title: 'Bespoke L-Shaped Reception Counter Carcass',
    category: 'Joinery & Millwork',
    caption:
      'Custom lockable reception and literature counter with internal shelving built in-house prior to high-gloss finish and brand fascia mounting.',
  },
  {
    id: 'ws-11',
    src: '/assets/aistudio/IMG-20261210-WA0128_59e44325.jpg',
    title: 'Fluted Architectural Slats & Curved Desk',
    category: 'Joinery & Millwork',
    caption:
      'Custom fluted channel battens and curved reception desk components staged together on the carpentry shop floor.',
  },
  {
    id: 'ws-12',
    src: '/assets/aistudio/IMG-20261210-WA0123_7b39b7a9.jpg',
    title: 'Two-Side Open Booth Shell Assembly',
    category: 'Mock-Up Assembly',
    caption:
      'Full corner booth layout standing in the assembly bay for electrical routing verification and rapid knock-down numbering.',
  },
  {
    id: 'ws-13',
    src: '/assets/aistudio/IMG-20261210-WA0118_ed062af3.jpg',
    title: 'Reusable Modular Wall Frame Inventory',
    category: 'Modular Inventory',
    caption:
      'Standardised timber wall frames and numbered reusable booth modules stored in our covered warehouse for fast-turnaround multi-city roadshows.',
  },
  {
    id: 'ws-14',
    src: '/assets/aistudio/IMG-20261210-WA0140_b9cd2ad5.jpg',
    title: 'Plywood & Laminated Panel Staging',
    category: 'Modular Inventory',
    caption:
      'Commercial-grade plywood, MDF boards, and pre-laminated structural panels stocked in bulk to eliminate material lead-time delays.',
  },
  {
    id: 'ws-15',
    src: '/assets/aistudio/IMG-20261210-WA0120_4978ec33.jpg',
    title: 'Finished White Panels & Long-Span Beams',
    category: 'Modular Inventory',
    caption:
      'Pre-finished wall panels and structural timber header beams staged for rapid loading onto dedicated transport fleets.',
  },
  {
    id: 'ws-16',
    src: '/assets/aistudio/IMG-20261210-WA0136_72aa5a08.jpg',
    title: 'Reinforced Timber Skeleton Framing',
    category: 'Metalwork & Finishing',
    caption:
      'Cross-braced wooden wall skeleton built for lightweight rigidity, fast overnight hall assembly, and clean post-show dismantling.',
  },
];

export const SERVICE_OPTIONS = [
  'Exhibition Stall Design',
  'Exhibition Stall Fabrication',
  'Custom Exhibition Booth',
  'Corporate Events & Conferences',
  'Event & Outdoor Branding',
  'On-Demand Event Manpower',
  'Commercial Interior Execution',
  'Complete Exhibition Solution',
];
