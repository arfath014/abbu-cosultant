import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

interface FinalCtaProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  whatsappMessage?: string;
}

export function FinalCta({
  eyebrow = 'Ready To Enquire',
  title = 'Speak Directly With Abbu Rexine Work And Auto Consultant',
  description = 'Call us during working hours (Mon – Sat, 9:00 AM – 8:30 PM), message on WhatsApp, or visit our shop opposite Balaji Theater on Yawar Road, Jagtial.',
  whatsappMessage = 'Hello Abbu Rexine Work And Auto Consultant, I would like to discuss a requirement.',
}: FinalCtaProps) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#121418] py-16 lg:py-20">
      <div className="bg-atelier-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 border border-[#d9822b]/30 bg-[#0b0c0e]/90 p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b]">
              {eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-[#f5f3ee] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9ea4b0] sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2.5 bg-[#d9822b] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#0b0c0e] transition-colors hover:bg-[#e89b48]"
            >
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-[#25d366]/50 bg-[#122219] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#f5f3ee] transition-colors hover:border-[#25d366] hover:bg-[#193325]"
            >
              <MessageCircle className="h-4 w-4 text-[#25d366]" />
              <span>WhatsApp Us</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-white/15 bg-[#181b21] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#f5f3ee] transition-colors hover:border-[#d9822b]"
            >
              <span>Contact Page</span>
              <ArrowRight className="h-4 w-4 text-[#d9822b]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
