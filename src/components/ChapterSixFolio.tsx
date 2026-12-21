import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  Copy,
  FileText,
  Globe,
  Mail,
  Send,
} from 'lucide-react';
import type { ChapterId } from '../types/codex';
import { CornerFlourish, EngravedDivider, WaxSeal } from './FolioDecor';

interface ChapterSixFolioProps {
  prevTarget: { id: ChapterId; label: string } | null;
  onNavigate: (chapterId: ChapterId) => void;
  onOpenResume: () => void;
  onResealCover: () => void;
  isClosing?: boolean;
}

const CONTACT_EMAIL = 'satyank.shekhar14@gmail.com';

const DIRECT_LINKS = [
  { id: 'email', label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
  { id: 'github', label: 'GitHub', href: 'https://github.com/satyankshekhar', external: true },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/satyankshekhar', external: true },
  { id: 'x', label: 'X', href: 'https://x.com/satyankshekhar', external: true },
  { id: 'portfolio', label: 'Portfolio', href: 'https://satyankshekhar.me', external: true },
];

function renderIcon(id: string) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  switch (id) {
    case 'email':
      return <Mail className={cls} />;
    case 'portfolio':
      return <Globe className={cls} />;
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.05 8.22C14.12 8.22 13.15 9.28 12.66 10.06V8.5H9.3C9.35 9.56 9.3 19.5 9.3 19.5H12.66V13.36C12.66 13.02 12.69 12.69 12.79 12.45C13.06 11.78 13.68 11.09 14.72 11.09C16.08 11.09 16.63 12.13 16.63 13.65V19.5H20V13.26L20.44 13.02Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M18.244 2H21.5l-7.11 8.126L22.75 22h-6.547l-5.128-6.706L5.206 22H1.948l7.605-8.693L1.5 2h6.713l4.635 6.127L18.244 2Zm-1.142 18.04h1.804L7.232 3.856H5.297L17.102 20.04Z" />
        </svg>
      );
  }
}

/** Chapter VI — Contact ("The Unwritten Page"). */
export function ChapterSixFolio({
  prevTarget,
  onNavigate,
  onOpenResume,
  onResealCover,
  isClosing = false,
}: ChapterSixFolioProps) {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [isSealed, setIsSealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const el = document.createElement('textarea');
      el.value = CONTACT_EMAIL;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setIsSealed(true);
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      form.name.trim() ? `Hi Satyank — from ${form.name.trim()}` : 'Hi Satyank'
    );
    const body = [
      form.message.trim(),
      '',
      form.name.trim() ? `— ${form.name.trim()}` : '',
      form.email.trim() ? `(${form.email.trim()})` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
  })();

  return (
    <div className="folio-book-frame mx-auto w-full max-w-[1060px] md:max-w-none">
      <article className="parchment-surface relative overflow-hidden rounded-[3px] border border-[var(--gold-accent)]/70 px-5 py-8 md:rounded-none md:border-0 md:px-14 md:pt-12 md:pb-12">
        <CornerFlourish position="tl" className="hidden sm:block absolute top-4 left-4 h-6 w-6" />
        <CornerFlourish position="tr" className="hidden sm:block absolute top-4 right-4 h-6 w-6" />
        <CornerFlourish position="bl" className="hidden sm:block absolute bottom-4 left-4 h-6 w-6" />
        <CornerFlourish position="br" className="hidden sm:block absolute bottom-4 right-4 h-6 w-6" />

        <div className="relative z-10 grid grid-cols-1 gap-8 md:min-h-[580px] md:grid-cols-2 md:gap-0">
          {/* LEFT PAGE (11): Quiet Note + Direct Links + Quick Resume (mobile stacks Header -> Form -> Links) */}
          <div className="contents md:flex md:flex-col md:items-start md:justify-between md:pr-12 md:text-left">
            <div className="contents md:block md:w-full">
              <div className="order-1 text-center md:text-left">
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--gold-accent)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Chapter VI — Contact
                </p>
                <h1
                  className="mt-3 text-2xl font-semibold leading-snug tracking-[0.05em] text-[var(--ink-primary)] sm:text-[32px]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  The last page is still blank.
                </h1>
                <p className="mt-2.5 text-[18.5px] italic text-[var(--ink-secondary)]">
                  Maybe the next project starts with a quick conversation.
                </p>

                <EngravedDivider className="mx-auto mt-6 max-w-md md:mx-0 md:mb-6" />
              </div>

              <p className="hidden md:block md:codex-dropcap text-[17.5px] leading-[1.72] text-[var(--ink-primary)]">
                Thank you for flipping through this folio. Whether you have an engineering role, a research idea, or just want to talk about software systems and AI, I'm always happy to hear from you.
              </p>

              {/* Direct Links: 2-column grid on mobile (below form), tidy grid on desktop Left Page */}
              <div className="order-3 grid w-full grid-cols-2 gap-2.5 md:mt-6">
                {DIRECT_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    data-cursor="link"
                    className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[var(--gold-accent)]/75 bg-[var(--gold-soft)]/50 px-3 py-2 text-[11px] text-[var(--ink-primary)] transition-colors hover:border-[var(--wax-accent)] hover:bg-[var(--wax-accent)] hover:text-[#f6e8cf] md:justify-start cursor-pointer ${
                      link.id === 'email' ? 'col-span-2' : ''
                    }`}
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {renderIcon(link.id)}
                    <span className="truncate">{link.label}</span>
                  </a>
                ))}

                <button
                  type="button"
                  onClick={handleCopy}
                  data-cursor="link"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[var(--gold-hairline)] px-3 py-2 text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--gold-accent)] hover:text-[var(--ink-primary)] md:justify-start cursor-pointer"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[var(--forest-accent)]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  data-cursor="inspect"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f6e8cf] transition-colors hover:bg-[var(--wax-highlight)] cursor-pointer"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Quick Resume</span>
                </button>
              </div>
            </div>

            <p className="mt-6 hidden border-t border-[var(--gold-hairline)]/50 pt-3 text-[14px] italic text-[var(--ink-muted)] md:block w-full">
              Margin note — usually replies within a day.
            </p>
          </div>

          {/* RIGHT PAGE (12): Inkwell & Quill + Lined Parchment Letter Form */}
          <div className="order-2 flex flex-col items-center justify-center md:order-none md:pl-12">
            {/* Inkwell & Feather Quill */}
            <svg
              viewBox="0 0 140 150"
              className="mb-4 h-24 w-24 sm:h-28 sm:w-28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M72 92 C86 58, 108 30, 126 16 C116 42, 102 68, 78 96"
                fill="var(--parchment-light)"
                fillOpacity="0.65"
                stroke="var(--ink-primary)"
                strokeWidth="1.2"
              />
              <path
                d="M72 96 C88 66, 106 38, 124 18"
                stroke="var(--gold-accent)"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <rect x="52" y="84" width="32" height="10" rx="2" fill="var(--gold-soft)" stroke="var(--gold-accent)" strokeWidth="1.3" />
              <path
                d="M46 94 H90 L100 112 V132 C100 135, 97 138, 93 138 H43 C39 138, 36 135, 36 132 V112 Z"
                fill="var(--wax-accent)"
                fillOpacity="0.18"
                stroke="var(--ink-primary)"
                strokeWidth="1.35"
              />
              <path
                d="M39 114 H97 V131 C97 133, 95 135, 92 135 H44 C41 135, 39 133, 39 131 Z"
                fill="var(--ink-primary)"
                fillOpacity="0.78"
              />
              <ellipse cx="68" cy="141" rx="36" ry="4" fill="var(--gold-soft)" opacity="0.55" />
            </svg>

            <div className="w-full text-left">
              <AnimatePresence mode="wait">
                {isSealed ? (
                  <motion.div
                    key="sealed"
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center rounded-sm border border-[var(--gold-accent)] bg-[var(--parchment-light)]/40 p-6 text-center"
                  >
                    <motion.div
                      initial={prefersReduced ? false : { scale: 2, rotate: -14, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    >
                      <WaxSeal monogram="SS" size="lg" />
                    </motion.div>
                    <p
                      className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--wax-accent)]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Sealed & Ready to Send
                    </p>
                    <p className="mt-1.5 max-w-md text-[16px] text-[var(--ink-secondary)]">
                      Click below to open this message in your email app or copy Satyank's address.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f6e8cf] hover:bg-[var(--wax-highlight)] md:min-h-0"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[var(--gold-accent)] bg-[var(--gold-soft)] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] md:min-h-0 cursor-pointer"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-[var(--forest-accent)]" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsSealed(false)}
                        className="inline-flex min-h-[44px] items-center px-3 text-[11px] underline underline-offset-4 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] md:min-h-0 cursor-pointer"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        Edit
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 rounded-sm border border-[var(--gold-accent)]/75 bg-[var(--parchment-light)]/32 p-5 sm:p-6"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(180deg, transparent 0px, transparent 35px, rgba(165,139,99,0.16) 36px)',
                    }}
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span
                          className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--wax-accent)]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          Name *
                        </span>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          placeholder="Your name"
                          data-cursor="write"
                          className="mt-1 min-h-[44px] w-full rounded-[2px] border border-[var(--gold-accent)]/75 bg-[var(--parchment-base)]/85 px-3 py-2 text-[16px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--wax-accent)] focus:outline-none md:min-h-0 md:text-[15.5px]"
                        />
                      </label>
                      <label className="block">
                        <span
                          className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--wax-accent)]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          Email
                        </span>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="you@example.com"
                          data-cursor="write"
                          className="mt-1 min-h-[44px] w-full rounded-[2px] border border-[var(--gold-accent)]/75 bg-[var(--parchment-base)]/85 px-3 py-2 text-[16px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--wax-accent)] focus:outline-none md:min-h-0 md:text-[15.5px]"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span
                        className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--wax-accent)]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        Message *
                      </span>
                      <textarea
                        rows={5}
                        required
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        placeholder="Write a short note..."
                        data-cursor="write"
                        className="mt-1 w-full resize-y rounded-[2px] border border-[var(--gold-accent)]/75 bg-[var(--parchment-base)]/85 px-3 py-2.5 text-[16px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--wax-accent)] focus:outline-none md:py-2 md:text-[15.5px]"
                      />
                    </label>

                    <button
                      type="submit"
                      data-cursor="seal"
                      data-cursor-label="SEAL"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#f6e8cf] transition-colors hover:bg-[var(--wax-highlight)] md:min-h-0 md:py-2.5 md:text-[11px] cursor-pointer"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Seal & Send</span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Quiet closing epilogue & "Close & Re-Seal Book" button */}
          <div className="order-4 mt-2 flex flex-col items-center justify-center gap-3.5 border-t border-[var(--gold-hairline)]/65 pt-6 text-center md:order-none md:col-span-2 md:mt-8 md:pt-6">
            <p className="text-[15.5px] italic text-[var(--ink-muted)]">
              The next chapter is yet to be written.
            </p>
            <motion.button
              type="button"
              onClick={onResealCover}
              disabled={isClosing}
              data-cursor="seal"
              data-cursor-label="SEAL"
              whileHover={prefersReduced || isClosing ? undefined : { y: -1, scale: 1.02 }}
              whileTap={prefersReduced || isClosing ? undefined : { scale: 0.98 }}
              aria-label="Close and re-seal book to return to the cover"
              className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-sm border border-[var(--gold-accent)]/80 bg-[var(--parchment-light)]/45 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] shadow-sm transition-colors hover:border-[var(--wax-accent)] hover:bg-[var(--gold-soft)]/70 hover:text-[var(--wax-accent)] disabled:opacity-60 cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span className="transition-transform duration-200 group-hover:scale-105">
                <WaxSeal monogram="SS" size="sm" className="!h-7 !w-7 !text-[9px]" />
              </span>
              <span>Close & Re-Seal Book</span>
            </motion.button>
          </div>
        </div>

        {prevTarget && (
          <motion.button
            type="button"
            onClick={() => onNavigate(prevTarget.id)}
            whileHover={prefersReduced ? undefined : { scale: 1.15 }}
            aria-label={`Previous: ${prevTarget.label}`}
            title={`Previous: ${prevTarget.label}`}
            className="corner-curl-prev no-print hidden md:flex absolute bottom-0 left-0 z-20 h-12 w-12 items-end justify-start p-1.5 cursor-pointer"
            data-cursor="turn-prev"
          >
            <ChevronLeft className="h-3.5 w-3.5 text-[var(--ink-primary)] opacity-80" />
          </motion.button>
        )}
      </article>
    </div>
  );
}
