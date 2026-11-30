// ==================== Images ====================
// All screenshots under src/assets/img/port are picked up automatically.
// A project points at a folder (or single files); logos and the Nilecon
// client-wall page are filtered out of the galleries.

const allImages = import.meta.glob('../assets/img/port/**/*.{png,jpg,jpeg}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const PORT_ROOT = '../assets/img/port/';

const isGalleryImage = (path: string) => {
  const file = path.split('/').pop() ?? '';
  return !file.startsWith('ผลงานของเรา') && !/logo/i.test(file);
};

/** Every screenshot inside a folder, optionally with one file moved to the front as the cover. */
const folder = (name: string, cover?: string): string[] => {
  const prefix = `${PORT_ROOT}${name}/`;
  const paths = Object.keys(allImages)
    .filter((p) => p.startsWith(prefix) && isGalleryImage(p))
    .sort((a, b) => a.localeCompare(b));
  if (cover) {
    const i = paths.findIndex((p) => p.includes(cover));
    if (i > 0) paths.unshift(...paths.splice(i, 1));
  }
  return paths.map((p) => allImages[p]);
};

/** Specific files at the root of the port folder, in the given order. */
const files = (...names: string[]): string[] =>
  names.map((n) => allImages[`${PORT_ROOT}${n}`]).filter(Boolean);

// ==================== Profile ====================

export const profile = {
  firstName: 'Nuttapong',
  lastName: 'Akaranaruenart',
  title: 'Senior Full-Stack Developer',
  summary:
    'Senior Full-stack Developer with 12 years of experience building web applications, back-office systems and enterprise solutions. Strong in React, Vue and TypeScript on the front end and Go, Node.js, C#/.NET Core and Python on the back end. Delivered secure systems for government agencies including the Court of Justice, Narcotics Suppression Bureau and Cyber Crime Investigation Bureau, plus clients in insurance, property management, e-commerce and logistics. Built GPT-powered LINE chatbots, including one serving 30-50 users, and Python BI automation.',
  phone: '(+66) 084-109-6962',
  email: 'sentsk128@gmail.com',
  location: 'BTS Khu Khot, Bangkok',
  birthday: '24 July 1991',
  line: 'sent128',
  github: 'https://github.com/Sent128',
  linkedin: 'https://linkedin.com/in/sent128',
};

/** Short line under the title: what a visitor gets, in one breath. */
export const tagline = 'I build web apps, back-office systems and AI chatbots that teams actually use every day.';

/** Notable clients from the CV, shown as a credibility strip under the hero. */
export const clients = [
  'Court of Justice',
  'Narcotics Suppression Bureau',
  'Cyber Crime Investigation Bureau',
  "L'Oréal",
  'Toyota Tsusho',
  'Muang Thai Life',
  'Sansiri',
  'National Telecom',
  'Workpoint TV',
];

export type CapabilityIcon = 'web' | 'server' | 'ai' | 'mobile' | 'database' | 'cms';

/** "What I build": skills grouped by outcome, with the main tools first and the rest as "also". */
export const capabilities: { icon: CapabilityIcon; title: string; description: string; main: string[]; other: string[] }[] = [
  {
    icon: 'web',
    title: 'Web Applications',
    description: 'Responsive web apps, admin portals and dashboards, from first screen to production.',
    main: ['React', 'TypeScript', 'Vue.js', 'Tailwind CSS'],
    other: ['Angular', 'JavaScript (ES6+)', 'HTML 5', 'CSS 3', 'jQuery'],
  },
  {
    icon: 'server',
    title: 'Back-end & APIs',
    description: 'Back-office systems and REST APIs for ERP, accounting and case management, including secure government systems.',
    main: ['Go', 'Node.js (Express)', '.NET Core', 'C#'],
    other: ['ASP.NET', 'Python', 'PHP (Laravel)', 'Java Spring Boot'],
  },
  {
    icon: 'ai',
    title: 'AI Chatbots & Automation',
    description:
      'GPT-powered LINE OA chatbots, from Q&A over saved links with source citations to speaking practice with TTS/STT, plus Python bots that turn crawled data into BI reports.',
    main: ['OpenAI GPT', 'LINE OA', 'Python'],
    other: ['Cloudflare Workers', 'Supabase', 'Ollama', 'Jina Reader', 'Google TTS / STT', 'Google Apps Script'],
  },
  {
    icon: 'mobile',
    title: 'Mobile & Kiosk',
    description: 'Cross-platform mobile apps and touch-screen kiosk interfaces, such as token purchase and QR printing for arcades.',
    main: ['Flutter'],
    other: ['Cross-platform'],
  },
  {
    icon: 'database',
    title: 'Database & DevOps',
    description: 'Relational data modelling and queries, shipped with containers and cloud hosting.',
    main: ['PostgreSQL', 'SQL Server', 'MySQL'],
    other: ['Docker', 'Git', 'AWS Elastic Beanstalk'],
  },
  {
    icon: 'cms',
    title: 'Websites & CMS',
    description: 'Corporate, media and e-commerce websites that clients can update themselves.',
    main: ['WordPress', 'Ghost CMS'],
    other: ['Odoo', 'PHP'],
  },
];

// ==================== Experience ====================

export type CompanyId =
  | 'redcode'
  | 'urbanice'
  | 'goventure'
  | 'singularity'
  | 'intelligent8'
  | '3ds'
  | 'septillion'
  | 'nilecon'
  | 'acacia'
  | 'freelance';

export interface Experience {
  id: CompanyId;
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    id: 'redcode',
    company: 'Redcode Development',
    role: 'Senior Software Developer',
    period: 'Jan 2025 – Oct 2026',
    location: 'WFH, BTS Chong Nonsi',
    highlights: [
      'Developed high-performance web applications and back-office systems using **Golang** for **Pattaya International Pigeon Race** and **Otteri**, ensuring seamless data management.',
      'Engineered an automated bot using **Python** to crawl data and generate Business Intelligence reports, significantly reducing manual data entry time.',
      'Developed web applications for **RedxPrint**, tracking printing house management.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'Golang', 'Postgres', 'Python', 'SQL Server', 'ASP.Net', 'C#'],
  },
  {
    id: 'urbanice',
    company: 'Urbanice.app',
    role: 'Frontend Developer',
    period: 'Aug 2021 – Jun 2024',
    location: 'MRT Bang Sue',
    highlights: [
      'Led the frontend development of a property management accounting platform, supporting condo and housing projects.',
      'Maintained and optimized the official website and renewed the Niti website, improving load times and user engagement.',
    ],
    tech: ['React', 'ViteJS', 'TypeScript', 'Tailwind', 'Bootstrap', 'Node.js (Express)', 'Ghost CMS'],
  },
  {
    id: 'goventure',
    company: 'GO Venture Development',
    role: 'Web Developer',
    period: 'Jan 2020 – Jul 2021',
    location: 'BTS Wat Phra Sri Mahathat',
    highlights: [
      "Software house delivering 10+ custom enterprise solutions for major clients including **L'Oreal** (E-Tax Invoice System) and **Toyota Tsusho** (Logistics Management).",
      'Developed **"NSB Admin"**, a secure narcotics case management system for the Narcotics Suppression Bureau.',
      'Built **"Thairail"**, a web application and admin panel for train ticket reservations.',
      'Launched **"Onxon"**, a full-featured e-commerce platform.',
    ],
    tech: ['React', 'TypeScript', 'Flutter', '.NET Core', 'Laravel'],
  },
  {
    id: 'singularity',
    company: 'Singularity Solution',
    role: 'Full Stack Developer',
    period: 'Mar 2020 – Jun 2020',
    location: 'Si Udom Intersection',
    highlights: [
      'Developed a case management admin portal for the **Court of Justice**, focusing on data security and workflow efficiency.',
    ],
    tech: ['Angular', 'TypeScript'],
  },
  {
    id: 'intelligent8',
    company: 'Intelligent 8 Co., Ltd.',
    role: 'Senior Developer',
    period: 'Apr 2019 – Mar 2020',
    location: 'BTS Ratchathewi',
    highlights: ['Led the development of **"Digipro"**, an insurance management web admin for call centers.'],
    tech: ['C#', '.NET Core', 'Bootstrap'],
  },
  {
    id: '3ds',
    company: '3DS Interactive Co., Ltd.',
    role: 'Frontend Developer',
    period: 'Jul 2018 – Apr 2019',
    location: 'AIA Sathorn Tower',
    highlights: [
      'Built **"Sansiri PMS"**, a juristic management web application for high-end real estate.',
      'Developed insurance application platforms for **Muang Thai Life**.',
    ],
    tech: ['Vue.js', 'TypeScript', 'PHP', 'Styled Components'],
  },
  {
    id: 'septillion',
    company: 'Septillion Co., Ltd.',
    role: 'Webmaster',
    period: 'Jun 2017 – Jun 2018',
    location: 'B-Avenue',
    highlights: ['Managed a 3D printer e-commerce site using Odoo / WordPress.'],
    tech: ['WordPress', 'PHP', 'Odoo'],
  },
  {
    id: 'nilecon',
    company: 'Nilecon (Thailand) Co., Ltd.',
    role: 'Programmer',
    period: 'Sep 2014 – Mar 2017',
    location: 'Jubilee Prestige Tower',
    highlights: [
      'Developed various web apps including the **"The Star 12"** voting system and **"BaNANAStore.com"**.',
      'Built and maintained websites for clients such as Workpoint TV, PackageAsia, CCH Eakavat, Thai Movie Channel and Japan Expo Thailand.',
    ],
    tech: ['WordPress', 'PHP', 'CSS', 'HTML', 'jQuery'],
  },
  {
    id: 'acacia',
    company: 'Acacia I.T. Services (Thailand) Co., Ltd.',
    role: 'Co-operative Education (4 months)',
    period: '2013',
    location: 'Sri Fueng Fung Tower',
    highlights: ['Developed a web application for HR management.'],
    tech: ['PHP', 'CSS', 'HTML', 'jQuery'],
  },
];

export const freelance: Experience = {
  id: 'freelance',
  company: 'Freelance',
  role: 'Project highlights',
  period: '',
  location: '',
  highlights: [
    "**Getmore Being Co., Ltd.**: GPT-powered AI chatbot on LINE OA (Google Apps Script) answering the sales team's training questions; used by 30-50 users.",
    '**Raindrop Reader** (personal project): LINE OA bot that syncs Raindrop.io bookmarks, pulls content from web pages, X posts (Jina Reader) and videos (local Ollama) into Supabase Postgres, then summarizes and answers questions across 138 links with source citations. Stack: Cloudflare Workers, OpenAI GPT.',
    '**English Buddy** (personal project, in development): AI English tutor on LINE OA with vocab & grammar Q&A cards, Google TTS/STT speaking practice and bookmarks. Stack: Cloudflare Workers, Supabase Postgres, OpenAI GPT.',
    '**CCIB Admin**: bank account suspect management system for the Cyber Crime Investigation Bureau.',
    '**National Telecom (NT)**: content management system (CMS).',
    '**Joyliday Kiosk**: token purchasing and QR code printing interface for arcade machines.',
  ],
  tech: [],
};

export const education = {
  school: 'Rajamangala University of Technology Krungthep',
  department: 'Business Administration',
  program: 'Computer Information Systems',
  period: '2010 – 2014',
  gpa: '2.53',
};

// ==================== Portfolio ====================

/** Kind of work, which is how visitors browse the portfolio. */
export type ProjectType = 'ai' | 'system' | 'commerce' | 'website';

export const projectTypes: { id: ProjectType; label: string }[] = [
  { id: 'ai', label: 'AI Chatbots' },
  { id: 'system', label: 'Web Apps & Systems' },
  { id: 'commerce', label: 'E-commerce & Booking' },
  { id: 'website', label: 'Websites' },
];

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  company: CompanyId;
  category: string;
  description: string;
  images: string[];
  /** Tall phone screenshots: shown at natural width in the lightbox instead of stretched. */
  portrait?: boolean;
  /** CSS object-position for the card cover, to frame the interesting part of a tall screenshot. */
  coverPosition?: string;
}

export const companyLabel: Partial<Record<CompanyId, string>> = {
  redcode: 'Redcode',
  urbanice: 'Urbanice.app',
  freelance: 'Freelance',
  nilecon: 'Nilecon',
};

export const projects: Project[] = [
  // ---- Redcode Development ----
  {
    id: 'redxprint',
    title: 'REDxPRINT Business Suite',
    type: 'system',
    company: 'redcode',
    category: 'Printing House ERP',
    description:
      'Printing house management: quotation, sales and work orders, pre-press tasks, production workflow tracking, procurement, warehouse and real-time notifications, with sales and production dashboards.',
    images: folder('RedXPrint', '11_17'),
  },

  // ---- Urbanice.app ----
  {
    id: 'urbanice-accounting',
    title: 'Urbanice Accounting',
    type: 'system',
    company: 'urbanice',
    category: 'Web Application',
    description: 'Property management accounting platform supporting condo and housing projects.',
    images: files('Urbanice-Accounting-2.jpg', 'Urbanice-Accounting-12.jpg'),
  },

  // ---- Freelance ----
  {
    id: 'english-buddy',
    title: 'English Buddy',
    type: 'ai',
    company: 'freelance',
    category: 'AI LINE Chatbot · Personal Project',
    description:
      'AI English tutor on LINE OA: vocab and grammar Q&A cards with Thai translations, spelling correction, similar-word tips, Google TTS/STT speaking practice and bookmarks. Built on Cloudflare Workers, Supabase Postgres and OpenAI GPT.',
    images: folder('englishbuddy'),
    portrait: true,
    coverPosition: 'center 22%',
  },
  {
    id: 'raindrop-reader',
    title: 'Raindrop Reader',
    type: 'ai',
    company: 'freelance',
    category: 'AI LINE Chatbot · Personal Project',
    description:
      'LINE OA bot that syncs Raindrop.io bookmarks, pulls content from web pages, X posts (Jina Reader) and videos (local Ollama) into Supabase Postgres, then summarizes and answers questions across 138 links with source citations. Built on Cloudflare Workers and OpenAI GPT.',
    images: folder('raindrop'),
    portrait: true,
  },
  {
    id: 'getmore-chatbot',
    title: 'Getmore Being Sales Coach Bot',
    type: 'ai',
    company: 'freelance',
    category: 'AI LINE Chatbot',
    description:
      "GPT-powered chatbot on LINE OA (Google Apps Script) that answers the sales team's training questions from company material. Used by 30-50 users.",
    images: folder('getmore'),
    portrait: true,
  },
  {
    id: 'ccib-prasan',
    title: 'CCIB Admin (Prasan)',
    type: 'system',
    company: 'freelance',
    category: 'Government System',
    description:
      'Police Regulator Alliance System And Networking: bank account suspect case management for the Cyber Crime Investigation Bureau.',
    images: files('Prasan-1.jpg', 'Prasan-2.jpg'),
  },
  {
    id: 'nt-cms',
    title: 'NT e-Learning CMS',
    type: 'system',
    company: 'freelance',
    category: 'Content Management System',
    description: 'Content management and e-learning system for National Telecom, with knowledge base, news and how-to pages.',
    images: files('nt-1.jpg', 'nt-2.jpg'),
  },
  {
    id: 'joyliday',
    title: 'Joyliday Kiosk',
    type: 'system',
    company: 'freelance',
    category: 'Kiosk Application',
    description: 'Token purchasing and QR code printing interface for arcade machines.',
    images: files('joliday-1.png', 'joliday-2.png'),
  },

  // ---- Nilecon ----
  {
    id: 'thestar12',
    title: 'The Star 12',
    type: 'system',
    company: 'nilecon',
    category: 'Voting System',
    description: 'Audience voting system for The Star 12 singing contest.',
    images: folder('thestar12', '141947'),
  },
  {
    id: 'bananastore',
    title: 'BaNANAStore.com',
    type: 'commerce',
    company: 'nilecon',
    category: 'E-commerce',
    description: 'Online store for computers, IT gear, smartphones and Apple products, with promotions and order history.',
    images: folder('bananastore', 'BaNANAStore.Com ช้อปออนไลน์'),
  },
  {
    id: 'workpoint',
    title: 'Workpoint TV',
    type: 'website',
    company: 'nilecon',
    category: 'Media Website',
    description: 'Website for Workpoint TV, built for desktop and mobile.',
    images: folder('Workpointtv', '094512'),
  },
  {
    id: 'packageasia',
    title: 'PackageAsia',
    type: 'commerce',
    company: 'nilecon',
    category: 'Travel Booking',
    description: 'Travel package and ticket booking website with package highlights and member sign-up.',
    images: folder('packageasia', 'แพ็คเกจท่องเที่ยว'),
  },
  {
    id: 'timezlot',
    title: 'Timezlot',
    type: 'commerce',
    company: 'nilecon',
    category: 'Booking Platform',
    description: 'Salon and service booking platform with time-slot search, filters and map view.',
    images: folder('salon', '134526'),
  },
  {
    id: 'plutotech',
    title: 'PlutoTech Motor Service Report',
    type: 'system',
    company: 'nilecon',
    category: 'Mobile App & API',
    description: 'API for an iPad / iPhone app that records motor service and electrical testing reports.',
    images: folder('plutotech(api)'),
  },
  {
    id: 'booktrack',
    title: 'BookTrack',
    type: 'system',
    company: 'nilecon',
    category: 'Web Application',
    description: 'Web application for BookTrack.',
    images: folder('booktrack', '140812'),
  },
  {
    id: 'ccheakavat',
    title: 'CCH Eakavat',
    type: 'website',
    company: 'nilecon',
    category: 'Corporate Website',
    description: 'Corporate website for a truck container and trailer manufacturer: products, services and works.',
    images: folder('ccheakavat', 'Truck container'),
  },
  {
    id: 'rednow',
    title: 'Rednow',
    type: 'website',
    company: 'nilecon',
    category: 'Product Website',
    description: 'Product website for the Rednow application.',
    images: folder('rednow', 'Rednow.png'),
  },
  {
    id: 'thaimoviechannel',
    title: 'Thai Movie Channel',
    type: 'website',
    company: 'nilecon',
    category: 'Streaming Website',
    description: 'Online movie streaming website for mobile and smart TV, with promotions and support pages.',
    images: folder('thaimoviechannel', 'ดูหนังออนไลน์'),
  },
  {
    id: 'casting',
    title: 'รักฝุ่นตลบ Casting Project',
    type: 'website',
    company: 'nilecon',
    category: 'Campaign Website',
    description: 'Casting campaign website, including the top-50 finalist announcement.',
    images: folder('casting', 'รักฝุ่นตลบ Casting Project.png'),
  },
  {
    id: 'merecord',
    title: 'Me Record',
    type: 'website',
    company: 'nilecon',
    category: 'Website Design',
    description: 'Website design with family, news and gallery pages.',
    images: folder('merecord', 'demo'),
  },
  {
    id: 'itec',
    title: 'ITEC Software',
    type: 'website',
    company: 'nilecon',
    category: 'Corporate Website',
    description: 'Website for a POS and restaurant software company: products, how-to and contact pages.',
    images: folder('itec', 'ITEC Software โปรแกรมขายหน้าร้าน'),
  },
  {
    id: 'environnet',
    title: 'Environnet',
    type: 'website',
    company: 'nilecon',
    category: 'News Portal',
    description: 'Environmental news and information portal covering climate change, adaptation and sustainable living.',
    images: folder('environnet', 'ข่าวสารด้านสิ่งแวดล้อม'),
  },
  {
    id: 'atdp',
    title: 'ATDP',
    type: 'website',
    company: 'nilecon',
    category: 'Association Website',
    description: 'Website for the Association of Thai Bleaching, Dyeing, Printing and Finishing Industries.',
    images: folder('atdp', 'ATDP –'),
  },
  {
    id: 'maintenance',
    title: 'Website Maintenance',
    type: 'website',
    company: 'nilecon',
    category: 'Maintenance',
    description: 'Ongoing maintenance for client sites such as Japan Expo Thailand, Japan Festa in Bangkok, ไทยเที่ยวไทย and G-Yu Creative.',
    images: folder('ดูแลเว็บไซต์', 'Japan Expo'),
  },
];
