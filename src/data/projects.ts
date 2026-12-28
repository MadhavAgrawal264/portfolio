import { assetUrl } from '../utils/assetUrl';

export type ProjectCategory = 'Web Development' | 'AI-Assisted' | 'Hackathon & UI/UX';

export interface ProjectGalleryItem {
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export interface CaseStudySection {
  id: string;
  label: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  calloutTitle?: string;
  calloutBody?: string;
}

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  status: string;
  year: string;
  teamOrContext: string;
  categories: ProjectCategory[];
  primaryTag: ProjectCategory;
  outcomeParts: { text: string; bold?: boolean }[];
  sliderSummaryParts: { text: string; bold?: boolean }[];
  image: string;
  imageAlt: string;
  gallery?: ProjectGalleryItem[];
  accentColor: string;
  accentSoft: string;
  externalLink?: { label: string; href: string };
  isExternalRoute?: string;
  ctaLabel: string;
  caseStudy: {
    lead: string;
    stack: string[];
    privacyOrStatusNote?: string;
    sections: CaseStudySection[];
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    slug: 'artisan',
    title: 'Artisan',
    subtitle: 'Digital Marketplace for Artisans',
    role: 'Independent Web Development & Product Planning',
    status: 'Live Prototype',
    year: '2026',
    teamOrContext: 'Independent Project • GitHub Pages',
    categories: ['Web Development', 'AI-Assisted'],
    primaryTag: 'Web Development',
    outcomeParts: [
      { text: 'iStart Rajasthan ' },
      { text: 'District-Level Winner', bold: true },
      { text: ' & State-Level Presenter • HTML, CSS, JS, Supabase, Gemini API' },
    ],
    sliderSummaryParts: [
      {
        text: 'A digital marketplace concept helping genuine artisans present and sell handmade products directly to customers — recognized as ',
      },
      { text: 'iStart Rajasthan District-Level Winner', bold: true },
      { text: '.' },
    ],
    image: assetUrl('images/artisan-real.jpg'),
    imageAlt:
      'Artisan live marketplace screenshot showing Explore Crafts navigation, Login, Sign Up, and headline Artisan Reimagined',
    accentColor: '#2B4570',
    accentSoft: 'rgba(43, 69, 112, 0.11)',
    externalLink: {
      label: 'Live Demo',
      href: 'https://madhavagrawal264.github.io/Istart_Artisan/',
    },
    ctaLabel: 'View case study',
    caseStudy: {
      lead: 'Artisan is a digital marketplace concept focused on helping genuine artisans present and sell their handmade products directly to customers, deployed as a working web prototype on GitHub Pages.',
      stack: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'Gemini API', 'GitHub Pages'],
      privacyOrStatusNote:
        'Prototype stage — built as an independent web development and product planning concept without claiming commercial paying-customer metrics.',
      sections: [
        {
          id: 'overview',
          label: '01 Concept & Problem',
          heading: 'Helping genuine handmade artisans present their work directly online.',
          paragraphs: [
            'Artisan is a web-based marketplace concept created to give genuine artisans a direct digital storefront to present handmade goods and connect with buyers.',
            'Rather than leaving sellers with fragmented manual listings, the prototype pairs straightforward artisan onboarding with structured product browsing.',
          ],
        },
        {
          id: 'product-planning',
          label: '02 Product Workflows',
          heading: 'Planned end-to-end artisan and buyer experiences.',
          paragraphs: [
            'I mapped the core product experience and primary user workflows across both seller management and buyer discovery.',
          ],
          bullets: [
            'Artisan registration and login flows.',
            'Artisan dashboard and product inventory management.',
            'Product listing creation, image uploads, and buyer-side product browsing.',
            'Exploratory AI-assisted product categorisation and pricing-support features.',
          ],
        },
        {
          id: 'engineering',
          label: '03 AI-Assisted Build & Ownership',
          heading: 'Combining HTML, CSS, JavaScript, Supabase, and Gemini API.',
          paragraphs: [
            'Built with HTML, CSS, and JavaScript alongside Supabase and Gemini API integrated into the project workflow, then deployed via GitHub Pages at madhavagrawal264.github.io/Istart_Artisan/.',
            'I used AI coding tools to generate and iterate on code while personally handling feature planning, prompt engineering, generated-code review, testing, debugging, and refinements.',
          ],
        },
        {
          id: 'recognition',
          label: '04 Recognition & Presentations',
          heading: 'District-level winner and state-level presentation at iStart Rajasthan.',
          paragraphs: [
            'Won the district-level iStart Rajasthan competition with the Artisan project, then progressed to the state-level event where I presented Artisan and received encouraging judge feedback on its focus on genuine artisans.',
            'Also presented Artisan at the college Engineering Day.',
          ],
          calloutTitle: 'Verified Milestone',
          calloutBody:
            'iStart Rajasthan District-Level Winner and State-Level Participant & Presenter.',
        },
      ],
    },
  },
  {
    index: '02',
    slug: 'techfest-web-projects',
    title: 'Techfest Web Projects',
    subtitle: '3 Interactive Frontend Concepts',
    role: 'Visual Direction & Frontend Builder',
    status: '3 Concepts • Public Repos',
    year: '2026',
    teamOrContext: 'IIT Techfest · Cyborg · 3D Cyber Metropolis',
    categories: ['Web Development', 'AI-Assisted'],
    primaryTag: 'AI-Assisted',
    outcomeParts: [
      { text: 'Three concepts: ' },
      { text: 'IIT Techfest, Cyborg & 3D Metropolis', bold: true },
      { text: ' maintained on GitHub' },
    ],
    sliderSummaryParts: [
      {
        text: 'Built three Techfest-themed interactive frontend concepts — ',
      },
      { text: 'IIT Techfest, Cyborg (Human+), and 3D Cyber Metropolis', bold: true },
      { text: ' — maintained in public GitHub repositories.' },
    ],
    image: assetUrl('images/techfest-iitb.jpg'),
    imageAlt:
      'Techfest IIT Bombay 2026 concept landing page screenshot reading Where The Future Takes Form',
    gallery: [
      {
        title: '01 • Techfest IIT Bombay Concept',
        subtitle: 'Atmospheric festival landing page with warm gold particle field and event registration flows.',
        image: assetUrl('images/techfest-iitb.jpg'),
        alt: 'Techfest IIT Bombay 2026 website screenshot showing Where The Future Takes Form hero',
      },
      {
        title: '02 • Cyborg Website (Human+)',
        subtitle: 'High-contrast cybernetic interface concept with system telemetry cards and sharp neon accents.',
        image: assetUrl('images/techfest-cyborg.jpg'),
        alt: 'Cyborg Human+ website screenshot showing robotic visual and cybernetic core card',
      },
      {
        title: '03 • Techfest 3D Cyber Metropolis',
        subtitle: 'Interactive 3D cyberpunk festival experience featuring sector warp stations and exhibition booths.',
        image: assetUrl('images/techfest-3d.jpg'),
        alt: 'Techfest Cyber Metropolis 3D interactive web concept screenshot',
      },
    ],
    accentColor: '#19191C',
    accentSoft: 'rgba(17, 17, 17, 0.08)',
    externalLink: {
      label: 'GitHub Repositories',
      href: 'https://github.com/MadhavAgrawal264',
    },
    ctaLabel: 'View 3 concepts',
    caseStudy: {
      lead: 'Developed three distinct Techfest-related website concepts and interactive frontend experiences — the IIT Techfest concept, the Cyborg (Human+) site, and the 3D Cyber Metropolis concept — maintained in public GitHub repositories.',
      stack: ['HTML', 'CSS', 'JavaScript', '3D & Parallax Concepts', 'AI-Assisted Coding'],
      privacyOrStatusNote:
        'Three independent frontend prototypes showcasing visual direction, prompt refinement, customization, testing, and iteration.',
      sections: [
        {
          id: 'scope',
          label: '01 Three Distinct Concepts',
          heading: 'Exploring landing pages, cybernetic aesthetics, and 3D spatial navigation.',
          paragraphs: [
            'Across three standalone web builds, I explored contrasting visual languages: an editorial gold-particle Techfest IIT Bombay landing page, a futuristic Cyborg ("The Future Is Human+") interface, and an interactive 3D Cyber Metropolis city with sector warp stations.',
          ],
        },
        {
          id: 'contributions',
          label: '02 My Contributions',
          heading: 'Visual direction, prompt refinement, and hands-on iteration.',
          paragraphs: [
            'Used AI tools for coding assistance while retaining ownership over visual direction, structure, testing, and repository maintenance.',
          ],
          bullets: [
            'Visual direction and frontend layout planning across all three concepts.',
            'AI-assisted code generation paired with prompt refinement and customization.',
            'Implementation, browser testing, debugging, and iterative polish.',
            'Maintained publicly on GitHub at github.com/MadhavAgrawal264.',
          ],
        },
      ],
    },
  },
  {
    index: '03',
    slug: 'skillsetu',
    title: 'SkillSetu (SIH26044)',
    subtitle: 'AYUSH Skill & Opportunity Platform',
    role: 'UI/UX Direction, Research & Strategy',
    status: 'SIH 2026 University Selected',
    year: '2026',
    teamOrContext: 'Team Innovation Project • Smart India Hackathon 2026',
    categories: ['Hackathon & UI/UX'],
    primaryTag: 'Hackathon & UI/UX',
    outcomeParts: [
      { text: 'Selected at ' },
      { text: 'university level in SIH 2026', bold: true },
      { text: ' • Code SIH26044 for Ayurveda skill & job matching' },
    ],
    sliderSummaryParts: [
      {
        text: 'A platform concept assessing Ayurveda students’ skills, mapping bridge courses, and matching internships — selected at ',
      },
      { text: 'university level in SIH 2026', bold: true },
      { text: '.' },
    ],
    image: assetUrl('images/skillsetu-real.jpg'),
    imageAlt:
      'SkillSetu live web platform screenshot reading Build the skills, Prove your readiness, Find your next opportunity',
    accentColor: '#203A33',
    accentSoft: 'rgba(32, 58, 51, 0.11)',
    externalLink: {
      label: 'Live Website',
      href: 'https://shubhamrawal26.github.io/Our-Project/',
    },
    ctaLabel: 'View case study',
    caseStudy: {
      lead: 'SkillSetu (SIH26044) is an AYUSH Skill & Opportunity Platform concept designed to assess Ayurveda students’ skills, identify competency gaps, connect learners with bridge courses, and match them with relevant jobs and internships.',
      stack: ['UI/UX Direction', 'User Research', 'Business Strategy', 'Pitching & Coordination'],
      privacyOrStatusNote:
        'Team innovation concept (Code SIH26044) presented for Smart India Hackathon 2026 — not presented as a commercial product.',
      sections: [
        {
          id: 'problem',
          label: '01 Problem & Opportunity',
          heading: 'Bridging competency gaps between Ayurveda coursework and career readiness.',
          paragraphs: [
            'Ayurveda students often lack clear visibility into how their practical competencies align with emerging clinical, research, and wellness industry roles.',
            'SkillSetu conceptualizes a structured assessment-to-opportunity pathway tailored specifically for AYUSH learners.',
          ],
        },
        {
          id: 'solution',
          label: '02 Platform Concept',
          heading: 'Assess skills, bridge gaps, and match relevant internships and jobs.',
          paragraphs: [
            'The platform concept assesses student competencies, pinpoints specific skill gaps, recommends targeted bridge courses, and connects students to relevant jobs and internships.',
          ],
        },
        {
          id: 'contributions',
          label: '03 My Contributions',
          heading: 'Leading UI/UX direction, research, strategy, and pitching.',
          paragraphs: [
            'Within the team innovation effort, I focused on product clarity, presentation storytelling, and team alignment.',
          ],
          bullets: [
            'UI/UX direction across core student and assessment flows.',
            'Background research and business strategy framing.',
            'Presentation preparation, project pitching, and team coordination.',
          ],
        },
        {
          id: 'achievement',
          label: '04 SIH 2026 Milestone',
          heading: 'Selected at the university level in Smart India Hackathon 2026.',
          paragraphs: [
            'Presented SkillSetu during the Smart India Hackathon internal college round, where our team was selected at the university level under project code SIH26044.',
          ],
          calloutTitle: 'Project Code',
          calloutBody: 'SIH26044 — Selected at the university level in SIH 2026.',
        },
      ],
    },
  },
  {
    index: '04',
    slug: 'playground',
    title: 'Playground',
    subtitle: 'Interactive Canvas Lab',
    role: 'Creative Coder',
    status: 'Live Lab',
    year: 'Ongoing',
    teamOrContext: 'Browser Canvas Experiments',
    categories: ['Web Development', 'AI-Assisted'],
    primaryTag: 'Web Development',
    outcomeParts: [
      { text: 'Interactive ' },
      { text: '6 live sketches', bold: true },
      { text: ' running directly in the browser' },
    ],
    sliderSummaryParts: [
      {
        text: 'Small interactive browser experiments exploring fluid ink, monsoon ripples, kinetic typography, and generative geometry running at ',
      },
      { text: '60fps', bold: true },
      { text: '.' },
    ],
    image: assetUrl('images/playground-cover.svg'),
    imageAlt: 'Creative-code Playground visual preview showing generative ink ripples and kinetic type',
    accentColor: '#1F1F1D',
    accentSoft: 'rgba(17, 17, 17, 0.08)',
    isExternalRoute: '/playground',
    ctaLabel: 'Open the playground',
    caseStudy: {
      lead: 'Interactive browser sketches exploring fluid motion and kinetic typography.',
      stack: ['HTML', 'CSS', 'Canvas 2D', 'TypeScript'],
      sections: [],
    },
  },
];

export function getProjectCategories(): { name: ProjectCategory; count: number }[] {
  const counts = new Map<ProjectCategory, number>();
  for (const project of PROJECTS) {
    for (const cat of project.categories) {
      counts.set(cat, (counts.get(cat) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
}
