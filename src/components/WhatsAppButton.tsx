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
        style={{ transform: 'translateZ(0)' }}
        className="fixed bottom-5 right-5 z-[70] isolate group flex items-center gap-2.5 border border-[#B69A6A]/65 bg-[#131C25]/95 px-4 py-3 text-sm font-medium text-[#F2EFE8] shadow-[0_14px_38px_rgba(8,13,18,0.65)] backdrop-blur-md transition-all duration-300 hover:border-[#B69A6A] hover:bg-[#1D2936]"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B69A6A] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B69A6A]" />
        </span>
        <MessageCircle className="h-4 w-4 text-[#B69A6A] transition-transform group-hover:scale-110" />
        <span className="hidden sm:inline tracking-wide">WhatsApp</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 border border-[#B69A6A]/50 bg-[#1D2936] px-5 py-3 text-sm font-semibold tracking-wide text-[#F2EFE8] transition-all duration-200 hover:border-[#B69A6A] hover:bg-[#233140] ${className}`}
    >
      <MessageCircle className="h-4 w-4 text-[#B69A6A]" />
      <span>{label}</span>
    </a>
  );
}
