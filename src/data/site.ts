import { assetUrl } from '../utils/assetUrl';

export interface SocialLink {
  label: string;
  displayValue: string;
  href: string;
  placeholder?: boolean;
}

export const SITE = {
  name: 'Madhav Agrawal',
  wordmarkTop: 'MADHAV',
  wordmarkBottom: 'AGRAWAL',
  roleLine: 'Developer and founder building Artisan',
  location: 'Rajasthan, India',
  timezone: 'Asia/Kolkata',
  heroRoles: [
    ['DEVELOPER', '& FOUNDER'],
    ['BUILDING', 'ARTISAN'],
    ['CREATIVE', 'ENGINEER'],
  ],
  heroHintDesktop: 'Move to stir the ink. Click to drop more.',
  heroHintTouch: 'Tap to drop some ink.',
  introStatement:
    '[PLACEHOLDER INTRO] I build voice-first software and thoughtful web systems shaped by real field research. Right now I am building Artisan with Team DevClash in Rajasthan.',
  skills: [
    'TYPESCRIPT & REACT',
    'VOICE-FIRST SYSTEMS',
    'PRODUCT ARCHITECTURE',
    'DESIGN SYSTEMS',
    'WEBGL & SHADERS',
    'CREATIVE CODE',
    'FULL-STACK WEB',
  ],
  about: {
    eyebrow: 'About',
    headlineTop: "HI, I'M",
    headlineBottom: 'MADHAV.',
    portraitSrc: assetUrl('images/portrait-placeholder.svg'),
    portraitAlt:
      'Monochrome darkroom portrait placeholder for Madhav Agrawal — replace with personal photograph',
    portraitCaptionDesktop: 'Stir the tray. It develops again.',
    portraitCaptionTouch: 'Tap to drop ink. Watch it develop.',
    bioPrimary:
      '[Placeholder bio] I am a developer and founder based in Rajasthan, India, building Artisan alongside Team DevClash. My work focuses on turning field conversations into fast, accessible digital tools.',
    bioEducation:
      'Education: CIT Abu Road — [Placeholder: Degree, Branch, Graduation Year].',
    bioInterests:
      '[Placeholder interests] Outside of shipping software, I spend time exploring creative coding, shader math, typography, and local craft communities across Rajasthan.',
  },
  contact: {
    eyebrow: 'Contact',
    headingTop: "LET'S",
    headingBottom: 'CONNECT!',
    email: 'madhav@example.com', // [PLACEHOLDER: Replace with your real email]
    emailPlaceholderNote: true,
    footerPromptDesktop: 'One more stir before you go?',
    footerPromptTouch: 'Tap for one more drop.',
    socials: [
      {
        label: 'LinkedIn',
        displayValue: 'linkedin.com/in/madhav-agrawal-placeholder',
        href: 'https://linkedin.com',
        placeholder: true,
      },
      {
        label: 'GitHub',
        displayValue: 'github.com/madhav-agrawal-placeholder',
        href: 'https://github.com',
        placeholder: true,
      },
    ] as SocialLink[],
  },
  loaderText: 'Stirring the ink',
  copyrightYear: new Date().getFullYear(),
} as const;
