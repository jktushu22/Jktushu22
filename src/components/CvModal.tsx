import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  CONTACT_INFO,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  SKILL_GROUPS,
  VOLUNTEERING_LIST,
} from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTxt = () => {
    const lines = [
      'JARIAT KABIR TUSHI',
      'Business Administration Student · Youth Volunteer · Creative & Aspiring Entrepreneur',
      `${CONTACT_INFO.location} | ${CONTACT_INFO.email} | ${CONTACT_INFO.linkedinUrl}`,
      '',
      'EDUCATION',
      ...EDUCATION_LIST.map((e) => `- ${e.institution} — ${e.degree} (${e.period}): ${e.score} ${e.scale}`),
      '',
      'EXPERIENCE & LEADERSHIP',
      ...EXPERIENCE_LIST.flatMap((exp) => [
        `- ${exp.organization} — ${exp.role}`,
        ...exp.bullets.map((b) => `  * ${b}`),
      ]),
      '',
      'VOLUNTEERING & SOCIAL IMPACT',
      ...VOLUNTEERING_LIST.flatMap((vol) => [
        `- ${vol.organization} (${vol.tag})`,
        ...vol.points.map((p) => `  * ${p}`),
      ]),
      '',
      'SKILLS & EXPERTISE',
      ...SKILL_GROUPS.map((g) => `- ${g.title}: ${g.items.join(', ')}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Jariat_Kabir_Tushi_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-deep-navy/45 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="max-w-3xl w-full max-h-[90vh] bg-light-surface border border-light-outline-variant rounded flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="px-6 py-4 bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="cv-modal-title" className="font-headline text-[20px] font-medium text-deep-navy">
              Curriculum Vitae — Jariat Kabir Tushi
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-primary text-light-on-primary font-label text-[12px] font-semibold hover:bg-deep-navy/90 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-deep-navy text-deep-navy font-label text-[12px] font-semibold hover:bg-light-secondary-container/40 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download Text</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV modal"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant text-deep-navy hover:border-muted-gold cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable CV Sheet */}
        <div id="cv-printable-area" className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-6 bg-light-surface-container-lowest">
          <div className="border-b border-light-outline-variant pb-4">
            <h3 className="font-display text-[28px] leading-[34px] font-semibold text-deep-navy">
              Jariat Kabir Tushi
            </h3>
            <p className="font-body text-[14px] text-accent-text mt-1">
              Business Student · Leadership &amp; Community Engagement · Digital Content Creator · Aspiring Entrepreneur
            </p>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-2">
              {CONTACT_INFO.location} · {CONTACT_INFO.email} · {CONTACT_INFO.linkedinDisplay}
            </p>
          </div>

          <div>
            <h4 className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text mb-3">
              Education
            </h4>
            <div className="flex flex-col gap-3">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.institution} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <p className="font-title text-[14px] font-semibold text-deep-navy">{edu.institution}</p>
                    <p className="font-body text-[13px] text-light-on-surface-variant">{edu.degree}</p>
                  </div>
                  <div className="text-left sm:text-right font-body text-[13px] text-deep-navy tabular-nums">
                    {edu.period} · <span className="font-semibold">{edu.score}</span> {edu.scale}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text mb-3">
              Experience &amp; Leadership
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EXPERIENCE_LIST.map((exp) => (
                <div key={exp.organization} className="border-t border-light-outline-variant/60 pt-2">
                  <p className="font-title text-[14px] font-semibold text-deep-navy">{exp.organization}</p>
                  <p className="font-label text-[11px] font-semibold text-accent-text">{exp.role}</p>
                  <ul className="mt-1 flex flex-col gap-1 font-body text-[13px] text-light-on-surface-variant">
                    {exp.bullets.map((b) => (
                      <li key={b}>· {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text mb-3">
              Volunteering &amp; Social Impact
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {VOLUNTEERING_LIST.map((vol) => (
                <div key={vol.organization} className="border-t border-light-outline-variant/60 pt-2">
                  <p className="font-title text-[14px] font-semibold text-deep-navy">{vol.organization}</p>
                  <p className="font-body text-[12px] text-accent-text">{vol.tag}</p>
                  <p className="font-body text-[13px] text-light-on-surface-variant mt-1">{vol.points.join(' ')}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text mb-3">
              Skills
            </h4>
            <div className="flex flex-col gap-2 font-body text-[13px] text-light-on-surface-variant">
              {SKILL_GROUPS.map((group) => (
                <p key={group.title}>
                  <span className="font-semibold text-deep-navy">{group.title}:</span> {group.items.join(' · ')}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
