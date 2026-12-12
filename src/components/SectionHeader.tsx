import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-[1px] w-6 bg-[#d9822b]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-[#f5f3ee] sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#9ea4b0] sm:text-base">{description}</p>
      )}
    </motion.div>
  );
}
