/**
 * Single source of truth for all student-specific portfolio data.
 *
 * To create a portfolio for a new student, edit ONLY this file.
 * Any optional string left as "" or array left as [] is hidden automatically.
 */

export type AccentColor = "violet" | "cyan" | "blue" | "teal";

export type SocialLink = {
  label: string;
  href: string;
  /** Icon name: "Linkedin" | "Instagram" | "Github" | "Globe" | "Mail" */
  icon: string;
};

export type SkillItem = {
  label: string;
  /** Optional icon name from the iconMap in src/routes/index.tsx */
  icon?: string;
};

export type SkillGroup = {
  title: string;
  accent?: AccentColor;
  icon?: string;
  items: SkillItem[];
};

export type ProjectItem = {
  title: string;
  description: string;
  code?: string;
  link?: string;
  icon?: string;
};

export type CertificationItem = {
  title: string;
  issuer?: string;
  year?: string;
  link?: string;
  icon?: string;
};

export type LaunchpadItem = {
  title: string;
  category: string;
  icon?: string;
  accent?: AccentColor;
};

export interface StudentProfile {
  fullName: string;
  displayName: string;
  brandName: string;
  initials: string;
  email: string;
  phone: string;
  /** Optional digits-only WhatsApp number; defaults to digits extracted from `phone`. */
  whatsappNumber?: string;
  college: string;
  collegeShort?: string;
  degree: string;
  degreeShort: string;
  /** Leave "" if branch should not be displayed. */
  branch: string;
  academicYear: string;
  division: string;
  educationWatermark?: string;

  socials: SocialLink[];

  hero: {
    eyebrow: string;
    greeting: string;
    /** Split full name styling: first part plain, highlight part gradient. */
    nameFirst: string;
    nameHighlight: string;
    roles: string[];
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    codeTag: string;
    chipLabel: string;
    topCard: { title: string; subtitle: string; icon?: string };
    bottomCard: { title: string; subtitle: string; icon?: string };
    metaText?: string;
  };

  about: {
    eyebrow: string;
    headingLine1: string;
    headingHighlight: string;
    description: string;
    educationKicker: string;
    focusKicker: string;
    focusTitle: string;
    focusMain: string;
    focusCopy: string;
    quote: string;
  };

  skillsSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    footnote: string;
  };

  /** Grouped skills & interests rendered as glassmorphism cards. */
  skills: SkillGroup[];
  /** Optional standalone interests list (hidden when empty). */
  interests: string[];
  /** Optional standalone hobbies list (hidden when empty). */
  hobbies: string[];

  projectsSection?: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };
  /** Optional projects list (hidden when empty). */
  projects: ProjectItem[];

  certificationsSection?: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };
  /** Optional certifications list (hidden when empty). */
  certifications: CertificationItem[];

  launchpadsSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    footnote: string;
  };
  /** Learning programs / launchpads (hidden when empty). */
  launchpads: LaunchpadItem[];

  educationSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };

  contactSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    emailButtonLabel: string;
    whatsappButtonLabel: string;
    formStep: string;
    formTitle: string;
    formSubtitle: string;
    privacyNote: string;
  };

  closing: {
    highlight: string;
    rest: string;
  };

  footer: {
    tagline: string;
  };

  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
}

export const student: StudentProfile = {
  fullName: "Vedika Mane",
  displayName: "Vedika Mane",
  brandName: "Vedika",
  initials: "VM",
  email: "vedikamane09@gmail.com",
  phone: "+91 9604113441",
  whatsappNumber: "919604113441",
  college: "JD College of Engineering and Management, Nagpur",
  collegeShort: "",
  degree: "Bachelor of Technology",
  degreeShort: "B.Tech",
  branch: "",
  academicYear: "1st Year",
  division: "C",
  educationWatermark: "01",

  socials: [],

  hero: {
    eyebrow: "Welcome to my portfolio",
    greeting: "Hi, I'm",
    nameFirst: "Vedika",
    nameHighlight: "Mane",
    roles: [
      "AI Mastery Learner",
      "B.Tech Student",
      "Digital Marketing Enthusiast",
      "Finance & Analytics Explorer",
      "Creative Design Enthusiast",
    ],
    description:
      "I'm Vedika Mane, a 1st Year B.Tech student (Division C) at JD College of Engineering and Management, Nagpur. I explore artificial intelligence, finance, analytics, technology, marketing, and creative design through continuous learning.",
    primaryCtaLabel: "Explore My Skills",
    secondaryCtaLabel: "Let's Connect",
    codeTag: "< ai & beyond />",
    chipLabel: "B.TECH STUDENT",
    topCard: {
      title: "AI Mastery",
      subtitle: "Launchpad learning path",
      icon: "Brain",
    },
    bottomCard: {
      title: "Focused on",
      subtitle: "AI · Finance · Design · Media",
      icon: "Compass",
    },
  },

  about: {
    eyebrow: "A little about me",
    headingLine1: "Curiosity Across",
    headingHighlight: "AI, Finance & Creativity",
    description:
      "I'm currently pursuing my 1st Year of B.Tech (Division C) at JD College of Engineering and Management, Nagpur. My interests bring together artificial intelligence, web development, data analytics, and ethical hacking with finance, business analytics, management consulting, digital marketing, media, creative design, and research.",
    educationKicker: "Where I am now",
    focusKicker: "What drives me",
    focusTitle: "AI, Finance & Creative Tech",
    focusMain: "AI Mastery Launchpad",
    focusCopy:
      "Exploring artificial intelligence, finance, business analytics, digital marketing, creative design, media, and research across 22 areas of interest.",
    quote:
      "Curiosity across technology, finance, and creativity shapes how I learn and explore new ideas.",
  },

  skillsSection: {
    eyebrow: "What I explore",
    headingStart: "Skills &",
    headingHighlight: "Interests.",
    description:
      "Areas of interest I explore across AI and technology, finance and consulting, creative design and media, and marketing, events, and research.",
    footnote:
      "Areas of interest and active learning — continuously growing with curiosity and practice.",
  },

  skills: [
    {
      title: "AI, Tech & Analytics",
      accent: "violet",
      icon: "Brain",
      items: [
        { label: "Artificial Intelligence", icon: "Brain" },
        { label: "Prompt AI", icon: "Sparkles" },
        { label: "Vibe Code with AI", icon: "Terminal" },
        { label: "Web Development", icon: "Code2" },
        { label: "Data Analytics with Python", icon: "Database" },
        { label: "Ethical Hacking", icon: "ShieldCheck" },
      ],
    },
    {
      title: "Finance, Business & Consulting",
      accent: "cyan",
      icon: "TrendingUp",
      items: [
        { label: "Stock Market and Finance", icon: "TrendingUp" },
        { label: "Banking and Finance", icon: "Landmark" },
        { label: "Investment Banking", icon: "Building2" },
        { label: "Accounting and Taxation", icon: "Calculator" },
        { label: "Business Analytics", icon: "BarChart3" },
        { label: "Management Consulting", icon: "Briefcase" },
      ],
    },
    {
      title: "Creative, Media & Design",
      accent: "blue",
      icon: "Palette",
      items: [
        { label: "UI/UX Design", icon: "LayoutDashboard" },
        { label: "VFX & Animation", icon: "Film" },
        { label: "Photography", icon: "Camera" },
        { label: "Illustrations and Doodling", icon: "PenTool" },
        { label: "Fashion Design", icon: "Shirt" },
        { label: "Social Media Content Creation", icon: "Share2" },
      ],
    },
    {
      title: "Marketing, Events & Research",
      accent: "teal",
      icon: "Megaphone",
      items: [
        { label: "Digital Marketing", icon: "Megaphone" },
        { label: "Event Management", icon: "Calendar" },
        { label: "Journalism", icon: "Newspaper" },
        { label: "Research Design and Thesis", icon: "BookOpen" },
      ],
    },
  ],

  interests: [],
  hobbies: [],

  projectsSection: {
    eyebrow: "Selected work",
    headingStart: "Featured",
    headingHighlight: "Projects.",
    description: "Practical work, experiments, and projects built while learning.",
  },
  projects: [],

  certificationsSection: {
    eyebrow: "Credentials",
    headingStart: "Certifications &",
    headingHighlight: "Courses.",
    description: "Verified courses and certifications earned along the way.",
  },
  certifications: [],

  launchpadsSection: {
    eyebrow: "Launchpad & Learning",
    headingStart: "My Learning",
    headingHighlight: "Launchpad.",
    description:
      "Highlighting my focused launchpad path as I build a strong foundation in artificial intelligence.",
    footnote:
      "Focused learning path supporting my curiosity across AI, technology, finance, and creative domains.",
  },
  launchpads: [
    {
      title: "AI Mastery",
      category: "Featured Launchpad",
      icon: "Brain",
      accent: "cyan",
    },
  ],

  educationSection: {
    eyebrow: "The foundation",
    headingStart: "Growing with",
    headingHighlight: "every semester.",
    description:
      "Bachelor of Technology (B.Tech) at JD College of Engineering and Management, Nagpur. 1st Year, Division C, combining academic foundations with broad interests across technology, finance, marketing, design, and research.",
  },

  contactSection: {
    eyebrow: "A message starts it",
    headingStart: "Let's Connect & Explore",
    headingHighlight: "Ideas.",
    description:
      "Want to connect about AI, technology, finance, marketing, or creative collaborations? Feel free to reach out.",
    emailButtonLabel: "Email Me",
    whatsappButtonLabel: "WhatsApp",
    formStep: "01 / SAY HELLO",
    formTitle: "Send a message",
    formSubtitle: "Your note goes straight to my portfolio inbox.",
    privacyNote: "Your contact details are only used to respond to your message.",
  },

  closing: {
    highlight: "Curiosity.",
    rest: "Intelligence. Creativity.",
  },

  footer: {
    tagline: "Driven by curiosity and continuous learning.",
  },

  seo: {
    title: "Vedika Mane | Portfolio",
    description:
      "Meet Vedika Mane, a 1st Year B.Tech student (Division C) at JD College of Engineering and Management, Nagpur exploring AI Mastery, technology, finance, marketing, creative design, and research.",
    ogTitle: "Vedika Mane | Portfolio",
    ogDescription:
      "1st Year B.Tech student at JD College of Engineering and Management, Nagpur exploring AI Mastery, technology, finance, marketing, design, and research.",
  },
};

export function getEmailHref(profile: StudentProfile = student): string {
  return `mailto:${profile.email}`;
}

export function getPhoneHref(profile: StudentProfile = student): string {
  return `tel:${profile.phone.replace(/\s+/g, "")}`;
}

export function getWhatsAppHref(profile: StudentProfile = student): string {
  const digits = (profile.whatsappNumber || profile.phone).replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}
