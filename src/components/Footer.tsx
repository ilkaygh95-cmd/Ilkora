import { CONTACT_EMAIL, I18N, LINKEDIN_URL, type Language } from '../data/studioContent';
import { IlkoraLogo } from './IlkoraLogo';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const t = I18N[lang];

  return (
    <footer className="border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface-container-low/65 dark:bg-dark-surface-container-low/55 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-4 items-start">
          <IlkoraLogo className="h-6" />
          <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-sm text-pretty">
            {t.footer_desc}
          </p>
        </div>

        <div className="md:col-span-2 flex flex-col gap-2.5">
          <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tracking-wider mb-1">
            {t.footer_nav_heading}
          </span>
          <a
            href="#home"
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors"
          >
            {t.nav_home}
          </a>
          <a
            href="#about"
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors"
          >
            {t.nav_about}
          </a>
          <a
            href="#services"
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors"
          >
            {t.nav_services}
          </a>
          <a
            href="#projects"
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors"
          >
            {t.nav_projects}
          </a>
          <a
            href="#contact"
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors"
          >
            {t.nav_contact}
          </a>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5">
          <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tracking-wider mb-1">
            {t.footer_srv_heading}
          </span>
          <a
            href="#services"
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors"
          >
            {t.srv_1_title}
          </a>
          <a
            href="#services"
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors"
          >
            {t.srv_2_title}
          </a>
          <a
            href="#services"
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors"
          >
            {t.srv_3_title}
          </a>
          <a
            href="#services"
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors"
          >
            {t.srv_4_title}
          </a>
        </div>

        <div className="md:col-span-2 flex flex-col gap-2.5">
          <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tracking-wider mb-1">
            {t.footer_connect_heading}
          </span>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors break-all"
          >
            {CONTACT_EMAIL}
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors"
          >
            {t.contact_linkedin_label}
          </a>
        </div>
      </div>

      <div className="border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.footer_copy}
          </span>
          <span className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.footer_note}
          </span>
        </div>
      </div>
    </footer>
  );
}
