import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Globe, Moon, Sun, X } from 'lucide-react';
import { I18N, type Language } from '../data/studioContent';
import { IlkoraLogo } from './IlkoraLogo';

interface InvitationGateModalProps {
  open: boolean;
  canDismiss?: boolean;
  lang: Language;
  isDark: boolean;
  onStartReveal?: () => void;
  onEnterComplete: () => void;
  onDismiss?: () => void;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
}

const GATE_MESSAGE = {
  en: {
    line1: 'Hey, welcome!',
    line2: 'Everything starts with an idea.',
    line3: "Let's see what we can create. ✦",
  },
  fa: {
    line1: 'سلام، خوش آمدید!',
    line2: 'همه‌چیز از یک ایده شروع می‌شود.',
    line3: 'بیایید ببینیم چه می‌توانیم خلق کنیم. ✦',
  },
} as const;

export function InvitationGateModal({
  open,
  canDismiss = false,
  lang,
  isDark,
  onStartReveal,
  onEnterComplete,
  onDismiss,
  onToggleLanguage,
  onToggleTheme,
}: InvitationGateModalProps) {
  const [leaving, setLeaving] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (open) {
      setLeaving(false);
    } else {
      clearTimer();
    }
    return clearTimer;
  }, [open, clearTimer]);

  const handleEnter = useCallback(() => {
    if (leaving) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setLeaving(true);
    onStartReveal?.();

    timerRef.current = window.setTimeout(
      () => {
        onEnterComplete();
      },
      prefersReducedMotion ? 180 : 540
    );
  }, [leaving, onStartReveal, onEnterComplete]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && canDismiss && onDismiss && !leaving) {
        onDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, canDismiss, onDismiss, leaving]);

  if (!open) return null;

  const t = I18N[lang];
  const message = GATE_MESSAGE[lang];
  const ArrowIcon = lang === 'fa' ? ArrowLeft : ArrowRight;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface matte-burgundy-backdrop overflow-y-auto overflow-x-hidden gate-exit-layer"
      data-leaving={leaving ? 'true' : 'false'}
      role="dialog"
      aria-modal="true"
      aria-label={t.nav_portal}
    >
      {/* Ambient architectural burgundy glow synced with the homepage hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 w-[520px] h-[520px] rounded-full bg-deep-burgundy/25 dark:bg-burgundy-elevated/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 start-1/4 w-[380px] h-[260px] rounded-full bg-burgundy-dark/20 dark:bg-burgundy-dark/30 blur-3xl"
      />

      {/* Minimal top bar synced with website surface & border tokens */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-6 lg:px-8 h-20 flex items-center justify-between shrink-0">
        <IlkoraLogo className="h-6 sm:h-7" />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full matte-burgundy-glass border border-light-outline-variant dark:border-cream/20 hover:border-deep-burgundy dark:hover:border-cream/50 text-light-on-surface dark:text-dark-on-surface transition-colors cursor-pointer"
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
            className="inline-flex items-center justify-center w-9 h-9 rounded-full matte-burgundy-glass border border-light-outline-variant dark:border-cream/20 hover:border-deep-burgundy dark:hover:border-cream/50 text-light-on-surface dark:text-dark-on-surface transition-colors cursor-pointer"
            aria-label="Toggle Light or Dark Mode"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          {canDismiss && onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              disabled={leaving}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full matte-burgundy-glass border border-light-outline-variant dark:border-cream/20 hover:border-deep-burgundy dark:hover:border-cream/50 text-light-on-surface dark:text-dark-on-surface disabled:opacity-50 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Centered Landing Button synced with ILKORA Studio colors */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-16">
        <button
          type="button"
          onClick={handleEnter}
          disabled={leaving}
          className="group w-full max-w-md rounded-2xl matte-burgundy-glass border border-light-outline-variant dark:border-burgundy-elevated/50 hover:border-deep-burgundy dark:hover:border-cream/40 disabled:opacity-60 px-8 py-9 sm:px-10 sm:py-10 flex flex-col items-center text-center gap-4 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep-burgundy dark:focus-visible:outline-cream"
        >
          <div className="flex flex-col gap-1.5">
            <span className="font-display text-2xl sm:text-[28px] leading-snug font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
              {message.line1}
            </span>
            <span className="font-body text-[15px] sm:text-base leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {message.line2}
            </span>
            <span className="font-body text-[15px] sm:text-base leading-6 font-medium text-deep-burgundy dark:text-cream">
              {message.line3}
            </span>
          </div>

          <span className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-deep-burgundy/90 group-hover:bg-burgundy-elevated group-active:bg-burgundy-dark text-warm-white border border-burgundy-elevated/60 font-label text-sm font-semibold transition-colors">
            <span>{t.gate_enter}</span>
            <ArrowIcon className="w-[18px] h-[18px]" aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
}
