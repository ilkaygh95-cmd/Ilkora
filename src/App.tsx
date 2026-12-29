import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Box,
  Globe2,
  IdCard,
  Network,
} from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { IlkoraLogo } from './components/IlkoraLogo';
import { InvitationGateModal } from './components/InvitationGateModal';
import { ProjectModal } from './components/ProjectModal';
import { StudyImage } from './components/StudyImage';
import {
  I18N,
  PROJECTS,
  SUBJECT_OPTIONS,
  type Language,
  type ProjectItem,
} from './data/studioContent';

const HOMEPAGE_HASHES = new Set([
  '#home',
  '#about',
  '#services',
  '#projects',
  '#process',
  '#contact',
]);

function getInitialGateState(): boolean {
  if (typeof window === 'undefined') return true;
  const hash = window.location.hash;
  if (hash && HOMEPAGE_HASHES.has(hash)) {
    return false;
  }
  return true;
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isDark, setIsDark] = useState(true);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [showGate, setShowGate] = useState<boolean>(getInitialGateState);
  const [homepageRevealed, setHomepageRevealed] = useState<boolean>(
    () => !getInitialGateState()
  );
  const [openedFromNav, setOpenedFromNav] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>(
    SUBJECT_OPTIONS[0]
  );

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  // Keep body scroll locked while viewing the invitation entry gate
  useEffect(() => {
    if (showGate) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showGate]);

  // Sync browser Back / Forward & direct hash navigation
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#invitation') {
        setShowGate(true);
        setHomepageRevealed(false);
      } else if (HOMEPAGE_HASHES.has(hash)) {
        setShowGate(false);
        setHomepageRevealed(true);
        setOpenedFromNav(false);
      }
    };

    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.removeEventListener('popstate', syncFromHash);
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, []);

  const handleStartReveal = () => {
    setHomepageRevealed(true);
  };

  const handleEnterFromGate = () => {
    setShowGate(false);
    setHomepageRevealed(true);
    setOpenedFromNav(false);
    if (typeof window !== 'undefined' && !HOMEPAGE_HASHES.has(window.location.hash)) {
      window.history.pushState(null, '', '#home');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenInvitationFromNav = () => {
    setOpenedFromNav(true);
    setHomepageRevealed(false);
    setShowGate(true);
    if (typeof window !== 'undefined' && window.location.hash !== '#invitation') {
      window.history.pushState(null, '', '#invitation');
    }
  };

  const handleDismissInvitation = () => {
    setShowGate(false);
    setHomepageRevealed(true);
    setOpenedFromNav(false);
    if (typeof window !== 'undefined' && window.location.hash === '#invitation') {
      window.history.pushState(null, '', '#home');
    }
  };

  const t = I18N[lang];
  const ArrowIcon = lang === 'fa' ? ArrowLeft : ArrowRight;

  const services = [
    {
      number: '01',
      title: t.srv_1_title,
      desc: t.srv_1_desc,
      cta: t.srv_1_cta,
      subject: SUBJECT_OPTIONS[0],
      Icon: Globe2,
    },
    {
      number: '02',
      title: t.srv_2_title,
      desc: t.srv_2_desc,
      cta: t.srv_2_cta,
      subject: SUBJECT_OPTIONS[1],
      Icon: Network,
    },
    {
      number: '03',
      title: t.srv_3_title,
      desc: t.srv_3_desc,
      cta: t.srv_3_cta,
      subject: SUBJECT_OPTIONS[2],
      Icon: IdCard,
    },
    {
      number: '04',
      title: t.srv_4_title,
      desc: t.srv_4_desc,
      cta: t.srv_4_cta,
      subject: SUBJECT_OPTIONS[3],
      Icon: Box,
    },
  ];

  const processSteps = [
    { number: '01', title: t.proc_1_title, desc: t.proc_1_desc },
    { number: '02', title: t.proc_2_title, desc: t.proc_2_desc },
    { number: '03', title: t.proc_3_title, desc: t.proc_3_desc },
    { number: '04', title: t.proc_4_title, desc: t.proc_4_desc },
    { number: '05', title: t.proc_5_title, desc: t.proc_5_desc },
  ];

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'fa' : 'en'));
  };

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleInquireFromModal = () => {
    setActiveProject(null);
    setSelectedSubject(SUBJECT_OPTIONS[3]);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-200">
      <div
        aria-hidden={showGate}
        className={`homepage-stage ${
          homepageRevealed
            ? 'opacity-100 scale-100'
            : 'opacity-0 scale-[0.985] pointer-events-none select-none'
        }`}
      >
      <Header
        lang={lang}
        isDark={isDark}
        onToggleLanguage={handleToggleLanguage}
        onToggleTheme={handleToggleTheme}
        onOpenInvitation={handleOpenInvitationFromNav}
      />

      <main className="w-full">
        {/* A. HERO SECTION */}
        <section
          id="home"
          className="relative overflow-hidden matte-burgundy-backdrop border-b border-light-outline-variant/60 dark:border-burgundy-elevated/40"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 end-0 w-[520px] h-[520px] rounded-full bg-deep-burgundy/25 dark:bg-burgundy-elevated/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 start-1/4 w-[380px] h-[260px] rounded-full bg-burgundy-dark/20 dark:bg-burgundy-dark/30 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 flex flex-col items-start gap-6">
              <div className="py-1">
                <IlkoraLogo className="h-11 sm:h-14" />
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] lg:leading-[64px] font-semibold tracking-[-0.02em] text-light-on-surface dark:text-dark-on-surface text-balance">
                {t.hero_headline_line1}
                <br />
                {t.hero_headline_line2}
              </h1>

              <p className="font-body text-lg leading-7 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                {t.hero_subtext}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-deep-burgundy/90 hover:bg-burgundy-elevated active:bg-burgundy-dark backdrop-blur-md text-warm-white border border-burgundy-elevated/60 font-label text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                >
                  <span>{t.hero_cta_work}</span>
                  <ArrowDown className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg matte-burgundy-glass text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-burgundy-elevated/50 hover:border-deep-burgundy dark:hover:border-cream/50 font-label text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-burgundy"
                >
                  <span>{t.hero_cta_connect}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <aside className="rounded-2xl matte-burgundy-glass border border-light-outline-variant dark:border-burgundy-elevated/50 p-6 flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-light-outline-variant/60 dark:border-burgundy-elevated/40 pb-4">
                  <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tracking-wider">
                    {t.hero_card_kicker}
                  </span>
                </div>
                <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {t.hero_card_body}
                </p>
                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-light-outline-variant/60 dark:border-burgundy-elevated/40">
                  <div>
                    <span className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                      {t.hero_stat_1_label}
                    </span>
                    <span className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {t.hero_stat_1_val}
                    </span>
                  </div>
                  <div>
                    <span className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                      {t.hero_stat_2_label}
                    </span>
                    <span className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {t.hero_stat_2_val}
                    </span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* B. ABOUT ILKORA */}
        <section
          id="about"
          className="py-16 lg:py-24 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-2">
              <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tracking-wider">
                01 / {t.about_kicker}
              </span>
              <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-medium tracking-tight text-light-on-surface dark:text-dark-on-surface text-balance">
                {t.about_title}
              </h2>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-6">
              <p className="font-headline text-2xl lg:text-[28px] lg:leading-[36px] font-medium tracking-tight text-light-on-surface dark:text-dark-on-surface text-pretty">
                {t.about_p1}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <p className="font-body text-lg leading-7 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {t.about_p2}
                </p>
                <p className="font-body text-lg leading-7 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {t.about_p3}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* C. SERVICES */}
        <section
          id="services"
          className="relative overflow-hidden matte-burgundy-section-glow py-16 lg:py-24 border-b border-light-outline-variant/60 dark:border-burgundy-elevated/30"
        >
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tracking-wider">
                  02 / {t.services_kicker}
                </span>
                <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-medium tracking-tight text-light-on-surface dark:text-dark-on-surface">
                  {t.services_title}
                </h2>
              </div>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty">
                {t.services_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {services.map(({ number, title, desc, cta, subject, Icon }) => (
                <article
                  key={number}
                  className="h-full rounded-2xl matte-burgundy-glass border border-light-outline-variant dark:border-dark-outline-variant hover:border-deep-burgundy dark:hover:border-burgundy-elevated transition-colors duration-200 p-6 flex flex-col justify-between gap-6"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tabular-nums">
                        {number}
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-deep-burgundy/10 dark:bg-deep-burgundy/40 border border-deep-burgundy/30 flex items-center justify-center text-deep-burgundy dark:text-cream">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-title text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {title}
                    </h3>
                    <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                    <a
                      href="#contact"
                      onClick={() => setSelectedSubject(subject)}
                      className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-deep-burgundy dark:text-cream hover:underline"
                    >
                      <span>{cta}</span>
                      <ArrowIcon className="w-[18px] h-[18px]" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* D. SELECTED WORK / PORTFOLIO */}
        <section
          id="projects"
          className="relative overflow-hidden matte-burgundy-section-glow py-16 lg:py-24 border-b border-light-outline-variant/60 dark:border-burgundy-elevated/30"
        >
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tracking-wider">
                  03 / {t.work_kicker}
                </span>
                <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-medium tracking-tight text-light-on-surface dark:text-dark-on-surface">
                  {t.work_title}
                </h2>
              </div>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty">
                {t.work_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {PROJECTS.map((project) => {
                const content = project[lang];
                return (
                  <article
                    key={project.id}
                    className="h-full rounded-2xl matte-burgundy-glass border border-light-outline-variant dark:border-dark-outline-variant hover:border-deep-burgundy dark:hover:border-cream/40 transition-colors duration-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-56 overflow-hidden border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                        <StudyImage src={project.image} alt={content.title} />
                        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-obsidian/70 to-transparent pointer-events-none" />
                        <span className="absolute top-3 start-3 font-label text-xs font-medium text-cream tracking-wide">
                          {content.badge}
                        </span>
                      </div>
                      <div className="p-6 flex flex-col gap-2">
                        <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream">
                          {content.category}
                        </span>
                        <h3 className="font-title text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
                          {content.title}
                        </h3>
                        <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                          {content.desc}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-deep-burgundy dark:text-cream hover:underline cursor-pointer"
                      >
                        <span>{t.view_details}</span>
                        <ArrowIcon className="w-[18px] h-[18px]" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* E. OUR PROCESS */}
        <section
          id="process"
          className="py-16 lg:py-24 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tracking-wider">
                04 / {t.process_kicker}
              </span>
              <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-medium tracking-tight text-light-on-surface dark:text-dark-on-surface">
                {t.process_title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl matte-burgundy-glass border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-4"
                >
                  <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* F. CONTACT & CONNECT */}
        <ContactSection
          lang={lang}
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
        />
      </main>

      <Footer lang={lang} />
      </div>

      <ProjectModal
        project={activeProject}
        lang={lang}
        onClose={() => setActiveProject(null)}
        onInquire={handleInquireFromModal}
      />

      <InvitationGateModal
        open={showGate}
        canDismiss={openedFromNav}
        lang={lang}
        isDark={isDark}
        onStartReveal={handleStartReveal}
        onEnterComplete={handleEnterFromGate}
        onDismiss={handleDismissInvitation}
        onToggleLanguage={handleToggleLanguage}
        onToggleTheme={handleToggleTheme}
      />
    </div>
  );
}
