import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Hammer, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'interior' | 'transformation' | 'session' | 'event'>('all');
  const [zoomItem, setZoomItem] = useState<GalleryItem | null>(null);

  const filters = [
    { key: 'all', label: 'All Photos' },
    { key: 'interior', label: 'Gym Interior' },
    { key: 'transformation', label: 'Transformations' },
    { key: 'session', label: 'Training Sessions' },
    { key: 'event', label: 'Events & Trophies' },
  ] as const;

  const filteredItems = activeFilter === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(img => img.category === activeFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Intro */}
      <div className="flex flex-col space-y-3 text-left">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Visual Tour</span>
        <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
          FiTMMA Media Gallery
        </h2>
        <div className="h-1 w-20 bg-red-650 rounded" />
        <p className="font-sans text-sm text-zinc-400 max-w-2xl leading-relaxed">
          See the actual physical arena, boxing gloves line, kettlebell systems, tournament trophies, and high-energy coach demonstrations.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap border-b border-zinc-900 gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            id={`gal-filter-tab-${f.key}`}
            onClick={() => setActiveFilter(f.key)}
            className={`px-4 py-3 font-sans text-xs font-bold uppercase tracking-wider border-b-2 -mb-[2px] transition-all ${
              activeFilter === f.key
                ? 'border-red-500 text-white'
                : 'border-transparent text-zinc-500 hover:text-zinc-350 hover:text-zinc-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, id) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
              onClick={() => setZoomItem(item)}
              className="group cursor-pointer rounded-2xl border border-zinc-900 bg-zinc-950 overflow-hidden relative"
              id={`gal-item-card-${item.id}`}
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                  <div className="rounded-full bg-red-600 p-3 text-white shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all">
                    <Eye className="h-4 w-4" />
                  </div>
                </div>
                <img
                  src={item.url}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Caption details footer */}
              <div className="p-5 space-y-2">
                <span className="font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-650 text-red-500">
                  {item.category.toUpperCase()}
                </span>
                <p className="font-sans text-xs text-zinc-300 leading-relaxed font-medium">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Zoom Modal popup */}
      <AnimatePresence>
        {zoomItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomItem(null)}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm cursor-zoom-out"
              id="gal-zoom-backdrop"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-55 z-50 w-full max-w-2xl px-4 focus:outline-none"
              onClick={() => setZoomItem(null)}
              id="gal-zoom-image-container"
            >
              <div className="rounded-2xl border border-zinc-850 bg-zinc-950 overflow-hidden shadow-2xl relative">
                <img
                  src={zoomItem.url}
                  alt={zoomItem.caption}
                  className="w-full object-contain max-h-[80vh] bg-zinc-900"
                  referrerPolicy="no-referrer"
                />
                <div className="p-5 bg-zinc-950 text-left border-t border-zinc-900">
                  <span className="font-mono text-[9px] font-bold uppercase text-red-500">{zoomItem.category}</span>
                  <p className="font-sans text-sm text-zinc-300 mt-1 font-medium">{zoomItem.caption}</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
