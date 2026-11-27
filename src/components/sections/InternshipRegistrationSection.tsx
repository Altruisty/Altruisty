'use client';

import React from 'react';
import { REGISTRATION_CONTENT, COMPANY_INFO } from '@/data/content';
import { Phone, MessageCircle, ArrowUpRight, Clock } from 'lucide-react';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.484-5.266-4.688-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.625-.391.828-.391.203 0 .406 0 .594.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.281.297-.125.578.156.281.703 1.156 1.516 1.875 1.047.922 1.922 1.219 2.203 1.359.281.141.453.109.625-.078.172-.188.719-.844.906-1.125.188-.281.391-.234.656-.141.266.094 1.688.797 1.984.938.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
  </svg>
);

export const InternshipRegistrationSection: React.FC = () => {
  return (
    <section
      id="register"
      className="py-20 md:py-28 bg-slate-50/70 border-t border-slate-100 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-title text-center mb-10 scroll-reveal">
          <h6 className="text-[#3B72AF] font-teko uppercase text-xl tracking-widest font-semibold block mb-2">
            Internship Applications
          </h6>
          <h2 className="text-slate-950 font-teko uppercase font-bold text-4xl sm:text-6xl md:text-7xl leading-[90%]">
            APPLY FOR <span className="text-[#4DA8DA]">INTERNSHIP</span>
          </h2>
          <p className="mt-3 text-slate-600 text-xs sm:text-sm font-sans max-w-xl mx-auto">
            {REGISTRATION_CONTENT.subheading}
          </p>
        </div>

        <div className="rounded-[36px] bg-white border border-slate-200/90 shadow-xl p-8 sm:p-12 relative overflow-hidden scroll-reveal-scale">
          <div className="text-center max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#233877] px-3.5 py-1.5 rounded-full bg-[#EBF5FA] border border-[#BAE6FD] font-sans">
              <MessageCircle className="w-3.5 h-3.5 text-[#3B72AF]" />
              Direct Internship Desk
            </span>

            <div>
              <h3 className="font-teko uppercase font-bold text-3xl sm:text-5xl text-slate-900 leading-none">
                Call or WhatsApp Us Directly
              </h3>
              <p className="mt-2 text-slate-600 text-sm font-sans">
                Speak with our coordination team to confirm batch availability, preferred domain, and internship mode.
              </p>
            </div>

            {/* Highlighted Phone Number */}
            <div className="inline-flex flex-col items-center px-8 py-5 rounded-3xl bg-slate-50 border border-slate-200/80">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-sans mb-1">
                Internship Helpline Number
              </span>
              <a
                href={`tel:+91${COMPANY_INFO.phone}`}
                className="font-teko text-4xl sm:text-5xl font-bold tracking-wider text-[#233877] hover:text-[#4DA8DA] transition-colors"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              <span className="text-xs font-mono text-slate-500 mt-0.5">
                {COMPANY_INFO.phone}
              </span>
            </div>

            {/* Action Links: Phone + WhatsApp */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href={`tel:+91${COMPANY_INFO.phone}`}
                className="theme-btn theme-fill w-full sm:w-auto flex items-center justify-center gap-2.5 !py-4 !px-8"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call {COMPANY_INFO.phone}</span>
              </a>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-teko uppercase text-[19px] font-medium tracking-wide px-9 py-4 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>WhatsApp {COMPANY_INFO.phone}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            {/* Available Modes Info */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500 font-sans">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <Clock className="w-3.5 h-3.5 text-[#3B72AF]" />
                Available Modes:
              </span>
              {REGISTRATION_CONTENT.modeOptions.map((mode) => (
                <span
                  key={mode}
                  className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold"
                >
                  {mode}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
