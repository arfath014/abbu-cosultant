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
    <div className={`border border-white/10 bg-[#121418] ${compact ? 'p-6' : 'p-6 sm:p-8'}`}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d9822b]">
            Direct Enquiry
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-[#f5f3ee]">
            Send Your Enquiry via WhatsApp
          </h3>
        </div>
        <span className="font-mono text-[11px] text-[#9ea4b0]">
          Instant WhatsApp handoff
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#b8bec9]"
            >
              Your Name <span className="text-[#d9822b]">*</span>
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
              className={`w-full border bg-[#0b0c0e] px-4 py-3 text-sm text-[#f5f3ee] placeholder:text-[#5b626e] focus:outline-none ${
                errors.name
                  ? 'border-red-500/80 focus:border-red-400'
                  : 'border-white/15 focus:border-[#d9822b]'
              }`}
            />
            {errors.name && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400" role="alert">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#b8bec9]"
            >
              Phone Number <span className="text-[#d9822b]">*</span>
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
              placeholder="+91 98XXX XXXXX"
              className={`w-full border bg-[#0b0c0e] px-4 py-3 text-sm text-[#f5f3ee] placeholder:text-[#5b626e] focus:outline-none ${
                errors.phone
                  ? 'border-red-500/80 focus:border-red-400'
                  : 'border-white/15 focus:border-[#d9822b]'
              }`}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400" role="alert">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#b8bec9]"
          >
            Service Interested In <span className="text-[#d9822b]">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full border border-white/15 bg-[#0b0c0e] px-4 py-3 text-sm text-[#f5f3ee] focus:border-[#d9822b] focus:outline-none"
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
            className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#b8bec9]"
          >
            Message / Requirement <span className="text-[#d9822b]">*</span>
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
            className={`w-full border bg-[#0b0c0e] px-4 py-3 text-sm text-[#f5f3ee] placeholder:text-[#5b626e] focus:outline-none ${
              errors.message
                ? 'border-red-500/80 focus:border-red-400'
                : 'border-white/15 focus:border-[#d9822b]'
            }`}
          />
          {errors.message && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {submitAttempted && Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>Please review and complete the highlighted fields before continuing.</span>
          </div>
        )}

        {submittedUrl && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            className="border border-[#25d366]/40 bg-[#122219] p-4 text-xs leading-relaxed text-[#d7f5e3]"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#25d366]" />
              <div className="space-y-2">
                <p className="font-semibold text-[#f5f3ee]">
                  Enquiry prepared for WhatsApp ({BUSINESS.phoneDisplay}).
                </p>
                <p className="text-[#b8d8c5]">
                  Your message has been formatted and opened in WhatsApp so you can send it
                  directly—nothing is stored on a hidden server. If WhatsApp did not open
                  automatically, use the direct link below:
                </p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#25d366] bg-[#193325] px-3.5 py-2 font-semibold text-[#f5f3ee] hover:bg-[#204230]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#25d366]" />
                  <span>Open WhatsApp Chat Now</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2.5 bg-[#d9822b] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0b0c0e] transition-colors hover:bg-[#e89b48] focus:outline-none focus:ring-2 focus:ring-[#d9822b]/50"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Continue on WhatsApp</span>
          </button>

          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 border border-white/15 bg-[#181b21] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:border-[#d9822b] hover:text-[#d9822b]"
          >
            <Phone className="h-3.5 w-3.5 text-[#d9822b]" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </form>
    </div>
  );
}
