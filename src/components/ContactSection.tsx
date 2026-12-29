import { type FormEvent, useState } from 'react';
import { ArrowUpRight, ExternalLink, Mail, Send, User } from 'lucide-react';
import {
  CONTACT_EMAIL,
  I18N,
  LINKEDIN_URL,
  SUBJECT_OPTIONS,
  type Language,
} from '../data/studioContent';

interface ContactSectionProps {
  lang: Language;
  selectedSubject: string;
  onSubjectChange: (value: string) => void;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection({
  lang,
  selectedSubject,
  onSubjectChange,
}: ContactSectionProps) {
  const t = I18N[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      return;
    }

    setSubmitState('submitting');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            _subject: `[ILKORA Inquiry] ${selectedSubject}`,
            message: trimmedMessage,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setSubmitState('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setSubmitState('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden matte-burgundy-section-glow py-16 lg:py-24"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-medium text-deep-burgundy dark:text-cream tracking-wider">
              05 / {t.contact_kicker}
            </span>
            <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-medium tracking-tight text-light-on-surface dark:text-dark-on-surface text-balance">
              {t.contact_title}
            </h2>
          </div>

          <p className="font-body text-lg leading-7 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {t.contact_subtext}
          </p>

          <div className="flex flex-col gap-4 pt-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center justify-between gap-4 p-4 rounded-xl matte-burgundy-glass border border-light-outline-variant dark:border-dark-outline-variant hover:border-deep-burgundy dark:hover:border-cream/40 transition-colors duration-200"
            >
              <div className="flex items-center gap-4 min-w-0">
                <Mail
                  className="w-5 h-5 text-deep-burgundy dark:text-cream shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.contact_email_label}
                  </span>
                  <span className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                    {CONTACT_EMAIL}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
                aria-hidden="true"
              />
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-4 p-4 rounded-xl matte-burgundy-glass border border-light-outline-variant dark:border-dark-outline-variant hover:border-deep-burgundy dark:hover:border-cream/40 transition-colors duration-200"
            >
              <div className="flex items-center gap-4 min-w-0">
                <User
                  className="w-5 h-5 text-deep-burgundy dark:text-cream shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.contact_linkedin_label}
                  </span>
                  <span className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                    {t.contact_linkedin_val}
                  </span>
                </div>
              </div>
              <ExternalLink
                className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl matte-burgundy-glass border border-light-outline-variant dark:border-dark-outline-variant p-6 lg:p-8 flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="font-label text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {t.form_name}
                </span>
                <input
                  id="form-name-input"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.form_name_placeholder}
                  className="w-full rounded-lg bg-light-surface/60 dark:bg-obsidian/45 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/50 px-4 py-3 font-body text-[15px] focus:outline-none focus:border-deep-burgundy dark:focus:border-cream focus:ring-1 focus:ring-deep-burgundy dark:focus:ring-cream transition-colors"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {t.form_email}
                </span>
                <input
                  id="form-email-input"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.form_email_placeholder}
                  className="w-full rounded-lg bg-light-surface/60 dark:bg-obsidian/45 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/50 px-4 py-3 font-body text-[15px] focus:outline-none focus:border-deep-burgundy dark:focus:border-cream focus:ring-1 focus:ring-deep-burgundy dark:focus:ring-cream transition-colors"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="font-label text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.form_subject}
              </span>
              <select
                id="form-subject-input"
                name="subject"
                value={selectedSubject}
                onChange={(e) => onSubjectChange(e.target.value)}
                className="w-full rounded-lg bg-light-surface/60 dark:bg-obsidian/45 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface px-4 py-3 font-body text-[15px] focus:outline-none focus:border-deep-burgundy dark:focus:border-cream focus:ring-1 focus:ring-deep-burgundy dark:focus:ring-cream transition-colors"
              >
                {SUBJECT_OPTIONS.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-light-surface dark:bg-obsidian text-light-on-surface dark:text-dark-on-surface"
                  >
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-label text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.form_message}
              </span>
              <textarea
                id="form-message-input"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.form_message_placeholder}
                className="w-full rounded-lg bg-light-surface/60 dark:bg-obsidian/45 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/50 px-4 py-3 font-body text-[15px] focus:outline-none focus:border-deep-burgundy dark:focus:border-cream focus:ring-1 focus:ring-deep-burgundy dark:focus:ring-cream transition-colors"
              />
            </label>

            {submitState === 'success' && (
              <div
                role="status"
                className="rounded-lg p-4 border border-success/50 bg-success/10 text-light-on-surface dark:text-dark-on-surface text-[15px] font-body"
              >
                {t.form_success}
              </div>
            )}

            {submitState === 'error' && (
              <div
                role="status"
                className="rounded-lg p-4 border border-error/50 bg-error/10 text-light-on-surface dark:text-dark-on-surface text-[15px] font-body"
              >
                {t.form_error_prefix}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="underline font-semibold"
                >
                  {CONTACT_EMAIL}
                </a>
                {lang === 'fa' ? ' ایمیل بزنید.' : '.'}
              </div>
            )}

            <div className="flex items-center justify-end">
              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-deep-burgundy/90 hover:bg-burgundy-elevated active:bg-burgundy-dark disabled:opacity-70 backdrop-blur-md text-warm-white border border-burgundy-elevated/60 font-label text-sm font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>{t.form_submit}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
