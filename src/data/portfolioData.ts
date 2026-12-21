export interface SkillItem {
  id: 'html' | 'css' | 'java' | 'nextjs';
  name: string;
  level: string;
  category: string;
  summary: string;
  note?: string;
  practicalFocus: string[];
  exampleLabel: string;
  exampleCode: string;
}

export interface ProjectDesignToken {
  label: string;
  hex: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  liveTitle: string;
  classification: string;
  locationContext: string;
  hosting: string;
  liveUrl: string;
  description: string;
  extendedSummary: string;
  conceptNotice: string;
  previewImage: string;
  previewAlt: string;
  verifiedFeatures: string[];
  verifiedTreatments: string[];
  verifiedArticles: string[];
  sectionsIncluded: string[];
  designPalette: ProjectDesignToken[];
  typographyUsed: string[];
}

export interface ApproachStep {
  index: string;
  title: string;
  description: string;
  checkpoints: string[];
}

export interface StrengthItem {
  title: string;
  description: string;
}

export const PORTFOLIO_PROFILE = {
  wordmark: 'MUBASHIR',
  name: 'Mubashir',
  role: 'Junior Web Developer',
  location: 'Pakistan',
  email: 'adil9912aa@gmail.com',
  phoneDisplay: '03375452754',
  phoneHref: 'tel:+923375452754',
  whatsappNumber: '923375452754',
  heroHeadline: 'Building Modern Digital Experiences.',
  heroSupporting:
    "I'm Mubashir, a Junior Web Developer passionate about creating modern, responsive, and user-friendly websites. I enjoy turning ideas into practical digital experiences while continuously improving my development skills.",
  contactHeadline: 'Have a Project or Opportunity in Mind?',
  contactSupporting:
    "I'm open to connecting with developers, companies, and businesses interested in building better digital experiences.",
  footerDescription:
    'Junior Web Developer based in Pakistan, focused on clean structure, responsive layouts, and practical website experiences.',
  heroImage: '/src/assets/images/hero_developer_studio_1797843278286.jpg',
  aboutImage: '/src/assets/images/about_editorial_craft_1797843280317.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const;

export const CONTACT_TOPICS = [
  'Junior Web Developer Role',
  'Internship Opportunity',
  'Website Development Project',
  'General Connection',
] as const;

/**
 * Confirmed foundational skills only.
 * To add future skills as they are learned, append a new entry here.
 */
export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'html',
    name: 'HTML',
    level: 'Foundational',
    category: 'Page Structure & Markup',
    summary:
      'Building clean, well-structured web pages using semantic headings, accessible forms, organized content sections, and meaningful links.',
    practicalFocus: [
      'Semantic header, nav, main, section, and footer landmarks',
      'Clean heading order for readability and search clarity',
      'Form labels, input types, and descriptive image alt text',
    ],
    exampleLabel: 'Semantic section outline',
    exampleCode: `<main>
  <section aria-labelledby="services">
    <h2 id="services">Dental Services</h2>
    <article>
      <h3>Dental Implants</h3>
      <p>Clear patient-focused overview.</p>
    </article>
  </section>
</main>`,
  },
  {
    id: 'css',
    name: 'CSS',
    level: 'Foundational',
    category: 'Styling & Responsive Layout',
    summary:
      'Designing balanced layouts, readable typography, spacing systems, color contrast, and responsive page behavior across desktop and mobile screens.',
    practicalFocus: [
      'Flexbox and grid layouts that adapt cleanly across screen widths',
      'Consistent spacing, readable line-height, and color contrast',
      'Subtle hover transitions and mobile-friendly button sizing',
    ],
    exampleLabel: 'Responsive grid foundation',
    exampleCode: `.services-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(
    auto-fit,
    minmax(260px, 1fr)
  );
}`,
  },
  {
    id: 'java',
    name: 'Java',
    level: 'Foundational',
    category: 'Core Programming',
    summary:
      'Practicing fundamental programming logic, structured problem solving, basic object-oriented concepts, and clear code organization.',
    note: 'General-purpose programming language — distinct from JavaScript.',
    practicalFocus: [
      'Variables, conditionals, loops, and structured methods',
      'Basic classes, objects, and clear naming habits',
      'Breaking small logic problems into readable steps',
    ],
    exampleLabel: 'Foundational Java class',
    exampleCode: `public class Developer {
    private String name;
    private String focus;

    public Developer(String name, String focus) {
        this.name = name;
        this.focus = focus;
    }

    public String intro() {
        return name + " - " + focus;
    }
}`,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    level: 'Basic / Foundational',
    category: 'Web Framework Fundamentals',
    summary:
      'Learning how modern web projects are organized into reusable pages, clean navigation flows, and production-ready deployments.',
    practicalFocus: [
      'Understanding page routing and shared layout structure',
      'Organizing reusable UI sections cleanly across pages',
      'Preparing metadata, titles, and responsive page builds',
    ],
    exampleLabel: 'Basic page structure concept',
    exampleCode: `// app/page.tsx
export default function HomePage() {
  return (
    <main>
      <h1>Mubashir Portfolio</h1>
      <p>Clean, modern web pages.</p>
    </main>
  );
}`,
  },
];

/**
 * Reusable project showcase list.
 * Add new project entries here as additional sites are completed.
 */
export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'mubashir-dental-clinic',
    title: 'Mubashir Dental Clinic',
    liveTitle: 'Mubashir Dental & Aesthetic Clinic | Dentist in Islamabad',
    classification: 'Personal Concept Project',
    locationContext: 'Islamabad Concept',
    hosting: 'Deployed on Netlify',
    liveUrl: 'https://mubashir-dental-clinic.netlify.app/',
    description:
      'A dental clinic website concept focused on presenting dental services through a modern, professional, and user-friendly digital experience.',
    extendedSummary:
      'Designed as a calm, structured clinic website concept that helps prospective patients browse treatments, understand care steps, read oral-health guides, and submit appointment inquiries without clutter.',
    conceptNotice:
      'This is a personal concept project created to practice real-world healthcare website structure and presentation — not a paid client commission or active medical practice.',
    previewImage: '/src/assets/images/project_dental_clinic_1797843277862.jpg',
    previewAlt:
      'Architectural visual preview inspired by the Mubashir Dental & Aesthetic Clinic calm white, deep navy, and teal palette',
    verifiedFeatures: [
      '8 structured treatment guides with step-by-step procedures and treatment-specific FAQs',
      'Searchable treatments catalog, dental health articles, and FAQ section for faster patient lookup',
      'Sample clinic gallery & treatment preview showcase featuring treatment suite and consultation lounge concepts',
      '6 educational dental health articles covering daily hygiene, sensitivity, implants, and root canal care',
      'Dedicated appointment request form and clinic inquiry contact flow',
      'Responsive multi-section layout deployed publicly via Netlify with SEO and Open Graph metadata',
    ],
    verifiedTreatments: [
      'Dental Implants',
      'Teeth Whitening',
      'Root Canal Treatment',
      'Braces and Orthodontics',
      'Dental Crowns and Bridges',
      'Scaling and Polishing',
      'Cosmetic Dentistry',
      'Tooth Extraction',
    ],
    verifiedArticles: [
      'How to Maintain Healthy Teeth: Daily Habits That Actually Matter',
      'What to Know Before Getting Dental Implants in Islamabad',
      'Common Causes of Tooth Sensitivity and When to Get It Checked',
      'When Should You Visit a Dentist? Signs Not to Ignore',
      'Understanding Root Canal Treatment: Myths vs. Reality',
      'Practical Tips for Maintaining Oral Hygiene at Home',
    ],
    sectionsIncluded: [
      'Home',
      'About',
      'Treatments',
      'Gallery',
      'Blog',
      'Appointments',
      'Contact',
    ],
    designPalette: [
      { label: 'Clinic Navy', hex: '#142B45' },
      { label: 'Accent Teal', hex: '#19A995' },
      { label: 'Slate Body', hex: '#263445' },
      { label: 'Surface White', hex: '#FFFFFF' },
    ],
    typographyUsed: ['Playfair Display', 'Plus Jakarta Sans', 'JetBrains Mono'],
  },
];

export const DEVELOPMENT_APPROACH: ApproachStep[] = [
  {
    index: '01',
    title: 'Understand Project Requirements',
    description:
      'Clarify the purpose of the website, who will visit it, and what information or actions matter most before writing any code.',
    checkpoints: [
      'Identify primary audience and page goals',
      'List required pages, content, and contact actions',
      'Keep scope realistic and well-defined',
    ],
  },
  {
    index: '02',
    title: 'Plan Website Structure',
    description:
      'Outline clear navigation, content hierarchy, and logical sections so visitors can find answers without confusion.',
    checkpoints: [
      'Simple top-level navigation labels',
      'Clear heading order from hero to footer',
      'Focused page flow with zero clutter',
    ],
  },
  {
    index: '03',
    title: 'Create Clean Layouts',
    description:
      'Focus on readable typography, balanced spacing, and consistent visual alignment that keeps attention on the core content.',
    checkpoints: [
      'Consistent color contrast and font pairing',
      'Generous whitespace between sections',
      'Aligned cards, buttons, and dividers',
    ],
  },
  {
    index: '04',
    title: 'Build Responsive Experiences',
    description:
      'Ensure pages adapt comfortably from large desktop monitors down to tablets and mobile phones with touch-friendly controls.',
    checkpoints: [
      'Mobile-first stacking and readable text sizes',
      'Accessible tap targets on smaller screens',
      'Clean horizontal spacing with no overflow',
    ],
  },
  {
    index: '05',
    title: 'Test Website Functionality',
    description:
      'Check navigation links, interactive forms, external URLs, keyboard usability, and screen sizes to catch issues early.',
    checkpoints: [
      'Verify internal anchors and external links',
      'Test form validation and error messages',
      'Check keyboard focus and modal escape behavior',
    ],
  },
  {
    index: '06',
    title: 'Improve User Experience',
    description:
      'Review visual clarity, contrast, and wording after testing to refine small details and make the site easier to use.',
    checkpoints: [
      'Refine micro-copy for clarity and honesty',
      'Polish hover, focus, and transition smoothness',
      'Verify dark and light mode legibility',
    ],
  },
];

export const WHY_WORK_WITH_ME: StrengthItem[] = [
  {
    title: 'Strong Willingness to Learn',
    description:
      'Comfortable receiving feedback, studying unfamiliar concepts, and steadily improving through real practice.',
  },
  {
    title: 'Clean, User-Friendly Focus',
    description:
      'Prioritizing calm visual structure and readable layouts over unnecessary decoration or confusing interfaces.',
  },
  {
    title: 'Attention to Detail',
    description:
      'Taking care with spacing, alignment, spelling, broken links, and consistent styling across every screen.',
  },
  {
    title: 'Interest in Practical Solutions',
    description:
      'Focusing on features that actually help a visitor understand a service, reach out, or complete a task.',
  },
  {
    title: 'Commitment to Quality',
    description:
      'Treating every practice build and project as an opportunity to raise the standard of my work step by step.',
  },
  {
    title: 'Clear Communication',
    description:
      'Being straightforward about what I know, what I am learning, and how work is progressing without exaggeration.',
  },
];

export const CAREER_GOALS: string[] = [
  'Junior Web Developer opportunities',
  'Entry-level frontend opportunities matching my foundational skills',
  'Internships with collaborative engineering teams',
  'Practical, real-world web development experience',
  'Focused website development projects for businesses and individuals',
];

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${PORTFOLIO_PROFILE.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${PORTFOLIO_PROFILE.email}?${params.toString().replace(/\+/g, '%20')}`;
}
