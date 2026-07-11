import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroImages } from '@/data/school';
import { Link } from 'wouter';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (next: number, dir: number) => {
      setDirection(dir);
      setCurrent((next + heroImages.length) % heroImages.length);
    },
    []
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => go(current + 1, 1), 6000);
    return () => clearInterval(timer);
  }, [current, paused, go]);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: 560 }}
      aria-label="School photo gallery slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Images with Ken Burns */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          className="absolute inset-0"
          custom={direction}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
        >
          <img
            src={heroImages[current].src}
            alt={heroImages[current].alt}
            className={`w-full h-full object-cover ${current % 2 === 0 ? 'ken-burns-a' : 'ken-burns-b'}`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Layered cinematic overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent pointer-events-none" />

      {/* Decorative top bar */}
      <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80" />

      {/* Hero Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-5"
        >
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-amber-300 text-xs font-semibold tracking-[0.2em] uppercase px-5 py-2 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            विद्या भारती संस्था
          </span>
        </motion.div>

        {/* School name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-5xl mb-4"
          style={{ textShadow: '0 4px 24px rgba(0,0,0,0.4)' }}
        >
          श्री सूरज प्रसाद डागा
          <br />
          <span className="text-gradient-gold">सरस्वती विद्या मन्दिर</span>
        </motion.h1>

        {/* Affiliation */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-white/75 text-base md:text-lg mb-2 tracking-wide"
        >
          इण्टर कॉलेज, कासगंज
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="text-white/55 text-sm md:text-base mb-10"
        >
          माध्यमिक शिक्षा परिषद उत्तर प्रदेश द्वारा मान्यता प्राप्त · स्थापना 1972
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Link href="/programs">
            <button className="gold-gradient text-amber-950 font-semibold px-8 py-3.5 rounded-full text-sm tracking-wide hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-amber-500/30">
              हमारे पाठ्यक्रम देखें
            </button>
          </Link>
          <Link href="/contact">
            <button className="bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-3.5 rounded-full text-sm tracking-wide hover:bg-white/20 transition-all hover:scale-105">
              प्रवेश जानकारी
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Prev / Next Arrows */}
      <button
        aria-label="Previous slide"
        onClick={() => go(current - 1, -1)}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/25 transition-all focus-visible:ring-2 focus-visible:ring-white"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        aria-label="Next slide"
        onClick={() => go(current + 1, 1)}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/25 transition-all focus-visible:ring-2 focus-visible:ring-white"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2" role="tablist" aria-label="Slide navigation">
        {heroImages.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => go(i, i > current ? 1 : -1)}
            className={`rounded-full transition-all duration-400 focus-visible:ring-2 focus-visible:ring-white ${
              i === current
                ? 'w-8 h-2.5 bg-amber-400'
                : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 right-6 md:right-10 text-white/50 text-xs font-mono">
        {String(current + 1).padStart(2, '0')} / {String(heroImages.length).padStart(2, '0')}
      </div>
    </section>
  );
}
