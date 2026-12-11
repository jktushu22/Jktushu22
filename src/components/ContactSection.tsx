import { FormEvent, useState } from 'react';
import { Check, Copy, Link2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<{
    mailtoHref: string;
    summaryText: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setErrorMsg('Please complete your name, email, subject, and message before continuing.');
      setSubmittedNote(null);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      setSubmittedNote(null);
      return;
    }

    setErrorMsg(null);
    const bodyText = `Hi Jariat,\n\n${trimmedMessage}\n\nBest regards,\n${trimmedName} (${trimmedEmail})`;
    const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(bodyText)}`;

    setSubmittedNote({
      mailtoHref,
      summaryText: `To: ${CONTACT_INFO.email}\nSubject: ${trimmedSubject}\nFrom: ${trimmedName} <${trimmedEmail}>\n\n${trimmedMessage}`,
    });
  };

  const handleCopy = async () => {
    if (!submittedNote) return;
    try {
      await navigator.clipboard.writeText(submittedNote.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left: Contact Details */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <span className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text">
              Get in Touch
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-medium text-deep-navy mt-1 text-balance">
              Have an Idea? Let&apos;s Connect.
            </h2>
            <p className="font-body text-[16px] leading-[27px] text-light-on-surface-variant mt-4 text-pretty">
              I&apos;m always open to meaningful collaborations, creative projects, volunteering initiatives, internships,
              and opportunities to learn and grow.
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-4 border-t border-light-outline-variant">
            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-deep-navy mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-label text-[11px] tracking-[1px] uppercase font-semibold text-accent-text">Email</p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-body text-[15px] leading-[24px] text-deep-navy underline decoration-muted-gold underline-offset-4 hover:text-accent-text transition-colors duration-150"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Link2 className="w-5 h-5 text-deep-navy mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-label text-[11px] tracking-[1px] uppercase font-semibold text-accent-text">
                  LinkedIn
                </p>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-[15px] leading-[24px] text-deep-navy underline decoration-muted-gold underline-offset-4 hover:text-accent-text transition-colors duration-150 break-all"
                >
                  {CONTACT_INFO.linkedinDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-deep-navy mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-label text-[11px] tracking-[1px] uppercase font-semibold text-accent-text">
                  Phone
                </p>
                <p className="font-body text-[15px] leading-[24px] text-deep-navy tabular-nums">
                  {CONTACT_INFO.phonePlaceholder}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-deep-navy mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-label text-[11px] tracking-[1px] uppercase font-semibold text-accent-text">
                  Location
                </p>
                <p className="font-body text-[15px] leading-[24px] text-deep-navy">{CONTACT_INFO.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 lg:p-8 bg-light-surface-container-low border border-light-outline-variant rounded flex flex-col gap-4"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] tracking-[0.8px] font-semibold text-deep-navy">Name</span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-navy focus:ring-1 focus:ring-deep-navy outline-none transition-colors duration-150"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] tracking-[0.8px] font-semibold text-deep-navy">Email</span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    inputMode="email"
                    className="w-full pl-10 pr-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-navy focus:ring-1 focus:ring-deep-navy outline-none transition-colors duration-150"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] tracking-[0.8px] font-semibold text-deep-navy">Subject</span>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Collaboration, internship, or creative project"
                className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-navy focus:ring-1 focus:ring-deep-navy outline-none transition-colors duration-150"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] tracking-[0.8px] font-semibold text-deep-navy">Message</span>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a brief note about your idea or opportunity..."
                className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-navy focus:ring-1 focus:ring-deep-navy outline-none transition-colors duration-150"
              />
            </label>

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded border border-light-error/40 bg-light-surface-container-lowest text-[13px] text-light-error"
              >
                {errorMsg}
              </div>
            )}

            {submittedNote && (
              <div
                role="status"
                className="p-4 rounded border border-muted-gold bg-light-surface-container-lowest flex flex-col gap-3"
              >
                <p className="font-body text-[14px] text-deep-navy">
                  Your message is ready to send via your email app or copy below to send directly to{' '}
                  <span className="font-semibold">{CONTACT_INFO.email}</span>.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={submittedNote.mailtoHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary text-[12px] font-label font-semibold hover:bg-deep-navy/90 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-deep-navy text-deep-navy text-[12px] font-label font-semibold hover:bg-light-secondary-container/40 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="font-body text-[13px] text-light-on-surface-variant">
                Direct inquiries welcome for collaborations &amp; internships.
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-deep-navy/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-[13px] tracking-[0.5px] font-semibold">Prepare Message</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
