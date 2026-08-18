import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { galleryImages } from '@/data/school';
import { useManagedContent } from '@/lib/content-api';

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };

export default function GalleryPage() {
  const { data: managedContent } = useManagedContent();
  const displayImages = managedContent?.gallery.length
    ? managedContent.gallery.map((item) => ({ src: item.imageUrl, full: item.imageUrl, alt: item.alt }))
    : galleryImages;
  const [lightbox, setLightbox] = useState<number | null>(null);

  const open = (i: number) => setLightbox(i);
  const close = () => setLightbox(null);

  const prev = useCallback(() => {
    setLightbox((i) => (i !== null ? (i - 1 + displayImages.length) % displayImages.length : null));
  }, [displayImages.length]);

  const next = useCallback(() => {
    setLightbox((i) => (i !== null ? (i + 1) % displayImages.length : null));
  }, [displayImages.length]);

  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, prev, next]);

  // Lock body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);

  return (
    <Layout title="Photo Gallery">
      {/* Page Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 60% 40%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">गैलरी</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">Photo Gallery</h1>
            <div className="w-16 h-1 gold-gradient rounded-full mb-5" />
            <p className="text-white/65 text-base md:text-lg max-w-xl">
              Moments that define our vibrant school life — events, achievements, and everyday excellence.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Gallery grid */}
      <section className="section-padding cream-bg" aria-label="School photo gallery">
        <div className="max-w-7xl mx-auto">
          <p className="text-muted-foreground text-sm text-center mb-8">
            Click any photo to view full size · Use arrow keys to navigate
          </p>

          {/* CSS columns masonry layout */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
            style={{ columnGap: '1rem' }}
          >
            {displayImages.map((img, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="break-inside-avoid mb-4 relative group overflow-hidden rounded-2xl shadow-md cursor-pointer premium-card"
                onClick={() => open(i)}
                onKeyDown={(e) => e.key === 'Enter' && open(i)}
                tabIndex={0}
                role="button"
                aria-label={`View ${img.alt} in full size`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-white text-xs font-medium text-center px-3 bg-black/30 rounded-full py-1">
                      {img.alt}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.95)' }}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: ${displayImages[lightbox].alt}`}
            onClick={close}
          >
            {/* Close */}
            <button
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/25 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); close(); }}
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Counter */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-sm border border-white/10 text-white/70 text-xs font-mono px-4 py-1.5 rounded-full z-10">
              {lightbox + 1} / {displayImages.length}
            </div>

            {/* Prev */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/25 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={lightbox}
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.93 }}
                transition={{ duration: 0.28 }}
                className="max-w-5xl w-full px-16 flex flex-col items-center gap-4"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={displayImages[lightbox].full}
                  alt={displayImages[lightbox].alt}
                  className="max-h-[80vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                />
                <p className="text-white/60 text-sm font-medium">{displayImages[lightbox].alt}</p>
              </motion.div>
            </AnimatePresence>

            {/* Next */}
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/25 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5">
              {displayImages.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                  aria-label={`Go to photo ${i + 1}`}
                  className={`rounded-full transition-all ${
                    i === lightbox ? 'w-6 h-2 bg-amber-400' : 'w-2 h-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
