import { useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { I18N, type Language } from '../data/studioContent';
import { IlkoraLogo } from './IlkoraLogo';

interface HeaderProps {
  lang: Language;
  isDark: boolean;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
  onOpenInvitation: () => void;
}

export function Header({
  lang,
  isDark,
  onToggleLanguage,
  onToggleTheme,
  onOpenInvitation,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = I18N[lang];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-light-surface/65 dark:bg-obsidian/60 backdrop-blur-2xl border-b border-light-outline-variant/60 dark:border-cream/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-burgundy rounded-sm shrink-0"
          aria-label="ILKORA Home"
        >
          <IlkoraLogo className="h-6 sm:h-7" />
        </a>

        <nav
          className="hidden md:flex items-center gap-7 lg:gap-8"
          aria-label="Primary Navigation"
        >
          <a
            href="#home"
            className="font-label text-sm font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.nav_home}
          </a>
          <a
            href="#about"
            className="font-label text-sm font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.nav_about}
          </a>
          <a
            href="#services"
            className="font-label text-sm font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.nav_services}
          </a>
          <a
            href="#projects"
            className="font-label text-sm font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.nav_projects}
          </a>
          <a
            href="#contact"
            className="font-label text-sm font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-deep-burgundy dark:hover:text-pure-white transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.nav_contact}
          </a>
          <button
            type="button"
            onClick={onOpenInvitation}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full matte-burgundy-glass border border-light-outline-variant dark:border-burgundy-elevated/50 font-label text-xs font-medium text-deep-burgundy dark:text-cream hover:border-deep-burgundy dark:hover:border-cream/50 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav_portal}
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full matte-burgundy-glass border border-light-outline-variant dark:border-cream/20 hover:border-deep-burgundy dark:hover:border-cream/50 text-light-on-surface dark:text-dark-on-surface transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Switch Language"
          >
            <Globe className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-xs font-medium">
              {lang === 'en' ? 'FA' : 'EN'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full matte-burgundy-glass border border-light-outline-variant dark:border-cream/20 hover:border-deep-burgundy dark:hover:border-cream/50 text-light-on-surface dark:text-dark-on-surface transition-colors duration-200 shrink-0 cursor-pointer"
            aria-label="Toggle Light or Dark Mode"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full matte-burgundy-glass border border-light-outline-variant dark:border-cream/20 text-light-on-surface dark:text-dark-on-surface shrink-0 cursor-pointer"
            aria-label="Open Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline-variant dark:border-cream/15 bg-light-surface/90 dark:bg-obsidian/90 backdrop-blur-2xl px-6 py-4">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            <a
              href="#home"
              onClick={closeMenu}
              className="font-label text-sm font-semibold py-1.5"
            >
              {t.nav_home}
            </a>
            <a
              href="#about"
              onClick={closeMenu}
              className="font-label text-sm font-semibold py-1.5"
            >
              {t.nav_about}
            </a>
            <a
              href="#services"
              onClick={closeMenu}
              className="font-label text-sm font-semibold py-1.5"
            >
              {t.nav_services}
            </a>
            <a
              href="#projects"
              onClick={closeMenu}
              className="font-label text-sm font-semibold py-1.5"
            >
              {t.nav_projects}
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="font-label text-sm font-semibold py-1.5"
            >
              {t.nav_contact}
            </a>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onOpenInvitation();
              }}
              className="text-start font-label text-sm font-semibold py-1.5 text-deep-burgundy dark:text-cream cursor-pointer"
            >
              {t.nav_portal}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
