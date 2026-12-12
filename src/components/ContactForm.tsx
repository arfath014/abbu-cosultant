import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Send, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

interface ContactFormProps {
  defaultService?: string;
  compact?: boolean;
}

const SERVICE_OPTIONS = [
  'Two-Wheeler Sales & Purchase',
  'Auto Consulting',
  'Rexine Work',
  'General Enquiry',
];

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function ContactForm({ defaultService = 'Two-Wheeler Sales & Purchase', compact = false }: ContactFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!service) {
      nextErrors.service = 'Please select a service.';
    }
    if (!message.trim() || message.trim().length < 8) {
      nextErrors.message = 'Please share brief details of your enquiry (at least 8 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const composedText = [
      `Hello ${BUSINESS.name},`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service Interested In: ${service}`,
      `Message: ${message.trim()}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(composedText);
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`border border-[#343A40] bg-[#1D2936] ${compact ? 'p-6' : 'p-6 sm:p-8'}`}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#343A40] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B69A6A]">
            Direct Enquiry
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold uppercase tracking-wide text-[#F2EFE8]">
            Send Your Enquiry via WhatsApp
          </h3>
        </div>
        <span className="font-mono text-[11px] text-[#A5AEB8]">
          Instant WhatsApp handoff
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#C2C7CE]"
            >
              Your Name <span className="text-[#B69A6A]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (submitAttempted) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Enter your full name"
              className={`w-full border bg-[#131C25] px-4 py-3 text-sm text-[#F2EFE8] placeholder:text-[#78828E] focus:outline-none ${
                errors.name
                  ? 'border-red-400/80 focus:border-red-400'
                  : 'border-[#343A40] focus:border-[#B69A6A]'
              }`}
            />
            {errors.name && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300" role="alert">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#C2C7CE]"
            >
              Phone Number <span className="text-[#B69A6A]">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (submitAttempted) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder="+91 91XXX XXXXX"
              className={`w-full border bg-[#131C25] px-4 py-3 text-sm text-[#F2EFE8] placeholder:text-[#78828E] focus:outline-none ${
                errors.phone
                  ? 'border-red-400/80 focus:border-red-400'
                  : 'border-[#343A40] focus:border-[#B69A6A]'
              }`}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300" role="alert">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#C2C7CE]"
          >
            Service Interested In <span className="text-[#B69A6A]">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full border border-[#343A40] bg-[#131C25] px-4 py-3 text-sm text-[#F2EFE8] focus:border-[#B69A6A] focus:outline-none"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#C2C7CE]"
          >
            Message / Requirement <span className="text-[#B69A6A]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={compact ? 3 : 4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (submitAttempted) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            placeholder="Tell us whether you are looking to buy/sell a two-wheeler, need auto consulting, or want rexine work..."
            className={`w-full border bg-[#131C25] px-4 py-3 text-sm text-[#F2EFE8] placeholder:text-[#78828E] focus:outline-none ${
              errors.message
                ? 'border-red-400/80 focus:border-red-400'
                : 'border-[#343A40] focus:border-[#B69A6A]'
            }`}
          />
          {errors.message && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {submitAttempted && Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-400/45 bg-red-950/35 p-3.5 text-xs text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
            <span>Please review and complete the highlighted fields before continuing.</span>
          </div>
        )}

        {submittedUrl && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            className="border border-[#B69A6A]/55 bg-[#17212B] p-4 text-xs leading-relaxed text-[#D0D4D9]"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A6A]" />
              <div className="space-y-2">
                <p className="font-semibold text-[#F2EFE8]">
                  Enquiry prepared for WhatsApp ({BUSINESS.phoneDisplay}).
                </p>
                <p className="text-[#C2C7CE]">
                  Your message has been formatted and opened in WhatsApp so you can send it
                  directly—nothing is stored on a hidden server. If WhatsApp did not open
                  automatically, use the direct link below:
                </p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#B69A6A] bg-[#1D2936] px-3.5 py-2 font-semibold text-[#F2EFE8] hover:bg-[#233140]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#B69A6A]" />
                  <span>Open WhatsApp Chat Now</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2.5 bg-[#B69A6A] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#17212B] transition-colors hover:bg-[#C8AF82] focus:outline-none focus:ring-2 focus:ring-[#B69A6A]/50"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Continue on WhatsApp</span>
          </button>

          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 border border-[#343A40] bg-[#17212B] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2EFE8] transition-colors hover:border-[#B69A6A] hover:text-[#B69A6A]"
          >
            <Phone className="h-3.5 w-3.5 text-[#B69A6A]" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </form>
    </div>
  );
}
