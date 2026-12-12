import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#9ea4b0]">
      <Link to="/" className="transition-colors hover:text-[#d9822b]">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-2">
          <ChevronRight className="h-3.5 w-3.5 text-[#5b626e]" />
          {item.to && idx < items.length - 1 ? (
            <Link to={item.to} className="transition-colors hover:text-[#d9822b]">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#d9822b]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
