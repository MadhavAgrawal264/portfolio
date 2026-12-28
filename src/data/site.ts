import { assetUrl } from '../utils/assetUrl';

export interface SocialLink {
  label: string;
  displayValue: string;
  href: string;
}

export interface SkillItem {
  name: string;
  level?: string;
}

export interface SkillCategory {
  title: string;
  items: SkillItem[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  highlights: string[];
}

export interface LeadershipEntry {
  role: string;
  organization: string;
  period: string;
  badge?: string;
  summary: string;
  points: string[];
}

export interface AchievementEntry {
  title: string;
  subtitle: string;
  description: string;
}

export interface WorkshopEntry {
  title: string;
  meta: string;
  status: string;
  details: string;
}

export const SITE = {
  name: 'Madhav Agrawal',
  wordmarkTop: 'MADHAV',
  wordmarkBottom: 'AGRAWAL',
  roleLine: 'B.Tech Computer Science Student | Web Development | AI-Assisted Product Building',
  location: 'Abu Road, Rajasthan, India',
  timezone: 'Asia/Kolkata',
  resumeFileName: 'Madhav_Agrawal_Resume.pdf',
  resumeUrl: assetUrl('Madhav_Agrawal_Resume.pdf'),
  heroRoles: [
    ['B.TECH CSE', 'STUDENT'],
    ['WEB DEV &', 'AI BUILDING'],
    ['ARTISAN &', 'SKILLSETU'],
  ],
  heroHintDesktop: 'Move to stir the ink. Click to drop more.',
  heroHintTouch: 'Tap to drop some ink.',
  introStatement:
    'I am a first-year B.Tech Computer Science and Engineering student building web prototypes like Artisan and SkillSetu through product thinking, research, and AI-assisted development.',
  marqueeSkills: [
    'HTML (ADVANCED)',
    'CSS (INTERMEDIATE)',
    'JAVASCRIPT',
    'PYTHON',
    'C++',
    'MYSQL',
    'GIT & GITHUB',
    'AI-ASSISTED PRODUCT BUILDING',
  ],
  skillCategories: [
    {
      title: 'Web Development',
      items: [
        { name: 'HTML', level: 'Advanced' },
        { name: 'CSS', level: 'Intermediate' },
        { name: 'JavaScript', level: 'Beginner' },
      ],
    },
    {
      title: 'Programming',
      items: [
        { name: 'Python', level: 'Intermediate' },
        { name: 'C++', level: 'Intermediate' },
      ],
    },
    {
      title: 'Database',
      items: [{ name: 'MySQL', level: 'Beginner' }],
    },
    {
      title: 'Development Tools',
      items: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'Visual Studio Code' },
      ],
    },
    {
      title: 'AI & Productivity',
      items: [
        { name: 'ChatGPT' },
        { name: 'Claude' },
        { name: 'Antigravity' },
        { name: 'Notion AI' },
        { name: 'Canva' },
      ],
    },
    {
      title: 'Currently Learning',
      items: [
        { name: 'Data Structures & Algorithms in C++', level: 'In Progress' },
        { name: 'Apna College Sigma X', level: 'Enrolled' },
      ],
    },
  ] as SkillCategory[],
  about: {
    eyebrow: 'About',
    headlineTop: "HI, I'M",
    headlineBottom: 'MADHAV.',
    portraitSrc: assetUrl('images/madhav-portrait.jpg'),
    portraitAlt: 'Portrait of Madhav Agrawal',
    portraitCaptionDesktop: 'Stir the tray. It develops again.',
    portraitCaptionTouch: 'Tap to drop ink. Watch it develop.',
    bioParagraphs: [
      'I am a first-year B.Tech Computer Science and Engineering student interested in frontend and full-stack web development, Python, and AI-assisted product development.',
      'I enjoy transforming ideas into functional digital products by combining technology, product thinking, research, and creative problem-solving.',
      'I have worked on independent web development projects and team-based innovation projects, including Artisan and SkillSetu. My experience includes product planning, UI/UX direction, AI-assisted coding, testing, debugging, presentations, and project coordination.',
      'I am continuously learning new technologies and looking for opportunities to gain practical experience and contribute to meaningful projects.',
    ],
    internshipObjective:
      'Open to remote internship opportunities in Software Development, Web Development, and General IT.',
    languages: [
      { name: 'Hindi', level: 'Fluent' },
      { name: 'English', level: 'Intermediate' },
    ],
  },
  education: [
    {
      degree: 'Bachelor of Technology – Computer Science and Engineering',
      institution: 'Chartered Institute of Technology, Abu Road',
      period: '2026–2030 (Expected)',
      highlights: ['First-year undergraduate CSE student'],
    },
    {
      degree: 'Senior Secondary & Secondary (CBSE)',
      institution: 'H.G. International School',
      period: 'Completed',
      highlights: ['Class XII – CBSE: 85.6%', 'Class X – CBSE: 86.4%'],
    },
  ] as EducationEntry[],
  leadership: [
    {
      role: 'Co-Founder',
      organization: 'HackBro',
      period: 'Planned Launch: 1 January 2027',
      badge: 'Upcoming Initiative',
      summary:
        'Co-founding a student-led technology community and hackathon-organising initiative intended to encourage technology learning, innovation, and student collaboration.',
      points: [
        'Planned responsibilities: event planning, sponsorship & partnership outreach, marketing, volunteer and team coordination, community building, budgeting, and operations.',
        'Presented as an upcoming initiative ahead of its planned 1 January 2027 launch, not completed event-organising experience.',
      ],
    },
    {
      role: 'Campus Ambassador',
      organization: 'Techfest, IIT Bombay',
      period: '2026–27',
      badge: 'Official Selection Letter',
      summary:
        'Officially selected as a Campus Ambassador for Techfest, IIT Bombay (2026–27) with an official selection letter.',
      points: [
        'Student outreach, faculty coordination, workshop and event promotion, registration awareness, and campus student engagement.',
      ],
    },
  ] as LeadershipEntry[],
  achievements: [
    {
      title: 'iStart Rajasthan — District-Level Winner',
      subtitle: 'Artisan Project',
      description:
        'Won the district-level iStart Rajasthan competition with the Artisan digital marketplace prototype.',
    },
    {
      title: 'iStart Rajasthan — State-Level Participant & Presenter',
      subtitle: 'Artisan Project',
      description:
        'Progressed beyond the district round to the state-level event and presented Artisan there, receiving positive feedback from judges on the focus on genuine artisans and encouragement to continue developing it.',
    },
    {
      title: 'Geetanjali University — Academic Felicitation',
      subtitle: 'Class XII Academic Performance',
      description:
        'Received an academic felicitation and certificate recognizing Class XII board performance.',
    },
  ] as AchievementEntry[],
  workshops: [
    {
      title: 'Two-Day Cybersecurity Workshop',
      meta: '12–13 October 2026',
      status: 'Certificate-Bearing Workshop',
      details:
        'Learned fundamentals of network defense, traffic analysis, network security, cyber threats, and vulnerabilities.',
    },
    {
      title: 'Apna College — Sigma X',
      meta: 'Ongoing Learning',
      status: 'Currently Enrolled',
      details:
        'Ongoing structured learning in programming and technical development (not listed as a completed certification).',
    },
  ] as WorkshopEntry[],
  presentations: [
    'Presented Artisan at the iStart Rajasthan state-level event.',
    'Presented Artisan at college Engineering Day.',
    'Presented SkillSetu during the Smart India Hackathon internal college round.',
    'Comfortable delivering presentations in both Hindi and English.',
  ],
  contact: {
    eyebrow: 'Contact',
    headingTop: "LET'S",
    headingBottom: 'CONNECT!',
    email: 'iammadhav264@gmail.com',
    phoneDisplay: '+91 8209447990',
    phoneHref: 'tel:+918209447990',
    footerPromptDesktop: 'One more stir before you go?',
    footerPromptTouch: 'Tap for one more drop.',
    socials: [
      {
        label: 'LinkedIn',
        displayValue: 'linkedin.com/in/madhav-agrawal-100286430',
        href: 'https://www.linkedin.com/in/madhav-agrawal-100286430',
      },
      {
        label: 'GitHub',
        displayValue: 'github.com/MadhavAgrawal264',
        href: 'https://github.com/MadhavAgrawal264',
      },
    ] as SocialLink[],
  },
  loaderText: 'Stirring the ink',
  copyrightYear: new Date().getFullYear(),
} as const;
