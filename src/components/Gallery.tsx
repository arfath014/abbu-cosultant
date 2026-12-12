import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GalleryCategory, GalleryItem } from '../data/gallery';

interface GalleryProps {
  items: GalleryItem[];
  enableFilter?: boolean;
  columns?: 2 | 3;
}

const CATEGORIES: GalleryCategory[] = ['All', 'Two-Wheelers', 'Rexine Work', 'Automotive'];

export function Gallery({ items, enableFilter = true, columns = 3 }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, filteredItems.length]);

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <div>
      {enableFilter && (
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`border px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-all ${
                  isSelected
                    ? 'border-[#B69A6A] bg-[#B69A6A] font-bold text-[#17212B]'
                    : 'border-[#343A40] bg-[#1D2936] text-[#A5AEB8] hover:border-[#B69A6A]/50 hover:text-[#F2EFE8]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <motion.div
        layout
        className={`grid gap-4 sm:gap-5 ${
          columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              layout
              type="button"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              onClick={() => setSelectedIndex(idx)}
              className="group relative overflow-hidden border border-[#343A40] bg-[#1D2936] text-left transition-colors hover:border-[#B69A6A]/65 focus:outline-none focus:ring-2 focus:ring-[#B69A6A]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#131C25]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111922] via-[#111922]/25 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-[#343A40] bg-[#17212B]/90 text-[#F2EFE8] opacity-0 transition-all duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5 text-[#B69A6A]" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B69A6A]">
                      {item.category}
                    </span>
                    {item.isIllustrative && (
                      <span className="border border-[#343A40] bg-[#17212B]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#C2C7CE]">
                        Illustrative Visual
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-[#F2EFE8]">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F161E]/94 p-4 backdrop-blur-md"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border border-[#343A40] bg-[#17212B] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#343A40] px-5 py-3.5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B69A6A]">
                    {activeItem.category}
                  </span>
                  <h3 className="font-display text-xl font-semibold uppercase text-[#F2EFE8]">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center border border-[#343A40] bg-[#1D2936] text-[#F2EFE8] hover:border-[#B69A6A] hover:text-[#B69A6A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#111922]">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="h-full w-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#343A40] bg-[#17212B]/90 text-[#F2EFE8] hover:border-[#B69A6A] hover:text-[#B69A6A]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                      }
                      className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#343A40] bg-[#17212B]/90 text-[#F2EFE8] hover:border-[#B69A6A] hover:text-[#B69A6A]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#343A40] px-5 py-3 text-xs text-[#C2C7CE]">
                <p>{activeItem.caption}</p>
                <span className="font-mono text-[#B69A6A]">
                  {selectedIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
