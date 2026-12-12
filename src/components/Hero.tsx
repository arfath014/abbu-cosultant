import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

interface HeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  whatsappMessage?: string;
  whatsappLabel?: string;
  showCallButton?: boolean;
  children?: ReactNode;
  compact?: boolean;
}

export function Hero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  primaryCta,
  secondaryCta,
  whatsappMessage = 'Hello Abbu Rexine Work And Auto Consultant, I would like to make an enquiry.',
  whatsappLabel = 'WhatsApp Enquiry',
  showCallButton = false,
  children,
  compact = false,
}: HeroProps) {
  return (
    <section
      className={`relative overflow-hidden border-b border-[#343A40] bg-[#17212B] ${
        compact ? 'py-16 sm:py-20 lg:py-24' : 'min-h-[82vh] flex items-center py-20 lg:py-28'
      }`}
    >
      {/* Background photographic layer toned harmoniously with midnight navy */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.06, opacity: 0.72 }}
          animate={{ scale: 1, opacity: 0.92 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17212B] via-[#17212B]/86 to-[#17212B]/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17212B] via-transparent to-[#111922]/55" />
        <div className="bg-atelier-grid absolute inset-0 opacity-60" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          {children}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="inline-flex items-center gap-2.5 border border-[#B69A6A]/45 bg-[#131C25]/90 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#B69A6A] backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#B69A6A]" />
            <span>{eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className={`mt-5 font-display-tight font-bold uppercase text-[#F2EFE8] ${
              compact ? 'text-4xl sm:text-6xl' : 'text-5xl sm:text-7xl lg:text-[5.1rem]'
            }`}
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#D0D4D9] sm:text-lg"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            {primaryCta && (
              <Link
                to={primaryCta.to}
                className="group inline-flex items-center gap-2.5 bg-[#B69A6A] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#17212B] transition-all hover:bg-[#C8AF82]"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}

            {secondaryCta && (
              <Link
                to={secondaryCta.to}
                className="inline-flex items-center gap-2 border border-[#F2EFE8]/25 bg-[#1D2936]/85 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2EFE8] backdrop-blur-sm transition-colors hover:border-[#B69A6A] hover:text-[#B69A6A]"
              >
                <span>{secondaryCta.label}</span>
              </Link>
            )}

            {showCallButton && (
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 border border-[#F2EFE8]/25 bg-[#1D2936]/85 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2EFE8] backdrop-blur-sm transition-colors hover:border-[#B69A6A] hover:text-[#B69A6A]"
              >
                <Phone className="h-3.5 w-3.5 text-[#B69A6A]" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            )}

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#B69A6A]/45 bg-[#17212B]/90 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2EFE8] backdrop-blur-sm transition-colors hover:border-[#B69A6A] hover:bg-[#1D2936]"
            >
              <MessageCircle className="h-4 w-4 text-[#B69A6A]" />
              <span>{whatsappLabel}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
