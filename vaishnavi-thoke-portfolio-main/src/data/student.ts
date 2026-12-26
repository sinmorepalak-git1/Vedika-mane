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
  fullName: "Pallavi Jaiswal",
  displayName: "Pallavi Jaiswal",
  brandName: "Pallavi",
  initials: "PJ",
  email: "jaiswalpallavi338@gmail.com",
  phone: "+91 7054048404",
  whatsappNumber: "917054048404",
  college: "G.H. Raisoni University, Amravati",
  collegeShort: "",
  degree: "Bachelor of Technology",
  degreeShort: "B.Tech",
  branch: "",
  academicYear: "Fourth Year",
  division: "B",
  educationWatermark: "04",

  // Replace these placeholder URLs with the student's actual social profile URLs.
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "Linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/", icon: "Instagram" },
  ],

  hero: {
    eyebrow: "Welcome to my portfolio",
    greeting: "Hi, I'm",
    nameFirst: "Pallavi",
    nameHighlight: "Jaiswal",
    roles: [
      "Digital Marketing Enthusiast",
      "Content Creator",
      "Social Media Enthusiast",
      "Creative Professional",
    ],
    description:
      "I'm Pallavi Jaiswal, a fourth-year B.Tech student at G.H. Raisoni University, Amravati. I'm passionate about digital marketing and social media content creation. I enjoy exploring creative ideas, developing marketing skills, and creating engaging digital experiences.",
    primaryCtaLabel: "Explore My Skills",
    secondaryCtaLabel: "Let's Connect",
    codeTag: "< creating />",
    chipLabel: "B.TECH STUDENT",
    topCard: {
      title: "Creative mindset",
      subtitle: "Exploring digital trends daily",
      icon: "Sparkles",
    },
    bottomCard: {
      title: "Focused on",
      subtitle: "Marketing · Content Creation",
      icon: "Compass",
    },
  },

  about: {
    eyebrow: "A little about me",
    headingLine1: "Creativity Meets",
    headingHighlight: "Digital Innovation",
    description:
      "I'm currently pursuing my fourth year of B.Tech at G.H. Raisoni University, Amravati. I have a strong interest in digital marketing and social media content creation. I enjoy exploring digital trends, developing creative strategies, and continuously learning new skills.",
    educationKicker: "Where I am now",
    focusKicker: "What drives me",
    focusTitle: "Digital Marketing & Content",
    focusMain: "Creative Professional",
    focusCopy:
      "Exploring digital trends, creative strategies, and engaging social media content creation.",
    quote: "Great digital experiences begin with curiosity, creativity, and clear storytelling.",
  },

  skillsSection: {
    eyebrow: "What I focus on",
    headingStart: "Skills &",
    headingHighlight: "Interests.",
    description:
      "Areas I actively explore across digital marketing and social media content creation.",
    footnote: "Core areas of interest and learning — continuously growing with practice.",
  },

  skills: [
    {
      title: "Digital Marketing",
      accent: "violet",
      icon: "Megaphone",
      items: [
        { label: "Digital Marketing", icon: "TrendingUp" },
        { label: "Social Media Marketing", icon: "Share2" },
        { label: "Digital Promotion", icon: "Sparkles" },
      ],
    },
    {
      title: "Content Creation",
      accent: "cyan",
      icon: "Video",
      items: [
        { label: "Social Media Content Creation", icon: "Share2" },
        { label: "Creative Content Ideas", icon: "Lightbulb" },
        { label: "Digital Storytelling", icon: "PenLine" },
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
    eyebrow: "Continuous learning",
    headingStart: "My Learning",
    headingHighlight: "Journey.",
    description:
      "Focused launchpad programs supporting my growth in digital marketing and content creation.",
    footnote:
      "Each program reflects a learning path I am exploring to strengthen my creative and marketing foundation.",
  },
  launchpads: [
    {
      title: "Digital Marketing Launchpad",
      category: "Marketing",
      icon: "Megaphone",
      accent: "violet",
    },
    {
      title: "Content Creation Launchpad",
      category: "Media",
      icon: "Video",
      accent: "cyan",
    },
  ],

  educationSection: {
    eyebrow: "The foundation",
    headingStart: "Growing with",
    headingHighlight: "every semester.",
    description:
      "Bachelor of Technology (B.Tech) at G.H. Raisoni University, Amravati. Fourth Year, Division B, combining academic learning with a passion for digital marketing and creative content.",
  },

  contactSection: {
    eyebrow: "A message starts it",
    headingStart: "Let's Connect & Create Something",
    headingHighlight: "Amazing.",
    description:
      "Have an idea, a collaboration in mind, or want to talk about digital marketing and content creation? I'd love to hear from you.",
    emailButtonLabel: "Email Me",
    whatsappButtonLabel: "WhatsApp",
    formStep: "01 / SAY HELLO",
    formTitle: "Send a message",
    formSubtitle: "Your note goes straight to my portfolio inbox.",
    privacyNote: "Your contact details are only used to respond to your message.",
  },

  closing: {
    highlight: "Creativity.",
    rest: "Strategy. Growth.",
  },

  footer: {
    tagline: "Crafted with creativity and continuous learning.",
  },

  seo: {
    title: "Pallavi Jaiswal | Portfolio",
    description:
      "Meet Pallavi Jaiswal, a Fourth Year B.Tech student at G.H. Raisoni University, Amravati passionate about digital marketing and social media content creation.",
    ogTitle: "Pallavi Jaiswal | Portfolio",
    ogDescription:
      "Fourth Year B.Tech student at G.H. Raisoni University, Amravati exploring digital marketing and social media content creation.",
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
