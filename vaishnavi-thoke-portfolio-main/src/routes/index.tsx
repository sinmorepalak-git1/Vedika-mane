import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Bitcoin,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  Camera,
  CheckCircle2,
  Code2,
  Compass,
  Database,
  Film,
  Github,
  Globe,
  GraduationCap,
  HeartHandshake,
  Instagram,
  Landmark,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Linkedin,
  LoaderCircle,
  Mail,
  Megaphone,
  Menu,
  Newspaper,
  Palette,
  PenLine,
  PenTool,
  Rocket,
  Scale,
  Send,
  Share2,
  ShieldCheck,
  Shirt,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";

import {
  getEmailHref,
  getWhatsAppHref,
  student,
  type AccentColor,
  type SkillGroup,
} from "@/data/student";
import { submitContactMessage } from "@/lib/contact.functions";

const ICON_MAP: Record<string, LucideIcon> = {
  Award,
  BarChart3,
  Bitcoin,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  Camera,
  Code2,
  Compass,
  Database,
  Film,
  Github,
  Globe,
  GraduationCap,
  HeartHandshake,
  Instagram,
  Landmark,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Linkedin,
  Mail,
  Megaphone,
  Newspaper,
  Palette,
  PenLine,
  PenTool,
  Rocket,
  Scale,
  Share2,
  ShieldCheck,
  Shirt,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  Video,
};

function getIcon(name?: string, fallback: LucideIcon = Sparkles): LucideIcon {
  if (!name) return fallback;
  return ICON_MAP[name] ?? fallback;
}

function getArticle(phrase: string) {
  return /^[aeiou]/i.test(phrase) ? "an" : "a";
}

function padTwo(n: number) {
  return String(n).padStart(2, "0");
}

function buildNavigation() {
  const items = [{ label: "Home", href: "#home" }, { label: "About", href: "#about" }];
  if (student.skills.length > 0 || student.interests.length > 0 || student.hobbies.length > 0) {
    items.push({ label: "Skills", href: "#skills" });
  }
  if (student.projects.length > 0) {
    items.push({ label: "Projects", href: "#projects" });
  }
  if (student.launchpads.length > 0) {
    items.push({ label: "Programs", href: "#programs" });
  }
  if (student.certifications.length > 0) {
    items.push({ label: "Certifications", href: "#certifications" });
  }
  items.push({ label: "Education", href: "#education" });
  items.push({ label: "Contact", href: "#contact" });
  return items;
}

type ContactFeedback = {
  kind: "success" | "notice" | "error";
  message: string;
} | null;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: student.seo.title },
      { name: "description", content: student.seo.description },
      { property: "og:title", content: student.seo.ogTitle },
      { property: "og:description", content: student.seo.ogDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<ContactFeedback>(null);
  const sendContact = useServerFn(submitContactMessage);

  const roles = student.hero.roles.length > 0 ? student.hero.roles : [student.degreeShort];
  const navigation = buildNavigation();
  const emailHref = getEmailHref(student);
  const whatsappHref = getWhatsAppHref(student);

  const TopCardIcon = getIcon(student.hero.topCard.icon, Sparkles);
  const BottomCardIcon = getIcon(student.hero.bottomCard.icon, Compass);

  useEffect(() => {
    let wordIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const currentRole = roles[wordIndex] ?? roles[0] ?? "";
      setRoleIndex(wordIndex);
      characterIndex += deleting ? -1 : 1;
      setTypedRole(currentRole.slice(0, characterIndex));

      let delay = 82;
      if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        delay = 1_300;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % roles.length;
        delay = 250;
      }

      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, 420);
    return () => window.clearTimeout(timer);
    // roles is derived from static student data
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const values = new FormData(form);
    setSubmitting(true);
    setFeedback(null);

    try {
      const result = await sendContact({
        data: {
          name: String(values.get("name") ?? ""),
          email: String(values.get("email") ?? ""),
          message: String(values.get("message") ?? ""),
          website: String(values.get("website") ?? ""),
        },
      });

      if (!result.ok) {
        setFeedback({
          kind: "error",
          message: "Your message could not be saved. Please try again.",
        });
      } else {
        form.reset();
        setFeedback(
          result.emailSent
            ? {
                kind: "success",
                message: "Your message is saved. Thanks for reaching out!",
              }
            : {
                kind: "notice",
                message:
                  "Your message is safely saved, but the owner email alert is unavailable right now.",
              },
        );
      }
    } catch {
      setFeedback({
        kind: "error",
        message: "Something went wrong while sending your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);
  const activeRole = roles[roleIndex] ?? roles[0] ?? "";

  const extraSkillGroups: SkillGroup[] = [];
  if (student.interests.length > 0) {
    extraSkillGroups.push({
      title: "Interests",
      accent: "blue",
      icon: "Compass",
      items: student.interests.map((label) => ({ label, icon: "Sparkles" })),
    });
  }
  if (student.hobbies.length > 0) {
    extraSkillGroups.push({
      title: "Hobbies",
      accent: "teal",
      icon: "HeartHandshake",
      items: student.hobbies.map((label) => ({ label, icon: "Sparkles" })),
    });
  }
  const allSkillGroups = [...student.skills, ...extraSkillGroups];

  const heroMetaText =
    student.hero.metaText ||
    [
      `${student.academicYear} ${student.degreeShort}`,
      student.branch || "",
      student.collegeShort || student.college,
    ]
      .filter(Boolean)
      .join(" · ");

  const educationSummaryParts = [
    student.degreeShort + (student.branch ? ` — ${student.branch}` : ""),
  ];
  const educationSubline = [
    student.academicYear,
    student.division ? `Division ${student.division}` : "",
    student.college + (student.collegeShort ? ` (${student.collegeShort})` : ""),
  ]
    .filter(Boolean)
    .join(" · ");

  const hasSkillsSection = allSkillGroups.length > 0;
  const projectsSection = student.projectsSection ?? {
    eyebrow: "Selected work",
    headingStart: "Featured",
    headingHighlight: "Projects.",
    description: "Practical work and projects built while learning.",
  };
  const certificationsSection = student.certificationsSection ?? {
    eyebrow: "Credentials",
    headingStart: "Certifications &",
    headingHighlight: "Courses.",
    description: "Courses and certifications earned along the way.",
  };

  return (
    <div className="portfolio-site">
      <div className="ambient-field" aria-hidden="true">
        <div className="ambient-orb ambient-orb--violet" />
        <div className="ambient-orb ambient-orb--cyan" />
        <div className="particle-cloud">
          {Array.from({ length: 16 }, (_, index) => (
            <span className="particle" key={index} />
          ))}
        </div>
      </div>

      <header className="site-header">
        <div className="nav-shell">
          <a className="brand" href="#home" onClick={closeMenu} aria-label={`${student.fullName} home`}>
            <span className="brand-mark">{student.initials}</span>
            <span className="brand-name">
              {student.brandName}
              <span>.</span>
            </span>
          </a>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav
            className={`main-navigation${menuOpen ? " is-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a href={item.href} key={item.label} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="nav-talk" href="#contact" onClick={closeMenu}>
              {student.hero.secondaryCtaLabel} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>{student.hero.eyebrow}</span>
            </div>
            <p className="hero-greeting">{student.hero.greeting}</p>
            <h1 className="hero-title" id="hero-title">
              {student.hero.nameFirst} <span>{student.hero.nameHighlight}</span>
            </h1>
            <p className="hero-role" aria-label={typedRole || activeRole}>
              <span className="role-prefix">I&apos;m {getArticle(activeRole)} </span>
              <span className="typed-role" aria-hidden="true">
                {typedRole}
              </span>
              <span className="typing-caret" aria-hidden="true" />
            </p>
            <p className="hero-description">{student.hero.description}</p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={hasSkillsSection ? "#skills" : "#about"}
              >
                {student.hero.primaryCtaLabel} <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="button button-quiet" href="#contact">
                {student.hero.secondaryCtaLabel} <ArrowDownRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-meta">
              <span className="availability-dot" aria-hidden="true" />
              <span>{heroMetaText}</span>
            </div>
          </div>

          <div className="portrait-column" aria-label={`${student.fullName} monogram`}>
            <div className="portrait-orbit portrait-orbit--outer" />
            <div className="portrait-orbit portrait-orbit--middle" />
            <div className="portrait-orbit portrait-orbit--inner">
              <div className="portrait-surface">
                <div className="portrait-scanline" aria-hidden="true" />
                <span className="portrait-monogram">{student.initials}</span>
                <span className="portrait-code" aria-hidden="true">
                  {student.hero.codeTag}
                </span>
                <span className="portrait-chip">
                  <GraduationCap size={13} /> {student.hero.chipLabel}
                </span>
              </div>
            </div>
            <span className="orbit-bead orbit-bead--top" />
            <span className="orbit-bead orbit-bead--right" />
            <span className="orbit-bead orbit-bead--bottom" />
            <span className="orbit-bead orbit-bead--left" />
            <div className="floating-card floating-card--top">
              <span className="floating-card-icon">
                <TopCardIcon size={16} />
              </span>
              <span>
                <strong>{student.hero.topCard.title}</strong>
                <small>{student.hero.topCard.subtitle}</small>
              </span>
            </div>
            <div className="floating-card floating-card--bottom">
              <span className="floating-card-icon floating-card-icon--cyan">
                <BottomCardIcon size={16} />
              </span>
              <span>
                <strong>{student.hero.bottomCard.title}</strong>
                <small>{student.hero.bottomCard.subtitle}</small>
              </span>
            </div>
          </div>
        </section>

        <section className="about-section section-wrap section-anchor" id="about" aria-labelledby="about-title">
          <div className="section-heading section-heading-centered">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> {student.about.eyebrow}
            </p>
            <h2 className="section-title" id="about-title">
              {student.about.headingLine1}
              <br className="mobile-break" /> <span>{student.about.headingHighlight}</span>
            </h2>
            <p className="section-intro">{student.about.description}</p>
          </div>
          <div className="about-grid">
            <article className="glass-card about-card">
              <div className="card-icon">
                <GraduationCap size={22} aria-hidden="true" />
              </div>
              <p className="card-kicker">{student.about.educationKicker}</p>
              <h3>Education</h3>
              <p className="card-main">
                {student.degree} ({educationSummaryParts.join("")})
              </p>
              <p className="card-copy">{educationSubline}.</p>
              <span className="card-index">01</span>
            </article>
            <article className="glass-card about-card about-card-accent">
              <div className="card-icon">
                <Target size={22} aria-hidden="true" />
              </div>
              <p className="card-kicker">{student.about.focusKicker}</p>
              <h3>{student.about.focusTitle}</h3>
              <p className="card-main">{student.about.focusMain}</p>
              <p className="card-copy">{student.about.focusCopy}</p>
              <span className="card-index">02</span>
            </article>
          </div>
          {student.about.quote ? (
            <div className="quote-line">
              <span className="quote-symbol">“</span>
              <p>{student.about.quote}</p>
              <span className="quote-trail" aria-hidden="true" />
            </div>
          ) : null}
        </section>

        {hasSkillsSection ? (
          <section className="skills-section section-wrap section-anchor" id="skills" aria-labelledby="skills-title">
            <div className="section-heading skills-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" /> {student.skillsSection.eyebrow}
                </p>
                <h2 className="section-title" id="skills-title">
                  {student.skillsSection.headingStart}{" "}
                  <span>{student.skillsSection.headingHighlight}</span>
                </h2>
              </div>
              <p className="section-intro section-intro-compact">
                {student.skillsSection.description}
              </p>
            </div>
            <div className="interests-grid">
              {allSkillGroups.map((category, idx) => (
                <SkillCategoryCard
                  key={category.title}
                  category={category}
                  index={padTwo(idx + 1)}
                  total={padTwo(allSkillGroups.length)}
                />
              ))}
            </div>
            {student.skillsSection.footnote ? (
              <p className="skills-footnote">{student.skillsSection.footnote}</p>
            ) : null}
          </section>
        ) : null}

        {student.projects.length > 0 ? (
          <section className="projects-section section-wrap section-anchor" id="projects" aria-labelledby="projects-title">
            <div className="section-heading projects-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" /> {projectsSection.eyebrow}
                </p>
                <h2 className="section-title" id="projects-title">
                  {projectsSection.headingStart} <span>{projectsSection.headingHighlight}</span>
                </h2>
              </div>
              <p className="section-intro section-intro-compact">{projectsSection.description}</p>
            </div>
            <div className="projects-grid">
              {student.projects.map((project, idx) => {
                const ProjectIcon = getIcon(project.icon, Terminal);
                const code = project.code ?? padTwo(idx + 1);
                return (
                  <article className="glass-card project-card" key={project.title}>
                    <div className="project-art" aria-hidden="true">
                      <span className="project-art-code">{code}</span>
                      <span className="project-art-orbit project-art-orbit--one" />
                      <span className="project-art-orbit project-art-orbit--two" />
                      <span className="project-art-icon">
                        <ProjectIcon size={34} strokeWidth={1.4} />
                      </span>
                    </div>
                    <div className="project-copy">
                      <div className="project-title-row">
                        <h3>{project.title}</h3>
                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title}`}
                          >
                            <ArrowUpRight size={17} aria-hidden="true" />
                          </a>
                        ) : (
                          <ArrowUpRight size={17} aria-hidden="true" />
                        )}
                      </div>
                      <p>{project.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        {student.launchpads.length > 0 ? (
          <section className="projects-section section-wrap section-anchor" id="programs" aria-labelledby="programs-title">
            <div className="section-heading projects-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" /> {student.launchpadsSection.eyebrow}
                </p>
                <h2 className="section-title" id="programs-title">
                  {student.launchpadsSection.headingStart}{" "}
                  <span>{student.launchpadsSection.headingHighlight}</span>
                </h2>
              </div>
              <p className="section-intro section-intro-compact">
                {student.launchpadsSection.description}
              </p>
            </div>
            <div
              className={`programs-grid${student.launchpads.length === 1 ? " programs-grid--single" : student.launchpads.length === 2 ? " programs-grid--two" : ""}`}
            >
              {student.launchpads.map((program, idx) => {
                const ProgramIcon = getIcon(program.icon, Sparkles);
                const accent: AccentColor = program.accent ?? (idx % 2 === 0 ? "violet" : "cyan");
                return (
                  <article className={`glass-card program-card program-card--${accent}`} key={program.title}>
                    <div className="program-card-top">
                      <span className="program-icon" aria-hidden="true">
                        <ProgramIcon size={21} strokeWidth={1.75} />
                      </span>
                      <span className="program-code">
                        {padTwo(idx + 1)} / {padTwo(student.launchpads.length)}
                      </span>
                    </div>
                    <p className="program-category">{program.category}</p>
                    <h3>{program.title}</h3>
                  </article>
                );
              })}
            </div>
            {student.launchpadsSection.footnote ? (
              <div className="upcoming-note">
                <span className="upcoming-note-icon">
                  <BookOpen size={17} aria-hidden="true" />
                </span>
                <p>{student.launchpadsSection.footnote}</p>
              </div>
            ) : null}
          </section>
        ) : null}

        {student.certifications.length > 0 ? (
          <section
            className="projects-section section-wrap section-anchor"
            id="certifications"
            aria-labelledby="certifications-title"
          >
            <div className="section-heading projects-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" /> {certificationsSection.eyebrow}
                </p>
                <h2 className="section-title" id="certifications-title">
                  {certificationsSection.headingStart}{" "}
                  <span>{certificationsSection.headingHighlight}</span>
                </h2>
              </div>
              <p className="section-intro section-intro-compact">
                {certificationsSection.description}
              </p>
            </div>
            <div
              className={`programs-grid${student.certifications.length === 2 ? " programs-grid--two" : ""}`}
            >
              {student.certifications.map((cert, idx) => {
                const CertIcon = getIcon(cert.icon, Award);
                const meta = [cert.issuer, cert.year].filter(Boolean).join(" · ");
                return (
                  <article
                    className={`glass-card program-card program-card--${idx % 2 === 0 ? "violet" : "cyan"}`}
                    key={cert.title}
                  >
                    <div className="program-card-top">
                      <span className="program-icon" aria-hidden="true">
                        <CertIcon size={21} strokeWidth={1.75} />
                      </span>
                      <span className="program-code">
                        {padTwo(idx + 1)} / {padTwo(student.certifications.length)}
                      </span>
                    </div>
                    {meta ? <p className="program-category">{meta}</p> : null}
                    <h3>
                      {cert.link ? (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-inherit no-underline hover:underline"
                        >
                          {cert.title}
                        </a>
                      ) : (
                        cert.title
                      )}
                    </h3>
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        <section className="education-section section-wrap section-anchor" id="education" aria-labelledby="education-title">
          <div className="education-panel glass-card">
            <div className="education-orb" aria-hidden="true">
              <GraduationCap size={28} />
            </div>
            <div className="education-copy">
              <p className="eyebrow">
                <span className="eyebrow-dot" /> {student.educationSection.eyebrow}
              </p>
              <h2 className="section-title" id="education-title">
                {student.educationSection.headingStart}{" "}
                <span>{student.educationSection.headingHighlight}</span>
              </h2>
              <p className="section-intro">{student.educationSection.description}</p>
              <div className="education-details">
                <div>
                  <span>Degree</span>
                  <strong>{student.degree}</strong>
                </div>
                {student.branch ? (
                  <div>
                    <span>Branch</span>
                    <strong>{student.branch}</strong>
                  </div>
                ) : null}
                <div>
                  <span>Academic Year</span>
                  <strong>{student.academicYear}</strong>
                </div>
                {student.division ? (
                  <div>
                    <span>Division</span>
                    <strong>{student.division}</strong>
                  </div>
                ) : null}
                <div>
                  <span>College</span>
                  <strong>{student.college}</strong>
                </div>
              </div>
            </div>
            {student.educationWatermark ? (
              <div className="education-watermark" aria-hidden="true">
                {student.educationWatermark}
              </div>
            ) : null}
          </div>
        </section>

        <section className="contact-section section-wrap section-anchor" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel glass-card">
            <div className="contact-copy">
              <p className="eyebrow">
                <span className="eyebrow-dot" /> {student.contactSection.eyebrow}
              </p>
              <h2 className="section-title" id="contact-title">
                {student.contactSection.headingStart}{" "}
                <span>{student.contactSection.headingHighlight}</span>
              </h2>
              <p className="section-intro">{student.contactSection.description}</p>
              <div className="contact-details">
                <a
                  className="contact-detail-row contact-detail-link"
                  href={emailHref}
                  aria-label={`Email ${student.fullName} at ${student.email}`}
                >
                  <span className="contact-icon">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span className="contact-detail-text">
                    <small>Email</small>
                    <strong>{student.email}</strong>
                  </span>
                  <ArrowUpRight className="contact-detail-arrow" size={16} aria-hidden="true" />
                </a>
                <a
                  className="contact-detail-row contact-detail-link"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Message ${student.fullName} on WhatsApp at ${student.phone}`}
                >
                  <span className="contact-icon contact-icon--cyan">
                    <WhatsAppIcon size={18} />
                  </span>
                  <span className="contact-detail-text">
                    <small>Phone / WhatsApp</small>
                    <strong>{student.phone}</strong>
                  </span>
                  <ArrowUpRight className="contact-detail-arrow" size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="contact-quick-actions">
                <a className="button button-primary contact-action-btn" href={emailHref}>
                  <Mail size={16} aria-hidden="true" /> {student.contactSection.emailButtonLabel}
                </a>
                <a
                  className="button button-quiet contact-action-btn"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={16} /> {student.contactSection.whatsappButtonLabel}
                </a>
              </div>
              {student.socials.length > 0 ? (
                <div className="social-links" aria-label="Social media links">
                  {student.socials.map((social) => {
                    const SocialIcon = getIcon(social.icon, Globe);
                    return (
                      <a
                        className="social-link"
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        key={social.label}
                        aria-label={`${social.label} profile`}
                      >
                        <SocialIcon size={16} aria-hidden="true" />
                        <span>{social.label}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              ) : null}
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading">
                <span className="form-step">{student.contactSection.formStep}</span>
                <h3>{student.contactSection.formTitle}</h3>
                <p>{student.contactSection.formSubtitle}</p>
              </div>
              <label className="form-field">
                <span>Your name</span>
                <input name="name" type="text" placeholder="How should I call you?" required maxLength={120} autoComplete="name" />
              </label>
              <label className="form-field">
                <span>Email address</span>
                <input name="email" type="email" placeholder="you@example.com" required maxLength={254} autoComplete="email" />
              </label>
              <label className="form-field">
                <span>Your message</span>
                <textarea name="message" placeholder="What would you like to talk about?" required minLength={1} maxLength={5000} rows={4} />
              </label>
              <label className="honeypot" aria-hidden="true" tabIndex={-1}>
                <span>Leave this field empty</span>
                <input name="website" type="text" autoComplete="off" tabIndex={-1} />
              </label>
              <button className="button button-primary form-submit" type="submit" disabled={submitting}>
                {submitting ? (
                  <>Sending <LoaderCircle size={16} className="spin" aria-hidden="true" /></>
                ) : (
                  <>Send message <Send size={16} aria-hidden="true" /></>
                )}
              </button>
              {feedback ? (
                <p className={`form-feedback form-feedback--${feedback.kind}`} role="status" aria-live="polite">
                  {feedback.kind === "success" ? <CheckCircle2 size={17} /> : null}
                  {feedback.message}
                </p>
              ) : null}
              <p className="form-privacy">{student.contactSection.privacyNote}</p>
            </form>
          </div>
        </section>

        <section
          className="closing-line section-wrap"
          aria-label={`${student.closing.highlight} ${student.closing.rest}`}
        >
          <span className="closing-rule" />
          <p>
            <span>{student.closing.highlight}</span> {student.closing.rest}
          </p>
          <span className="closing-rule" />
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#home" aria-label={`${student.fullName}, back to top`}>
          <span className="brand-mark">{student.initials}</span>
          <span className="brand-name">
            {student.displayName}
            <span>.</span>
          </span>
        </a>
        <p>
          © {new Date().getFullYear()} {student.fullName} · {student.footer.tagline}
        </p>
        <a className="back-to-top" href="#home">
          Back to top <ArrowUpRight size={15} />
        </a>
      </footer>
    </div>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function SkillCategoryCard({
  category,
  index,
  total,
}: {
  category: SkillGroup;
  index: string;
  total: string;
}) {
  const CategoryIcon = getIcon(category.icon, Sparkles);
  const accent = category.accent ?? "violet";
  return (
    <article className={`glass-card skill-card skill-card--${accent} interest-card`}>
      <div className="skill-card-top">
        <span className="skill-icon" aria-hidden="true">
          <CategoryIcon size={20} />
        </span>
        <span className="skill-index">
          {index} / {total}
        </span>
      </div>
      <h3>{category.title}</h3>
      <ul
        className={`interest-list${category.items.length <= 3 ? " interest-list--single" : ""}`}
      >
        {category.items.map((item) => {
          const ItemIcon = getIcon(item.icon, Sparkles);
          return (
            <li className="interest-chip" key={item.label}>
              <span className="interest-chip-icon" aria-hidden="true">
                <ItemIcon size={15} />
              </span>
              <span>{item.label}</span>
            </li>
          );
        })}
      </ul>
      <span className="skill-decoration" aria-hidden="true">
        {index}
      </span>
    </article>
  );
}
