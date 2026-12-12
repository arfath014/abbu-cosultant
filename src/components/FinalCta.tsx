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
    <section className="relative overflow-hidden border-t border-[#343A40] bg-[#17212B] py-16 lg:py-20">
      <div className="bg-atelier-grid absolute inset-0 opacity-45" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 border border-[#B69A6A]/45 bg-[#131C25]/95 p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B69A6A]">
              {eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold uppercase text-[#F2EFE8] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2C7CE] sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2.5 bg-[#B69A6A] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#17212B] transition-colors hover:bg-[#C8AF82]"
            >
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-[#B69A6A]/50 bg-[#1D2936] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F2EFE8] transition-colors hover:border-[#B69A6A] hover:bg-[#233140]"
            >
              <MessageCircle className="h-4 w-4 text-[#B69A6A]" />
              <span>WhatsApp Us</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-[#343A40] bg-[#17212B] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F2EFE8] transition-colors hover:border-[#B69A6A]"
            >
              <span>Contact Page</span>
              <ArrowRight className="h-4 w-4 text-[#B69A6A]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
