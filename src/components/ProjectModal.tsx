import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { I18N, type Language, type ProjectItem } from '../data/studioContent';
import { StudyImage } from './StudyImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
  onInquire: () => void;
}

export function ProjectModal({
  project,
  lang,
  onClose,
  onInquire,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const content = project[lang];
  const t = I18N[lang];
  const ArrowIcon = lang === 'fa' ? ArrowLeft : ArrowRight;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline p-6 lg:p-8 flex flex-col gap-6 max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream">
              {content.category}
            </span>
            <h3
              id="modal-title"
              className="font-headline text-2xl sm:text-[28px] leading-9 font-medium tracking-tight text-light-on-surface dark:text-dark-on-surface"
            >
              {content.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:border-deep-burgundy dark:hover:border-cream/50 transition-colors shrink-0 cursor-pointer"
            aria-label="Close project details"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        <div className="w-full h-56 sm:h-64 overflow-hidden rounded-xl border border-light-outline-variant dark:border-dark-outline-variant">
          <StudyImage src={project.image} alt={content.title} />
        </div>

        <p className="font-body text-base sm:text-lg leading-7 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
          {content.details}
        </p>

        <div className="flex items-center justify-end gap-4 pt-3 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
          <button
            type="button"
            onClick={onInquire}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-deep-burgundy hover:bg-burgundy-elevated active:bg-burgundy-dark text-warm-white font-label text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>{t.modal_cta}</span>
            <ArrowIcon className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
