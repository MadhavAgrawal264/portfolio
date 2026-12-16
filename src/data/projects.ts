import { assetUrl } from '../utils/assetUrl';

export type ProjectCategory = 'Voice & AI' | 'Web Systems' | 'Creative Code';

export interface CaseStudySection {
  id: string;
  label: string;
  heading: string;
  paragraphs: string[];
  calloutTitle?: string;
  calloutBody?: string;
  visualCaption?: string;
}

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  role: string;
  status: string;
  year: string;
  teamOrContext: string;
  categories: ProjectCategory[];
  /** Primary short tag shown on index rows */
  primaryTag: ProjectCategory;
  /** Outcome segments so the key phrase or number renders bold without HTML injection */
  outcomeParts: { text: string; bold?: boolean }[];
  sliderSummaryParts: { text: string; bold?: boolean }[];
  image: string;
  imageAlt: string;
  accentColor: string;
  accentSoft: string;
  isExternalRoute?: string;
  isPlaceholder?: boolean;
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
    role: 'Founder and developer',
    status: 'Active Build',
    year: '2026',
    teamOrContext: 'Team DevClash • CIT Abu Road',
    categories: ['Voice & AI', 'Web Systems'],
    primaryTag: 'Voice & AI',
    outcomeParts: [
      { text: 'Voice-first marketplace built with ' },
      { text: 'Team DevClash', bold: true },
      { text: ' for rural artisans & SHGs in Rajasthan' },
    ],
    sliderSummaryParts: [
      { text: 'A voice-first marketplace enabling rural artisans and self-help groups in Rajasthan to list crafts without literacy barriers, built with ' },
      { text: 'Team DevClash at CIT Abu Road', bold: true },
      { text: '.' },
    ],
    image: assetUrl('images/artisan-cover.svg'),
    imageAlt: 'Artisan voice-first marketplace interface mockup showing spoken catalog listing and SHG storefront cards',
    accentColor: '#2B4570',
    accentSoft: 'rgba(43, 69, 112, 0.11)',
    ctaLabel: 'View case study',
    caseStudy: {
      lead: 'A voice-first marketplace designed for rural artisans and women-led self-help groups (SHGs) across Rajasthan, built alongside Team DevClash at CIT Abu Road so makers can onboard products in their own spoken dialect.',
      stack: ['React', 'TypeScript', 'Voice UI', 'Marketplace Architecture'],
      privacyOrStatusNote:
        '[Placeholder note: Add live demo URL, repository link, or field photo gallery when ready. All details below reflect verified scope without invented metrics.]',
      sections: [
        {
          id: 'problem',
          label: '01 Problem',
          heading: 'Digital commerce still assumes fluent reading, typing, and English forms.',
          paragraphs: [
            'Rural artisans and self-help groups in Rajasthan create high-craft textiles, pottery, and handwork, yet mainstream e-commerce onboarding relies on multi-step text forms, SKU spreadsheets, and complex pricing dashboards.',
            'Because listing flows are text-heavy and built around urban workflows, artisans frequently depend on intermediaries to photograph, describe, and price their goods—reducing direct margins and control over their craft identity.',
          ],
        },
        {
          id: 'research',
          label: '02 Field Research & Interviews',
          heading: 'Listening directly to makers and self-help group coordinators.',
          paragraphs: [
            'With Team DevClash at CIT Abu Road, we focused our discovery on how artisans and SHG members actually use phones day to day: voice notes and spoken conversation come naturally, while dense forms cause immediate drop-off.',
            '[PLACEHOLDER: Add specific interview quotes, craft clusters visited around Abu Road / Sirohi / Rajasthan, and field photographs from your conversations with SHGs.]',
          ],
          calloutTitle: 'Key Field Insight',
          calloutBody:
            'Artisans already know their material story, dimensions, and fair price verbally—they just need an interface that listens first and structures the listing afterward.',
        },
        {
          id: 'solution',
          label: '03 Solution',
          heading: 'Speak once to publish a structured storefront listing.',
          paragraphs: [
            'Artisan replaces multi-page seller forms with a guided voice-first capture flow: an artisan snaps a photo of a piece, records a short spoken description in their comfortable language, and reviews an automatically structured draft.',
            'Self-help group coordinators can also manage shared group catalogs so collective batches and individual craft credits remain transparent.',
          ],
        },
        {
          id: 'built',
          label: '04 What I Built',
          heading: 'End-to-end product architecture, voice workflow, and storefront UI.',
          paragraphs: [
            'As founder and developer with Team DevClash, I designed and built the core front-end architecture, voice-capture state machine, low-friction mobile listing flow, and buyer-facing discovery experience.',
            '[PLACEHOLDER: List specific APIs, speech-to-text/translation pipeline, database schema, or backend modules you implemented.]',
          ],
        },
        {
          id: 'next',
          label: "05 What's Next",
          heading: 'Expanding regional dialect coverage and SHG pilot testing.',
          paragraphs: [
            'Next milestones include broader dialect testing with local self-help groups around Sirohi and Abu Road, offline-first draft queuing for low-connectivity villages, and logistics coordination.',
            '[PLACEHOLDER: Add upcoming pilot timeline, partner organizations, or verified adoption numbers once measured.]',
          ],
        },
      ],
    },
  },
  {
    index: '02',
    slug: 'project-two',
    title: 'Project Two [Placeholder]',
    role: 'Full-Stack Developer',
    status: 'Placeholder',
    year: '2026',
    teamOrContext: '[Placeholder Team / Context]',
    categories: ['Web Systems', 'Voice & AI'],
    primaryTag: 'Web Systems',
    outcomeParts: [
      { text: '[Placeholder outcome — replace with ' },
      { text: 'real impact metric', bold: true },
      { text: ' in src/data/projects.ts]' },
    ],
    sliderSummaryParts: [
      { text: '[Placeholder summary] Describe the core user problem, system you engineered, and verified outcome with a ' },
      { text: 'key milestone', bold: true },
      { text: '.' },
    ],
    image: assetUrl('images/project-02.svg'),
    imageAlt: 'Placeholder architectural mockup for Project Two',
    accentColor: '#3D6B5E',
    accentSoft: 'rgba(61, 107, 94, 0.11)',
    isPlaceholder: true,
    ctaLabel: 'View case study',
    caseStudy: {
      lead: '[PLACEHOLDER] Replace this lead summary in src/data/projects.ts with your second project overview, context, and primary engineering contribution.',
      stack: ['TypeScript', 'React', 'Node.js', '[Stack Tag]'],
      privacyOrStatusNote:
        '[Placeholder Case Study — Edit src/data/projects.ts to add your real project title, images, research notes, and verified results.]',
      sections: [
        {
          id: 'problem',
          label: '01 Problem',
          heading: '[Placeholder] Define the core friction or gap.',
          paragraphs: [
            'Describe who encountered this problem, why existing workflows fell short, and what constraints shaped the project.',
          ],
        },
        {
          id: 'research',
          label: '02 Field Research & Interviews',
          heading: '[Placeholder] Share how you validated assumptions.',
          paragraphs: [
            'Summarize user interviews, usability observations, or technical benchmarks gathered before building.',
          ],
        },
        {
          id: 'solution',
          label: '03 Solution',
          heading: '[Placeholder] Explain the product & architecture direction.',
          paragraphs: [
            'Detail the key trade-offs and design decisions that connected user needs to a clean, fast interface.',
          ],
        },
        {
          id: 'built',
          label: '04 What I Built',
          heading: '[Placeholder] Highlight code, systems, and craft.',
          paragraphs: [
            'Break down the front-end, back-end, or AI/data components you owned directly.',
          ],
        },
        {
          id: 'next',
          label: "05 What's Next",
          heading: '[Placeholder] Document learnings and next steps.',
          paragraphs: [
            'Note what shipped, what feedback came back, and how you would evolve the system next.',
          ],
        },
      ],
    },
  },
  {
    index: '03',
    slug: 'project-three',
    title: 'Project Three [Placeholder]',
    role: 'Product & Front-End Engineer',
    status: 'Placeholder',
    year: '2025',
    teamOrContext: '[Placeholder Team / Context]',
    categories: ['Web Systems'],
    primaryTag: 'Web Systems',
    outcomeParts: [
      { text: '[Placeholder outcome — highlight ' },
      { text: 'key performance shift', bold: true },
      { text: ' or architecture win]' },
    ],
    sliderSummaryParts: [
      { text: '[Placeholder summary] Edit this copy in src/data/projects.ts to spotlight your third flagship build and its ' },
      { text: 'measured result', bold: true },
      { text: '.' },
    ],
    image: assetUrl('images/project-03.svg'),
    imageAlt: 'Placeholder system architecture diagram for Project Three',
    accentColor: '#7A4933',
    accentSoft: 'rgba(122, 73, 51, 0.11)',
    isPlaceholder: true,
    ctaLabel: 'View case study',
    caseStudy: {
      lead: '[PLACEHOLDER] Replace this lead paragraph with your third project story—ideal for a developer tool, web platform, or hackathon build.',
      stack: ['React', 'Tailwind CSS', 'PostgreSQL', '[Stack Tag]'],
      privacyOrStatusNote:
        '[Placeholder Case Study — Editable from src/data/projects.ts.]',
      sections: [
        {
          id: 'problem',
          label: '01 Problem',
          heading: '[Placeholder] Context and challenge.',
          paragraphs: ['Explain the problem statement and constraints clearly.'],
        },
        {
          id: 'research',
          label: '02 Field Research & Interviews',
          heading: '[Placeholder] Discovery & observations.',
          paragraphs: ['Outline conversations, testing sessions, or audit findings.'],
        },
        {
          id: 'solution',
          label: '03 Solution',
          heading: '[Placeholder] System design & UX approach.',
          paragraphs: ['Describe the core workflow and interaction model.'],
        },
        {
          id: 'built',
          label: '04 What I Built',
          heading: '[Placeholder] Implementation details.',
          paragraphs: ['List key engineering modules, state patterns, or performance optimizations.'],
        },
        {
          id: 'next',
          label: "05 What's Next",
          heading: '[Placeholder] Reflection & roadmap.',
          paragraphs: ['Share reflections and next iterations.'],
        },
      ],
    },
  },
  {
    index: '04',
    slug: 'project-four',
    title: 'Project Four [Placeholder]',
    role: 'Creative Technologist',
    status: 'Placeholder',
    year: '2025',
    teamOrContext: '[Placeholder Team / Context]',
    categories: ['Creative Code', 'Voice & AI'],
    primaryTag: 'Creative Code',
    outcomeParts: [
      { text: '[Placeholder outcome — replace with ' },
      { text: 'verified adoption', bold: true },
      { text: ' or release detail]' },
    ],
    sliderSummaryParts: [
      { text: '[Placeholder summary] An interactive web experiment or tool built for ' },
      { text: 'speed and tactile feedback', bold: true },
      { text: '—editable in src/data/projects.ts.' },
    ],
    image: assetUrl('images/project-04.svg'),
    imageAlt: 'Placeholder interactive interface visual for Project Four',
    accentColor: '#56437A',
    accentSoft: 'rgba(86, 67, 122, 0.11)',
    isPlaceholder: true,
    ctaLabel: 'View case study',
    caseStudy: {
      lead: '[PLACEHOLDER] Replace this lead summary with your fourth project—for example an open-source tool, hackathon win, or interactive interface.',
      stack: ['TypeScript', 'Canvas 2D', 'GSAP', '[Stack Tag]'],
      privacyOrStatusNote:
        '[Placeholder Case Study — Editable from src/data/projects.ts.]',
      sections: [
        {
          id: 'problem',
          label: '01 Problem',
          heading: '[Placeholder] Why this needed to exist.',
          paragraphs: ['Describe the motivation and user pain point.'],
        },
        {
          id: 'research',
          label: '02 Field Research & Interviews',
          heading: '[Placeholder] User & community feedback.',
          paragraphs: ['Summarize what users or peers told you during exploration.'],
        },
        {
          id: 'solution',
          label: '03 Solution',
          heading: '[Placeholder] Core interaction & craft.',
          paragraphs: ['Walk through the visual and technical design choices.'],
        },
        {
          id: 'built',
          label: '04 What I Built',
          heading: '[Placeholder] Engineering breakdown.',
          paragraphs: ['Detail rendering, APIs, or accessibility work you authored.'],
        },
        {
          id: 'next',
          label: "05 What's Next",
          heading: '[Placeholder] Future direction.',
          paragraphs: ['Document planned improvements.'],
        },
      ],
    },
  },
  {
    index: '05',
    slug: 'playground',
    title: 'Playground',
    role: 'Creative Coder',
    status: 'Live Lab',
    year: 'Ongoing',
    teamOrContext: 'Self-initiated Experiments',
    categories: ['Creative Code'],
    primaryTag: 'Creative Code',
    outcomeParts: [
      { text: 'Interactive ' },
      { text: '6 live sketches', bold: true },
      { text: ' built with Canvas 2D & WebGL shaders in browser' },
    ],
    sliderSummaryParts: [
      { text: 'Small creative-code sketches running live in the browser—fluid ink, monsoon ripples, kinetic type, and generative geometry running at ' },
      { text: '60fps', bold: true },
      { text: '.' },
    ],
    image: assetUrl('images/playground-cover.svg'),
    imageAlt: 'Creative-code Playground visual preview showing generative ink ripples and kinetic type grid',
    accentColor: '#1F1F1D',
    accentSoft: 'rgba(17, 17, 17, 0.08)',
    isExternalRoute: '/playground',
    ctaLabel: 'Open the playground',
    caseStudy: {
      lead: 'Live browser sketches exploring tactile motion, fluid shaders, and kinetic typography.',
      stack: ['WebGL', 'Canvas 2D', 'GLSL', 'TypeScript'],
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
