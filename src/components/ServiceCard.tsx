import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { ServiceItem } from '../data/services';
import { buildWhatsAppUrl } from '../data/business';

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group flex flex-col border border-[#343A40] bg-[#1D2936] transition-colors hover:border-[#B69A6A]/65"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[#343A40] bg-[#131C25]">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131C25]/90 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 border border-[#343A40] bg-[#17212B]/90 px-2.5 py-1 font-mono text-xs font-semibold text-[#B69A6A] backdrop-blur-sm">
          {service.index}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-[#F2EFE8]">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#C2C7CE]">{service.summary}</p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#343A40] pt-4">
          <Link
            to={service.route}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#B69A6A] transition-colors hover:text-[#C8AF82]"
          >
            <span>Explore Service</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <a
            href={buildWhatsAppUrl(service.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C2C7CE] transition-colors hover:text-[#B69A6A]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#B69A6A]" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
