export interface EducationItem {
  period: string;
  institution: string;
  degree: string;
  score: string;
  scale: string;
}

export interface ExperienceItem {
  organization: string;
  role: string;
  bullets: string[];
  category: string;
  colSpan: 'half' | 'third';
  iconName: 'campaign' | 'public' | 'school' | 'groups' | 'camera';
}

export interface VolunteeringItem {
  tag: string;
  organization: string;
  points: string[];
}

export type PortfolioCategory = 'all' | 'fashion' | 'content' | 'branding';

export interface PortfolioPillar {
  id: string;
  category: Exclude<PortfolioCategory, 'all'>;
  kicker: string;
  title: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  focusSummary: string;
  deliverables: string[];
}

export interface ArchiveStudy {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  description: string;
  plannedItems: string[];
  iconName: 'garment' | 'video' | 'palette';
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const HERO_PORTRAIT = {
  src: '/assets/aistudio/_tushi_s_professional_photo_e8645dfb.png',
  alt: 'Portrait of Jariat Kabir Tushi',
  captionName: 'Jariat Kabir Tushi',
  captionLocation: 'Khulna, Bangladesh',
};

export const CONTACT_INFO = {
  email: 'jariatkabir@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/jariat-kabir-tushi-381364430/',
  linkedinDisplay: 'linkedin.com/in/jariat-kabir-tushi-381364430',
  phonePlaceholder: '+880 1XXX-XXXXXX',
  location: 'Khulna, Bangladesh',
};

export const WHAT_DRIVES_ME = [
  {
    title: 'Business & Strategy',
    description: 'Groundwork in management, market awareness, and structured planning.',
    iconName: 'analytics' as const,
  },
  {
    title: 'Creativity & Fashion',
    description: 'Hands-on garment construction, styling, and independent design exploration.',
    iconName: 'styler' as const,
  },
  {
    title: 'Leadership & Community',
    description: 'Event hosting, student outreach, and collaborative youth volunteering.',
    iconName: 'diversity' as const,
  },
  {
    title: 'Digital Communication',
    description: 'Storytelling, scriptwriting, and thoughtful social media presentation.',
    iconName: 'edit' as const,
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    period: 'Currently Pursuing',
    institution: 'Northern University of Business and Technology Khulna',
    degree: 'Bachelor of Business Administration (BBA)',
    score: '3.55',
    scale: '/ 4.00 (1st Sem CGPA)',
  },
  {
    period: '2024',
    institution: 'Government Bangabandhu College, Khulna',
    degree: 'Higher Secondary Certificate – Science',
    score: '4.83',
    scale: '/ 5.00 GPA',
  },
  {
    period: '2022',
    institution: "Government Coronation Girls' School, Khulna",
    degree: 'Secondary School Certificate – Science',
    score: '5.00',
    scale: '/ 5.00 GPA',
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    organization: 'Cloud Institute',
    role: 'Outreach Officer',
    bullets: [
      'Supported outreach and communication activities.',
      'Contributed to organizational engagement initiatives.',
    ],
    category: 'Outreach & Communication',
    colSpan: 'half',
    iconName: 'campaign',
  },
  {
    organization: 'Flourish Green World Organization',
    role: 'Assistant Media Secretary',
    bullets: [
      'Contributed to media and communication activities.',
      'Participated in initiatives supporting educational opportunities for underprivileged children.',
    ],
    category: 'Media & Youth Education',
    colSpan: 'half',
    iconName: 'public',
  },
  {
    organization: 'English Huddle',
    role: 'Campus Ambassador',
    bullets: [
      'Represented the organization within the university community.',
      'Supported promotional and student engagement activities.',
    ],
    category: 'Campus Representation',
    colSpan: 'third',
    iconName: 'school',
  },
  {
    organization: 'Invictus Youth',
    role: 'Member',
    bullets: [
      'Participated in youth-oriented engagement and collaborative activities.',
    ],
    category: 'Youth Collaboration',
    colSpan: 'third',
    iconName: 'groups',
  },
  {
    organization: "Sara's Lookbook & Signature Story",
    role: 'Social Media Page Management',
    bullets: [
      'Managed social media page activities.',
      'Contributed to content planning, presentation, and audience engagement.',
    ],
    category: 'Digital Content & Presentation',
    colSpan: 'third',
    iconName: 'camera',
  },
];

export const VOLUNTEERING_LIST: VolunteeringItem[] = [
  {
    tag: 'Entrepreneurship Ecosystem',
    organization: 'Orange Corner Bangladesh',
    points: ['Event organization and coordination support.'],
  },
  {
    tag: 'Cohort IV · 2026',
    organization: 'ShoktiKonna',
    points: [
      'Hosted a seminar at NUBTK.',
      "Supported booth and camp activities during the university Freshers' Reception.",
    ],
  },
  {
    tag: '2024 · Humanitarian Relief',
    organization: 'Sylhet Flood Crisis',
    points: [
      'Participated in volunteer activities supporting communities affected by flooding.',
    ],
  },
  {
    tag: 'Civic Engagement',
    organization: 'Amar Somoy Amar Desh',
    points: ['Participated in volunteering and community engagement activities.'],
  },
];

export const PORTFOLIO_PILLARS: PortfolioPillar[] = [
  {
    id: 'fashion-design',
    category: 'fashion',
    kicker: 'Independent Craft',
    title: 'Fashion & Design',
    image: '/src/assets/images/portfolio_fashion_atelier_1796966301962.jpg',
    imageAlt: 'Editorial flat-lay of natural fabric swatches and tailoring tools',
    bullets: [
      'Self-taught sewing and garment construction.',
      'Personal clothing and fashion experiments.',
      'Interest in fashion design, styling, and garment development.',
      'Aspiration to build a fashion-oriented business.',
    ],
    focusSummary:
      'Exploring silhouette, tactile natural fabrics, and practical garment construction with the long-term goal of launching a thoughtfully positioned fashion label.',
    deliverables: [
      'Pattern drafting & hand-finished sample pieces',
      'Textile pairing & seasonal color curation',
      'Wearable styling studies for everyday elegance',
    ],
  },
  {
    id: 'digital-content',
    category: 'content',
    kicker: 'Storytelling & Media',
    title: 'Digital Content Creation',
    image: '/src/assets/images/portfolio_content_studio_1796966300810.jpg',
    imageAlt: 'Editorial desk with linen notebook and content planning setup',
    bullets: [
      'Social media content & curation.',
      'Creative storytelling across formats.',
      'Video creation & visual pacing.',
      'Scriptwriting and content planning.',
    ],
    focusSummary:
      'Crafting clear narratives and visually cohesive social feeds—combining structured content calendars with authentic visual storytelling.',
    deliverables: [
      'Editorial content calendars & campaign themes',
      'Short-form video scripts & pacing notes',
      'Audience engagement & community voice management',
    ],
  },
  {
    id: 'branding-entrepreneurship',
    category: 'branding',
    kicker: 'Venture Concepts',
    title: 'Branding & Entrepreneurship',
    image: '/src/assets/images/portfolio_brand_moodboard_1796966301406.jpg',
    imageAlt: 'Minimalist brand moodboard with navy, beige, and gold material swatches',
    bullets: [
      'Interest in developing fashion brands.',
      'Market research and business planning.',
      'Digital branding and visual identity.',
      'Creative business concepts.',
    ],
    focusSummary:
      'Translating creative concepts into viable ventures by pairing BBA analytical frameworks with distinctive brand positioning and visual consistency.',
    deliverables: [
      'Brand identity moodboards & tone guidelines',
      'Target audience & market positioning briefs',
      'Early-stage venture planning & launch roadmaps',
    ],
  },
];

export const ARCHIVE_STUDIES: ArchiveStudy[] = [
  {
    id: 'garment-studies',
    title: 'Garment Studies',
    subtitle: 'Space for original sewing & styling photographs',
    status: 'In Curation',
    iconName: 'garment',
    description:
      'A growing visual catalog documenting self-taught sewing projects, silhouette trials, and fabric studies crafted independently.',
    plannedItems: [
      'Hand-stitched linen & cotton capsule prototypes',
      'Before-and-after tailoring and fit study notes',
      'Modest contemporary styling lookbook frames',
    ],
  },
  {
    id: 'video-reels',
    title: 'Video & Reels',
    subtitle: 'Space for scripted storytelling & visual clips',
    status: 'In Production',
    iconName: 'video',
    description:
      'Short-form visual stories, behind-the-scenes studio clips, and campus event highlights scripted and paced for digital audiences.',
    plannedItems: [
      'Behind-the-scenes garment creation process reels',
      'Campus leadership & seminar highlight recaps',
      'Narrative voiceover pieces on business and craft',
    ],
  },
  {
    id: 'brand-concepts',
    title: 'Brand Concepts',
    subtitle: 'Space for identity boards & venture notes',
    status: 'In Development',
    iconName: 'palette',
    description:
      'Foundational brand books, packaging concepts, and market feasibility sketches for future fashion and lifestyle entrepreneurship.',
    plannedItems: [
      'Visual identity & typography systems for boutique labels',
      'Customer persona & local market research summaries',
      'Sustainable packaging & unboxing concepts',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Communication & Leadership',
    items: [
      'Public Speaking',
      'Event Hosting',
      'Outreach',
      'Teamwork',
      'Community Engagement',
      'Coordination',
    ],
  },
  {
    title: 'Digital & Creative',
    items: [
      'Social Media Management',
      'Content Creation',
      'Scriptwriting',
      'Creative Storytelling',
      'Digital Communication',
      'Brand Presentation',
    ],
  },
  {
    title: 'Business & Management',
    items: [
      'Business Administration Fundamentals',
      'Marketing Fundamentals',
      'Entrepreneurship',
      'Event Management',
      'Business Development Interests',
    ],
  },
];

export const FUTURE_INTERESTS: string[] = [
  'Entrepreneurship & Startups',
  'Fashion Business & Creative Industries',
  'Digital Marketing & Branding',
  'International Opportunities',
  'Youth Leadership',
  'Community Development',
  'Strategic Communication',
];
