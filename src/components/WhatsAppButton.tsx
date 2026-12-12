import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  floating?: boolean;
  className?: string;
}

export function WhatsAppButton({
  message = 'Hello Abbu Rexine Work And Auto Consultant, I would like to make an enquiry.',
  label = 'WhatsApp Enquiry',
  floating = false,
  className = '',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  if (floating) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Abbu Rexine Work And Auto Consultant"
        className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 border border-[#25d366]/40 bg-[#0e1512]/95 px-4 py-3 text-sm font-medium text-[#f5f3ee] shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 hover:border-[#25d366] hover:bg-[#14231b]"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25d366] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25d366]" />
        </span>
        <MessageCircle className="h-4 w-4 text-[#25d366] transition-transform group-hover:scale-110" />
        <span className="hidden sm:inline tracking-wide">WhatsApp</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 border border-[#25d366]/50 bg-[#14231b] px-5 py-3 text-sm font-semibold tracking-wide text-[#f5f3ee] transition-all duration-200 hover:border-[#25d366] hover:bg-[#1a2f24] ${className}`}
    >
      <MessageCircle className="h-4 w-4 text-[#25d366]" />
      <span>{label}</span>
    </a>
  );
}
